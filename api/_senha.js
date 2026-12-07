import { timingSafeEqual } from "node:crypto";

// A senha do álbum fica só na Vercel (variável de ambiente SENHA_UPLOAD),
// nunca no código. Sem ela configurada, ninguém consegue enviar ou apagar fotos.
export function senhaConfigurada() {
  return Boolean(process.env.SENHA_UPLOAD);
}

export function senhaCorreta(tentativa) {
  const esperada = process.env.SENHA_UPLOAD;
  if (!esperada || typeof tentativa !== "string") return false;
  const a = Buffer.from(tentativa);
  const b = Buffer.from(esperada);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function blobConfigurado() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...headers },
  });
}

export const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
