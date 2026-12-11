
import { useEffect, useRef, useState } from "react";
import { Pause, Play, Trash2 } from "lucide-react";
import { formatDuration } from "../../services/audio/audioUtils";

interface Props {
  audioBlob: Blob;
  durationMs: number;
  onDiscard: () => void;
}

export default function AudioPlayback({
  audioBlob,
  durationMs,
  onDiscard,
}: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlRef = useRef<string | null>(null);

  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const url = URL.createObjectURL(audioBlob);
    urlRef.current = url;

    return () => {
      if (urlRef.current) {
        URL.revokeObjectURL(urlRef.current);
      }
    };
  }, [audioBlob]);

  const togglePlayback = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[#eeebf5] bg-white p-4">
      <audio
        ref={audioRef}
        src={urlRef.current ?? undefined}
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />

      <button
        onClick={togglePlayback}
        className="rounded-full bg-[#f0ecff] p-3 text-[#7655e8]"
        aria-label={playing ? "Pause recording" : "Play recording"}
      >
        {playing ? <Pause size={19} /> : <Play size={19} />}
      </button>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[#39364d]">
          Your recording
        </p>
        <p className="text-xs text-[#89869b]">
          {formatDuration(durationMs)}
        </p>
      </div>

      <button
        onClick={onDiscard}
        aria-label="Discard recording"
        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
