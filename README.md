# Para meu amor ❤️

Site romântico feito com carinho: contador do tempo juntos, carta, motivos, linha do tempo,
nossa música, galeria de fotos (com upload pelo próprio site) e surpresas.

**No ar:** https://meu-amor-md.vercel.app/

## Stack

- React 18 + Vite 5
- Tailwind CSS (cores em variáveis CSS, com tema claro e escuro)
- Framer Motion (abertura, transições e lightbox)
- Lucide React (ícones)
- Vercel Functions + Vercel Blob (upload de fotos)

## Como rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de produção em dist/
```

> As rotas `/api` só funcionam na Vercel (ou com `vercel dev`). No `npm run dev`, a galeria mostra só as fotos fixas.

## Onde editar o conteúdo

| O quê | Arquivo |
| --- | --- |
| Nome, data de início, poema, autor, motivos, música, fotos fixas | `src/data/site.js` |
| Mensagens do botão surpresa | `src/data/messages.js` |
| Linha do tempo | `src/data/timeline.js` |
| Cores (claro e escuro) | `src/styles/theme.css` |

As fotos fixas ficam otimizadas em `public/fotos/` (`nos-N.webp` e a miniatura `nos-N-p.webp`).

## Upload de fotos pelo site

O botão **Adicionar fotos** (na galeria) pede a senha do álbum e envia as fotos direto para o **Vercel Blob**.
As fotos são reduzidas no próprio celular antes do envio e aparecem para todo mundo na galeria.
Enquanto você estiver conectado, aparece uma lixeira nas fotos enviadas para apagá-las.

Para funcionar, o projeto na Vercel precisa de:

1. **Storage → Blob** criado (acesso público) e conectado ao projeto. Isso cria a variável `BLOB_READ_WRITE_TOKEN` sozinho.
2. A variável de ambiente **`SENHA_UPLOAD`** com a senha que você quiser (Settings → Environment Variables).
3. Um novo deploy depois de criar as variáveis.

As funções ficam em `api/`: `auth.js` (confere a senha), `fotos.js` (lista e apaga) e `upload.js` (autoriza o envio).

## Estrutura

```
api/                 funções da Vercel (upload, lista, exclusão)
public/fotos/        fotos otimizadas (WebP)
src/
  components/        Intro, Header, Hero, PhotoCarousel, Letter, Reasons, Timeline,
                     MusicSection, Gallery, Lightbox, Moments, SurpriseModal, UploadPanel, Footer
  components/ui/     Button, Modal, SectionTitle, Card
  data/              conteúdo do site
  hooks/             contador, música, tema, fotos enviadas, revelação na rolagem
  layouts/           MainLayout (cabeçalho + rodapé)
  styles/            tema e animações
```

## Acessibilidade e desempenho

- Navegação por teclado, foco visível, link "Pular para o conteúdo" e janelas com foco preso (Esc fecha)
- Respeita `prefers-reduced-motion`
- Música carregada só quando alguém dá play (áudio de 3,4 MB em vez do vídeo de 13 MB); o clipe abre sob demanda
- Fotos em WebP com miniaturas e `loading="lazy"`; painel de upload carregado só quando aberto
- Metadados para compartilhamento (Open Graph) com imagem de prévia
