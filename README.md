# Aditya HQ

Aditya's personal home on the web: a small, evolving map of the things he builds, learns, and explores beyond the screen.

## Stack

- Astro with static output
- TypeScript in strict mode
- CSS and browser APIs for the small interactive details
- GitHub Pages deployment through GitHub Actions

## Run locally

```sh
npm install
npm run dev
```

## Checks

```sh
npm run check
npm run build
```

## GitHub Pages

The deployment workflow builds the site whenever `main` changes. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The site is configured for `https://aadigamedev37.github.io/aditya-hq/`.

## Structure

```text
src/
├── components/       Shared navigation and footer
├── data/             Typed profile and project content
├── layouts/          Shared document shell
├── pages/            Home, now, about, and project routes
├── scripts/          Progressive browser interactions
└── styles/           Global design system
```
