import {
  ALL_FORMATS,
  BlobSource,
  BufferTarget,
  Conversion,
  Input,
  Mp4InputFormat,
  Mp4OutputFormat,
  Output,
  QUALITY_HIGH,
  WebMInputFormat,
} from "mediabunny";

const uploadLimit = 500 * 1024 * 1024;

export async function prepareWebVideo(
  file: File,
  browserDuration: number,
  optimize: boolean,
  onProgress?: (percent: number, message: string) => void,
) {
  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
  try {
    const [format, video, audioTracks] = await Promise.all([
      input.getFormat(),
      input.getPrimaryVideoTrack(),
      input.getAudioTracks(),
    ]);
    if (!video) throw new Error("This file has no video track.");
    const [width, height, codec, audioCodecs, duration] = await Promise.all([
      video.getDisplayWidth(),
      video.getDisplayHeight(),
      video.getCodec(),
      Promise.all(audioTracks.map((track) => track.getCodec())),
      browserDuration > 0 ? browserDuration : input.computeDuration(),
    ]);
    if (!Number.isFinite(duration) || duration <= 0)
      throw new Error("Could not read the video duration.");

    const webm = format instanceof WebMInputFormat;
    const compatible =
      browserDuration > 0 &&
      ((format instanceof Mp4InputFormat &&
        codec === "avc" &&
        audioCodecs.every((value) => value === "aac")) ||
        (webm &&
          (codec === "vp8" || codec === "vp9" || codec === "av1") &&
          audioCodecs.every((value) => value === "opus" || value === "vorbis")));
    const mime = webm ? "video/webm" : "video/mp4";
    const original = {
      blob: file.type.split(";", 1)[0] === mime ? file : file.slice(0, file.size, mime),
      extension: webm ? ".webm" : ".mp4",
      width,
      height,
      duration,
    };
    const bitrateBudget = Math.max(12 * 1024 * 1024, duration * 1_500_000);
    if (compatible && file.size <= uploadLimit && (!optimize || file.size <= bitrateBudget))
      return original;

    try {
      onProgress?.(8, "Preparing high-quality MP4...");
      const scale = Math.min(1, 1920 / Math.max(width, height), 1080 / Math.min(width, height));
      const size = {
        width: Math.max(2, Math.round((width * scale) / 2) * 2),
        height: Math.max(2, Math.round((height * scale) / 2) * 2),
      };
      const target = new BufferTarget();
      const output = new Output({
        target,
        format: new Mp4OutputFormat({ fastStart: "in-memory" }),
      });
      const conversion = await Conversion.init({
        input,
        output,
        video: {
          ...size,
          fit: "contain",
          codec: "avc",
          quality: QUALITY_HIGH,
          keyFrameInterval: 2,
        },
        audio: { codec: "aac", bitrate: 192_000 },
        showWarnings: false,
      });
      if (
        !conversion.isValid ||
        !conversion.utilizedTracks.includes(video) ||
        audioTracks.some((track) => !conversion.utilizedTracks.includes(track))
      ) {
        throw new Error("This browser cannot convert every video and audio track.");
      }
      conversion.onProgress = (progress) =>
        onProgress?.(8 + Math.round(progress * 84), "Encoding high-quality MP4...");
      await conversion.execute();
      if (!target.buffer?.byteLength || target.buffer.byteLength > uploadLimit)
        throw new Error("The converted video exceeds the 500 MB upload limit.");
      if (compatible && file.size <= uploadLimit && target.buffer.byteLength >= file.size)
        return original;

      const blob = new Blob([target.buffer], { type: "video/mp4" });
      const check = new Input({ source: new BlobSource(blob), formats: ALL_FORMATS });
      try {
        const [outputVideo, outputAudio, outputDuration] = await Promise.all([
          check.getPrimaryVideoTrack(),
          check.getAudioTracks(),
          check.getDurationFromMetadata(),
        ]);
        if (
          !outputVideo ||
          outputAudio.length !== audioTracks.length ||
          !outputDuration ||
          Math.abs(outputDuration - duration) > Math.max(0.35, duration * 0.005)
        ) {
          throw new Error("The converted file has incomplete playback metadata or tracks.");
        }
        return { blob, extension: ".mp4", ...size, duration: outputDuration };
      } finally {
        check.dispose();
      }
    } catch (error) {
      if (compatible && file.size <= uploadLimit) {
        onProgress?.(95, "Using the original video to preserve quality.");
        return original;
      }
      throw new Error(
        "Could not prepare a seekable video in this browser. Export an H.264 MP4 with AAC audio under 500 MB and try again.",
        { cause: error },
      );
    }
  } finally {
    input.dispose();
  }
}
