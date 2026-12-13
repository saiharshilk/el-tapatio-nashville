# El Tapatío — website

Marketing site for **El Tapatío**, a Mexican restaurant at 3611 Nolensville Pk, Nashville, TN 37211 · (615) 445-7781.

- Live: https://saiharshilk.github.io/el-tapatio-nashville/
- Stack: Vite + React + TypeScript, Tailwind (tokens in `src/theme/tokens.css`), React Three Fiber + drei + postprocessing for the hero, Framer Motion for UI motion.
- Deploys to GitHub Pages from `main` via `.github/workflows/deploy.yml`.

> **Status: concept / preview.** Until the owner approves it, the site shows a "Concept site" line in the footer and sends `<meta name="robots" content="noindex">`. Both are controlled by `isApprovedByOwner` in `src/content/business.ts`.

## Where things live

| What | File |
| --- | --- |
| All business facts (address, phone, hours, dishes, reviews, flags) | `src/content/business.ts` |
| All UI text, English + Spanish | `src/content/i18n.ts` |
| Colors, fonts, spacing | `src/theme/tokens.css` |
| Open/closed logic (handles closing after midnight, America/Chicago) | `src/lib/hours.ts` |
| 3D hero scene (procedural agave field, blown-glass cantarito, embers) | `src/three/HeroScene.tsx` |
| Owner photos (none yet) | `public/photos/` |

Everything the site says comes from `business.ts`. Items marked `TODO` there are unconfirmed and are hidden or replaced with "Call us" text on the site.

## Owner checklist

1. **Hours.** Only "Saturday: closes 1 AM" is confirmed. Fill `hours` in `business.ts` (24h, e.g. `sat: { open: '10:00', close: '01:00' }`). The live "Open now" badge turns on by itself.
2. **Ordering site.** Is http://ordereltapatio2.com/ your official ordering site? If yes, set `orderLinkConfirmed: true`.
3. **Other locations.** The ordering domain ends in "2". Is there a second location? The site claims none.
4. **Menu & prices.** Add items to `menu` in `business.ts`. Only categories with items are shown.
5. **Neighborhood wording.** Draft: "Nolensville Pike corridor, South Nashville" (hidden until confirmed).
6. **Origin.** Are the owners from Guadalajara / Jalisco? The site only explains the word "tapatío" and does not claim this (`jaliscoOriginConfirmed: false`).
7. **Social links** → `social` in `business.ts`.
8. **Photos** → add files to `public/photos/` and set `photo` on each dish.
9. **Approval** → set `isApprovedByOwner: true` to remove the concept line and `noindex`.

## Develop

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build to dist/
npm run preview    # serve dist/ at http://localhost:4173/el-tapatio-nashville/
```

## Lighthouse (mobile)

_Filled in after deploy._

## License

Code: MIT (see `LICENSE`). The El Tapatío name, business information and any owner photos belong to El Tapatío and are not covered by the license.
