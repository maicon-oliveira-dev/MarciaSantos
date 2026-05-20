# Márcia Santos Landing

Landing page em `HTML + CSS + JavaScript` puro.

## Estrutura final

- `index.html`
- `styles.css`
- `script.js`
- `favicon.svg`
- `assets/marcia-portrait.jpg`

## O que editar antes de publicar

Abra `script.js` e ajuste:

```js
const siteConfig = {
  whatsappNumber: "5511999999999",
  instagramUrl: "https://instagram.com/seuusuario",
  linkedinUrl: "https://linkedin.com/in/seuusuario",
};
```

## Publicar no GitHub Pages

1. Suba os arquivos para o GitHub.
2. Vá em `Settings > Pages`.
3. Em `Build and deployment`, escolha `Deploy from a branch`.
4. Selecione a branch `main` e a pasta `/ (root)`.

## Rodar localmente

Você pode abrir `index.html` direto no navegador.

Se quiser usar um servidor local:

```bash
python -m http.server 5500
```

Depois abra `http://localhost:5500`.
