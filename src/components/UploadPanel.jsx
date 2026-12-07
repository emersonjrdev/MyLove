import { useEffect, useRef, useState } from "react";
import { upload } from "@vercel/blob/client";
import { Check, Eye, EyeOff, ImagePlus, Loader2, LogOut, X } from "lucide-react";
import Modal from "./ui/Modal";
import Button from "./ui/Button";

const MAX_LADO = 2000;

// Reduz a foto no próprio celular antes de enviar: envio mais rápido e galeria mais leve.
async function comprimir(file) {
  if (file.type === "image/gif") return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const escala = Math.min(1, MAX_LADO / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * escala);
    canvas.height = Math.round(bitmap.height * escala);
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.86));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file; // formatos que o navegador não decodifica (ex.: HEIC no Chrome) vão como estão
  }
}

const nomeSeguro = (nome) =>
  nome
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9.]+/g, "-")
    .replace(/-+/g, "-")
    .toLowerCase()
    .slice(-60) || "foto.jpg";

function FormSenha({ onUnlock }) {
  const [senha, setSenha] = useState("");
  const [ver, setVer] = useState(false);
  const [estado, setEstado] = useState({ carregando: false, erro: "" });

  const enviar = async (e) => {
    e.preventDefault();
    if (!senha) return;
    setEstado({ carregando: true, erro: "" });
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ senha }),
      });
      if (res.ok) return onUnlock(senha);
      const data = await res.json().catch(() => ({}));
      setEstado({
        carregando: false,
        erro:
          data.motivo === "nao-configurado"
            ? "O álbum ainda não foi configurado na Vercel (armazenamento e senha)."
            : res.status === 401
              ? "Senha incorreta. Tente de novo."
              : "Não foi possível conectar agora. Tente mais tarde.",
      });
    } catch {
      setEstado({ carregando: false, erro: "Não foi possível conectar agora. Tente mais tarde." });
    }
  };

  return (
    <form onSubmit={enviar} className="space-y-5">
      <p className="text-ink-soft">
        Para guardar novas fotos na nossa galeria, digite a senha do álbum.
      </p>
      <div>
        <label htmlFor="senha-album" className="mb-2 block text-sm font-medium text-ink">
          Senha do álbum
        </label>
        <div className="relative">
          <input
            id="senha-album"
            type={ver ? "text" : "password"}
            autoComplete="current-password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            aria-invalid={Boolean(estado.erro)}
            aria-describedby={estado.erro ? "erro-senha" : undefined}
            className="h-12 w-full rounded-2xl border border-wine/20 bg-paper-2 px-4 pr-12 text-base text-ink outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/20"
          />
          <button
            type="button"
            onClick={() => setVer((v) => !v)}
            aria-label={ver ? "Esconder senha" : "Mostrar senha"}
            className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:bg-wine/[0.06]"
          >
            {ver ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {estado.erro && (
          <p id="erro-senha" role="alert" className="mt-2 text-sm text-rose">
            {estado.erro}
          </p>
        )}
      </div>
      <Button type="submit" className="w-full" disabled={!senha || estado.carregando}>
        {estado.carregando ? <Loader2 size={16} className="animate-spin" /> : null}
        Entrar
      </Button>
    </form>
  );
}

