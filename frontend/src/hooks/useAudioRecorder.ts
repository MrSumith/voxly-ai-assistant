
import { useCallback, useEffect, useRef, useState } from "react";
import type { AudioRecorderState } from "../types";
import { getSupportedAudioMimeType } from "../services/audio/audioUtils";

const initialState: AudioRecorderState = {
  status: "inactive",
  durationMs: 0,
  audioBlob: null,
  error: null,
};

export function useAudioRecorder() {
  const [state, setState] = useState(initialState);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startedAtRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const releaseMicrophone = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startRecording = useCallback(async () => {
    if (recorderRef.current?.state === "recording") {
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setState({
        ...initialState,
        error: "Microphone access is not supported by this browser.",
      });
      return;
    }

    if (typeof MediaRecorder === "undefined") {
      setState({
        ...initialState,
        error: "Audio recording is not supported by this browser.",
      });
      return;
    }

    try {
      setState({
        ...initialState,
        status: "inactive",
      });

      const stream =
        await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });

      streamRef.current = stream;

      const mimeType = getSupportedAudioMimeType();

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      recorderRef.current = recorder;
      chunksRef.current = [];
      startedAtRef.current = Date.now();

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onerror = () => {
        clearTimer();
        releaseMicrophone();

        setState((previous) => ({
          ...previous,
          status: "stopped",
          error: "An error occurred while recording audio.",
        }));
      };

      recorder.onstop = () => {
        clearTimer();

        const durationMs = startedAtRef.current
          ? Date.now() - startedAtRef.current
          : 0;

        const actualMimeType =
          recorder.mimeType || mimeType || "application/octet-stream";

        const blob = new Blob(chunksRef.current, {
          type: actualMimeType,
        });

        releaseMicrophone();

        setState((previous) => ({
          ...previous,
          status: "stopped",
          durationMs,
          audioBlob: blob.size > 0 ? blob : null,
          error: blob.size > 0
            ? null
            : "No audio was captured. Please try again.",
        }));
      };

      recorder.start(250);

      setState({
        status: "recording",
        durationMs: 0,
        audioBlob: null,
        error: null,
      });

      timerRef.current = window.setInterval(() => {
        const startedAt = startedAtRef.current;

        if (startedAt !== null) {
          setState((previous) => ({
            ...previous,
            durationMs: Date.now() - startedAt,
          }));
        }
      }, 100);
    } catch (error) {
      releaseMicrophone();

      const errorName =
        error instanceof DOMException ? error.name : "";

      let message = "Unable to access the microphone.";

      if (errorName === "NotAllowedError") {
        message = "Microphone permission was denied. Please allow access.";
      } else if (errorName === "NotFoundError") {
        message = "No microphone was found on this device.";
      } else if (errorName === "NotReadableError") {
        message = "The microphone is being used by another application.";
      }

      setState({
        ...initialState,
        error: message,
      });
    }
  }, [clearTimer, releaseMicrophone]);

  const stopRecording = useCallback(() => {
    const recorder = recorderRef.current;

    if (recorder?.state === "recording") {
      recorder.stop();
    }
  }, []);

  const cancelRecording = useCallback(() => {
    const recorder = recorderRef.current;

    clearTimer();

    if (recorder && recorder.state !== "inactive") {
      recorder.ondataavailable = null;
      recorder.onstop = null;
      recorder.onerror = null;
      recorder.stop();
    }

    recorderRef.current = null;
    startedAtRef.current = null;
    chunksRef.current = [];

    releaseMicrophone();

    setState(initialState);
  }, [clearTimer, releaseMicrophone]);

  const resetRecording = useCallback(() => {
    setState(initialState);
    chunksRef.current = [];
    startedAtRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      clearTimer();

      const recorder = recorderRef.current;

      if (recorder && recorder.state !== "inactive") {
        recorder.ondataavailable = null;
        recorder.onstop = null;
        recorder.onerror = null;
        recorder.stop();
      }

      releaseMicrophone();
    };
  }, [clearTimer, releaseMicrophone]);

  return {
    ...state,
    startRecording,
    stopRecording,
    cancelRecording,
    resetRecording,
  };
}
