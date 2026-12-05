# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers and teams evaluating John Barry for a full-time role. They arrive from a CV, LinkedIn or a referral, skim in under a minute, and decide whether to open a project or reach out.

## Product Purpose

A personal portfolio that files John as a **creative technologist** at first glance and backs it with shipped work: museum installations, real-time systems, hardware, esports tooling and desktop tools. Success is a hiring manager understanding his range and how he works, then contacting him or downloading the CV.

## Positioning

Ten years across interactive media (UQAM, Simbioz museum installations), real-time hardware systems (Navak, monotub) and, recently, desktop tools built by directing AI coding agents end to end. The claim: he frames the product, makes the architecture and design calls, reviews and ships — regardless of who typed the code.

## Operating Context

- Visitors usually land on the home page; project detail is opened on demand.
- Bilingual: English and French (next-intl, `messages/en.json`, `messages/fr.json`).
- A maintenance switch in /admin/settings (`site_settings.maintenance`) sends every public route to `/maintenance`. The admin bypasses it through draft mode (/admin/preview). The site is currently in maintenance.
- Deployed on Vercel.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind 4, framer-motion, next-intl. Project content lives in Neon Postgres (`projects` table, bilingual, schema in `db/schema.sql`), edited through `/admin`. Admin saves are drafts (`projects`, `copy_overrides`); the site reads `published_*`, which Publish replaces in one transaction. Draft mode (/admin/preview) shows the drafts.
- Each project must state how it was built. Projects where John directed AI agents (offhand, squiggle, noted, overview, and others where it applies) say so plainly; John does not claim Rust or languages he does not write as skills.
- Transparency is a quiet fact on each project, not a banner or apology.
- A PS1-style 3D model of John running in the header is a deferred idea; the hero must be able to host it later without a redesign.

## Brand Commitments

- Name: John Barry. GitHub handle: Genoux. LinkedIn: jhnbrry.
- Role label: creative technologist.
- Voice: plain, specific, short. No hype words. Full rules in `COPY.md`.

## Evidence on Hand

- Existing projects with copy and images: Navak Dashboard, ARAM Draft Pick, Lowping, STROF i23, Watershed Wonders (`projects` table, `public/projects/`).
- Projects to add (from public GitHub READMEs): offhand (local push-to-talk dictation, Linux), squiggle (system-wide grammar underlines, macOS/Hyprland), noted (one-keypress scratchpad, Tauri), overview (monitor for Claude Code / Codex sessions, Tauri), monotub (ESP32 firmware + MQTT server + web dashboard + TUI grow-chamber controller), signal (shared design system for Overview and related apps).
- CV, GitHub, LinkedIn, email and the hero photo credit: the `profile` table, edited in /admin/profile. The CV is served at /cv, which redirects to the uploaded PDF.
- No testimonials, metrics, employer logos or press beyond the UQAM article and Simbioz portfolio links. Do not fabricate any.
- Screenshots for the new projects do not exist yet in this repo.

## Product Principles

1. Range is the story: installations, hardware, real-time, tools — show the spread in one glance.
2. Honest authorship over impressive authorship. Say what he did on each project.
3. The work leads; the site recedes.
4. Fast to skim, deep on demand.