function Envio({ senha, onUploaded, onLock }) {
  const [itens, setItens] = useState([]);
  const [enviando, setEnviando] = useState(false);
  const [arrastando, setArrastando] = useState(false);
  const [resumo, setResumo] = useState("");
  const inputRef = useRef(null);
  const itensRef = useRef(itens);
  itensRef.current = itens;

  useEffect(() => () => itensRef.current.forEach((i) => URL.revokeObjectURL(i.preview)), []);

  const adicionar = (lista) => {
    const imagens = Array.from(lista || []).filter(
      (f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name)
    );
    setResumo("");
    setItens((prev) => [
      ...prev,
      ...imagens.map((file) => ({
        id: `${file.name}-${file.size}-${Math.random()}`,
        file,
        preview: URL.createObjectURL(file),
        status: "pronta",
        progresso: 0,
      })),
    ]);
    if (inputRef.current) inputRef.current.value = "";
  };

  const atualizar = (id, dados) => setItens((prev) => prev.map((i) => (i.id === id ? { ...i, ...dados } : i)));

  const remover = (id) =>
    setItens((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) URL.revokeObjectURL(item.preview);
      return prev.filter((i) => i.id !== id);
    });

  const enviarTodas = async () => {
    setEnviando(true);
    let ok = 0;
    for (const item of itensRef.current.filter((i) => i.status !== "enviada")) {
      atualizar(item.id, { status: "enviando", progresso: 0 });
      try {
        const arquivo = await comprimir(item.file);
        await upload(`fotos/${Date.now()}-${nomeSeguro(arquivo.name)}`, arquivo, {
          access: "public",
          handleUploadUrl: "/api/upload",
          clientPayload: senha,
          contentType: arquivo.type || "image/jpeg",
          onUploadProgress: ({ percentage }) => atualizar(item.id, { progresso: percentage }),
        });
        atualizar(item.id, { status: "enviada", progresso: 100 });
        ok += 1;
      } catch {
        atualizar(item.id, { status: "erro" });
      }
    }
    setEnviando(false);
    if (ok) {
      await onUploaded();
      setResumo(ok === 1 ? "1 foto nova na nossa galeria ❤️" : `${ok} fotos novas na nossa galeria ❤️`);
      setItens((prev) => {
        prev.filter((i) => i.status === "enviada").forEach((i) => URL.revokeObjectURL(i.preview));
        return prev.filter((i) => i.status !== "enviada");
      });
    }
  };

  const pendentes = itens.filter((i) => i.status !== "enviada").length;

  return (
    <div className="space-y-5">
      <label
        htmlFor="arquivos-album"
        onDragOver={(e) => {
          e.preventDefault();
          setArrastando(true);
        }}
        onDragLeave={() => setArrastando(false)}
        onDrop={(e) => {
          e.preventDefault();
          setArrastando(false);
          adicionar(e.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border-2 border-dashed px-6 py-10 text-center transition focus-within:border-rose ${
          arrastando ? "border-rose bg-rose/[0.06]" : "border-wine/20 bg-paper-2 hover:border-wine/40"
        }`}
      >
        <span className="mb-3 grid h-12 w-12 place-items-center rounded-full bg-wine/[0.08] text-wine">
          <ImagePlus size={22} aria-hidden="true" />
        </span>
        <span className="font-display text-xl italic text-ink">Escolher fotos</span>
        <span className="mt-1 text-sm text-ink-soft">Toque aqui ou arraste as fotos (pode escolher várias)</span>
        <input
          id="arquivos-album"
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          onChange={(e) => adicionar(e.target.files)}
        />
      </label>

      {itens.length > 0 && (
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4" aria-label="Fotos selecionadas">
          {itens.map((item) => (
            <li key={item.id} className="relative aspect-square overflow-hidden rounded-xl bg-paper-2">
              <img src={item.preview} alt="" className="h-full w-full object-cover" />
              {item.status === "enviando" && (
                <div className="absolute inset-0 grid place-items-center bg-black/45 text-xs font-semibold text-white tabular">
                  {Math.round(item.progresso)}%
                </div>
              )}
              {item.status === "enviada" && (
                <div className="absolute inset-0 grid place-items-center bg-wine/60 text-white">
                  <Check size={22} aria-label="Enviada" />
                </div>
              )}
              {item.status === "erro" && (
                <div className="absolute inset-x-0 bottom-0 bg-rose px-1 py-0.5 text-center text-[0.65rem] font-semibold text-white">
                  Falhou
                </div>
              )}
              {!enviando && item.status !== "enviada" && (
                <button
                  type="button"
                  onClick={() => remover(item.id)}
                  aria-label="Tirar esta foto da seleção"
                  className="absolute right-1 top-1 grid h-8 w-8 place-items-center rounded-full bg-black/55 text-white"
                >
                  <X size={14} />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      {resumo && (
        <p role="status" className="rounded-2xl bg-wine/[0.07] px-4 py-3 text-center text-sm font-medium text-wine">
          {resumo}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button variant="ghost" onClick={onLock} disabled={enviando}>
          <LogOut size={15} aria-hidden="true" />
          Sair
        </Button>
        <Button onClick={enviarTodas} disabled={!pendentes || enviando}>
          {enviando ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : null}
          {enviando ? "Enviando..." : pendentes ? `Enviar ${pendentes} ${pendentes === 1 ? "foto" : "fotos"}` : "Enviar"}
        </Button>
      </div>
      <p className="text-xs text-ink-soft">
        Enquanto você estiver conectado, aparece um ícone de lixeira nas fotos enviadas da galeria para apagá-las.
      </p>
    </div>
  );
}

export default function UploadPanel({ isOpen, onClose, senha, onUnlock, onLock, onUploaded }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={senha ? "Adicionar fotos" : "Álbum do casal"}>
      {senha ? (
        <Envio senha={senha} onUploaded={onUploaded} onLock={onLock} />
      ) : (
        <FormSenha onUnlock={onUnlock} />
      )}
    </Modal>
  );
}
