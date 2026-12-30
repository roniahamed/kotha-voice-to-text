use cpal::traits::{DeviceTrait, HostTrait, StreamTrait};
use std::io::Cursor;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{mpsc, Arc, Mutex};
use std::thread::{self, JoinHandle};
use std::time::Instant;

pub struct RecordingResult {
    pub wav_bytes: Vec<u8>,
    pub duration_ms: u64,
    pub peak_rms: f32,
}

pub struct AudioRecorder {
    stop_flag: Arc<AtomicBool>,
    handle: Option<JoinHandle<Result<RecordingResult, String>>>,
    started_at: Instant,
}

pub fn list_input_devices() -> Vec<String> {
    let host = cpal::default_host();
    let mut names = Vec::new();
    if let Ok(devices) = host.input_devices() {
        for dev in devices {
            if let Ok(name) = dev.name() {
                names.push(name);
            }
        }
    }
    names
}

/// Samples the selected (or default) microphone for ~1.1s and returns (device_name, normalized_peak_0_to_100).
pub fn test_mic_level(preferred_mic: &str) -> Result<(String, u32), String> {
    let host = cpal::default_host();
    let device = if !preferred_mic.is_empty() {
        host.input_devices()
            .ok()
            .and_then(|mut ds| {
                ds.find(|d| {
                    d.name()
                        .map(|n| n.to_lowercase().contains(&preferred_mic.to_lowercase()))
                        .unwrap_or(false)
                })
            })
            .or_else(|| host.default_input_device())
    } else {
        host.default_input_device()
    }
    .ok_or_else(|| "No input microphone found".to_string())?;

    let dev_name = device.name().unwrap_or_else(|_| "Default Microphone".to_string());
    let rec = AudioRecorder::start(preferred_mic, false, |_| {})?;
    thread::sleep(std::time::Duration::from_millis(1100));
    let res = rec.stop()?;
    let pct = ((res.peak_rms * 420.0).clamp(0.0, 100.0)).round() as u32;
    Ok((dev_name, pct))
}

impl AudioRecorder {
    pub fn start<F>(
        preferred_mic: &str,
        whisper_mode: bool,
        on_level: F,
    ) -> Result<Self, String>
    where
        F: Fn(f32) + Send + 'static,
    {
        let stop_flag = Arc::new(AtomicBool::new(false));
        let stop_clone = stop_flag.clone();
        let mic_pref = preferred_mic.to_string();
        let (ready_tx, ready_rx) = mpsc::channel::<Result<(), String>>();

        let handle = thread::spawn(move || -> Result<RecordingResult, String> {
            let host = cpal::default_host();
            let device = if !mic_pref.is_empty() {
                host.input_devices()
                    .ok()
                    .and_then(|mut ds| {
                        ds.find(|d| {
                            d.name()
                                .map(|n| n.to_lowercase().contains(&mic_pref.to_lowercase()))
                                .unwrap_or(false)
                        })
                    })
                    .or_else(|| host.default_input_device())
            } else {
                host.default_input_device()
            }
            .ok_or_else(|| "No input microphone found".to_string())?;

            let supported_config = device
                .default_input_config()
                .map_err(|e| format!("Mic config error: {e}"))?;

            let sample_rate = supported_config.sample_rate().0;
            let channels = supported_config.channels() as usize;
            let sample_format = supported_config.sample_format();
            let config: cpal::StreamConfig = supported_config.into();

            let buffer: Arc<Mutex<Vec<f32>>> = Arc::new(Mutex::new(Vec::with_capacity(
                sample_rate as usize * 15,
            )));
            let peak_rms = Arc::new(Mutex::new(0.0f32));
            let level_cb = Arc::new(Mutex::new(on_level));
            let last_emit = Arc::new(Mutex::new(Instant::now()));

            let gain = if whisper_mode { 3.2f32 } else { 1.0f32 };

            let buf_c = buffer.clone();
            let rms_c = peak_rms.clone();
            let cb_c = level_cb.clone();
            let emit_c = last_emit.clone();

            let push_samples = move |mono: &[f32]| {
                if mono.is_empty() {
                    return;
                }
                let mut sum_sq = 0.0f32;
                let mut out = buf_c.lock().unwrap();
                for &s in mono {
                    // Soft limiter when whisper gain boost is active
                    let boosted = (s * gain).tanh();
                    sum_sq += boosted * boosted;
                    out.push(boosted);
                }
                drop(out);

                let rms = (sum_sq / mono.len() as f32).sqrt();
                {
                    let mut p = rms_c.lock().unwrap();
                    if rms > *p {
                        *p = rms;
                    }
                }

                let mut last = emit_c.lock().unwrap();
                if last.elapsed().as_millis() >= 60 {
                    *last = Instant::now();
                    if let Ok(cb) = cb_c.lock() {
                        cb((rms * 4.5).clamp(0.0, 1.0));
                    }
                }
            };

            let err_fn = |err| eprintln!("Audio stream error: {err}");

            let stream = match sample_format {
                cpal::SampleFormat::F32 => {
                    let pusher = push_samples;
                    device.build_input_stream(
                        &config,
                        move |data: &[f32], _| {
                            let mono = downmix_f32(data, channels);
                            pusher(&mono);
                        },
                        err_fn,
                        None,
                    )
                }
                cpal::SampleFormat::I16 => {
                    let pusher = push_samples;
                    device.build_input_stream(
                        &config,
                        move |data: &[i16], _| {
                            let mono: Vec<f32> = data
                                .chunks(channels)
                                .map(|ch| {
                                    let sum: f32 =
                                        ch.iter().map(|&v| v as f32 / i16::MAX as f32).sum();
                                    sum / ch.len() as f32
                                })
                                .collect();
                            pusher(&mono);
                        },
                        err_fn,
                        None,
                    )
                }
                cpal::SampleFormat::U16 => {
                    let pusher = push_samples;
                    device.build_input_stream(
                        &config,
                        move |data: &[u16], _| {
                            let mono: Vec<f32> = data
                                .chunks(channels)
                                .map(|ch| {
                                    let sum: f32 = ch
                                        .iter()
                                        .map(|&v| (v as f32 / u16::MAX as f32) * 2.0 - 1.0)
                                        .sum();
                                    sum / ch.len() as f32
                                })
                                .collect();
                            pusher(&mono);
                        },
                        err_fn,
                        None,
                    )
                }
                other => {
                    let msg = format!("Unsupported mic sample format: {other:?}");
                    let _ = ready_tx.send(Err(msg.clone()));
                    return Err(msg);
                }
            }
            .map_err(|e| {
                let msg = format!("Failed to open microphone: {e}");
                let _ = ready_tx.send(Err(msg.clone()));
                msg
            })?;

            if let Err(e) = stream.play() {
                let msg = format!("Failed to start mic stream: {e}");
                let _ = ready_tx.send(Err(msg.clone()));
                return Err(msg);
            }

            let start_time = Instant::now();
            let _ = ready_tx.send(Ok(()));

            while !stop_clone.load(Ordering::Relaxed) {
                thread::sleep(std::time::Duration::from_millis(25));
                // Hard safety cap: 3 minutes max per single dictation clip
                if start_time.elapsed().as_secs() >= 180 {
                    break;
                }
            }

            drop(stream);

            let duration_ms = start_time.elapsed().as_millis() as u64;
            let samples = buffer.lock().unwrap().clone();
            let final_peak = *peak_rms.lock().unwrap();

            // Resample to 16kHz mono WAV (super compact: ~32 KB/sec!)
            let resampled = resample_linear(&samples, sample_rate, 16_000);
            let wav_bytes = encode_wav_16k(&resampled)?;

            Ok(RecordingResult {
                wav_bytes,
                duration_ms,
                peak_rms: final_peak,
            })
        });

        match ready_rx.recv() {
            Ok(Ok(())) => Ok(Self {
                stop_flag,
                handle: Some(handle),
                started_at: Instant::now(),
            }),
            Ok(Err(e)) => Err(e),
            Err(_) => Err("Audio thread failed to initialize".to_string()),
        }
    }

