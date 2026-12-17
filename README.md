# Fleet Hub

Fleet and Equipment Hub for Orlo Junk Removal: truck status, pre-trips, kits and gear, the shop, and the TV wallboard.

This is the clickable Version 1 prototype, built from the Fleet Hub design canvas. All data is sample data: trucks, equipment, people and dates are placeholders.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open the address Vite prints. The home page lists every screen.

Other scripts: `npm run build` (type-check and production build), `npm run preview` (serve the build), `npm run lint` (oxlint).

## Screens

| Group             | Route            | Screen                                                             |
| ----------------- | ---------------- | ------------------------------------------------------------------ |
| Version 1         | `/v1/operations` | Operations Center: status, swap, daily assignments                 |
|                   | `/v1/field`      | Field: pre-trip with photos (phone, offline)                       |
|                   | `/v1/field-kit`  | Field: load out, specialty checkout, strip-down (phone)            |
|                   | `/v1/wallboard`  | Wallboard: Ready board and Morning launch (TV, 1920 × 1080)        |
|                   | `/v1/service`    | Technical Service Center: issues and clearing holds                |
|                   | `/v1/equipment`  | Equipment and kits                                                 |
|                   | `/v1/admin`      | Administration: users and stacked roles                            |
| v0.4 exploration  | `/explore/...`   | Sign in, Operations Center, Field, Admin, People, Schedule, Assets |
| Later (V2 and V3) | `/later/...`     | Service, Work order, Checks, Dashboard, Reports, Finance, Jobs     |

Routes use a hash (`/#/v1/operations`), so the build works on any static host.

## How the code is laid out

- `src/screens/` has one component per screen, with its styles next to it (`V1Ops.tsx`, `V1Ops.css`). Each screen's CSS is scoped under a `screen-…` class on its root, so the screens don't affect each other.
- `src/lib/ScreenComponent.ts` is the base class for screens. A screen keeps its sample data and interaction state in `state`, works out what to show in `renderVals()`, and `render()` only reads from that result. To connect real data, replace the sample arrays in `renderVals()` and keep the markup.
- `src/app/screens.ts` lists every screen with its route and frame. `src/app/frames.tsx` holds the three frames: a full-window page for desktop screens, a phone frame (390 × 844 on a large window, full screen on a phone), and a TV frame that scales the 1920 × 1080 wallboard to fit the window.
- `src/app/Home.tsx` is the index of screens.
- Fonts are Inter and Space Grotesk from Google Fonts, loaded in `index.html`. The Orlo logos are in `src/assets`.
