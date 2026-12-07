import { useState } from "react";
import { Clapperboard, Pause, Play } from "lucide-react";
import Reveal from "./Reveal";
import Modal from "./ui/Modal";
import Button from "./ui/Button";
import { musica } from "../data/site";

const formatar = (s) => {
  if (!Number.isFinite(s) || s <= 0) return "0:00";
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

export default function MusicSection({ music }) {
  const [clipeAberto, setClipeAberto] = useState(false);
  const { current } = music.time;
  const duration = music.time.duration || musica.duracao;
  const progresso = duration ? current / duration : 0;

  const abrirClipe = () => {
    music.pause();
    setClipeAberto(true);
  };

  return (
    <section id="musica" aria-labelledby="titulo-musica" className="px-5 py-20 sm:px-6 sm:py-28">
      <Reveal className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="photo-frame relative aspect-square overflow-hidden rounded-[2rem]">
            <img
              src={musica.capa}
              alt="Nós dois juntos"
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover transition-transform duration-[2000ms] ease-suave ${music.playing ? "scale-105" : "scale-100"}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-wine/40 to-transparent" />
          </div>
          <button
            type="button"
            onClick={music.toggle}
            aria-label={music.playing ? "Pausar a nossa música" : "Tocar a nossa música"}
            className="absolute -bottom-6 right-6 grid h-16 w-16 place-items-center rounded-full bg-wine text-paper shadow-[0_14px_30px_-10px_rgb(var(--wine)/0.8)] transition duration-300 ease-suave hover:scale-105 hover:bg-rose active:scale-95"
          >
            {music.playing ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
        </div>

        <div className="text-center md:text-left">
          <p className="eyebrow">Nossa música especial</p>
          <h2 id="titulo-musica" className="font-display mt-3 text-5xl font-light italic text-ink sm:text-6xl">
            {musica.titulo}
          </h2>
          <p className="mt-4 text-ink-soft">Para você, com todo o meu amor.</p>

          <div className="mt-8">
            <label htmlFor="progresso-musica" className="sr-only">
              Posição da música
            </label>
            <input
              id="progresso-musica"
              type="range"
              min={0}
              max={1000}
              value={Math.round(progresso * 1000)}
              onChange={(e) => music.seek(Number(e.target.value) / 1000)}
              aria-valuetext={`${formatar(current)} de ${formatar(duration)}`}
              className="h-11 w-full cursor-pointer accent-[rgb(var(--wine))]"
            />
            <div className="tabular -mt-2 flex justify-between text-xs text-ink-soft">
              <span>{formatar(current)}</span>
              <span>{formatar(duration)}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <span
              className={`inline-flex items-center gap-2 rounded-full bg-wine/[0.07] px-4 py-2 text-xs font-medium text-wine ${music.playing ? "" : "eq-paused"}`}
            >
              <span className="flex h-3.5 items-end gap-[3px]" aria-hidden="true">
                <span className="eq-bar" />
                <span className="eq-bar" />
                <span className="eq-bar" />
              </span>
              {music.playing ? "Tocando nossa história" : "Nossa história em pausa"}
            </span>
            <Button variant="ghost" onClick={abrirClipe}>
              <Clapperboard size={16} aria-hidden="true" />
              Assistir ao clipe
            </Button>
          </div>
        </div>
      </Reveal>

      <Modal isOpen={clipeAberto} onClose={() => setClipeAberto(false)} title={`Clipe de ${musica.titulo}`} variant="full">
        <div className="flex h-full items-center justify-center p-3 pt-16 sm:p-10 sm:pt-20">
          <video
            src={musica.clipe}
            controls
            autoPlay
            playsInline
            className="max-h-full w-full max-w-5xl rounded-2xl bg-black"
          >
            Seu navegador não suporta vídeo.
          </video>
        </div>
      </Modal>
    </section>
  );
}
