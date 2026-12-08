# Site Unificado — Formandos TI 2026 (CEET Giuseppe Altoé)

Projeto completo reunindo o **Memorial da Turma** como página inicial (`index.html`), as **12 páginas individuais dos formandos** (`formandos/*.html`) e o **Mural dos Formandos** (`mural.html`), com toda a navegação interna integrada na mesma aba.

## Estrutura principal

- `index.html` — Página inicial (**Nossa trajetória**: Início, Trajetória, Formandos, Projetos e link para o Mural)
- `mural.html` — Página do **Mural dos formandos** (`/mural` na Vercel), com link de volta para `index.html`
- `formandos/` — Páginas individuais dos 12 formandos, com link no menu apontando para `../mural.html`
- `chapters/`, `portraits/`, `portraits/beca/`, `project-logos/` — Todas as fotos e logos
- `style.css`, `app.js`, `vercel.json` — Estilos, interações e configuração da Vercel

## Como atualizar na Vercel

Como o repositório `CarolinaPassoni/muralformandos` já está conectado à Vercel (`https://muralformandos.vercel.app/`):

1. Extraia este `.zip`.
2. Substitua os arquivos do repositório `muralformandos` no GitHub por todo o conteúdo desta pasta (mantendo as subpastas `formandos/`, `chapters/`, `portraits/` e `project-logos/`).
3. Assim que o envio (`push` ou upload) for feito na branch `main`, a Vercel atualizará automaticamente `https://muralformandos.vercel.app/`.
