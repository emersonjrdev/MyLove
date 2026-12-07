import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Heart } from "lucide-react";
import PhotoCarousel from "./PhotoCarousel";
import { dataInicioTexto } from "../data/site";
import { natal } from "../data/natal";

const linkPrimario =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-wine px-6 text-sm font-semibold text-paper shadow-[0_10px_24px_-12px_rgb(var(--wine)/0.7)] transition duration-300 ease-suave hover:-translate-y-0.5 hover:bg-rose";
const linkSecundario =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-wine/25 px-6 text-sm font-semibold text-wine transition duration-300 hover:border-wine/50 hover:bg-wine/5";

function Unidade({ valor, rotulo }) {
  return (
    <div className="min-w-[4.75rem] border-l border-wine/15 pl-3 first:border-0 first:pl-0 sm:min-w-[5.75rem] sm:pl-4">
      <p className="font-display tabular text-2xl text-ink sm:text-3xl">{String(valor).padStart(2, "0")}</p>
      <p className="text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft">{rotulo}</p>
    </div>
  );
}

export default function Hero({ counter, photos, onOpenPhoto, started }) {
  const reduce = useReducedMotion();
  const anim = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: started ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 },
          transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="inicio"
      aria-labelledby="titulo-principal"
      className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-12 px-5 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-24"
    >
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-blush/45 blur-3xl lg:left-1/3"
        aria-hidden="true"
      />

      <div>
        <motion.p className="eyebrow" {...anim(0.1)}>
          {natal ? "Feliz Natal, meu amor 🎄" : "Feito com muito amor"}
        </motion.p>
        <motion.h1
          id="titulo-principal"
          className="font-display mt-4 text-[3.4rem] font-light italic leading-[0.95] text-ink sm:text-7xl lg:text-[5.5rem]"
          {...anim(0.2)}
        >
          Para <span className="block whitespace-nowrap text-wine sm:inline">minha pequena</span>
        </motion.h1>

        <motion.div className="mt-10" {...anim(0.35)}>
          <p className="flex items-center gap-2 text-sm font-medium text-ink-soft">
            <Heart size={14} className="heartbeat text-rose" fill="currentColor" aria-hidden="true" />
            Tempo juntinhos em tempo real
          </p>
          <div role="timer" aria-live="off" aria-label={`Juntos há ${counter.text}`}>
            <p className="mt-2 flex items-baseline gap-3" aria-hidden="true">
              <span className="font-display tabular text-7xl font-light leading-none text-wine sm:text-8xl">
                {counter.days}
              </span>
              <span className="font-display text-3xl italic text-ink sm:text-4xl">
                {counter.days === 1 ? "dia" : "dias"}
              </span>
            </p>
            <div className="mt-5 flex" aria-hidden="true">
              <Unidade valor={counter.hours} rotulo="horas" />
              <Unidade valor={counter.minutes} rotulo="minutos" />
              <Unidade valor={counter.seconds} rotulo="segundos" />
            </div>
          </div>
          <p className="mt-5 text-sm text-ink-soft">Desde {dataInicioTexto}</p>
        </motion.div>

        <motion.div className="mt-10 flex flex-col gap-3 sm:flex-row" {...anim(0.5)}>
          <a href="#carta" className={linkPrimario}>
            Ler a carta
            <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a href="#galeria" className={linkSecundario}>
            Ver nossas fotos
          </a>
        </motion.div>
      </div>

      <motion.div
        className="relative mx-auto w-full max-w-[26rem] lg:max-w-none"
        {...(reduce
          ? {}
          : {
              initial: { opacity: 0, y: 30, rotate: 1.5 },
              animate: started ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0 },
              transition: { duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] },
            })}
      >
        <PhotoCarousel photos={photos} onOpen={onOpenPhoto} />
      </motion.div>
    </section>
  );
}
