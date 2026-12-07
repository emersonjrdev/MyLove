import Reveal from "./Reveal";
import { autor, mensagem } from "../data/site";

export default function Letter() {
  const versos = mensagem.split("\n");
  return (
    <section id="carta" aria-labelledby="titulo-carta" className="px-5 py-24 sm:px-6 sm:py-32">
      <div className="relative mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="eyebrow">Uma carta</p>
          <h2 id="titulo-carta" className="sr-only">
            Poema para você
          </h2>
        </Reveal>
        <div className="relative mt-8 rounded-[2rem] border border-wine/10 bg-paper-2/70 px-5 py-14 text-center sm:px-16 sm:py-20">
          <span
            className="font-display pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-paper px-4 text-7xl leading-none text-rose/60"
            aria-hidden="true"
          >
            “
          </span>
          <blockquote>
            {versos.map((verso, i) => (
              <Reveal
                as="p"
                key={verso}
                delay={i * 140}
                className="font-display text-[1.35rem] font-light italic leading-snug text-ink [text-wrap:balance] sm:text-[2.1rem]"
              >
                {verso}
              </Reveal>
            ))}
          </blockquote>
          <Reveal delay={versos.length * 140 + 100} className="mt-10 flex flex-col items-center gap-3">
            <span className="h-px w-12 bg-rose/50" aria-hidden="true" />
            <p className="text-sm text-ink-soft">— {autor}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
