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
  WebMOutputFormat,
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

/** Only newly imported Vault videos use paired playback files. */
export async function prepareVaultVideo(
  file: File,
  browserDuration: number,
  onProgress?: (percent: number, message: string) => void,
) {
  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
  try {
    const video = await input.getPrimaryVideoTrack();
    if (!video) throw new Error("This file has no video track.");
    const [width, height, audio, duration] = await Promise.all([
      video.getDisplayWidth(),
      video.getDisplayHeight(),
      input.getAudioTracks(),
      browserDuration > 0 ? browserDuration : input.computeDuration(),
    ]);
    if (!Number.isFinite(duration) || duration <= 0) throw new Error("Cannot read video length.");

    // Decimal MB. Only an oversized source may be re-encoded for HQ.
    const hqLimit = Math.floor(duration * 1_000_000);
    const keepOriginal = file.size <= hqLimit;
    if (keepOriginal && file.size > uploadLimit) {
      throw new Error(
        "The original HQ file exceeds the 500 MB upload limit. Choose a shorter clip.",
      );
    }

    const encode = async (web: boolean, limit: number) => {
      const label = web ? "WebM" : "HQ MP4";
      const audioRate = web ? 96_000 : 192_000;
      // Leave room for audio, container overhead and variable bitrate overshoot.
      let rate = Math.min(
        web ? 3_200_000 : 8_000_000,
        ((limit * 8) / duration) * (web ? 0.88 : 0.98) - audio.length * audioRate,
      );
      for (let attempt = 0; attempt < 4; attempt++) {
        const shortEdge = web ? [720, 540, 360, 240][attempt] : 1080;
        const scale = Math.min(
          1,
          shortEdge / Math.min(width, height),
          (shortEdge * 16) / 9 / Math.max(width, height),
        );
        const size = {
          width: Math.max(2, Math.round((width * scale) / 2) * 2),
          height: Math.max(2, Math.round((height * scale) / 2) * 2),
        };
        const target = new BufferTarget();
        const output = new Output({
          target,
          format: web ? new WebMOutputFormat() : new Mp4OutputFormat({ fastStart: "in-memory" }),
        });
        const conversion = await Conversion.init({
          input,
          output,
          tracks: "all",
          video: {
            ...size,
            fit: "contain",
            codec: web ? "vp9" : "avc",
            bitrate: Math.max(32000, Math.floor(rate)),
            forceTranscode: true,
            keyFrameInterval: 2,
          },
          audio: {
            codec: web ? "opus" : "aac",
            bitrate: web ? [audioRate, 80000, 64000, 48000][attempt] : audioRate,
            forceTranscode: true,
          },
          showWarnings: false,
        });
        if (
          !conversion.isValid ||
          !conversion.utilizedTracks.includes(video) ||
          audio.some((track) => !conversion.utilizedTracks.includes(track))
        ) {
          throw new Error(
            "Cannot encode " + label + " with all audio tracks. Try desktop Chrome or Edge.",
          );
        }
        conversion.onProgress = (p) =>
          onProgress?.(
            keepOriginal ? 6 + Math.round(p * 87) : (web ? 50 : 6) + Math.round(p * 43),
            (attempt ? "Resizing " : "Encoding ") + label + "...",
          );
        await conversion.execute();
        const buffer = target.buffer;
        if (!buffer?.byteLength) throw new Error("Empty " + label + " output.");
        const bytes = buffer.byteLength;
        if (bytes > limit) {
          rate *= Math.min(0.8, (0.9 * limit) / bytes);
          continue;
        }
        const blob = new Blob([buffer], { type: web ? "video/webm" : "video/mp4" });
        const check = new Input({ source: new BlobSource(blob), formats: ALL_FORMATS });
        try {
          const [track, tracks, length] = await Promise.all([
            check.getPrimaryVideoTrack(),
            check.getAudioTracks(),
            check.computeDuration(),
          ]);
          if (
            !track ||
            tracks.length !== audio.length ||
            !length ||
            Math.abs(length - duration) > Math.max(0.35, duration * 0.005)
          ) {
            throw new Error("Incomplete " + label + " output. Try another source video.");
          }
          return { ...size, blob };
        } finally {
          check.dispose();
        }
      }
      throw new Error("Could not meet the " + label + " size limit. No video was uploaded.");
    };

    let hqBlob: Blob;
    if (keepOriginal) {
      const { mimeType } = await input.getFormat();
      if (!["video/mp4", "video/webm", "video/quicktime"].includes(mimeType)) {
        throw new Error("Use MP4, MOV or WebM to keep the original HQ file unchanged.");
      }
      // Correct missing or inaccurate browser MIME metadata without changing any bytes.
      hqBlob = file.type === mimeType ? file : file.slice(0, file.size, mimeType);
      onProgress?.(6, "Keeping the original HQ video...");
    } else {
      hqBlob = (await encode(false, Math.min(uploadLimit, hqLimit))).blob;
    }
    const web = await encode(true, Math.floor((hqBlob.size - 1) / 2));
    return { ...web, hqBlob, duration, extension: ".webm" };
  } finally {
    input.dispose();
  }
}