    pub fn stop(mut self) -> Result<RecordingResult, String> {
        self.stop_flag.store(true, Ordering::Relaxed);
        if let Some(h) = self.handle.take() {
            h.join()
                .map_err(|_| "Audio recorder thread panicked".to_string())?
        } else {
            Err("Recorder already stopped".to_string())
        }
    }

    pub fn cancel(mut self) {
        self.stop_flag.store(true, Ordering::Relaxed);
        if let Some(h) = self.handle.take() {
            let _ = h.join();
        }
    }

    #[allow(dead_code)]
    pub fn elapsed_ms(&self) -> u64 {
        self.started_at.elapsed().as_millis() as u64
    }
}

fn downmix_f32(data: &[f32], channels: usize) -> Vec<f32> {
    if channels <= 1 {
        return data.to_vec();
    }
    data.chunks(channels)
        .map(|ch| ch.iter().sum::<f32>() / ch.len() as f32)
        .collect()
}

fn resample_linear(input: &[f32], from_rate: u32, to_rate: u32) -> Vec<f32> {
    if input.is_empty() || from_rate == to_rate {
        return input.to_vec();
    }
    let ratio = from_rate as f64 / to_rate as f64;
    let out_len = ((input.len() as f64) / ratio).round() as usize;
    let mut out = Vec::with_capacity(out_len);
    for i in 0..out_len {
        let src_pos = i as f64 * ratio;
        let idx = src_pos.floor() as usize;
        let frac = (src_pos - idx as f64) as f32;
        let s0 = input.get(idx).copied().unwrap_or(0.0);
        let s1 = input.get(idx + 1).copied().unwrap_or(s0);
        out.push(s0 + (s1 - s0) * frac);
    }
    out
}

fn encode_wav_16k(samples: &[f32]) -> Result<Vec<u8>, String> {
    let spec = hound::WavSpec {
        channels: 1,
        sample_rate: 16_000,
        bits_per_sample: 16,
        sample_format: hound::SampleFormat::Int,
    };
    let mut cursor = Cursor::new(Vec::with_capacity(samples.len() * 2 + 44));
    {
        let mut writer =
            hound::WavWriter::new(&mut cursor, spec).map_err(|e| format!("WAV init error: {e}"))?;
        for &s in samples {
            let clamped = (s.clamp(-1.0, 1.0) * i16::MAX as f32) as i16;
            writer
                .write_sample(clamped)
                .map_err(|e| format!("WAV write error: {e}"))?;
        }
        writer
            .finalize()
            .map_err(|e| format!("WAV finalize error: {e}"))?;
    }
    Ok(cursor.into_inner())
}
