# Units: where everything stands

The one place to start for unit work: figures, art, measurements, the Battle Isle comparison and open decisions. It gathers what was spread across earlier chats and docs (12 December 2026, v0.92). Detail stays in the linked docs; this page points to it and says what is current.

## Where things live

| What | Where |
|---|---|
| Unit figures (the only source) | `rules-config.js`, `units` |
| Units screen text, codes and art | `units.js` |
| Rules for each unit, with provisional choices marked | `docs/rules.md` |
| Design principles and the air rule | `docs/unit-design.md` |
| Measurements | `docs/balance/` (counters, rings, trials, use) and `docs/simulation.md` |
| Battle Isle research | `docs/battle-isle.md` |
| Parked and tested ideas | `docs/ideas-backlog.md`, "Ideas log" |
| Decisions waiting for Phil | `docs/open-issues.md` |
| Art masters and pipeline notes | OneDrive `Games\MechAttack\Units` (read only); `/mnt/project-files/knowledge/claude/unit-art-pipeline.md` in the Claude project |

## Design principles (settled)

- Same rules for every unit; units differ by their numbers (Phil, 28 October 2026).
- One extra rule: a unit is ground or air, and each attack hits ground, air or both.
- Two lives: the token's flip side (the firing art) means damaged, not "has fired".
- Escalation (idea 6a): bigger units should make the game feel like a race to a conclusion. Built so far as factory upgrades: Heavy works and Airfield, 60 each, unlock the heavy and air units.
- Keep the core simple (Phil, 31 October 2026): a unit earns its place by testing.
- Want: per-team caps for up to 8 players (for example 2 Chinooks, 4 to 6 Scout Bikes, 4 Artillery), and perhaps a one-off character or super-unit per team. Nothing is built for this yet.

## Roster at v0.92

Air units fly over everything and only units that hit air can shoot them. Sight is 3 on the ground and 5 in the air since v0.88.

| Unit | Cost | Move | Def | Att | Range | Hits | Needs | Token art in the app |
|---|---|---|---|---|---|---|---|---|
| Infantry | 20 | 2 | 5 | 10 | 1 | both | | placeholder |
| Scout Bike | 30 | 5 | 10 | 15 | 1 | ground | | Phil's |
| Anti-Aircraft Jeep | 30 | 4 | 15 | 30 | 1–3 | air | | drawn by Claude from Phil's parts |
| Transporter | 35 | 5 | 25 | – | – | – | | placeholder |
| Light Medic | 40 | 4 | 15 | heals 25 | 1 | – | | Phil's |
| Light Harvester | 50 | 5 | 15 | – | – | – | | Phil's |
| Crystal Seeder | 50 | 5 | 5 | – | – | – | | placeholder |
| Artillery | 50 | 2 | 10 | 30 | 2–5 | ground, set-up | | Phil's |
| Turret | 50 | 0 | 35 | 25 | 1–3 | ground, overwatch | | Phil's |
| Twin Turret | 50 | 0 | 30 | 20 ×2 | 1 | ground, overwatch | | Phil's |
| Tank | 70 | 3 | 25 | 25 | 1–2 | ground | | Phil's |
| Twin Tank | 65 | 3 | 35 | 20 ×2 | 1 | ground | Heavy works | placeholder |
| Heavy Cannon | 80 | 1 | 40 | 40 | 1–3 | ground | Heavy works | Phil's |
| Blast Cannon | 65 | 2 | 15 | 40 splash | 2–4 | ground, every other turn | Heavy works | drawn by Claude from Phil's parts |
| Sonic Tank | 60 | 4 | 20 | 15 line | 1–4 | both | Heavy works | drawn by Claude from Phil's parts |
| Spotter Drone | 15 | 4 | 5 | – | – | – | Airfield | Phil's, finished by Claude |
| Attack Helicopter | 55 | 4 | 10 | 15 | 1–2 | both | Airfield | drawn by Claude |
| Fighter | 35 | 6 | 15 | 30 | 1–4 | air | Airfield | drawn by Claude |
| Chinook | 55 | 4 | 15 | – | – | – | Airfield | placeholder |
| Commander Jeanne | campaign only | 2 | 10 | 10 | 1 | both | | placeholder |

The Infantry Squad and Transporter were drawn on 28 October 2026 (OneDrive `Units\SVG\New units`, built by `Tools\newunits.py`) but the app still uses the simple placeholders. They are not in the repo, so a cloud session cannot wire them in until they are copied across.

Units in Phil's spreadsheet that are not in the game: Fort, Light Factory, Heavy Harvester, Heavy Medic and the constructed Turret. They are listed as ideas on the Units screen.

## Art

