# Krushna Malode — Portfolio

A modern, fully responsive React portfolio built with Vite, plain CSS
(no framework/UI kit), and [lucide-react](https://lucide.dev) icons.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This outputs a static site to `dist/` that you can deploy anywhere
(Netlify, Vercel, GitHub Pages, etc).

## Project structure

```
├── index.html          Vite entry HTML
├── public/
│   └── photo.jpg        Profile photo
├── src/
│   ├── main.jsx          React root
│   ├── App.jsx           All page sections (Nav, Hero, About, Stack,
│   │                     Projects, Team, Education, Contact)
│   └── index.css         Design system (colors, type, layout, responsive)
└── package.json
```

## Editing content

Everything text-based (name, bio, projects, links) lives directly in
`src/App.jsx` as plain JS objects/JSX — no CMS, just edit and save.
Colors, spacing, and fonts are defined as CSS variables at the top of
`src/index.css` under `:root`.

## Deploy quickly

- **Vercel / Netlify**: import the repo, framework preset "Vite", build
  command `npm run build`, output directory `dist`.
- **GitHub Pages**: run `npm run build`, then push the contents of
  `dist/` to a `gh-pages` branch (or use the `gh-pages` npm package).
