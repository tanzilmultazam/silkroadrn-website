# Silkroad Research Network — website

Source code for [silkroadrn.org](https://silkroadrn.org), rebuilt in 2026 with
[Astro](https://astro.build) as a static site.

## Where things live

| What you want to change | File |
|---|---|
| Team, partners, programs, webinars, contact details, menu | `src/data/site.ts` |
| Events (text, speakers, photos, videos) | `src/data/events.ts` |
| Activities in Central Asia (generated) | `scripts/import-portfolio.py` → `src/data/activities.ts` |
| Organisation facts, milestones, fundable programmes | `src/data/org.ts` |
| Image list and where each image comes from | `src/data/media.ts` |
| Colours and fonts | `src/styles/global.css` |
| Page layouts | `src/pages/` and `src/components/` |
| Redirects from old WordPress addresses | `public/_redirects` |

To add an event, copy one entry in `src/data/events.ts`, give it a new `slug`,
put its photos in `public/media/events/<slug>/` and list them in
`src/data/media.ts`. The event page, the events list, the gallery and the home
page update automatically.

## Languages

The site is written in English. The EN / ID / RU switch in the header uses
Google Translate in the visitor's browser, so Indonesian and Russian are
machine translations. Names and the network's name are marked `notranslate`.

## Activities from the director’s portfolio

The Activities page, the Central Asian institutions on Partners and the figures on Impact come from
Tanzil Multazam’s portfolio repository. To refresh them after the portfolio changes:

```bash
git clone --depth 1 https://github.com/tanzilmultazam/mtanzilmultazam /tmp/portfolio
python3 scripts/import-portfolio.py /tmp/portfolio   # needs PyYAML
```

## Images from the old site

Images are still served from the old WordPress site until they are copied into
this repository. Before moving the domain, run **Actions → Fetch media from old
site → Run workflow** once (or `npm run fetch-media` locally). The site uses the
local copy automatically as soon as it exists.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Deploy (Cloudflare Pages)

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → this repository.
2. Framework preset **Astro**, build command `npm run build`, output directory `dist`.
3. After checking the `*.pages.dev` preview, add the custom domain `silkroadrn.org`
   and switch DNS. Keep the WordPress site running until the media workflow has run.

## Licence

Code: MIT (see `LICENSE`). Text, photographs, logos and videos are © Silkroad
Research Network or their respective owners and are not covered by the MIT licence.
