import Reveal from "./Reveal";
import SectionTitle from "./ui/SectionTitle";

export default function Timeline({ items }) {
  return (
    <section id="historia" aria-labelledby="titulo-historia" className="px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionTitle id="titulo-historia" eyebrow="Nossa história" title="Linha do tempo" />
        <ol className="relative">
          <span
            className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-rose/0 via-rose/40 to-rose/0 md:left-1/2"
            aria-hidden="true"
          />
          {items.map((item, index) => {
            const right = index % 2 === 1;
            return (
              <Reveal
                as="li"
                key={item.title}
                className={`relative mb-12 pl-10 last:mb-0 md:w-1/2 md:pl-0 ${right ? "md:ml-auto md:pl-14" : "md:pr-14 md:text-right"}`}
              >
                <span
                  className={`absolute left-0 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border-2 border-rose bg-paper ${right ? "md:left-[-7.5px]" : "md:left-auto md:right-[-7.5px]"}`}
                  aria-hidden="true"
                >
                  {index === items.length - 1 && <span className="h-1.5 w-1.5 rounded-full bg-rose" />}
                </span>
                <p className="eyebrow">{item.date}</p>
                <h3 className="font-display mt-2 text-2xl italic text-ink sm:text-3xl">{item.title}</h3>
                <p className="mt-2 text-ink-soft">{item.description}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
