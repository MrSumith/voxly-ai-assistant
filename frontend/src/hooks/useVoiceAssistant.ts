
import { useCallback, useState } from "react";
import type { VoiceStatus } from "../types";
import { useAudioRecorder } from "./useAudioRecorder";

export function useVoiceAssistant() {
  const recorder = useAudioRecorder();

  const [status, setStatus] = useState<VoiceStatus>("idle");

  const startListening = useCallback(async () => {
    await recorder.startRecording();

    // The recorder updates its own state asynchronously.
    // The caller can check recorder.error after this operation.
  }, [recorder.startRecording]);

  const stopListening = useCallback(() => {
    recorder.stopRecording();
    setStatus("processing");
  }, [recorder.stopRecording]);

  const reset = useCallback(() => {
    recorder.resetRecording();
    setStatus("idle");
  }, [recorder.resetRecording]);

  const cancel = useCallback(() => {
    recorder.cancelRecording();
    setStatus("idle");
  }, [recorder.cancelRecording]);

  return {
    status,
    setStatus,
    recorder,
    startListening,
    stopListening,
    reset,
    cancel,
  };
}
