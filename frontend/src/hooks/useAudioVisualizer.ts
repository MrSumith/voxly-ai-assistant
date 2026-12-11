
import { useEffect, useState } from "react";

export function useAudioVisualizer(stream: MediaStream | null) {
  const [levels, setLevels] = useState<number[]>(
    Array(40).fill(5),
  );

  useEffect(() => {
    if (!stream) {
      setLevels(Array(40).fill(5));
      return;
    }

    let audioContext: AudioContext | null = null;
    let animationFrame = 0;

    try {
      audioContext = new AudioContext();

      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.75;

      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);

      const update = () => {
        analyser.getByteFrequencyData(data);

        const nextLevels = Array.from(
          { length: 40 },
          (_, index) => {
            const sampleIndex = Math.floor(
              index * data.length / 40,
            );

            return Math.max(
              5,
              Math.min(70, data[sampleIndex] * 0.3),
            );
          },
        );

        setLevels(nextLevels);
        animationFrame = requestAnimationFrame(update);
      };

      update();
    } catch {
      setLevels(Array(40).fill(5));
    }

    return () => {
      cancelAnimationFrame(animationFrame);

      if (audioContext && audioContext.state !== "closed") {
        void audioContext.close();
      }
    };
  }, [stream]);

  return levels;
}
