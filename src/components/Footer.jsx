import { ArrowUp, Heart } from "lucide-react";
import Reveal from "./Reveal";
import { natal } from "../data/natal";

export default function Footer({ days }) {
  return (
    <footer className="px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-24 sm:px-6 sm:pt-32">
      <Reveal className="mx-auto max-w-3xl text-center">
        <Heart size={22} className="heartbeat mx-auto text-rose" fill="currentColor" aria-hidden="true" />
        <p className="font-display mt-6 text-4xl font-light italic leading-tight text-ink sm:text-5xl">
          Obrigado por existir na minha vida.
        </p>
        <p className="mt-4 text-ink-soft">Cada dia ao seu lado é um presente. ❤️</p>
        <p className="mt-2 text-sm text-ink-soft">
          Continuamos contando: <span className="tabular font-semibold text-wine">{days}</span> dias de pura felicidade.
        </p>
      </Reveal>
      <div className="mx-auto mt-20 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-wine/10 pt-6 text-xs text-ink-soft sm:flex-row">
        <p>{natal ? "Feliz Natal e um ano novo cheio de nós dois 🎄❤️" : "Feito com muito amor ❤️"}</p>
        <a href="#inicio" className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 transition hover:text-wine">
          Voltar ao início
          <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
