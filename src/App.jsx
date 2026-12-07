import { Suspense, lazy, useCallback, useMemo, useState } from "react";
import MainLayout from "./layouts/MainLayout";
import Intro from "./components/Intro";
import Hero from "./components/Hero";
import Letter from "./components/Letter";
import Reasons from "./components/Reasons";
import Timeline from "./components/Timeline";
import MusicSection from "./components/MusicSection";
import Gallery from "./components/Gallery";
import Moments from "./components/Moments";
import Lightbox from "./components/Lightbox";
import Modal from "./components/ui/Modal";
import Button from "./components/ui/Button";
import useLoveCounter from "./hooks/useLoveCounter";
import useMusic from "./hooks/useMusic";
import useTheme from "./hooks/useTheme";
import useFotosEnviadas from "./hooks/useFotosEnviadas";
import timeline from "./data/timeline";
import { dataInicioNamoro, fotosPadrao, musica } from "./data/site";

// O painel de envio (e a biblioteca de upload) só é baixado quando alguém abre.
const UploadPanel = lazy(() => import("./components/UploadPanel"));

const INTRO_KEY = "meu-amor:carta-aberta";
const SENHA_KEY = "meu-amor:senha";

const lerSessao = (chave) => {
  try {
    return sessionStorage.getItem(chave);
  } catch {
    return null;
  }
};
const gravarSessao = (chave, valor) => {
  try {
    if (valor === null) sessionStorage.removeItem(chave);
    else sessionStorage.setItem(chave, valor);
  } catch {
    /* navegação privada */
  }
};

export default function App() {
  const [dark, setDark] = useTheme();
  const [introOpen, setIntroOpen] = useState(() => lerSessao(INTRO_KEY) !== "1");
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadUsed, setUploadUsed] = useState(false);
  const [senha, setSenha] = useState(() => lerSessao(SENHA_KEY) || "");
  const [apagar, setApagar] = useState(null);
  const [apagando, setApagando] = useState(false);

  const counter = useLoveCounter(dataInicioNamoro);
  const music = useMusic(musica.audio);
  const enviadas = useFotosEnviadas();
  const fotos = useMemo(() => [...enviadas.fotos, ...fotosPadrao], [enviadas.fotos]);
  // No topo, as fotos originais vêm primeiro para a primeira imagem aparecer na hora.
  const fotosTopo = useMemo(() => [...fotosPadrao, ...enviadas.fotos], [enviadas.fotos]);

  const abrirCarta = (comMusica) => {
    if (comMusica) music.play();
    gravarSessao(INTRO_KEY, "1");
    setIntroOpen(false);
  };

  const abrirFoto = useCallback((index) => setLightbox({ open: true, index }), []);
  const fecharFoto = useCallback(() => setLightbox((l) => ({ ...l, open: false })), []);
  const anterior = useCallback(
    () => setLightbox((l) => ({ ...l, index: (l.index - 1 + fotos.length) % fotos.length })),
    [fotos.length]
  );
  const proxima = useCallback(
    () => setLightbox((l) => ({ ...l, index: (l.index + 1) % fotos.length })),
    [fotos.length]
  );

  const abrirUpload = () => {
    setUploadUsed(true);
    setUploadOpen(true);
  };
  const fecharUpload = useCallback(() => setUploadOpen(false), []);

  const desbloquear = (s) => {
    setSenha(s);
    gravarSessao(SENHA_KEY, s);
  };
  const bloquear = () => {
    setSenha("");
    gravarSessao(SENHA_KEY, null);
  };

  const confirmarApagar = async () => {
    if (!apagar) return;
    setApagando(true);
    try {
      const res = await fetch("/api/fotos", {
        method: "DELETE",
        headers: { "content-type": "application/json", "x-senha": senha },
        body: JSON.stringify({ url: apagar.src }),
      });
      if (res.status === 401) bloquear();
      await enviadas.recarregar();
    } finally {
      setApagando(false);
      setApagar(null);
    }
  };

  return (
    <MainLayout dark={dark} onToggleTheme={() => setDark((v) => !v)} music={music} days={counter.days}>
      <Intro open={introOpen} onOpen={abrirCarta} />

      <Hero counter={counter} photos={fotosTopo} onOpenPhoto={(i) => abrirFoto(fotos.indexOf(fotosTopo[i]))} started={!introOpen} />
      <Letter />
      <Reasons />
      <Timeline items={timeline} />
      <MusicSection music={music} />
      <Gallery
        photos={fotos}
        onOpen={abrirFoto}
        onAdd={abrirUpload}
        canDelete={Boolean(senha)}
        onDelete={setApagar}
      />
      <Moments />

      <Lightbox
        isOpen={lightbox.open}
        onClose={fecharFoto}
        images={fotos}
        currentIndex={Math.min(lightbox.index, fotos.length - 1)}
        onPrev={anterior}
        onNext={proxima}
      />

      {uploadUsed && (
        <Suspense fallback={null}>
          <UploadPanel
            isOpen={uploadOpen}
            onClose={fecharUpload}
            senha={senha}
            onUnlock={desbloquear}
            onLock={bloquear}
            onUploaded={enviadas.recarregar}
          />
        </Suspense>
      )}

      <Modal isOpen={Boolean(apagar)} onClose={() => !apagando && setApagar(null)} title="Apagar esta foto?">
        {apagar && (
          <img src={apagar.thumb} alt="" className="mb-5 max-h-60 w-full rounded-2xl object-cover" />
        )}
        <p className="text-ink-soft">Ela sai da galeria para sempre. Essa ação não pode ser desfeita.</p>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={() => setApagar(null)} disabled={apagando}>
            Cancelar
          </Button>
          <Button onClick={confirmarApagar} disabled={apagando}>
            {apagando ? "Apagando..." : "Apagar foto"}
          </Button>
        </div>
      </Modal>
    </MainLayout>
  );
}
