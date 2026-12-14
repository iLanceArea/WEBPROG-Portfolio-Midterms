# Lance Eleria | Developer Portfolio

Single Page Application built with **React + Vite** and **Tailwind CSS v4**, deployed to **GitHub Pages**.

## Features
- Responsive navbar with mobile menu toggle and scroll-spy
- Hero, About, Experience, Projects, Skills, Achievements, Contact, Footer
- **Persistent dark/light mode** (`useState` + `useEffect` + `localStorage`, no flash on reload)
- Project **search + status filter** (`useMemo`, `useRef`) and **details modal** (portal, Esc to close)
- **Controlled contact form** with live validation
- **Live GitHub repositories** via the public API (`useEffect`, `async/await`, `try/catch`, loading + error UI)
- Multi-page routing with `react-router-dom` (`/` and `/gallery`, HashRouter)
- All repeating content lives in `src/data/profile.js` and is rendered with `.map()` + unique keys

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy (GitHub Pages)
1. Push to the `main` branch of a public repo.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push.
4. Live at `https://<username>.github.io/<repo-name>/`.

## Customize
Edit `src/data/profile.js` (content, links, email) and drop images in `public/images/`.
