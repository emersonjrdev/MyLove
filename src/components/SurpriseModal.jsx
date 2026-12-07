import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import Modal from "./ui/Modal";
import Button from "./ui/Button";

export default function SurpriseModal({ isOpen, onClose, message, onNextMessage }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, index) => ({
        id: `${index}-${message}`,
        left: 6 + Math.random() * 88,
        delay: Math.random() * 0.8,
        size: 12 + Math.random() * 14,
      })),
    [message]
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Surpresa para você">
      <div className="relative overflow-hidden rounded-2xl border border-wine/10 bg-paper-2 px-6 py-10 text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={message}
            className="font-display relative z-10 text-2xl font-light italic leading-snug text-ink"
            aria-live="polite"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            “{message}”
          </motion.p>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24" aria-hidden="true">
          {isOpen &&
            hearts.map((heart) => (
              <Heart
                key={heart.id}
                className="surprise-heart opacity-60"
                fill="currentColor"
                size={heart.size}
                style={{ left: `${heart.left}%`, animationDelay: `${heart.delay}s` }}
              />
            ))}
        </div>
      </div>
      <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button variant="ghost" onClick={onClose}>
          Fechar
        </Button>
        <Button onClick={onNextMessage}>Nova mensagem</Button>
      </div>
    </Modal>
  );
}
