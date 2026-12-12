# Unit roles: v0.92 measurements and first tests of new abilities

12 December 2026. Phil's aim: units with clearly different strengths, so the choice of army matters, while the game stays balanced. New abilities are allowed, for example Infantry crossing mountains at speed 1. This reverses part of the 28 October principle of no per-unit terrain exceptions (`docs/unit-design.md`), so each ability should be one line that a player can remember from the token.

## What v0.92 measures

All the unit measurements were run again on v0.92: `counters.md`, `duels.json`, `terrain-counters.json`, `unit-trials.md` and `unit-use.md` in this folder. The previous figures dated from v0.56 to v0.83, before moves and sight were cut (v0.88) and moves stopped on sighting an enemy (v0.89).

- **The Turret is now the strongest unit to lean on:** 76% of decided games (44% before). Overwatch gained most from units stopping when they sight an enemy. Tank 64%, Twin Tank 57%, Scout Bike 55%, Infantry 54%.
- **The weakest to lean on:** Crystal Seeder 10%, Blast Cannon 26%, Light Medic 32%, Chinook 35%, Sonic Tank 36%, Anti-Aircraft Jeep 37%.
- **Heavy works is almost never bought:** 0.24 a game. Heavy Cannon, Twin Tank, Blast Cannon and Sonic Tank are each built in 1 to 4% of games. Heavy Cannon at move 1 fell from 0.56 to 0.07 a game.
- **Never built by the evolved AI:** Transporter, Chinook, Crystal Seeder. A transport is boarded once in 100 games.
- **Infantry are still the most built fighting unit** (5.7 a game), and winners built them in 272 games against losers' 64.
- **Ground units still form a cost ladder.** Every three-way ring but two runs through the air layer (Anti-Aircraft Jeep beats Attack Helicopter, helicopter beats a ground unit, ground unit beats Jeep). The exceptions: Infantry > Artillery > Scout Bike on open plain, and Turret > Sonic Tank > Attack Helicopter.
- **As answers in equal-value battles** (average score against every enemy type, +1 best): Attack Helicopter 0.65, Heavy Cannon 0.48, Tank 0.36 (0.46 before), Sonic Tank 0.30 (0.06 before).

## Changes tested

The engine now accepts a per-unit `terrainCosts` stat, for example `{ mountain: 2 }`, that overrides the terrain's move cost for that unit. No unit has it by default, so the game is unchanged. Each variant was tried in unit trials (40 games a unit) and in 200 games between the evolved AIs (fixed map 1 and generated maps alternately).

| Variant | What changed |
|---|---|
| Infantry on mountains | Infantry pay 2 to enter a mountain: with move 2, one mountain hex a turn |
| Wheels and tracks | Scout Bike and Anti-Aircraft Jeep pay 3 for rocky ground; Twin Tank and Blast Cannon pay 1 |
| Turret 60 | Turret cost 50 to 60 |
| Tank defence 20 | Tank defence 25 to 20 |

Unit trials, share of decided games won by the side leaning on each unit. With about 30 decided games a cell, differences under about 15 points are noise.

| Unit | v0.92 | Infantry on mountains | Wheels and tracks | Turret 60 | Tank defence 20 |
|---|---|---|---|---|---|
| Turret | 76% | 61% | 66% | 70% | 72% |
| Tank | 64% | 66% | 59% | 76% | 54% |
| Twin Tank | 57% | 52% | 48% | 53% | 32% |
| Scout Bike | 55% | 62% | 43% | 54% | 50% |
| Infantry | 54% | 38% | 61% | 45% | 52% |
| Anti-Aircraft Jeep | 37% | 41% | 24% | 36% | 32% |
| Blast Cannon | 26% | 39% | 19% | 34% | 33% |

Full AI games (200 each): median length 23 to 24 rounds in every variant, the first player won 52 to 53% of decided games, and factory captures stayed between 91 and 107 games.

## What the tests show

- **The AI does not use the new abilities, so these tests cannot judge them.** With Infantry able to climb mountains, only 8 of 456 Infantry moves in 20 games on fixed map 1 ended on a mountain. The AI routes by distance, and a mountain route is rarely shorter. An ability needs the AI to know why it matters (cover, a route vehicles cannot follow) before the simulator can measure it.
- **Raising the Turret's cost to 60 hardly dents it** (76% to 70%). Its strength comes from overwatch, not price. Options: range 1–2, or overwatch only against units moving next to it.
- **Tank defence 20 brings the Tank to 54%** as Phil's earlier test predicted.
- Nothing else moved by more than the noise.

## Proposed roles

One strength and one weakness each, with movement type as the main new source of difference. Movement type can be read from the token art (legs, wheels, tracks, rotors or wings).

| Unit | Role | Weak at | Proposed change |
|---|---|---|---|
| Infantry (legs) | taking factories; holding rough ground | open ground, speed | cross mountains, one hex a turn; perhaps defence +5 on mountains |
| Scout Bike (light wheels) | raiding harvesters; scouting on open ground | rough ground, fighting | rocky ground costs 3 |
| Anti-Aircraft Jeep (light wheels) | shooting down air | anything on the ground | rocky ground costs 3 |
| Tank (wheels) | all-round | nothing stands out | defence 20 (Phil to decide) |
| Twin Tank (tracks) | escort against Infantry swarms; pushing through rough ground | range | rocky ground costs 1 |
| Heavy Cannon | holding a line | moving | move 2 again, or cost 70: it has dropped out of use |
| Artillery | long range, over mountains | close in (minimum range 2) | none |
| Blast Cannon (tracks) | breaking up swarms (splash) | single targets, firing every other turn | rocky costs 1; cost 55 |
| Sonic Tank | lines of units, ground and air | defence | none |
| Turret | guarding a crossing | cannot move | range 1–2, or overwatch only next to it |
| Attack Helicopter, Fighter, Spotter Drone, Chinook | the air layer | anti-air | none |
| Twin Turret, Crystal Seeder | overlap other units, or do not pay back | | retire |
| Transporter, Light Medic | support | | judge in real games; the AI cannot |

## Next steps

1. Phil agrees or changes the roles and abilities above.
2. Teach the AI the abilities chosen (for example, Infantry prefer mountain routes when enemy vehicles are near), then test each again with 100+ games a unit.
3. Re-evolve the AI personalities on the result, then update `counters.js` and publish.
