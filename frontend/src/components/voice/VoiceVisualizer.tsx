
interface VoiceVisualizerProps {
  levels: number[];
  active: boolean;
}

export default function VoiceVisualizer({
  levels,
  active,
}: VoiceVisualizerProps) {
  return (
    <div
      className="flex h-40 items-center justify-center gap-1 overflow-hidden px-4"
      aria-label={active ? "Live audio waveform" : "Audio inactive"}
    >
      {levels.map((level, index) => (
        <span
          key={index}
          className={`w-1.5 shrink-0 rounded-full transition-[height] duration-75 ${
            active
              ? "bg-gradient-to-b from-[#a38df7] to-[#6848df]"
              : "bg-[#c9bdf5]"
          }`}
          style={{
            height: `${active ? level : 5}px`,
          }}
        />
      ))}
    </div>
  );
}
