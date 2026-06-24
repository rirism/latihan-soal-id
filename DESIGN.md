# Design Brief — Platform Latihan Soal

## Overview
Platform latihan soal Indonesia dengan desain profesional, modern, dan fokus pada pengalaman belajar yang nyaman. Warna menarik dan mudah dibaca.

## Palette

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| background | 0.99 0.005 260 | 0.145 0.014 260 | Page background |
| foreground | 0.15 0.01 260 | 0.95 0.01 260 | Primary text |
| card | 1.0 0.0 0 | 0.18 0.014 260 | Card surfaces |
| primary | 0.42 0.14 240 | 0.75 0.15 190 | CTAs, links, active states |
| secondary | 0.95 0.01 260 | 0.22 0.02 260 | Secondary buttons, badges |
| muted | 0.95 0.01 260 | 0.22 0.02 260 | Subtle backgrounds |
| accent | 0.65 0.18 25 | 0.75 0.15 190 | Highlights, progress, success accents |
| destructive | 0.55 0.22 25 | 0.65 0.19 22 | Errors, delete actions |
| success | 0.55 0.18 150 | 0.6 0.16 150 | Success states |
| warning | 0.7 0.15 85 | 0.72 0.15 85 | Warnings, pending |
| border | 0.9 0.01 260 | 0.28 0.02 260 | Dividers, input borders |
| ring | 0.42 0.14 240 | 0.75 0.15 190 | Focus rings |

## Typography

| Role | Font | Weights | Usage |
|------|------|---------|-------|
| Display | Space Grotesk | 300–700 | Headlines, hero text, brand |
| Body | DM Sans | 100–900 | Body copy, UI labels, forms |
| Mono | Geist Mono | 100–900 | Code, data, timers, scores |

Scale: base 16px, ratio 1.25. Hero 3.815rem, H1 3.052rem, H2 2.441rem, H3 1.953rem, H4 1.563rem, Body 1rem, Small 0.8rem.

## Structural Zones

| Zone | Background | Border | Shadow |
|------|-----------|--------|--------|
| Header | bg-card | border-b | shadow-subtle |
| Hero | bg-background | — | — |
| Content sections | bg-background / bg-muted/30 alternating | — | — |
| Cards | bg-card | border | shadow-subtle |
| Footer | bg-muted/40 | border-t | — |

## Component Patterns

- **Buttons**: Primary uses gradient-primary; secondary uses bg-secondary. Border-radius from --radius. Hover: scale(1.02) + shadow-elevated.
- **Cards**: bg-card, border, shadow-subtle. Hover: shadow-elevated + translateY(-2px).
- **Inputs**: bg-background, border-input, focus:ring-2 ring-primary.
- **Badges**: Small rounded pills. Success/warning/destructive use semantic colors.
- **Progress / Timer**: accent color for progress bars; mono font for timer digits.

## Motion

- Entrance: fade-in, slide-up, scale-in via Tailwind animations.
- Hover: transition-smooth on all interactive elements.
- Stagger: delay index * 0.1s for lists and grids.
- Respect prefers-reduced-motion.

## Accessibility

- Focus rings visible on all interactive elements.
- Color contrast meets WCAG AA.
- Semantic HTML: nav, main, section, article, footer.
- aria-label on icon-only buttons.
