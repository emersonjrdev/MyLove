import { del, list } from "@vercel/blob";
import { blobConfigurado, esperar, json, senhaCorreta } from "./_senha.js";

const PASTA = "fotos/";

// Lista as fotos enviadas pelo site (mais recentes primeiro).
export async function GET() {
  if (!blobConfigurado()) return json({ fotos: [], configurado: false });
  try {
    const fotos = [];
    let cursor;
    do {
      const res = await list({ prefix: PASTA, cursor, limit: 1000 });
      fotos.push(...res.blobs);
      cursor = res.hasMore ? res.cursor : undefined;
    } while (cursor);
    fotos.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
    return json(
      {
        configurado: true,
        fotos: fotos.map((f) => ({ url: f.url, enviadaEm: f.uploadedAt })),
      },
      200,
      { "cache-control": "no-store" }
    );
  } catch (erro) {
    console.error("Erro ao listar fotos", erro);
    return json({ fotos: [], erro: true }, 500);
  }
}

// Apaga uma foto enviada (precisa da senha).
export async function DELETE(request) {
  if (!blobConfigurado()) return json({ ok: false }, 503);
  if (!senhaCorreta(request.headers.get("x-senha") || "")) {
    await esperar(600);
    return json({ ok: false, motivo: "senha" }, 401);
  }
  let url = "";
  try {
    ({ url } = await request.json());
    const u = new URL(url);
    const ehDoAlbum =
      u.protocol === "https:" &&
      u.hostname.endsWith(".blob.vercel-storage.com") &&
      u.pathname.startsWith("/" + PASTA);
    if (!ehDoAlbum) return json({ ok: false }, 400);
  } catch {
    return json({ ok: false }, 400);
  }
  await del(url);
  return json({ ok: true });
}
