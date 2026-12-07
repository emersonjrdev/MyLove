import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";

// Carrossel do topo: troca a cada 5 s, pausa ao interagir, aceita arrastar no celular.
export default function PhotoCarousel({ photos, onOpen }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const startX = useRef(null);
  const total = photos.length;
  const current = photos[index % total];

  useEffect(() => {
    if (index >= total) setIndex(0);
  }, [index, total]);

  useEffect(() => {
    if (total <= 1 || paused || reduce) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % total), 5000);
    return () => clearInterval(timer);
  }, [total, paused, reduce]);

  const go = (delta) => setIndex((i) => (i + delta + total) % total);

  if (!current) return null;

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Nossas fotos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative">
      <div
        className="absolute -inset-2.5 rotate-[2.5deg] rounded-[2.3rem] border border-wine/10 bg-paper-2 sm:-inset-3.5"
        aria-hidden="true"
      />
      <div
        className="photo-frame relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-paper-2"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) {
            setPaused(true);
            go(dx < 0 ? 1 : -1);
          }
        }}
        style={{ touchAction: "pan-y" }}
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={current.id}
            src={current.src}
            alt={`Nossa foto ${(index % total) + 1} de ${total}`}
            className="absolute inset-0 h-full w-full select-none object-cover"
            draggable={false}
            fetchpriority={index === 0 ? "high" : "auto"}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.2 : 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
          <p className="font-display text-xl italic sm:text-2xl">Eu te amo, meu amor ❤️</p>
          <p className="mt-1 text-sm text-white/85">A cada segundo com você, tudo vale a pena.</p>
        </div>
        <button
          type="button"
          onClick={() => onOpen(index % total)}
          aria-label="Ver esta foto em tela cheia"
          className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-black/30 text-white backdrop-blur transition hover:bg-black/50"
        >
          <Expand size={17} />
        </button>
      </div>
      </div>

      {total > 1 && (
        <div className="mt-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1" aria-hidden={total > 8}>
            {total <= 8 ? (
              photos.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    setIndex(i);
                  }}
                  aria-label={`Ir para a foto ${i + 1}`}
                  aria-current={i === index % total}
                  className="grid h-11 w-6 place-items-center"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-500 ${i === index % total ? "w-6 bg-wine" : "w-1.5 bg-wine/25"}`}
                  />
                </button>
              ))
            ) : (
              <span className="tabular text-sm text-ink-soft">
                {(index % total) + 1} / {total}
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setPaused(true);
                go(-1);
              }}
              aria-label="Foto anterior"
              className="grid h-11 w-11 place-items-center rounded-full border border-wine/20 text-wine transition hover:bg-wine/[0.06]"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => {
                setPaused(true);
                go(1);
              }}
              aria-label="Próxima foto"
              className="grid h-11 w-11 place-items-center rounded-full border border-wine/20 text-wine transition hover:bg-wine/[0.06]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
