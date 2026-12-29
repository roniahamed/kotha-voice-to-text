// Joins numbered JPEG frames and a WAV into an MP4: swift join.swift frames/ mix.wav out.mp4 count fps
import AVFoundation
import AppKit
let a = CommandLine.arguments, count = Int(a[4])!, fps = Int32(a[5])!, W = 1920, H = 1080
let temp = URL(fileURLWithPath: a[3] + ".silent.mp4"), out = URL(fileURLWithPath: a[3])
try? FileManager.default.removeItem(at: temp); try? FileManager.default.removeItem(at: out)
let writer = try AVAssetWriter(outputURL: temp, fileType: .mp4)
let input = AVAssetWriterInput(mediaType: .video, outputSettings: [AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: W, AVVideoHeightKey: H,
  AVVideoColorPropertiesKey: [AVVideoColorPrimariesKey: AVVideoColorPrimaries_ITU_R_709_2, AVVideoTransferFunctionKey: AVVideoTransferFunction_ITU_R_709_2, AVVideoYCbCrMatrixKey: AVVideoYCbCrMatrix_ITU_R_709_2],
  AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: 4_500_000, AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel, AVVideoMaxKeyFrameIntervalKey: 60]])
let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA, kCVPixelBufferWidthKey as String: W, kCVPixelBufferHeightKey as String: H])
writer.add(input); writer.startWriting(); writer.startSession(atSourceTime: .zero)
let space = CGColorSpace(name: CGColorSpace.sRGB)!
for i in 0..<count {
  try autoreleasepool {
    while !input.isReadyForMoreMediaData { usleep(2000) }
    let data = try Data(contentsOf: URL(fileURLWithPath: a[1] + String(format: "%05d.jpg", i)))
    let image = NSBitmapImageRep(data: data)!.cgImage!
    var buffer: CVPixelBuffer?; CVPixelBufferPoolCreatePixelBuffer(nil, adaptor.pixelBufferPool!, &buffer)
    CVPixelBufferLockBaseAddress(buffer!, [])
    let context = CGContext(data: CVPixelBufferGetBaseAddress(buffer!), width: W, height: H, bitsPerComponent: 8, bytesPerRow: CVPixelBufferGetBytesPerRow(buffer!), space: space, bitmapInfo: CGImageAlphaInfo.premultipliedFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue)!
    context.draw(image, in: CGRect(x: 0, y: 0, width: W, height: H)); CVPixelBufferUnlockBaseAddress(buffer!, [])
    adaptor.append(buffer!, withPresentationTime: CMTime(value: CMTimeValue(i), timescale: fps))
  }
}
input.markAsFinished(); await writer.finishWriting()
guard writer.status == .completed else { fatalError("\(String(describing: writer.error))") }
// The picture is copied as it is; only the sound is compressed, so it goes through its own file first.
let m4a = URL(fileURLWithPath: a[3] + ".m4a"); try? FileManager.default.removeItem(at: m4a)
let p = Process(); p.executableURL = URL(fileURLWithPath: "/usr/bin/afconvert"); p.arguments = ["-f", "m4af", "-d", "aac", "-b", "160000", a[2], m4a.path]; try p.run(); p.waitUntilExit()
let mix = AVMutableComposition(), film = AVURLAsset(url: temp), sound = AVURLAsset(url: m4a), long = try await film.load(.duration)
for (asset, kind) in [(film, AVMediaType.video), (sound, .audio)] {
  let track = mix.addMutableTrack(withMediaType: kind, preferredTrackID: kCMPersistentTrackID_Invalid)!
  try track.insertTimeRange(CMTimeRange(start: .zero, duration: min(long, try await asset.load(.duration))), of: try await asset.loadTracks(withMediaType: kind)[0], at: .zero)
}
let export = AVAssetExportSession(asset: mix, presetName: AVAssetExportPresetPassthrough)!
export.shouldOptimizeForNetworkUse = true
try await export.export(to: out, as: .mp4)
try? FileManager.default.removeItem(at: temp); try? FileManager.default.removeItem(at: m4a)
print("made", out.path)
