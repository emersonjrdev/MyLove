import Reveal from "./Reveal";
import SectionTitle from "./ui/SectionTitle";
import { motivos } from "../data/site";

export default function Reasons() {
  return (
    <section id="motivos" aria-labelledby="titulo-motivos" className="px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionTitle id="titulo-motivos" eyebrow="Motivos" title="Te amo porque..." />
        <ol className="grid gap-x-12 sm:grid-cols-2">
          {motivos.map((item, index) => (
            <Reveal
              as="li"
              key={item}
              delay={(index % 2) * 120}
              className={`group flex items-baseline gap-5 border-t border-wine/10 py-6 sm:py-8 ${
                index === motivos.length - 1 && motivos.length % 2 === 1 ? "sm:col-span-2 sm:mx-auto sm:max-w-[calc(50%-1.5rem)] sm:w-full" : ""
              }`}
            >
              <span className="font-display tabular w-10 shrink-0 text-3xl font-light italic text-rose transition-transform duration-500 ease-suave group-hover:-translate-y-1 sm:text-4xl">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-lg leading-relaxed text-ink sm:text-xl">{item}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
