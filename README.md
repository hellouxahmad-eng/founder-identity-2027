# Founder Identity 2027

Six questions, eight founder identities, one card to keep. A free 60 second experience by Ahmad Ali Khan (@ahmad_Uxflow).
Made with Love by Ahmad.

## Run it

```
npm install
npm run dev        # local development
npm run build      # type check, then build to dist/
npm run preview    # serve the built site
```

Vite, TypeScript, GSAP for transitions, Canvas 2D for all artwork. No backend, no API keys, no accounts. The quiz runs entirely in the browser.

## The one file you edit: `src/config.ts`

| Setting | What it does |
| --- | --- |
| `X_LAUNCH_POST_URL` | Your announcement post. Empty by default, so everything that depends on it is hidden. Overridden by the environment variable `VITE_X_LAUNCH_POST_URL`. |
| `WEBSITE_URL` | Final address, no trailing slash. Drives the canonical tag, social image URL, sitemap, share caption and the address printed on cards. Overridden by `VITE_WEBSITE_URL`. |
| `CREATOR_PROFILE_IMAGE` | Path to your photo, `public/creator.jpg`. Replace the file to change it. |
| `CREATOR_*`, `CALENDLY_URL` | Name, handle, links. Used by every button, the footer, the cards and the meta tags. |

### Adding the announcement post after you publish it (no code change)
1. Vercel dashboard, your project, **Settings**, **Environment Variables**.
2. Add `VITE_X_LAUNCH_POST_URL` with the post link, for example `https://x.com/ahmad_Uxflow/status/1234567890`. Tick Production.
3. **Deployments**, open the latest one, **Redeploy**.

That switches on Step 02 before the reveal (post preview, View original post, Copy post link, the paste field), Compare with other founders, View original announcement and Copy announcement link. Nothing else needs touching. Editing `X_LAUNCH_POST_URL` in `src/config.ts` and pushing does the same thing.

## Deploy to Vercel, step by step

1. Put the folder on GitHub:
   ```
   cd founder-identity-2027
   git init && git add . && git commit -m "Founder Identity 2027"
   git branch -M main
   git remote add origin https://github.com/YOUR_USER/founder-identity-2027.git
   git push -u origin main
   ```
   `node_modules` should not be committed. Add a `.gitignore` with `node_modules` if your copy has that folder.
2. On vercel.com choose **Add New**, **Project**, and import the repository.
3. Leave the detected settings alone. `vercel.json` already sets the framework (Vite), the build command (`npm run build`) and the output folder (`dist`).
4. Before the first deploy, open **Environment Variables** and add `VITE_WEBSITE_URL` with the final address, no trailing slash, for example `https://founderidentity.com`. If you do not have a domain yet, deploy once, copy the `vercel.app` address Vercel gives you, set it as `VITE_WEBSITE_URL`, and redeploy.
5. Press **Deploy**.
6. Optional: **Settings**, **Domains**, add your own domain, then update `VITE_WEBSITE_URL` to match and redeploy.
7. Your photo is already in `public/creator.jpg`. To change it, replace the file, commit and push. Vercel redeploys on every push.
8. After you publish the announcement post, follow the three steps in the section above.

Without Git, the CLI does the same: `npm i -g vercel`, then `vercel` in the folder, then `vercel --prod`. Add variables with `vercel env add VITE_WEBSITE_URL production`.

Why `VITE_WEBSITE_URL` matters: X only shows the preview image when the social tags hold absolute addresses, and the cards print this address.

Cloudflare Pages also works: build command `npm run build`, output directory `dist`, same two variables. `public/_headers` carries the cache headers.

## How the result is worked out (`src/data.ts`)

- Each answer adds different weights to several identities. The highest total wins.
- Ties are settled the same way every time: walk back from the last question and prefer the tied identity that answer weighted most, then fall back to the fixed identity order.
- All 4,096 answer combinations were enumerated. Share of combinations per identity: Builder 19.5%, Operator 15.3%, Visionary 14.1%, Rebel 12.4%, Perfectionist 11.8%, Architect 10.5%, Storyteller 9.2%, Explorer 7.2%. These are shares of possible answer sets, not statistics about real people, and the site never shows them.
- The personalised line quotes the two answers that pushed hardest toward the result.
- The site says plainly that this is a playful self reflection experiment, not a validated assessment.

## Project map

