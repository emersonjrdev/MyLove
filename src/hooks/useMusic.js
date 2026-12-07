import { useCallback, useEffect, useRef, useState } from "react";

// Controla a música de fundo com um único <audio>, criado só quando necessário
// (assim o arquivo não pesa no carregamento inicial).
export default function useMusic(src) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState({ current: 0, duration: 0 });

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(src);
      audio.loop = true;
      audio.preload = "auto";
      audio.addEventListener("play", () => setPlaying(true));
      audio.addEventListener("pause", () => setPlaying(false));
      audio.addEventListener("timeupdate", () =>
        setTime({ current: audio.currentTime, duration: audio.duration || 0 })
      );
      audio.addEventListener("loadedmetadata", () =>
        setTime({ current: audio.currentTime, duration: audio.duration || 0 })
      );
      audioRef.current = audio;
    }
    return audioRef.current;
  }, [src]);

  const play = useCallback(() => getAudio().play().catch(() => setPlaying(false)), [getAudio]);
  const pause = useCallback(() => audioRef.current?.pause(), []);
  const toggle = useCallback(() => (audioRef.current && !audioRef.current.paused ? pause() : play()), [pause, play]);
  const seek = useCallback((ratio) => {
    const audio = getAudio();
    if (audio.duration) audio.currentTime = ratio * audio.duration;
  }, [getAudio]);

  useEffect(() => () => audioRef.current?.pause(), []);

  return { playing, play, pause, toggle, seek, time };
}