- Style: chunky shapes, bold black outlines that survive shrinking to board size, team-colour body with an inner bevel, camouflage bands, grey metal barrels, drop shadow for air units.
- Colours in the app: blue, green, yellow, purple, pink, orange, white. Purple (#cc33cc) replaces red, which disappears on the Mars tiles; red is kept only for print. White waits for a map that takes 7 sides; 8 players needs one more colour.
- New colours are made by `tools/recolour-tokens.mjs` from the blue art.
- Still to draw: Twin Tank, Chinook, Crystal Seeder, Commander Jeanne, ruin. The Infantry and Transporter drafts need Phil's sign-off and copying into `units/`.
- Bold-line pass: done for the Turrets (`bold-lines.py` on OneDrive). Not yet checked across every other token.

## What the measurements say

Measured again on v0.92, 12 December 2026. Summary and the first tests of new abilities: `docs/balance/unit-roles.md`.

- **Turret is the strongest unit to lean on** (76% of decided games), helped by moves stopping when an enemy comes into view. Tank 64%, Twin Tank 57%.
- **Infantry are still the most built fighting unit**, and winners build far more of them than losers.
- **Heavy works is almost never bought** (0.24 a game), so the heavy units hardly appear. Heavy Cannon at move 1 has dropped out of use.
- **Weakest to lean on:** Crystal Seeder 10%, Blast Cannon 26%, Light Medic 32%. Never built by the evolved AI: Transporter, Chinook, Crystal Seeder.
- **Ground units form a cost ladder.** The bigger, dearer unit wins almost every duel. Three-way rings come almost only through the air layer (`docs/balance/unit-rings.md`).
- **Attack Helicopter** is still the best average answer (0.65).

## Battle Isle comparison

Full research in `docs/battle-isle.md`, including a unit-by-unit table against Battle Isle 1, '93 and 2. The points that bear on unit design:

- Battle Isle's counterparts fit most Mech Attack units: Demon (Infantry), Gladiator (Tank), Crusader (Twin Tank), Angel (Artillery), Blitz and Sphinx (anti-air), Mosquito (Fighter), Firebird (helicopter), Provider (Transporter), Giant (Chinook). There is no counterpart for the Sonic Tank, Crystal Seeder, Light Medic or Spotter Drone.
- Battle Isle 2's fighting units see about half as far as they move; scouting was a specialist's job. Mech Attack's fast units still move further than they see.
- Battle Isle fights use random groups against armour; Mech Attack uses fixed thresholds, which is why small stat changes often do nothing.

## Decisions waiting for Phil

1. Retire any of: Twin Turret, Transporter and Chinook, Fighter, Blast Cannon, Sonic Tank.
2. Tank: leave it, or defence 20.
3. Should the Transporter fly, like the spreadsheet's A3 Transport?
4. Do any spreadsheet-only units (Fort, Light Factory, Heavy Harvester, Heavy Medic) join the game?
5. Per-team caps for 8 players: which units, how many, and is there a super-unit per team?
6. Escalation: are Heavy works and Airfield enough, or should Heavy works build heavier versions of existing units (ideas log, 31 October 2026)?
7. Should the Infantry Squad and Transporter drafts replace the placeholders?
8. Movement types and the roles in `docs/balance/unit-roles.md`: Infantry climb mountains, light wheels slowed by rocky ground, tracks not slowed, a weaker Turret.

## Tools for unit balance

Unit trials can be limited to some units with `--units infantry,tank`. A unit's `terrainCosts` stat (for example `{ "mountain": 2 }`) changes what terrain costs it to enter; no unit has one yet.

All are Node scripts in this repo sharing `engine.js` and `rules-config.js`. They run in a cloud Claude session as well as on Phil's PC.

| Script | What it does | Time |
|---|---|---|
| `node sim.js --games 1000 --seed 1` | AI plays AI; game length, fairness, comebacks | about 1 to 3 minutes |
| `node tools/duels.mjs` | one unit against one, worked out from the rules | seconds |
| `node tools/matchups.mjs --games 4` | equal-value battles between unit types; writes `counters.js` for the AI | minutes |
| `node tools/terrain-matchups.mjs` | the same on four kinds of ground; finds rings | minutes |
| `node tools/unit-trials.mjs --games 40` | AI leans on one unit; win rate per unit | tens of minutes |
| `node tools/unit-use.mjs --games 300` | what the evolved AI builds and what kills | minutes |
| `node evolve.js ...` | breeds AI personalities by self-play | up to about 2 hours |
| `sh tools/balance.sh upgrades\|economy` | evolves under several rule variants in parallel | hours |

## Next steps (proposed)

1. Done 12 December 2026: unit measurements re-run on v0.92. `counters.js` still waits for a publish.
2. Phil agrees the roles and abilities proposed in `docs/balance/unit-roles.md`, and decides on retirements and the Tank.
3. Settle per-team caps and the 8th colour, then add caps to `rules-config.js`.
4. Art: copy the Infantry and Transporter drafts into the repo; draw the Twin Tank, Chinook and Crystal Seeder; bold-line pass on every token.
