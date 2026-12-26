# 🧬 Receita para recriar: SK Um por Um

_Gerada sem IA, lendo 51 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** SK Um por Um
- **Partes de código:** 26 (2 tela, 23 logica, 0 servidor, 0 dados, 1 estilo)
- **Tem servidor (rotas /api):** não — dá para ser só HTML
- **Peças de fora (bibliotecas):** react, react-dom

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-base.js         ← logica (era js/00-base.js)
js/15-projeto.js      ← 10-projeto (era js/10-projeto.js)
js/20-mapa.js         ← logica (era js/20-mapa.js)
js/25-fatiar.js       ← 30-fatiar (era js/30-fatiar.js)
js/30-ia.js           ← logica (era js/40-ia.js)
js/35-voz-kit.js      ← 41-voz-kit — o servidorzinho de voz Francisco (voz-francisco.py) em ba (era js/41-voz-kit.js)
js/40-rascunho.js     ← 45-rascunho (20/12-G) · 📝 RASCUNHO — montar uma VERSÃO NOVA, arquivo  (era js/45-rascunho.js)
js/45-molde.js        ← 46-molde (20/12-H) · 🧱 o MOLDE MODULAR SK (jeito do Caça-Bug): index  (era js/46-molde.js)
js/50-nuvem.js        ← 47-nuvem (22/12-J) · ☁️ BACKUP DE TUDO + GITHUB 22/12-J: o backup BAIX (era js/47-nuvem.js)
js/55-anexar.js       ← 48-anexar (26/12-T) · tudo em JS, sem janelinha 📎 Do celular — põe QU (era js/48-anexar.js)
js/60-converter.js    ← 50-converter (era js/50-converter.js)
js/65-previa-viva.js  ← previa-viva (era js/55-previa-viva.js)
js/70-testar.js       ← 56-testar (24/12-K) · 👁 TESTAR código e projeto aqui dentro (sem IA,  (era js/56-testar.js)
js/75-kit.js          ← 57-kit (24/12-L) · 🧰 KIT — botões prontos, um toque e vai (resultado  (era js/57-kit.js)
js/80-receitas.js     ← 58-receitas (25/12) · 📒 RECEITAS e PLAYGROUND — o que você guarda NÃO (era js/58-receitas.js)
js/85-58b-playground.js← 58b-playground (26/12) · 🧪 PLAYGROUND igual ao do mini jurídico / Rep (era js/58b-playground.js)
js/90-salvar.js       ← 59-salvar (26/12) · 💾 SALVAR — tudo num lugar só, bem à vista (botão  (era js/59-salvar.js)
js/91-previa.js       ← 60-previa (era js/60-previa.js)
js/92-terminal.js     ← 70-terminal (era js/70-terminal.js)
js/93-prontos.js      ← 72-prontos — ⚡ Comandos prontos: aperta e roda sozinho no terminal con (era js/72-prontos.js)
js/94-playground-replit.js← logica (era js/lib/playground-replit.js)
js/95-previa-viva.js  ← AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODU (era js/lib/previa-viva.js)
js/96-hub.js          ← SK-Um-por-Um-24-12-T — SK-Um-por-Um-24-12-T (era hub.html)
js/97-inicio.js       ← SK Um por Um (era index.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `js/00-base.js` | `js/10-base.js` | logica | abrirDB | — |
| 2 | `js/10-projeto.js` | `js/15-projeto.js` | logica | 10-projeto | — |
| 3 | `js/20-mapa.js` | `js/20-mapa.js` | logica | dir, juntarCaminho, achar, resolver | — |
| 4 | `js/30-fatiar.js` | `js/25-fatiar.js` | logica | 30-fatiar | — |
| 5 | `js/40-ia.js` | `js/30-ia.js` | logica | detectarProv, cfg, salvarCfg, tkn | — |
| 6 | `js/41-voz-kit.js` | `js/35-voz-kit.js` | logica | 41-voz-kit — o servidorzinho de voz Francisco (voz-francisco.py) em base64, gravado no Ter | — |
| 7 | `js/45-rascunho.js` | `js/40-rascunho.js` | logica | 45-rascunho (20/12-G) · 📝 RASCUNHO — montar uma VERSÃO NOVA, arquivo por arquivo, com a I | — |
| 8 | `js/46-molde.js` | `js/45-molde.js` | logica | 46-molde (20/12-H) · 🧱 o MOLDE MODULAR SK (jeito do Caça-Bug): index + núcleo APP + impor | — |
| 9 | `js/47-nuvem.js` | `js/50-nuvem.js` | logica | 47-nuvem (22/12-J) · ☁️ BACKUP DE TUDO + GITHUB 22/12-J: o backup BAIXADO leva TUDO: conve | — |
| 10 | `js/48-anexar.js` | `js/55-anexar.js` | logica | 48-anexar (26/12-T) · tudo em JS, sem janelinha 📎 Do celular — põe QUALQUER arquivo de te | — |
| 11 | `js/50-converter.js` | `js/60-converter.js` | logica | 50-converter | — |
| 12 | `js/55-previa-viva.js` | `js/65-previa-viva.js` | logica | previa-viva | — |
| 13 | `js/56-testar.js` | `js/70-testar.js` | logica | 56-testar (24/12-K) · 👁 TESTAR código e projeto aqui dentro (sem IA, sem servidor) - códi | — |
| 14 | `js/57-kit.js` | `js/75-kit.js` | logica | 57-kit (24/12-L) · 🧰 KIT — botões prontos, um toque e vai (resultado na pasta Download) ? | NN-nome.js |
| 15 | `js/58-receitas.js` | `js/80-receitas.js` | logica | 58-receitas (25/12) · 📒 RECEITAS e PLAYGROUND — o que você guarda NÃO se perde - guarda c | — |
| 16 | `js/58b-playground.js` | `js/85-58b-playground.js` | logica | 58b-playground (26/12) · 🧪 PLAYGROUND igual ao do mini jurídico / Replit - HTML, ⚛ React/ | — |
| 17 | `js/59-salvar.js` | `js/90-salvar.js` | logica | 59-salvar (26/12) · 💾 SALVAR — tudo num lugar só, bem à vista (botão lá em cima) - esta c | — |
| 18 | `js/60-previa.js` | `js/91-previa.js` | logica | 60-previa | , main.jsx |
| 19 | `js/70-terminal.js` | `js/92-terminal.js` | logica | 70-terminal | — |
| 20 | `js/72-prontos.js` | `js/93-prontos.js` | logica | 72-prontos — ⚡ Comandos prontos: aperta e roda sozinho no terminal conectado (Termux). Nad | — |
| 21 | `js/99-app.js` | css/app.css | logica | pinta | — |
| 22 | `js/lib/playground-replit.js` | `js/94-playground-replit.js` | logica | ESC, App, completo, limparDoc | App.tsx, main.tsx |
| 23 | `js/lib/previa-viva.js` | `js/95-previa-viva.js` | logica | AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODULAR Pega TODOS os ar | — |
| 24 | `hub.html` | `js/96-hub.js` | tela | SK-Um-por-Um-24-12-T — SK-Um-por-Um-24-12-T | hub.webmanifest, favicon.ico, icon.svg, apple-touch-icon.png |
| 25 | `css/app.css` | css/app.css | estilo | SK Um por Um 20/12-E — estilos (antes estavam dentro do HTML) | — |
| 26 | `index.html` | `js/97-inicio.js` | tela | SK Um por Um | app.css, manifest.json, favicon.ico, icon.svg |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "SK Um por Um" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-base.js` (era `js/00-base.js`, 34 linhas)

```text
Crie js/10-base.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: abrirDB.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-projeto.js` (era `js/10-projeto.js`, 35 linhas)

```text
Crie js/15-projeto.js. Ele faz: 10-projeto.
No app original ele tinha estas funções/partes: lerZip, importar, ghTok, b64txt, importarRepo, pega, ligarGH, grupo, desenhar.
Ele chamava estes endereços: https://raw.githubusercontent.com/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-mapa.js` (era `js/20-mapa.js`, 21 linhas)

```text
Crie js/20-mapa.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: dir, juntarCaminho, achar, resolver, aliasesDe, calcular, desenhar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-fatiar.js` (era `js/30-fatiar.js`, 6 linhas)

```text
Crie js/25-fatiar.js. Ele faz: 30-fatiar.
No app original ele tinha estas funções/partes: fatiar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-ia.js` (era `js/40-ia.js`, 338 linhas)

```text
Crie js/30-ia.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: detectarProv, cfg, salvarCfg, tkn, medirPedido, anotarUso, pintarMedidor, abrirMedidor, chamar, revezar, trocavel, perguntar, perguntarUm, ultU, listarModelos, carregarTudo, salvarConversas, salvarCerebro.
Ele chamava estes endereços: /proxy/ia, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, http://127.0.0.1:7790/ping, http://127.0.0.1:7790/falar, http://127.0.0.1:11434/api/tags. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-voz-kit.js` (era `js/41-voz-kit.js`, 3 linhas)

```text
Crie js/35-voz-kit.js. Ele faz: 41-voz-kit — o servidorzinho de voz Francisco (voz-francisco.py) em base64, gravado no Termux pelo botão 🗣 Ligar a voz.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/40-rascunho.js` (era `js/45-rascunho.js`, 93 linhas)

```text
Crie js/40-rascunho.js. Ele faz: 45-rascunho (20/12-G) · 📝 RASCUNHO — montar uma VERSÃO NOVA, arquivo por arquivo, com a IA Como funciona: 1. 📥 Pôr arquivos de base: os códigos de onde quer tirar funções (ex.: Chat Leve, Testar IA). 2. 📋 Pedido pronto: escreve na caixa da IA o jeito certo de pedir (um arquivo por resposta,.
No app original ele tinha estas funções/partes: ler, gravar, contar, atualizaBotao, nomeDoCodigo, guardar, abrir, linha, pega.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 8 — `js/45-molde.js` (era `js/46-molde.js`, 4 linhas)

```text
Crie js/45-molde.js. Ele faz: 46-molde (20/12-H) · 🧱 o MOLDE MODULAR SK (jeito do Caça-Bug): index + núcleo APP + importar + módulo de exemplo + docs/PADRAO.md. O 📝 Rascunho usa isto no botão "🧱 Começar do molde".
No app original ele tinha estas funções/partes: desenhar, menu, lerZip, lerLista.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 9 — `js/50-nuvem.js` (era `js/47-nuvem.js`, 125 linhas)

```text
Crie js/50-nuvem.js. Ele faz: 47-nuvem (22/12-J) · ☁️ BACKUP DE TUDO + GITHUB 22/12-J: o backup BAIXADO leva TUDO: conversas, cérebro, ajustes, prontos, rascunho, o projeto, as CONVERSÕES e — se você marcar — 🔑 as chaves de IA, o token do GitHub e o código do terminal, TRANCADOS COM SENHA (AES-GCM; sem a senha ninguém lê). Na NUVEM (GitHub) os segredos nunca vão.
No app original ele tinha estas funções/partes: ghTok, repoBk, b64, deb64, juntar, segredosAtuais, chaveDaSenha, paraB64, trancar, destrancar, aplicarSegredos, aplicar, baixar, lerConteudo, totalMsgs, mandar, slug, convMd.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 10 — `js/55-anexar.js` (era `js/48-anexar.js`, 86 linhas)

```text
Crie js/55-anexar.js. Ele faz: 48-anexar (26/12-T) · tudo em JS, sem janelinha 📎 Do celular — põe QUALQUER arquivo de texto/código na conversa; imagens são REDUZIDAS (e várias podem virar UMA só) ⬇ / 📤 em cada bloco de código — baixa como arquivo / manda para um repositório 📤 Repositório — manda arquivos do celular (ou o código) para um repositório: acha pelo nome ou cria PRIVADO.
No app original ele tinha estas funções/partes: extDe, carregarImg, paraJpeg, reduzir, juntar, pintarImgs, painel, b64bytes, repoCerto, porArq, abrirRepo, abrirOque, tam.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 11 — `js/60-converter.js` (era `js/50-converter.js`, 28 linhas)

```text
Crie js/60-converter.js. Ele faz: 50-converter.
No app original ele tinha estas funções/partes: TAM, nomeSaida, assinatura, pedido, codigoDe, linhas, guardar, preparar, desenhar, pacote.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 12 — `js/65-previa-viva.js` (era `js/55-previa-viva.js`, 26 linhas)

```text
Crie js/65-previa-viva.js. Ele faz: previa-viva.
No app original ele tinha estas funções/partes: ext, b64, carregarBabel, montar, dirDe, norm, achar, resolver, dataUri, cssCom, modulo, visita, aviso, bin.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 13 — `js/70-testar.js` (era `js/56-testar.js`, 57 linhas)

```text
Crie js/70-testar.js. Ele faz: 56-testar (24/12-K) · 👁 TESTAR código e projeto aqui dentro (sem IA, sem servidor) - código que a IA mandou: HTML/CSS/JS roda na hora; JSX/TSX vira tela (React na hora, precisa de internet) - arquivo do projeto: monta a página com os CSS/JS do próprio projeto; tela .tsx/.jsx com os imports do projeto - ⬇ baixar com a extensão certa. Erros aparecem numa faixa vermelha em cima.
No app original ele tinha estas funções/partes: seg, resolver, ehReact, paginaHTML, paginaReact, junta, acha, req, paginaDe, abrirPainel, rodar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 14 — `js/75-kit.js` (era `js/57-kit.js`, 89 linhas)

```text
Crie js/75-kit.js. Ele faz: 57-kit (24/12-L) · 🧰 KIT — botões prontos, um toque e vai (resultado na pasta Download) 📚 Juntar tudo em 1 .md · 📦 .zip · 🧪 Checar sintaxe e imports · 🔁 TSX → JS SEM IA (TypeScript de verdade) 🧱 Modularizar: o que já é JS vira módulo no 📝 Rascunho e a IA faz SÓ o index + moldura (gasta pouco).
No app original ele tinha estas funções/partes: lib, arqs, juntarMD, equilibrio, checarUm, resolver, importsQuebrados, existe, checar, tsx2js, htmlGrande, separarHTML, assinatura, modularizar, desenhar.
O original usava as bibliotecas react: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 15 — `js/80-receitas.js` (era `js/58-receitas.js`, 77 linhas)

```text
Crie js/80-receitas.js. Ele faz: 58-receitas (25/12) · 📒 RECEITAS e PLAYGROUND — o que você guarda NÃO se perde - guarda comandos (▶ roda no terminal), códigos (👁 vê funcionando) e notas/.md - tira as receitas de um arquivo .md sozinho (cada bloco de código vira uma receita) - 📒 em cada bloco de código da conversa e do 📖 Ler .md.
No app original ele tinha estas funções/partes: todas, gravar, tipoDe, tituloDe, guardar, doMD, pintar, form, mdDeTodas, montar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 16 — `js/85-58b-playground.js` (era `js/58b-playground.js`, 22 linhas)

```text
Crie js/85-58b-playground.js. Ele faz: 58b-playground (26/12) · 🧪 PLAYGROUND igual ao do mini jurídico / Replit - HTML, ⚛ React/TSX, 🐍 Python, 📑 Markdown (vira página, ⌨️ em cada comando), JS (mostra o console), JSON (conferido) - ⬆ importa arquivo ou .zip · 💾 salva (fica em upu-playground → vai junto no ☁️ Backup) - ⌨️ manda para o terminal do Um por Um · ↩ Chat devolve o código para a conversa.
No app original ele tinha estas funções/partes: ler, gravar, igual, terminal, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 17 — `js/90-salvar.js` (era `js/59-salvar.js`, 67 linhas)

```text
Crie js/90-salvar.js. Ele faz: 59-salvar (26/12) · 💾 SALVAR — tudo num lugar só, bem à vista (botão lá em cima) - esta conversa: ⬇ baixar .md (abre o menu do Android para salvar), 📋 copiar inteira, ☁️ mandar para o GitHub - 📥 importar conversa (.md) — volta a ser conversa do Um por Um - ☁️ backup de TUDO no GitHub / ⬇ backup completo em arquivo.
No app original ele tinha estas funções/partes: convMD, mdParaConversa, painel, b64, trab.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 18 — `js/91-previa.js` (era `js/60-previa.js`, 17 linhas)

```text
Crie js/91-previa.js. Ele faz: 60-previa.
No app original ele tinha estas funções/partes: conjunto, lista, achaIndex, espiar, rodar, pintarLista, desenhar, paginaMontada.
O original usava as bibliotecas react, react-dom: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 19 — `js/92-terminal.js` (era `js/70-terminal.js`, 50 linhas)

```text
Crie js/92-terminal.js. Ele faz: 70-terminal.
No app original ele tinha estas funções/partes: auto, tok, ligado, acharEnderecos, pintarPortas, verPorta, escrever, status, conectar, mandar, cmd, levarProjeto, desenhar, rodar, verificar, gerarExe, __init__, log_message.
Ele chamava estes endereços: /pc/verificar, http://127.0.0.1:, /pc/preparar-exe. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 20 — `js/93-prontos.js` (era `js/72-prontos.js`, 35 linhas)

```text
Crie js/93-prontos.js. Ele faz: 72-prontos — ⚡ Comandos prontos: aperta e roda sozinho no terminal conectado (Termux). Nada é apagado sem você confirmar; "limpar" só MOVE para Download/_PARA_APAGAR.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 21 — `js/94-playground-replit.js` (era `js/lib/playground-replit.js`, 264 linhas)

```text
Crie js/94-playground-replit.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ESC, App, completo, limparDoc, detectar, preJSX, docHTML, docReact, mdHtml, inl, fechar, docReactViva, documento, doZip, pasta, junta, achar, abrir.
O original usava as bibliotecas react, react-dom: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 22 — `js/95-previa-viva.js` (era `js/lib/previa-viva.js`, 128 linhas)

```text
Crie js/95-previa-viva.js. Ele faz: AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODULAR Pega TODOS os arquivos do projeto e monta UMA página que roda sozinha: - CSS (com imagens/fontes de dentro), scripts normais, na ordem do index; - módulos (import/export) que chamam outros módulos — inclusive .ts/.tsx/.jsx;.
No app original ele tinha estas funções/partes: ext, b64, carregarBabel, montar, dirDe, norm, achar, resolver, dataUri, cssCom, modulo, visita, aviso, bin.
Ele chamava estes endereços: dados/x.json. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 23 — `js/96-hub.js` (era `hub.html`, 81 linhas)

```text
Crie js/96-hub.js. Ele faz: SK-Um-por-Um-24-12-T — SK-Um-por-Um-24-12-T.
No app original ele tinha estas funções/partes: rec, esc, card, show.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 24 — `js/97-inicio.js` (era `index.html`, 81 linhas)

```text
Crie js/97-inicio.js. Ele faz: SK Um por Um.
Ele usa o que já foi criado em: js/10-base.js, js/15-projeto.js, js/20-mapa.js, js/25-fatiar.js, js/35-voz-kit.js, js/30-ia.js, js/55-anexar.js, js/40-rascunho.js, js/45-molde.js, js/50-nuvem.js, js/60-converter.js, js/65-previa-viva.js, js/70-testar.js, js/75-kit.js, js/95-previa-viva.js, js/94-playground-replit.js, js/80-receitas.js, js/85-58b-playground.js, js/90-salvar.js, js/91-previa.js, js/92-terminal.js, js/93-prontos.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 25 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-base.js, js/15-projeto.js, js/20-mapa.js, js/25-fatiar.js, js/30-ia.js, js/35-voz-kit.js, js/40-rascunho.js, js/45-molde.js, js/50-nuvem.js, js/55-anexar.js, js/60-converter.js, js/65-previa-viva.js, js/70-testar.js, js/75-kit.js, js/80-receitas.js, js/85-58b-playground.js, js/90-salvar.js, js/91-previa.js, js/92-terminal.js, js/93-prontos.js, js/94-playground-replit.js, js/95-previa-viva.js, js/96-hub.js, js/97-inicio.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.
