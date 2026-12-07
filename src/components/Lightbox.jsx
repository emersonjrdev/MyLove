import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Modal from "./ui/Modal";

export default function Lightbox({ isOpen, onClose, images, currentIndex, onPrev, onNext }) {
  const reduce = useReducedMotion();
  const startX = useRef(null);
  const image = images[currentIndex];

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onNext, onPrev]);

  // pré-carrega as vizinhas para a troca ficar instantânea
  useEffect(() => {
    if (!isOpen || images.length < 2) return;
    [currentIndex + 1, currentIndex - 1].forEach((i) => {
      const img = new Image();
      img.src = images[(i + images.length) % images.length].src;
    });
  }, [isOpen, currentIndex, images]);

  return (
    <Modal
      isOpen={isOpen && Boolean(image)}
      onClose={onClose}
      variant="full"
      title={image ? `Foto ${currentIndex + 1} de ${images.length}` : ""}
    >
      {image && (
        <div
          className="relative flex h-full w-full items-center justify-center px-2 pb-6 pt-16 sm:px-20 sm:pb-10"
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            startX.current = null;
            if (dx < -40) onNext();
            if (dx > 40) onPrev();
          }}
          style={{ touchAction: "pan-y" }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={image.id}
              src={image.src}
              alt={`Nossa foto ${currentIndex + 1}`}
              draggable={false}
              className="max-h-full max-w-full select-none rounded-xl object-contain"
              initial={{ opacity: 0, scale: reduce ? 1 : 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.3 }}
            />
          </AnimatePresence>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label="Foto anterior"
                className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20 sm:left-5"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Próxima foto"
                className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20 sm:right-5"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>
      )}
    </Modal>
  );
}
