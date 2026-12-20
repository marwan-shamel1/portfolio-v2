# Portfolio v2

Live: https://portfolio-v2-marwan-shamels-projects.vercel.app

A one-page portfolio built as a Game Boy style "choose a character" screen. Four classes can be picked: Backend Developer, AI Engineer, Data Scientist and Data Analyst. Switching class changes the character art, the role line, the description, the About Me text, the CV the button links to, and which projects are shown.

## Stack

React 18 + Vite, plain CSS, no UI framework. Deployed on Vercel.

## Run locally

```
npm install
npm run dev
npm run build
```

## Structure

- `src/content.js` all copy, plus the per-class content. Edit text here.
- `src/App.jsx` layout, class switcher, the accordion sections.
- `src/styles.css` the four-tone Game Boy palette and the pixel styling.
- `public/chars/` character sprites and the head crops used in the selector.
- `public/cv/` the two CV PDFs the buttons link to.

## Notes

All text comes from my CV and from [my-portofolio](https://github.com/marwan-shamel1/my-portofolio). The four characters are my own pixel art.

Deployed automatically by Vercel on every push to `main`.