```
src/config.ts   central configuration
src/data.ts     questions, identities, weights, tie breaks, personalised copy
src/art.ts      eight procedural artworks, the mark, print grain
src/cards.ts    eight card layouts, PNG export, social image
src/main.ts     the experience: opening, quiz, before the reveal, reveal, result
src/style.css   all styling
public/         fonts with licenses, favicon, touch icon, og.png, creator.jpg, _headers
tools/qa.py     browser tests and exports (Playwright)
exports/        the delivered PNGs
```

## Design notes

- **Type**: Instrument Serif for headlines and editorial lines, Host Grotesk for interface text (standing in for Neue Montreal), Archivo at 125% and 62% width for the wide and narrow display cuts (standing in for Monument Extended), Space Mono for small labels. All SIL Open Font License, bundled in `public/fonts` with their license texts.
- **The mark**: eight spokes, one per identity. On each card the spoke lengths follow that person's scores.
- **Serial**: the tab on the right edge of each card reads the number in the set and a serial spelled from the person's six answers, for example `FI27-ADACDB`. It is derived, not a rarity claim.
- **Look**: the site wears the Offbeat brand: coral, cream, lime, violet and ink, Anybody for display type, DM Sans for text, Caveat for the handwritten notes, with Otti and the sticker icons carried over from that project (`src/offbeat.ts`). The eight cards keep their own art direction.
- **Follow step**: the result stays locked until the visitor uses Follow on X. X gives a website no way to confirm a follow, so the lock opens on the tap, not on a verified follow. The site never says it checked.
- **Artwork**: every picture is drawn in code with Canvas 2D. No image files, no stock, no reference art. The cards you download are drawn at full size, never screenshots.
- **Cards**: each identity has its own composition, not one template recoloured. Square 2400 x 2400 and portrait 2400 x 3000, content inside a 6 to 7 percent margin.
- **File size**: X refuses images over 5 MB. The print grain is drawn in whole pixel steps and the export drops the two lowest bits per colour channel, which keeps every card between 1 and 4 MB. At 100 percent zoom the grain is a visible 4 px tooth, at feed size it reads as fine grain.

## Exports (`exports/`)

```
cards-square/      8 PNGs, 2400 x 2400
cards-portrait/    8 PNGs, 2400 x 3000
gallery-eight-identities-square.png, gallery-eight-identities-portrait.png
screenshots-desktop/, screenshots-mobile/
```
Regenerate with `npm run build && python3 tools/qa.py export` (needs `pip install playwright pillow` and Chrome). The delivered cards carry no web address because none is configured yet. Set `WEBSITE_URL`, run the export again, and it is printed on every card.

## Browser tests

`python3 tools/qa.py test` drives the built site in Chrome. Last run: 30 of 30 passed. `python3 tools/qa.py launch` checks a build made with both environment variables set: 6 of 6 passed.

- Scoring: all eight identities reachable, tie break stable.
- Quiz: keyboard answers (A to D, 1 to 4), arrow keys, Back, progress kept after a refresh, sixth answer goes to the pre reveal.
- Before the reveal: follow intent opens in a new tab, announcement step hidden when unset and shown when set, copy, paste, paste without clipboard permission, a bad link refused.
- Result: reveal lands on the scored identity, explanation quotes the answers, share intent text, both downloads checked as real PNGs at the right size, caption copy, refresh, retake, all eight result pages.
- Layout at 1920 x 1080, 1440 x 900, 430 x 932, 393 x 852 and 390 x 844: no sideways overflow, no text under 12.5px, touch targets at least 40px, no script errors.
- Reduced motion, fonts, social metadata, console errors and failed requests.

## Limits, stated plainly

- **Reference sites**: the sites and Pinterest boards in the brief could not be opened from the build session, so nothing was inspected there. The direction comes from the written brief.
- **Artwork**: procedural, not image generated. Image generation was available only at a credit cost that was not approved.
- **Profile photo**: `public/creator.jpg` is the photo you sent, cropped to head and shoulders.
- **Announcement preview**: the post text is not known yet, so the preview shows a neutral line and the link, not invented post content.
- **Community wall**: left out on purpose for now. `COMMUNITY_ENDPOINT` is reserved for it. No fake participants or counts are shown anywhere.
- **Testing**: headless Chrome only. Not tested in Safari or Firefox or on a physical phone. The iPhone and Android sizes are emulated viewports. Saving the card through the phone share sheet could not be exercised in headless Chrome, the plain download path is what was tested.
- **X**: the share intent cannot attach an image, and the site says so next to the button.
- **Not deployed**: this is the project folder, ready for Vercel or Cloudflare Pages.
