import { blobConfigurado, esperar, json, senhaConfigurada, senhaCorreta } from "./_senha.js";

// Confere a senha antes de abrir o painel de envio.
export async function POST(request) {
  if (!senhaConfigurada() || !blobConfigurado()) {
    return json({ ok: false, motivo: "nao-configurado" }, 503);
  }
  let senha = "";
  try {
    ({ senha } = await request.json());
  } catch {
    return json({ ok: false }, 400);
  }
  if (!senhaCorreta(senha)) {
    await esperar(600); // dificulta tentativas em sequência
    return json({ ok: false, motivo: "senha" }, 401);
  }
  return json({ ok: true });
}
