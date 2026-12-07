import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, Music2, VolumeX } from "lucide-react";
import Button from "./ui/Button";
import { dataInicioTexto } from "../data/site";
import { natal } from "../data/natal";

// Abertura em forma de carta. O toque em "abrir" também libera a música no celular.
export default function Intro({ open, onOpen }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const ease = [0.22, 1, 0.36, 1];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="intro-title"
          className="fixed inset-0 z-[70] grid place-items-center overflow-hidden bg-paper px-6"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.9, ease } }}
        >
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush/50 blur-3xl"
            aria-hidden="true"
          />
          <motion.div
            className="relative flex max-w-md flex-col items-center text-center"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? {} : { opacity: 0, y: -30, scale: 0.98 }}
            transition={{ duration: 1.1, ease }}
          >
            <motion.span
              className="mb-8 grid h-16 w-16 place-items-center rounded-full bg-wine text-paper shadow-[0_12px_30px_-10px_rgb(var(--wine)/0.8)]"
              initial={reduce ? false : { scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8, ease }}
              aria-hidden="true"
            >
              <Heart size={24} fill="currentColor" className="heartbeat" />
            </motion.span>
            <p className="eyebrow">{natal ? "Uma carta de Natal para você 🎄" : "Uma carta para você"}</p>
            <p id="intro-title" className="font-display mt-4 text-5xl font-light italic leading-none text-ink sm:text-6xl">
              Para minha pequena
            </p>
            <p className="mt-5 text-ink-soft">
              Feito com muito amor, para a nossa história
              <br />
              que começou em {dataInicioTexto}.
            </p>
            <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button onClick={() => onOpen(true)} className="px-7">
                <Music2 size={16} aria-hidden="true" />
                Abrir com música
              </Button>
              <Button variant="ghost" onClick={() => onOpen(false)} className="px-7">
                <VolumeX size={16} aria-hidden="true" />
                Abrir em silêncio
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
