import Reveal from "../Reveal";

export default function SectionTitle({ eyebrow, title, subtitle, id, align = "center" }) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";
  return (
    <Reveal className={`mb-10 max-w-2xl sm:mb-14 ${alignment}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 id={id} className="font-display text-[2.1rem] font-light italic leading-[1.1] text-ink sm:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-[0.95rem] text-ink-soft sm:text-base">{subtitle}</p>}
    </Reveal>
  );
}
