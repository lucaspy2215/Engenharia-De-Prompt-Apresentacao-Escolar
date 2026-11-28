# Desafio do Prompt 🔴⚪⚫

Jogo em que a pessoa escreve um prompt sobre a história do **Colégio Estadual Doutor Elpídio de Almeida (Estadual da Prata)** e recebe uma nota de 0 a 10, com o que acertou, o que faltou e um prompt de referência.

## Como funciona
1. Escolha um entre 5 temas.
2. Escreva o prompt (há pistas opcionais).
3. A avaliação confere 9 critérios: tema, objetivo, papel, contexto, público, formato, exemplo, limites e precisão. A nota é a proporção de acertos, de 0 a 10.

O jogo avalia a qualidade do prompt, não os fatos sobre o colégio.

## Estrutura
`index.html` (página) · `style.css` (visual) · `game.js` (temas, critérios e avaliação)

## Como rodar
Abra o `index.html` no navegador ou use a extensão Live Server.

## Deploy no GitHub Pages
1. Suba os arquivos para um repositório.
2. Em **Settings → Pages**, escolha a branch `main` e a pasta `/ (root)`.
3. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## Evolução com IA
A função `avaliar` em `game.js` está isolada. Para usar uma IA, ela deve chamar um backend próprio (nunca coloque a chave da API no front-end) e devolver `{ nota, itens: [{ nome, ok, msg }] }`.

## Autor
Lucas — [GitHub](https://github.com/lucaspy2215) · [LinkedIn](https://www.linkedin.com/in/lucas-rocha-de-farias-88b837364)
