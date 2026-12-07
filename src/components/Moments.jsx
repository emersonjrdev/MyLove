import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Gift, Heart, Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import SectionTitle from "./ui/SectionTitle";
import SurpriseModal from "./SurpriseModal";
import romanticMessages from "../data/messages";

const KEY = "meu-amor:curtida";

function Acao({ icon: Icon, titulo, texto, onClick, ativo, children, ...props }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex h-full w-full flex-col items-start overflow-hidden rounded-[1.75rem] border p-6 text-left transition duration-500 ease-suave hover:-translate-y-1 sm:p-7 ${
        ativo ? "border-rose/40 bg-rose/[0.08]" : "border-wine/10 bg-paper-2/60 hover:border-wine/25"
      }`}
      {...props}
    >
      <span className="mb-6 grid h-12 w-12 place-items-center rounded-full bg-wine/[0.08] text-wine transition duration-500 group-hover:bg-wine group-hover:text-paper">
        <Icon size={20} fill={ativo ? "currentColor" : "none"} aria-hidden="true" />
      </span>
      <span className="font-display text-2xl italic text-ink">{titulo}</span>
      <span className="mt-1 text-sm text-ink-soft">{texto}</span>
      {children}
    </button>
  );
}

export default function Moments() {
  const reduce = useReducedMotion();
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [burst, setBurst] = useState([]);
  const [liked, setLiked] = useState(() => {
    try {
      return localStorage.getItem(KEY) === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, liked ? "1" : "0");
    } catch {
      /* ok */
    }
  }, [liked]);

  const momentoEspecial = () => {
    if (reduce) return;
    const pieces = Array.from({ length: 16 }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.3;
      const dist = 70 + Math.random() * 70;
      return {
        id: `${Date.now()}-${i}`,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 30,
        size: 10 + Math.random() * 10,
        rotate: Math.random() * 60 - 30,
      };
    });
    setBurst(pieces);
    setTimeout(() => setBurst([]), 1400);
  };

  return (
    <section id="carinho" aria-labelledby="titulo-carinho" className="px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionTitle id="titulo-carinho" eyebrow="Surpresas" title="Um carinho pra você" />
        <div className="grid gap-4 sm:grid-cols-3">
          <Reveal className="h-full">
            <Acao
              icon={Gift}
              titulo="Botão surpresa"
              texto="Uma mensagem escondida, só para você."
              onClick={() => setSurpriseOpen(true)}
              aria-haspopup="dialog"
            />
          </Reveal>
          <Reveal delay={100} className="h-full">
            <Acao
              icon={Heart}
              titulo={liked ? "Curtido ❤️" : "Curtir"}
              texto={liked ? "Seu carinho ficou guardado aqui." : "Clique para deixar seu carinho."}
              ativo={liked}
              aria-pressed={liked}
              onClick={() => setLiked((v) => !v)}
            />
          </Reveal>
          <Reveal delay={200} className="h-full">
            <div className="relative h-full">
              <Acao
                icon={Sparkles}
                titulo="Momento especial"
                texto="Toque e veja o que acontece."
                onClick={momentoEspecial}
              />
              <div className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden="true">
                <AnimatePresence>
                  {burst.map((p) => (
                    <motion.span
                      key={p.id}
                      className="absolute text-rose"
                      initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                      animate={{ x: p.x, y: p.y, scale: 1, opacity: 0, rotate: p.rotate }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Heart size={p.size} fill="currentColor" />
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <SurpriseModal
        isOpen={surpriseOpen}
        onClose={() => setSurpriseOpen(false)}
        message={romanticMessages[messageIndex]}
        onNextMessage={() => setMessageIndex((i) => (i + 1) % romanticMessages.length)}
      />
    </section>
  );
}
