# Agent Instructions

## Source of Truth for CV / Profile

The canonical CV data for Germán Alonso Figueroa Fernández is located at:

`.docs/German_Figueroa_CV_AnalistaFullStack.md`

When generating or updating the AI assistant prompt (`gemini-prompt.txt`) or the Make.com blueprint (`Chat CV - Asistente Virtual + Agenda.blueprint (1).json`), always reference this file for accurate experience, skills, education, and certifications data. The portfolio `src/data/*.ts` files are secondary and may not reflect the full CV detail.

## Toolchain & Commands

- **Package manager**: pnpm (not npm). Install with `pnpm install`.
- **Dev**: `pnpm dev` (starts Astro dev server)
- **Build**: `pnpm build` (outputs static site to `dist/`)
- **Preview**: `pnpm preview` (serves built `dist/` locally)
- **No typecheck, lint, or test commands exist** — run `pnpm build` to verify correctness
- **No CI/CD, no gitignore** — create `.gitignore` and `.github/workflows/*` as needed

## Framework & Config Quirks

- **Astro 5 + React 19 + Tailwind 3**. Pure SSG (no SSR).
- **Tailwind dark mode**: selector strategy via `data-theme` attribute on `<html>`: `['selector', '[data-theme="dark"]']`. NOT the default `class` strategy.
- **`applyBaseStyles: false`** in `@astrojs/tailwind`. Base styles are manually applied via `@tailwind base` in `src/styles/globals.css`.
- **Alias `@/*` → `src/*`** is configured in `tsconfig.json` but **not used** in code. All imports use relative paths (e.g., `../../data/profile`). Do not introduce `@/` imports without migrating existing code.
- **Material Symbols** icon font loaded from Google Fonts CDN — icons use `<span class="material-symbols-outlined">icon_name</span>`.
- **Google Fonts**: Space Grotesk (headings), Inter (body), JetBrains Mono (code) via CDN.
- **Custom design tokens**: Tailwind config extends `colors` with CSS variable references (`var(--color-*)`). Actual values are in `globals.css` `:root` / `[data-theme="dark"]`. Custom spacing and font-size scales also defined in Tailwind config.
- **Theme persistence**: An inline `<script is:inline>` in `src/layouts/Layout.astro` reads `localStorage` before paint to prevent flash (FOIT).

## Component Architecture

- **~90% Astro `.astro` files**. One React component: `src/components/layout/ThemeToggle.tsx` (hydrated via `client:load`).
- **Client-side interactivity** (scroll animations, mobile menu, chat modal, scroll-to-top) is **vanilla JS** in `<script>` tags inside Astro components — not React state.
- **Chat**: Entirely self-contained vanilla JS in `src/components/layout/Chat.astro` `<script>` tag. Sends POST to Make.com webhook (`.env`: `PUBLIC_CHAT_WEBHOOK_URL`), receives JSON reply. No React, no framework.
- **Make.com is the backend** — Gemini AI processes messages, routes intents (`reply` vs `schedule`), optionally creates Google Calendar events via webhook response.

## Data Layer

- `src/data/*.ts` holds all content (profile, experience, projects, stack, navigation, chat config).
- No CMS, no content collections. Plain TypeScript exports consumed directly by Astro components.

## Key Files

| File | Purpose |
|------|---------|
| `.docs/German_Figueroa_CV_AnalistaFullStack.md` | Canonical CV (source of truth) |
| `.docs/gemini-prompt.txt` | AI assistant prompt used in Make.com scenario |
| `.docs/Chat CV - Asistente Virtual + Agenda.blueprint (1).json` | Make.com scenario blueprint |
| `.docs/make-setup-guide.md` | Manual Make.com scenario setup instructions |
| `src/components/layout/Chat.astro` | Chat UI — vanilla JS webhook client |
| `src/styles/globals.css` | Tailwind directives + light/dark CSS custom properties |
