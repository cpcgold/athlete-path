# Athlete Path and Legend Mode: source

Two games share one engine. Each is a single file, plus an `icon.png` for the home screen.

| Game | File in this repo | Address | Save key |
| --- | --- | --- | --- |
| Athlete Path | `index.html` | athlete-path.netlify.app | `athletePath.v2` |
| Legend Mode | `legend/index.html` | athlete-path.netlify.app/legend/ | `legendMode.v1` |

Netlify serves the repo as it is, with no build step. Pushing to `main` deploys.

Both files are built from the parts in this folder. Change the parts, rebuild, and copy the results into place.

## Build

    python3 dev/build.py                                        # needs Pillow; writes dev/dist/
    cp dev/dist/index.html dev/dist/icon.png .
    cp dev/dist/legend/index.html dev/dist/legend/icon.png legend/

## Parts

The engine, shared by both games:

| File | What is in it |
| --- | --- |
| `src/core.js` | Save data, days and streaks, league, sound, effects, small helpers |
| `src/engine.js` | Builds lessons from the content, picks what comes next |
| `src/ui_play.js` | A lesson or game in progress, the sports mini-games, results |
| `src/cards.js` | Card Shop: packs, slabs, showroom, market, trades, auctions |
| `src/ui_main.js` | The tabs, build mode, quests, locker, first run, grown-ups page |
| `src/style.css`, `src/template.html` | Look and page shell |
| `fonts/woff2/` | Pixelify Sans and Fredoka, both under the SIL Open Font License |

What makes each game its own, in `games/nolan/` (Athlete Path) and `games/legend/` (Legend Mode):

| File | What is in it |
| --- | --- |
| `config.js` | `CFG`: name, save key, sports, wording, the after-a-miss ritual, grown-ups page. `GAME`: the sports mini-games |
| `content1.js` | Situations, the pro move and the traps for each |
| `content2.js` | Sports IQ, fact-or-cap, sort, match, build and fill-in items |
| `content3.js` | Legend cards, bosses, tips, the path, quests, badges, shop, blocks |

`build.py` lists the games in `GAMES` (title, colors, icon, output folder). A third game is a new folder under `games/` and one more entry there.

## Mini-games

Each entry in `GAME` has a `kind`:

- `shots`: make 2 of 3 (penalty kicks, free throws). `corners: 1` aims at the corners.
- `count`: land `need` before `max` misses (batting, tennis points, pickleball rallies).
- `drive`: gain 10 yards in 4 downs (football).

## Save data

Everything lives on the device in `localStorage`, one key per game, so both games can be played on the same device. `DEF()` in `core.js` is the full shape. New fields get their default when an older save loads, so add fields there and never rename old ones. `cardFix()` in `cards.js` turns pre-Card-Shop saves (one count per legend) into slabs.

## Tests

Each test takes the game as its argument or in `GAME`, and defaults to Athlete Path.

    node dev/test/validate.js legend             # content rules, pack odds, gem economy, market logic
    GAME=legend python3 dev/test/e2e.py          # plays the whole game in a phone-sized browser
    GAME=legend python3 dev/test/e2e2.py         # small phone, tablet, every mini-game, old saves
    GAME=legend python3 dev/test/e2e_cards.py    # Card Shop: rips, selling, listing, trades, auctions

The browser tests need Playwright for Python and Chrome at `/usr/bin/google-chrome`. Screenshots land in `dev/test/shots/`.

## Card Shop numbers

Pack prices and odds are in `PACKS` at the top of `cards.js`. A slab's worth is rarity base (10, 25, 60, 150) times finish (Stone 1, Iron 2, Gold 4, Diamond 10, Obsidian 40) times grade (7: 0.7, 8: 0.85, 9: 1, 10: 1.5), plus 25% for the day's hot sport. A quick sell pays half. `validate.js` prints what each pack pays back on average; keep quick-sell payback between 35% and 62% of the price.
