
import { Mic, Square } from "lucide-react";
import type { VoiceStatus } from "../../types";

interface Props {
  status: VoiceStatus;
  onClick: () => void;
  disabled?: boolean;
}

export default function MicrophoneButton({
  status,
  onClick,
  disabled = false,
}: Props) {
  const recording = status === "listening";

  return (
    <button
      onClick={onClick}
      disabled={disabled || status === "processing" || status === "speaking"}
      aria-label={recording ? "Stop recording" : "Start recording"}
      className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-[9px] border-[#f0ecff] text-white shadow-xl transition-all duration-200 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 ${
        recording
          ? "bg-red-500"
          : "bg-gradient-to-br from-[#9278f5] to-[#6848df]"
      }`}
    >
      {recording ? <Square size={28} /> : <Mic size={34} />}
    </button>
  );
}
