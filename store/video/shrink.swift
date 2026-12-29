// Makes the small copy for the website. Run: swift shrink.swift in.mp4 out.mp4 <megabytes>
import AVFoundation
let a = CommandLine.arguments, asset = AVURLAsset(url: URL(fileURLWithPath: a[1])), out = URL(fileURLWithPath: a[2])
try? FileManager.default.removeItem(at: out)
let seconds = try await asset.load(.duration).seconds, sound = 96_000.0
let rate = Int(Double(a[3])! * 8_000_000 * 0.96 / seconds - sound)
let video = try await asset.loadTracks(withMediaType: .video)[0], audio = try await asset.loadTracks(withMediaType: .audio)[0]
let reader = try AVAssetReader(asset: asset), writer = try AVAssetWriter(outputURL: out, fileType: .mp4)
writer.shouldOptimizeForNetworkUse = true
let size = try await video.load(.naturalSize)
let vo = AVAssetReaderTrackOutput(track: video, outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange])
let ao = AVAssetReaderTrackOutput(track: audio, outputSettings: nil)
let vi = AVAssetWriterInput(mediaType: .video, outputSettings: [AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: size.width, AVVideoHeightKey: size.height,
  AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: rate, AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel, AVVideoMaxKeyFrameIntervalKey: 150, AVVideoAllowFrameReorderingKey: true]])
let ai = AVAssetWriterInput(mediaType: .audio, outputSettings: nil, sourceFormatHint: try await audio.load(.formatDescriptions)[0])
reader.add(vo); reader.add(ao); writer.add(vi); writer.add(ai)
reader.startReading(); writer.startWriting(); writer.startSession(atSourceTime: .zero)
let group = DispatchGroup()
for (o, i) in [(vo, vi), (ao, ai)] {
  group.enter()
  i.requestMediaDataWhenReady(on: DispatchQueue(label: "copy")) {
    while i.isReadyForMoreMediaData {
      guard let s = o.copyNextSampleBuffer() else { i.markAsFinished(); group.leave(); return }
      i.append(s)
    }
  }
}
await withCheckedContinuation { c in group.notify(queue: .global()) { c.resume() } }
await writer.finishWriting()
guard writer.status == .completed else { print(writer.error ?? "failed"); exit(1) }
print("made \(a[2]) at \(rate / 1000) kbit/s")
