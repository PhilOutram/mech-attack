# Unit and rule use

Produced by `node tools/unit-use.mjs --games 300` on v0.92 (12 December 2026), with the personalities evolved on 21 November 2026 for v0.88's move and sight. The evolved AIs play each other on fixed map 1 and generated maps. It measures what the AI uses, so a unit the AI plays badly looks weaker than it is. The v0.81 figures are in git history.

300 games, 5 personalities, 274 decided

Destroyed per crystal: enemy value it finished off, over the value of all of it fielded (starting units included).

| Unit | Built per game | Sides that build it | Destroyed per crystal spent | Built by winner : loser |
|---|---|---|---|---|
| Infantry | 5.69 | 63% | 0.18 | 272 : 64 |
| Light Harvester | 4.39 | 100% | 0.00 | 274 : 274 |
| Scout Bike | 4.22 | 40% | 0.21 | 15 : 198 |
| Artillery | 2.53 | 80% | 2.27 | 274 : 156 |
| Turret | 1.71 | 72% | 0.80 | 253 : 126 |
| Fighter | 1.33 | 52% | 0.47 | 232 : 47 |
| Attack Helicopter | 1.10 | 42% | 0.75 | 200 : 19 |
| Light Medic | 0.76 | 32% | 0.00 | 152 : 10 |
| Tank | 0.64 | 23% | 1.14 | 111 : 2 |
| Spotter Drone | 0.53 | 24% | 0.00 | 120 : 1 |
| Anti-Aircraft Jeep | 0.48 | 23% | 0.02 | 114 : 0 |
| Twin Turret | 0.12 | 6% | 0.00 | 14 : 0 |
| Heavy Cannon | 0.07 | 4% | 0.00 | 8 : 0 |
| Twin Tank | 0.06 | 3% | 0.00 | 13 : 0 |
| Sonic Tank | 0.06 | 3% | 0.00 | 11 : 0 |
| Blast Cannon | 0.03 | 1% | 0.09 | 4 : 0 |
| Transporter | 0.00 | 0% | - | 0 : 0 |
| Chinook | 0.00 | 0% | - | 0 : 0 |
| Crystal Seeder | 0.00 | 0% | - | 0 : 0 |

| Rule | Per game |
|---|---|
| boarded a transport | 0.01 |
| factory captured | 0.44 |
| lab crystals | 444.47 |
| pile blasted | 4.32 |
| pile crushed | 2.25 |
| pile exploded | 4.36 |
| repair | 1.05 |
| ruin searched (crystals) | 0.11 |
| ruin searched (enemy) | 0.09 |
| ruin searched (unit) | 0.15 |
| set up | 5.20 |
| upgrade: Airfield | 1.27 |
| upgrade: Crystal lab | 1.81 |
| upgrade: Heavy works | 0.24 |
