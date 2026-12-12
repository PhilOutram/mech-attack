# Unit trials

Measured on v0.92, 12 December 2026, with the AI personalities evolved on 21 November 2026.

Produced by `node tools/unit-trials.mjs --games 40 --seed 1`. For each unit, one side plays the strongest evolved personality changed to build that unit above all else (Infantry: keep three; Transporter and Chinook: carry infantry in it); the other side plays the same personality unchanged. Maps of every shape; games over 60 rounds are draws.

A win rate well above 50% means leaning on the unit beats the evolved mix; well below means it is a poor unit to lean on (it may still be useful in small numbers). Kills count shots by that unit type that finished off an enemy unit.

| Unit | Cost | Win rate (decided) | Built per game | Kills per unit built | Lost per unit built |
|---|---|---|---|---|---|
| Turret | 50 | 76% (29/40) | 4.5 | 0.8 | 0.0 |
| Tank | 70 | 64% (33/40) | 3.2 | 1.9 | 0.8 |
| Spotter Drone | 15 | 58% (31/40) | 10.1 | 0.0 | 0.5 |
| Twin Tank | 65 | 57% (28/40) | 3.8 | 1.6 | 0.3 |
| Scout Bike | 30 | 55% (33/40) | 8.0 | 0.4 | 0.8 |
| Infantry | 20 | 54% (28/40) | 12.8 | 0.2 | 0.8 |
| Transporter | 35 | 47% (32/40) | 1.8 | 0.0 | 0.7 |
| Twin Turret | 50 | 46% (28/40) | 2.8 | 0.0 | 0.3 |
| Artillery | 50 | 42% (31/40) | 4.5 | 2.3 | 0.3 |
| Fighter | 35 | 41% (29/40) | 3.5 | 0.5 | 0.3 |
| Heavy Cannon | 80 | 41% (34/40) | 1.8 | 2.0 | 0.1 |
| Attack Helicopter | 55 | 41% (34/40) | 3.0 | 1.0 | 0.4 |
| Anti-Aircraft Jeep | 30 | 37% (30/40) | 5.2 | 0.3 | 0.4 |
| Sonic Tank | 60 | 36% (33/40) | 3.6 | 1.7 | 0.3 |
| Chinook | 55 | 35% (37/40) | 1.9 | 0.0 | 0.8 |
| Light Medic | 40 | 32% (28/40) | 4.4 | 0.0 | 0.5 |
| Blast Cannon | 65 | 26% (35/40) | 2.1 | 1.9 | 0.4 |
| Crystal Seeder | 50 | 10% (31/40) | 2.8 | 0.0 | 0.7 |
