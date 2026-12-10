[English](./README.md) | [繁體中文](./README.zh-TW.md)

# ShowXD Portfolio

Personal portfolio website for Xue Yi-Zhan (阿薛) — Backend Engineer.

**Live site:** https://showxd.github.io

## Tech Stack

- **Framework:** Vue 3 + TypeScript
- **Build Tool:** Vite 6
- **CSS:** UnoCSS (utility-first)
- **Deployment:** GitHub Pages (via GitHub Actions)

## Features

- Single page with anchor navigation, so every section can be deep-linked
- Keyboard accessible: skip link, visible focus, and `prefers-reduced-motion` support
- **Language switching** — English / 繁體中文 (persisted in localStorage)
- Fully responsive

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build & Preview

```bash
npm run build
npm run preview
```

## Deployment

Pushes to `main` automatically deploy via GitHub Actions → `gh-pages` branch → GitHub Pages.

## Customization

| File | What to change |
|------|---------------|
| `src/data/profile.ts` | Name, bio, avatar, stats |
| `src/data/skills.ts` | Skills list |
| `src/data/projects.ts` | Projects |
| `src/data/experience.ts` | Work experience |
| `src/data/social.ts` | GitHub, LinkedIn URLs |
| `public/images/avatar.jpg` | Profile photo |
| `src/locales/en.ts` | English translations (bio, project descriptions, UI labels) |
| `src/locales/zh-TW.ts` | Traditional Chinese translations |
