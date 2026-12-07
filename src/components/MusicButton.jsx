import { Pause, Play } from "lucide-react";
import { musica } from "../data/site";

export default function MusicButton({ music, compact = false }) {
  const label = music.playing ? `Pausar a música ${musica.titulo}` : `Tocar a música ${musica.titulo}`;
  return (
    <button
      type="button"
      onClick={music.toggle}
      aria-label={label}
      aria-pressed={music.playing}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full text-sm font-medium text-wine transition hover:bg-wine/[0.08] ${compact ? "px-3" : "px-4"}`}
    >
      <span className={`flex h-4 items-end gap-[3px] ${music.playing ? "" : "eq-paused"}`} aria-hidden="true">
        <span className="eq-bar" />
        <span className="eq-bar" />
        <span className="eq-bar" />
      </span>
      <span className={compact ? "hidden sm:inline" : ""}>{musica.titulo}</span>
      {music.playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
    </button>
  );
}
