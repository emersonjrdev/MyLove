// Conteúdo do site num só lugar, para ficar fácil de editar.

export const nome = "meu amor";

export const dataInicioNamoro = new Date(2025, 7, 14); // 14 de agosto de 2025
export const dataInicioTexto = "14 de agosto de 2025";

export const mensagem =
  "Nos teus olhos encontrei meu lar,\nOnde posso sempre descansar.\nCada momento ao teu lado é especial,\nÉs a razão do meu bem-estar.";
export const autor = "Para a mulher da minha vida, com todo o meu amor";

export const motivos = [
  "Você é a pessoa mais especial da minha vida",
  "Seu sorriso ilumina meus dias",
  "Seu abraço é meu lugar favorito",
  "Você me faz querer ser um homem melhor",
  "Cada dia ao seu lado é um presente",
];

export const musica = {
  titulo: "Te Vivo",
  audio: "/te-vivo.m4a",
  clipe: "/Te Vivo.mp4",
  capa: "/fotos/nos-3.webp",
  duracao: 212, // em segundos, mostrado antes do áudio carregar
};

// Fotos que já fazem parte do site (versões otimizadas em /public/fotos).
// As fotos enviadas pelo próprio site aparecem antes destas, automaticamente.
export const fotosPadrao = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: `nos-${n}`,
  src: `/fotos/nos-${n}.webp`,
  thumb: `/fotos/nos-${n}-p.webp`,
}));
