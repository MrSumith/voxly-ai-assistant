
import type { VoiceStatus } from "../../types";

interface VoiceStatusIndicatorProps {
  status: VoiceStatus;
}

const statusConfig = {
  idle: {
    label: "Ready",
    color: "bg-[#39b9a5]",
    background: "bg-[#effaf7]",
    text: "text-[#299e8a]",
  },
  listening: {
    label: "Listening",
    color: "bg-red-500",
    background: "bg-red-50",
    text: "text-red-600",
  },
  processing: {
    label: "Processing",
    color: "bg-amber-500",
    background: "bg-amber-50",
    text: "text-amber-600",
  },
  speaking: {
    label: "Speaking",
    color: "bg-[#7655e8]",
    background: "bg-[#f0ecff]",
    text: "text-[#7655e8]",
  },
};

export default function VoiceStatusIndicator({
  status,
}: VoiceStatusIndicatorProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${config.background} ${config.text}`}
    >
      <span className={`h-2 w-2 rounded-full ${config.color}`} />
      {config.label}
    </span>
  );
}
