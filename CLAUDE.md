# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev`: dev server at http://localhost:3000 (French) and http://localhost:3000/en (English).
- `npm run build` / `npm start`: production build and server. The build needs no environment variable.
- `npm run lint`: ESLint (flat config).
- `npm run typecheck`: generates route types, then runs `tsc --noEmit`.
- There is no test framework.

`next dev` writes and maintains `AGENTS.md`. Keep that file committed, otherwise it comes back as an uncommitted change.

## Environment

`NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` are read at build time. If one is missing, the contact form is not rendered and only the email, phone and links remain. The field names `user_name`, `user_email` and `message` must match the EmailJS template.

## Deployment

Vercel deploys `main` to production and builds a preview for every other pushed branch.

## Architecture

Static one-page portfolio for recruiters, on the Next.js 16 App Router with CSS Modules. No database, no API routes, no UI library.

**Two root layouts.** `src/app/(fr)/` serves `/` and `src/app/(en)/en/` serves `/en`, each with its own `<html lang>`; there is no `src/app/layout.tsx`. Both pages render `components/PortfolioPage.tsx` with a locale. As a result:
- links between languages are plain `<a>` tags, because changing root layout needs a full page load;
- `app/opengraph-image.tsx` is not attached to the pages automatically, so `lib/metadata.ts` declares it.

**Content.** All text lives in `src/content/fr.ts` and `en.ts`, both typed by `Content` in `types.ts`: a missing translation fails the build. Data shared by both languages (contact details, URLs, tech lists, screenshots, map lines) is in `site.ts`. Adding a project means a new `ProjectId`, an entry in `projects` in `site.ts`, and its text in both languages.

The text comes from the CV served at `public/cv.pdf`. Keep the site and the CV consistent, and do not add figures, clients or projects that are not in the CV.

**Migration map.** `MigrationMap.tsx` draws one line per site across the `stages` Laravel, React and Next.js, and shows the selected site's screenshot. `mapSites` in `site.ts` must stay sorted by `start`, because the shared station capsules span the first N rows. `planned: true` draws the last step dashed. The grid in `MigrationMap.module.css` assumes 3 stages and 4 lines.

Only `MigrationMap`, `ContactForm` and `ThemeToggle` are client components.

**Design rules.** The owner rejects anything that looks AI-generated: earlier versions with Overpass, a pale blue-grey background with a petrol accent, oversized titles and heavy/light title contrast were all refused. What was kept:
- Arial (system font, no web font), in 400 and 700, without negative letter-spacing.
- White page, near-black text and accent. Colour comes only from the orange, purple and green lines of the map and the MM monogram (`Monogram.tsx`), which are the real colours of the Fibladi sites.
- Variables are in `src/app/globals.css`; `opengraph-image.tsx` and `icon.svg` repeat the values as hex because CSS variables do not work there.
- Motion only follows a user action and respects `prefers-reduced-motion`.

**Light and dark mode.** `data-theme` on `<html>` is the single source of truth. An inline script from `lib/theme.ts`, in the `<head>` of both root layouts, sets it before first paint from `localStorage`, or from the system preference if the visitor never chose. `ThemeToggle` only flips it. Never hardcode a colour in a CSS module: define it in both blocks of `globals.css`, with at least 4.5:1 contrast for text and 3:1 for the map lines. `themeColors` repeats `--bg` for the browser bar.

**Sticky header.** On mobile the header has a negative `top`, so only the navigation row stays visible while scrolling. That value depends on the height of the logo row in `Header.module.css`. `scroll-padding-top` in `globals.css` keeps anchors and focused elements below it.

Screenshots in `src/assets/` are 1280×800 captures of the public home pages (the Projects page for loubaretanche.dz). Avoid personal data, logged-in views and news photos in them.
