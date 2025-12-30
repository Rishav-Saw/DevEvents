# Dev Events — The Hub for Every Dev Event 🎟️

A concise, modern **Next.js + TypeScript** project showcasing developer events (hackathons, meetups, conferences) with polished UI components, Tailwind styling, and static docs in `public/docs`.

This README covers setup, structure, usage, deployment, and how to add new event-doc links.

---

## Table of Contents
- 📌 Project Overview
- ⚙️ Tech Stack
- 🚀 Quick Start
- 🗂️ Project Structure
- 🔧 How It Works
- 📝 Adding Events & Docs
- 🧪 Scripts & Testing
- 📦 Deployment
- 🤝 Contributing
- ❗ Troubleshooting
- 📄 License & Contact

---

## 📌 Project Overview
**Dev Events** is a small Next.js app built with the app-router and TypeScript to showcase featured developer events. It uses reusable components (like `EventCard`) and static markdown docs stored in `public/docs` that can be linked directly from event cards.

---

## ⚙️ Tech Stack
- **Next.js (App Router)** — server & routing
- **TypeScript** — type safety
- **Tailwind CSS** — styling
- **Next/Image** — image optimization
- Static docs served from `public/docs` (accessible at `/docs/<file>.md`)

---

## 🚀 Quick Start

**Prerequisites:**
- Node.js 18+ (or your project's required version)
- npm or yarn

**Commands:**

```bash
# install dependencies
npm install

# dev server
npm run dev

# build
npm run build

# start production server
npm start

# lint
npm run lint
```

---

## 🗂️ Project Structure (important files)
- `app/` — main pages (app-router)
  - `page.tsx` — home page, renders featured events list
- `components/`
  - `EventCard.tsx` — event UI (now supports optional `href` to override default `/events/{slug}`)
  - `ExploreBtn.tsx`, `Navbar.tsx`, `LightRays.tsx` — UI pieces
- `lib/constants.ts` — events data (array of events)
- `public/`
  - `docs/` — markdown docs (e.g., `NextjsReactTailwind.md`, `ReduxandRtk.md`, `ShadcnHookZod.md`)
  - `images/` — images used in cards
- `globals.css` / `postcss.config.mjs` / `tailwind.config` — styling and Tailwind config

---

## 🔧 How It Works

- The home page maps `events` from `lib/constants.ts` and renders `EventCard` for each.
- `EventCard` normally links to `/events/{slug}`.
- An optional `href` prop allows overriding the card link (used to link to markdown docs in `/docs/`).
- Static markdown files in `public/docs` are accessible directly by path: `/docs/<file>.md`.

**Example:** The first three cards have been linked to:
- `/docs/NextjsReactTailwind.md`
- `/docs/ReduxandRtk.md`
- `/docs/ShadcnHookZod.md`

> Note: The markdown files are static assets; linking to `/docs/<file>.md` will open the raw markdown in the browser.

---

## 📝 Adding Events & Docs

**To add a new event:**
1. Add an entry in `lib/constants.ts`:

```ts
{
  slug: "your-event-slug",
  image: "/images/your-image.png",
  title: "Your Event",
  location: "City, ST",
  date: "Date",
  time: "Time"
}
```

**To add a doc:**
1. Drop a `.md` file into `public/docs/` (e.g., `MyEventGuide.md`).
2. Link it to a card:
   - Use the `href` prop when rendering `EventCard` in `app/page.tsx`:

```tsx
<EventCard {...event} href="/docs/MyEventGuide.md" />
```

   - Or programmatically add a conditional mapping if you prefer an index-based approach.

**Tip:** If you want the doc to open in a new tab, wrap the card link or use anchor attributes like `target="_blank" rel="noopener noreferrer"`.

---

## 🧪 Scripts & Testing
- `npm run dev` — runs Next.js dev server
- `npm run build` — builds the production app
- `npm start` — starts the production server
- `npm run lint` — runs linter (if configured)

Add tests with your preferred test runner (Jest, Vitest, etc.) as needed.

---

## 📦 Deployment
**Recommended:** Vercel (native Next.js support)
1. Push repo to GitHub/GitLab.
2. Connect repo in Vercel; it auto-detects Next.js.
3. Set environment variables (if any).
4. Deploy — Vercel builds and hosts the app.

You can also deploy anywhere that supports Node servers/static hosting.

---

## 🤝 Contributing
- Fork → branch → PR
- Follow coding conventions (TypeScript, Tailwind utility classes)
- Add tests for new behavior
- Keep changes minimal and documented in PR descriptions

---

## ❗ Troubleshooting & Tips
- Images not loading? Ensure `public/images` path matches and the `Image` `src` is correct.
- Linking docs: files under `public/docs` are served at `/docs/<filename>.md` — check the filename spelling.
- TypeScript complaints: run `npm run build` to see errors and fix types in `components` or `lib`.

---

## 📄 License & Contact
- License: Add your preferred license (e.g., MIT) to a `LICENSE` file.
- Contact: Open an issue or create a PR for any improvements.

---