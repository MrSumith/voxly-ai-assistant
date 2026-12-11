
import type { RecordingResult } from "../../types";

export function getSupportedAudioMimeType(): string | null {
  if (typeof MediaRecorder === "undefined") {
    return null;
  }

  const preferredTypes = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
  ];

  return (
    preferredTypes.find((type) =>
      MediaRecorder.isTypeSupported(type)
    ) ?? null
  );
}

export function createRecordingResult(
  blob: Blob,
  durationMs: number,
): RecordingResult {
  return {
    blob,
    mimeType: blob.type || "application/octet-stream",
    durationMs,
    sizeBytes: blob.size,
  };
}

export function formatDuration(durationMs: number): string {
  const totalSeconds = Math.floor(durationMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
