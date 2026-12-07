import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

function getFocusable(root) {
  if (!root) return [];
  return Array.from(
    root.querySelectorAll(
      'button, [href], input, select, textarea, video[controls], [tabindex]:not([tabindex="-1"])'
    )
  ).filter((node) => !node.hasAttribute("disabled") && node.offsetParent !== null);
}

/**
 * Janela acessível: prende o foco, fecha com Esc/clique fora e devolve o foco ao sair.
 * variant "panel" = cartão central (vira folha inferior no celular); "full" = tela cheia escura.
 */
export default function Modal({ isOpen, onClose, title, hideTitle = false, variant = "panel", children }) {
  const panelRef = useRef(null);
  const reduce = useReducedMotion();
  const titleId = useRef(`modal-${Math.random().toString(36).slice(2, 8)}`).current;

  useEffect(() => {
    if (!isOpen) return undefined;

    const previous = document.activeElement;
    const timer = setTimeout(() => {
      const nodes = getFocusable(panelRef.current);
      (nodes[0] || panelRef.current)?.focus();
    }, 30);

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const nodes = getFocusable(panelRef.current);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbar}px`;

    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [isOpen, onClose]);

  const full = variant === "full";

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={`fixed inset-0 z-[60] flex ${full ? "items-center justify-center bg-[#0b0507]" : "items-end justify-center bg-ink/45 backdrop-blur-[2px] sm:items-center sm:p-6"}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className={
              full
                ? "relative flex h-full w-full flex-col text-white outline-none"
                : "relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-[1.75rem] bg-paper px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 text-ink shadow-2xl outline-none sm:rounded-[1.75rem] sm:p-8"
            }
            initial={reduce ? false : full ? { scale: 0.98 } : { y: 40, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : full ? { scale: 0.98, opacity: 0 } : { y: 40, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {!full && <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-wine/15 sm:hidden" aria-hidden="true" />}
            <div className={`flex items-center justify-between gap-4 ${full ? "absolute inset-x-0 top-0 z-10 p-3 sm:p-5" : "mb-5"}`}>
              <h2
                id={titleId}
                className={
                  hideTitle
                    ? "sr-only"
                    : full
                      ? "text-sm font-medium tabular text-white/80"
                      : "font-display text-2xl italic text-ink"
                }
              >
                {title}
              </h2>
              <button
                type="button"
                aria-label="Fechar"
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition ${full ? "bg-white/10 text-white hover:bg-white/20" : "text-ink-soft hover:bg-wine/[0.08]"}`}
                onClick={onClose}
              >
                <X size={20} />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
