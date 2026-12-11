
import { useCallback, useState } from "react";
import type { VoiceStatus } from "../types";

export function useVoiceAssistant() {
  const [status, setStatus] = useState<VoiceStatus>("idle");

  const startListening = useCallback(() => {
    setStatus("listening");
  }, []);

  const startProcessing = useCallback(() => {
    setStatus("processing");
  }, []);

  const startSpeaking = useCallback(() => {
    setStatus("speaking");
  }, []);

  const stop = useCallback(() => {
    setStatus("idle");
  }, []);

  return {
    status,
    startListening,
    startProcessing,
    startSpeaking,
    stop,
  };
}
