# Mural dos Formandos — CEET Giuseppe Altoé

Pacote pronto para publicação na Vercel com o HTML original e todas as imagens do site.

## Arquivos incluídos

- `index.html` — página original preservada integralmente
- `turma-placas.webp` — foto da turma com plaquinhas da formatura
- `turma-passarela.webp` — foto da turma na passarela sobre o lago
- `ceet.jpg` — logotipo do CEET Giuseppe Altoé
- `qr-mural.png` — QR Code original do mural
- `vercel.json` — configuração de site estático para a Vercel

## Como publicar na Vercel

### Opção 1 — Via terminal (mais rápido)

1. Extraia o `.zip` e abra o terminal dentro da pasta.
2. Execute:
   ```bash
   npx vercel --prod
   ```
3. Faça login na sua conta Vercel quando solicitado e confirme as opções padrão (Framework Preset: `Other`, Output Directory: `.`).

### Opção 2 — Via GitHub + Painel da Vercel

1. Crie um novo repositório no GitHub e envie os arquivos desta pasta.
2. Acesse [vercel.com/new](https://vercel.com/new), importe o repositório e clique em **Deploy**.

## Pontos para ajustar depois

- **Seção de mensagens (`#mensagens`)**: o link `/signin-with-chatgpt` é exclusivo do ChatGPT Sites e retornará 404 na Vercel até ser substituído (ex.: Firebase Firestore, formulário externo ou outro backend).
- **QR Code (`qr-mural.png`)**: substitua a imagem após o deploy caso queira que o QR Code aponte para o novo endereço `.vercel.app`.
