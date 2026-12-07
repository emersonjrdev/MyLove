import useInViewReveal from "../hooks/useInViewReveal";

// Envolve qualquer bloco para que ele apareça suavemente ao entrar na tela.
export default function Reveal({ as: Tag = "div", delay = 0, className = "", style, children, ...props }) {
  const [ref, visible] = useInViewReveal();
  return (
    <Tag
      ref={ref}
      data-visible={visible}
      className={`reveal ${className}`}
      style={{ ...style, "--reveal-delay": `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
}
