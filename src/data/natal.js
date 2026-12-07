// Tema de Natal: fica ativo até o Dia de Reis e depois some sozinho.
// Para testar: ?natal=1 força o tema, ?natal=0 desliga.
const FIM_DO_NATAL = new Date(2027, 0, 7); // 7 de janeiro de 2027, 00:00

export function natalAtivo(agora = new Date()) {
  try {
    const forcado = new URLSearchParams(window.location.search).get("natal");
    if (forcado === "1") return true;
    if (forcado === "0") return false;
  } catch {
    /* sem window */
  }
  return agora < FIM_DO_NATAL;
}

export const natal = natalAtivo();
