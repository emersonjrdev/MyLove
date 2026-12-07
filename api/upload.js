import { handleUpload } from "@vercel/blob/client";
import { blobConfigurado, json, senhaCorreta } from "./_senha.js";

// Gera a autorização para o navegador enviar a foto direto para o Vercel Blob
// (assim fotos grandes não esbarram no limite de tamanho das funções).
export async function POST(request) {
  if (!blobConfigurado()) return json({ erro: "Armazenamento não configurado" }, 503);
  try {
    const body = await request.json();
    const resultado = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        if (!senhaCorreta(clientPayload || "")) throw new Error("Senha incorreta");
        if (!pathname.startsWith("fotos/")) throw new Error("Caminho inválido");
        return {
          allowedContentTypes: ["image/jpeg", "image/png", "image/webp", "image/gif", "image/heic", "image/heif"],
          maximumSizeInBytes: 20 * 1024 * 1024,
          addRandomSuffix: true,
          cacheControlMaxAge: 60 * 60 * 24 * 365,
        };
      },
    });
    return json(resultado);
  } catch (erro) {
    return json({ erro: erro.message || "Falha no envio" }, 400);
  }
}
