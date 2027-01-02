# How to win in 2027

A free library of courses, guides and templates for designers and founders, shown as four constellations over a mountain ridge.
Tracks: sales, marketing, web design, building a SaaS. 27 skills, 188 free resources.
Built by Ahmad Ali Khan (@ahmad_Uxflow). Made with Love by Ahmad.

## Run it

    npm install
    npm run dev      # local preview
    npm run build    # writes one self-contained file: dist/index.html

## Change things

- `src/config.ts`: site name, your links, the attribution line.
- `src/data.ts`: every track, skill and resource. Add a resource by adding one row. All counts on the site are computed from this file.
- `src/style.css`: colours and type. Fonts are Bricolage Grotesque, Figtree and JetBrains Mono, bundled (SIL Open Font License).

## Deploy on Vercel

Framework preset Vite. Optional variable `VITE_WEBSITE_URL` (the live address) is used in the share text and link preview tags.

## Checks

    npm run build && python3 tools/qa.py    # browser checks on desktop and phone, plus screenshots in shots/

## Honest limits

- Links were collected from live web search results in January 2027. They were not each opened and read, and sites change. Recheck before a big post.
- Every link goes to the original creator. Nothing is copied or hosted here.
- Progress is saved in the visitor's own browser only. There are no accounts and no analytics.
- Contract templates are starting points, not legal advice.
