# Athlete Path: source

The game is one file, `index.html`, at the top of this repo (plus `icon.png` for the home screen). Netlify serves the repo as it is, with no build step. Pushing to `main` deploys to athlete-path.netlify.app.

`index.html` is built from the parts in this folder. Change the parts, rebuild, and copy the result to the top level.

## Build

    python3 dev/build.py                      # needs Pillow; writes dev/dist/
    cp dev/dist/index.html dev/dist/icon.png .

## Parts

| File | What is in it |
| --- | --- |
| `src/content1.js` | Mindset situations, the pro move and the traps for each |
| `src/content2.js` | Sports IQ, fact-or-cap, sort, match, build and fill-in items |
| `src/content3.js` | Legend cards, bosses, tips, the path, quests, badges, shop, blocks |
| `src/core.js` | Save data, days and streaks, league, sound, effects, small helpers |
| `src/engine.js` | Builds lessons from the content, picks what comes next |
| `src/ui_play.js` | A lesson or game in progress, the sports mini-games, results |
| `src/cards.js` | Card Shop: packs, slabs, showroom, market, trades, auctions |
| `src/ui_main.js` | The tabs, build mode, quests, locker, first run, grown-ups page |
| `src/style.css`, `src/template.html` | Look and page shell |
| `fonts/woff2/` | Pixelify Sans and Fredoka, both under the SIL Open Font License |

## Save data

Everything lives on the device in `localStorage` under `athletePath.v2`. `DEF()` in `core.js` is the full shape. New fields get their default when an older save loads, so add fields there and never rename old ones. `cardFix()` in `cards.js` turns pre-Card-Shop saves (one count per legend) into slabs.

## Tests

    node dev/test/validate.js        # content rules, pack odds, gem economy, market logic
    python3 dev/test/e2e.py          # plays the whole game in a phone-sized browser
    python3 dev/test/e2e2.py         # very old save, small phone, tablet
    python3 dev/test/e2e_cards.py    # Card Shop: rips, selling, listing, trades, auctions

The browser tests need Playwright for Python and Chrome at `/usr/bin/google-chrome`. Screenshots land in `dev/test/shots/`.

## Card Shop numbers

Pack prices and odds are in `PACKS` at the top of `cards.js`. A slab's worth is rarity base (10, 25, 60, 150) times finish (Stone 1, Iron 2, Gold 4, Diamond 10, Obsidian 40) times grade (7: 0.7, 8: 0.85, 9: 1, 10: 1.5), plus 25% for the day's hot sport. A quick sell pays half. `validate.js` prints what each pack pays back on average; keep quick-sell payback between 35% and 62% of the price.
