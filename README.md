# Free CAT mock tests

Take past CAT papers as timed mock tests in the browser, with the official answer keys, a sectional score, a full answer review and an estimated percentile.

## Papers

| Paper | Questions | Time per section |
|---|---|---|
| CAT 2020 · Slot 2 | 76 | 40 min |
| CAT 2020 · Slot 3 | 76 | 40 min |
| CAT 2019 · Slot 1 | 100 | 60 min |
| CAT 2019 · Slot 2 | 100 | 60 min |
| CAT 2017 · Slot 1 | 100 | 60 min |
| CAT 2017 · Slot 2 | 100 | 60 min |
| CAT 2019 · Slot 1 (CATKing PDF) | 100 | 60 min |

Answer keys come from the official IIM response sheets. The CATKing copy of 2019 Slot 1 has its Q85 answer corrected to match the official key.

## Features

- **Exam mode:** per-section timer, sections in order, no going back to a finished section.
- **Practice mode:** no timer, free navigation.
- Question palette (answered / not answered / not visited / marked for review), mark-for-review, clear response.
- Type-in (TITA) questions with no negative marking; +3 / −1 for multiple choice.
- Results with sectional breakdown, accuracy and a filterable answer review.
- **Estimated percentile** on every result, plus a standalone calculator at `/percentile`.
- Progress saved in the browser (`localStorage`), so an attempt can be resumed.

### About the percentile

IIM does not publish a marks-to-percentile table, and real percentiles come from normalised scaled scores across slots. The estimate in `lib/percentile.ts` interpolates between figures compiled from coaching-institute analyses (Career Launcher, Getmyuni, iQuanta, Careers360, HitBullseye). Published data covers roughly the 90th–99.9th percentile; values below that are a rough extrapolation and are labelled as such in the app.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
```

The site is a fully static export (`output: 'export'`). To serve it from a sub-path, set `NEXT_PUBLIC_BASE_PATH`, e.g. `NEXT_PUBLIC_BASE_PATH=/freecatmock npm run build`.

## Deploy

The build is a fully static site in `./out`, so it can go on Cloudflare Workers or Cloudflare Pages (or any static host).

### Cloudflare Workers (recommended)

`wrangler.jsonc` serves `./out` as static assets with a 404 page and trailing-slash handling.

- **From the dashboard (auto-deploys on push):** Workers & Pages → Create → Import a repository → pick `freecatmock`.
  Build command `npm run build`, deploy command `npx wrangler deploy`.
- **From your laptop:** `npx wrangler login`, then `npm run deploy`.
- **Local preview on the Workers runtime:** `npm run preview` (http://localhost:8787).

### Cloudflare Pages

- **From the dashboard:** Workers & Pages → Create → Pages → Connect to Git → pick the repo.
  Framework preset **None**, build command `npm run build`, build output directory `out`, environment variable `NODE_VERSION=22`.
- **From your laptop:** `npm run deploy:pages`.

`public/_headers` sets long-lived caching for `/_next/static/*` and images on both Workers and Pages.

## Launch settings

Ads, analytics and contact details are switched on with build variables, listed in [`.env.example`](.env.example).
Set them in Cloudflare under the Worker's **Settings → Build → Variables and secrets**, then redeploy. Anything unset stays off:

- `NEXT_PUBLIC_SITE_URL`: your domain. Without it, canonical URLs and the sitemap point at localhost.
- `NEXT_PUBLIC_CONTACT_EMAIL`: shown on the contact, privacy and takedown pages (otherwise they link to GitHub issues).
- `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` and/or `NEXT_PUBLIC_GA_ID`: analytics.
- `NEXT_PUBLIC_ADSENSE_CLIENT` plus `NEXT_PUBLIC_AD_SLOT_*`: AdSense. `ads.txt` is generated from the publisher id.
  Ad units appear on lesson pages, between sections of the answer pages, on percentile pages and on result pages, never in a test. Keep AdSense **Auto ads off** so Google does not place ads inside the exam screen.

Also in the build: policy pages (`/about/`, `/contact/`, `/privacy/`, `/terms/`, `/disclaimer/`), the question of the day (`/daily/`, pool in `/daily.json`),
a shareable result card, and an installable app (`manifest.webmanifest`, offline support in `public/sw.js`).

## Writing lessons

QA chapters 3–19, the DILR set-type pages and the VARC guides are plain text files in `content/qa`, `content/dilr` and `content/varc`.
The format is described at the top of `lib/lessons.ts` (headings, lists, tables, `::: formula` boxes, `@@` practice sets with `Q:`/`A:` lines).
The course order is in `lib/syllabus.ts`; past CAT questions are tagged to chapters in `lib/qa-refs.ts` and to DILR set types in `lib/dilr-types.ts`.

## Layout

```
app/                 routes: / (papers), /test/[id], /percentile
components/          TestApp (exam UI), PercentileCard, Calculator, PaperList, Nav
lib/                 types, paper list, scoring, storage, percentile model
public/papers/*.json question data (stems/options as light HTML)
public/img/<paper>/  cropped figures, tables and math from the source PDFs
```

Question text was extracted from the source PDFs (OCR for the image-only 2017 papers), so small typos may remain. Charts, tables and math are shown as images cropped from the originals.
