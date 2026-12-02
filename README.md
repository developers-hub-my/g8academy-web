# g8academy-web

The marketing site and landing page for **DevHub Academy** — the micro-credential learning platform by Developers Hub Sdn Bhd. (`g8academy` is the internal project code.)

Static Astro build. Client-side JavaScript is limited to three small scripts: the theme toggle, the series topic filter and the verify form. The FAQ and mobile menu use native `<details>`.

## Stack

| Piece | Choice |
|-------|--------|
| Framework | Astro 7 (static output) |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` |
| Fonts | Inter + JetBrains Mono (Google Fonts) |
| SEO | `@astrojs/sitemap`, canonical URLs, Open Graph |

## Commands

```bash
npm install
npm run dev       # dev server
npm run build     # static build to dist/
npm run preview   # serve dist/
```

## Design tokens

All tokens live in `src/styles/global.css` and follow the DevHub Academy brand kit (`07-web/brand-tokens.css`): Midnight `#0F102D` grounds, Coral `#FF637E` CTAs on midnight, Action blue `#155DFC` as the interactive colour, and the three level bars (Fundamentals / Practitioner / Architect). Type is Inter (display = ExtraBold, tight tracking) plus JetBrains Mono.

Logos are inlined verbatim from `src/assets/brand/` (text outlined — never retype the wordmark); level marks are served from `public/brand/`.

Two rules govern colour, and both come from the product, not from taste:

1. **One interactive colour.** `primary` (action blue; sky in dark mode) is the only clickable hue on light grounds; coral is the CTA on midnight bands. `verified` / `expired` / `revoked` are reserved exclusively for credential status.
2. **Status never rides on colour alone.** Every state carries its word. See `src/components/VerifyCard.astro`.

### Theming gotcha

Tailwind v4 does **not** support `@theme` nested inside `@media` — doing so silently hoists the dark values and drops the light palette entirely. Dark mode overrides plain custom properties on `:root` inside a normal media query instead.

`--color-navy` flips light in dark mode, so it must **never** back white text. Use `bg-midnight` (dark in both themes) for midnight bands — see `src/components/sections/Hero.astro`.

## Content

Copy, levels, the launch catalogue, pricing and FAQ live in `src/data/site.ts`. The landing follows the app's former `welcome.blade.php`: same sections, copy and prices. Sections are in `src/components/sections/` and composed in `src/pages/index.astro`.

## Photo credits

Landing photos live in `src/assets/photos/` (optimised at build by `astro:assets`) and are used under the [Unsplash License](https://unsplash.com/license).

| File | Used in | Photo | Photographer |
|---|---|---|---|
| `hero.jpg` | Hero | [unsplash.com/photos/fdGTi4IcaJc](https://unsplash.com/photos/fdGTi4IcaJc) | [Abu Saeid](https://unsplash.com/@abusaeid01) |
| `workshop.jpg` | How it works | [unsplash.com/photos/vBg0dxwfIYM](https://unsplash.com/photos/vBg0dxwfIYM) | [Vitaly Gariev](https://unsplash.com/@silverkblack) |
| `cta.jpg` | Levels band | [unsplash.com/photos/4mHaSX8zvJI](https://unsplash.com/photos/4mHaSX8zvJI) | [Jannis Brandt](https://unsplash.com/@jannisbrandt) |
| `series-laravel.jpg` | Software Engineering Fundamentals | [unsplash.com/photos/OqtafYT5kTw](https://unsplash.com/photos/OqtafYT5kTw) | [Ilya Pavlov](https://unsplash.com/@ilyapavlov) |
| `series-docker.jpg` | DevOps Fundamentals | [unsplash.com/photos/3jtEN0ZxT4Y](https://unsplash.com/photos/3jtEN0ZxT4Y) | [Bernd Dittrich](https://unsplash.com/@hdbernd) |
| `series-gateway.jpg` | DevOps & Platform Engineering | [unsplash.com/photos/VHmBX7FnXw0](https://unsplash.com/photos/VHmBX7FnXw0) | [Domaintechnik](https://unsplash.com/@fslfsl) |
| `series-api.jpg` | API & Integration | [unsplash.com/photos/ieic5Tq8YMk](https://unsplash.com/photos/ieic5Tq8YMk) | [Chris Ried](https://unsplash.com/@cdr6934) |
| `series-identity.jpg` | Observability & Security | [unsplash.com/photos/mT7lXZPjk7U](https://unsplash.com/photos/mT7lXZPjk7U) | [FlyD](https://unsplash.com/@flyd2069) |
| `series-mobile.jpg` | Modern Application Development | [unsplash.com/photos/sScmok4Iq1o](https://unsplash.com/photos/sScmok4Iq1o) | [Balázs Kétyi](https://unsplash.com/@balazsketyi) |
| `series-architecture.jpg` | Solutions Architect | [unsplash.com/photos/26MJGnCM0Wc](https://unsplash.com/photos/26MJGnCM0Wc) | [Kaleidico](https://unsplash.com/@kaleidico) |
| `series-platform.jpg` | Platform & DevOps Architect | [unsplash.com/photos/M5tzZtFCOfs](https://unsplash.com/photos/M5tzZtFCOfs) | [Taylor Vick](https://unsplash.com/@tvick) |
| `teams.jpg` | For teams | [unsplash.com/photos/QckxruozjRg](https://unsplash.com/photos/QckxruozjRg) | [Annie Spratt](https://unsplash.com/@anniespratt) |
| `credentials.jpg` | Verify | [unsplash.com/photos/9si2noVCVH8](https://unsplash.com/photos/9si2noVCVH8) | [Resume Genius](https://unsplash.com/@resumegenius) |
| `step-show.jpg` | FAQ | [unsplash.com/photos/jEpZNyFSQwQ](https://unsplash.com/photos/jEpZNyFSQwQ) | [Vitaly Gariev](https://unsplash.com/@silverkblack) |

---

*Developers Hub Sdn Bhd · devhub.my*
