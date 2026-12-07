import { ImagePlus, Trash2 } from "lucide-react";
import Reveal from "./Reveal";
import SectionTitle from "./ui/SectionTitle";
import Button from "./ui/Button";

export default function Gallery({ photos, onOpen, onAdd, canDelete, onDelete }) {
  return (
    <section id="galeria" aria-labelledby="titulo-galeria" className="px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          id="titulo-galeria"
          eyebrow="Momentos"
          title="Nossa galeria"
          subtitle="Toque em uma foto para abrir no modo ampliado."
        />
        <Reveal className="-mt-4 mb-10 flex justify-center sm:-mt-6">
          <Button variant="soft" onClick={onAdd}>
            <ImagePlus size={16} aria-hidden="true" />
            Adicionar fotos
          </Button>
        </Reveal>

        <ul className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:gap-5">
          {photos.map((photo, index) => (
            <Reveal
              as="li"
              key={photo.id}
              delay={(index % 3) * 90}
              className="group relative mb-3 break-inside-avoid sm:mb-4 lg:mb-5"
            >
              <button
                type="button"
                onClick={() => onOpen(index)}
                aria-label={`Abrir foto ${index + 1} de ${photos.length}`}
                className="photo-frame block w-full overflow-hidden rounded-2xl bg-paper-2"
              >
                <img
                  src={photo.thumb}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full transition duration-700 ease-suave group-hover:scale-[1.04]"
                />
              </button>
              {canDelete && photo.enviada && (
                <button
                  type="button"
                  onClick={() => onDelete(photo)}
                  aria-label={`Apagar foto ${index + 1}`}
                  className="absolute right-2 top-2 grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
