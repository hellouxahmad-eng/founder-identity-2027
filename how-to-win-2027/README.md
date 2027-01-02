# How to win in 2027

A free library of courses, videos, guides, remote job boards and places to meet founders, for designers and founders.
The look is white and blue with one grotesk (Host Grotesk). Home is a landing page: the headline with the estimate, a turning stack of course cards, a list of problems and the contents. Every list opens as a screen with a blue header and dark text on white.
Earlier versions (night sky map, then the all blue sheets) are in the git history.
Tracks: sales, marketing, web design, building a SaaS. 27 skills, 424 free resources, of which 127 are courses and 133 are videos (hours are counted only where a course states its own length). Only full courses count toward the dollar estimate; catalogue pages that list courses do not.

Every skill has one top pick, shown first with a handwritten "start with this". To change it, move the `true` at the end of a row in `src/data.ts`.
The note beside the photo is `NOTE` in `src/config.ts`; the photo is `src/assets/ahmad.jpg`.
## Tabs, problems and the dollar figure

- Tabs: Start, Courses, Videos, Guides, Jobs, Founders. Each has its own link: `/#courses`, `/#videos`, `/#guides`, `/#jobs`, `/#founders`.
- Problems ("I need clients", "My product has no users" and so on) live in `src/goals.ts`. Each opens a short list built from the top picks of the skills it names, and has its own link such as `/#need-clients`. Use those links in posts.
- Jobs and Founders live in `src/extra.ts`. They list platforms and communities, never people.
- The dollar figure is an estimate: the number of full courses x `PAID_AVG` in `src/config.ts` ($137, the average paid course price in Podia's study of 132,009 course sales). Videos and guides count as $0. The site shows the method under the receipt. One course (Ahrefs, Blogging for Business) shows the $799 it used to sell for.
- `public/og.jpg` is the picture X shows with the link. It has the dollar figure in it, so after changing courses run `npm run build && python3 tools/og.py && npm run build`.
Font: Host Grotesk (open licence, bundled). No icons are used.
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


The gate: lists stay shut until a visitor taps Follow and pastes the link of an X post (`gate()` in `src/main.ts`). It checks only that the link is an X post link. A website cannot see who follows an account, so the gate never claims to verify a follow. To remove it, make `unlocked` return true.
