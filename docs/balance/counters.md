# Counters

Measured on v0.92, 12 December 2026. `counters.js`, which the game's AI reads, still holds the v0.83 table: updating it changes the AI's play, so it waits for the next publish.

Produced by `node tools/matchups.mjs --games 4`. For each enemy unit and each unit that can attack, 4 staged battles: each side gets 200 crystals' worth (at most 10 units), no factory, and the hand-tuned AI fights until one side is wiped out or 30 rounds pass. Score: the share of its value the answering side kept, less the share the enemy kept (+1 a clean win, -1 a clean loss). The AI reads the full table from `counters.js`.

| Enemy unit | Best answers (score) | Worst answer (score) |
|---|---|---|
| Scout Bike | Tank (1), Heavy Cannon (1), Artillery (1) | Infantry (-0.43) |
| Tank | Turret (1), Attack Helicopter (1), Heavy Cannon (0.92) | Scout Bike (-1) |
| Heavy Cannon | Attack Helicopter (1), Fighter (0), Heavy Cannon (-0.08) | Scout Bike (-1) |
| Artillery | Heavy Cannon (1), Attack Helicopter (1), Blast Cannon (0.92) | Scout Bike (-1) |
| Light Harvester | Scout Bike (1), Tank (1), Attack Helicopter (1) | Twin Turret (0) |
| Spotter Drone | Sonic Tank (1), Anti-Aircraft Jeep (1), Attack Helicopter (1) | Scout Bike (0) |
| Infantry | Tank (1), Heavy Cannon (1), Sonic Tank (1) | Fighter (-0.88) |
| Transporter | Tank (1), Attack Helicopter (1), Scout Bike (0.92) | Turret (0) |
| Chinook | Attack Helicopter (1), Infantry (0.82), Sonic Tank (0.75) | Scout Bike (0) |
| Turret | Attack Helicopter (0.88), Heavy Cannon (0.33), Artillery (0) | Tank (-1) |
| Twin Tank | Heavy Cannon (1), Turret (1), Attack Helicopter (1) | Scout Bike (-1) |
| Twin Turret | Tank (1), Attack Helicopter (1), Heavy Cannon (0.5) | Infantry (-0.05) |
| Blast Cannon | Attack Helicopter (1), Heavy Cannon (0.5), Twin Tank (0.5) | Scout Bike (-1) |
| Sonic Tank | Heavy Cannon (1), Twin Tank (1), Tank (0.83) | Scout Bike (-1) |
| Anti-Aircraft Jeep | Tank (1), Twin Tank (1), Infantry (0.77) | Attack Helicopter (-0.86) |
| Attack Helicopter | Fighter (0.92), Sonic Tank (0.83), Anti-Aircraft Jeep (0.68) | Scout Bike (-1) |
| Fighter | Infantry (0.74), Sonic Tank (0.67), Scout Bike (0) | Attack Helicopter (-1) |
| Crystal Seeder | Scout Bike (1), Tank (1), Twin Tank (1) | Turret (0) |
| Light Medic | Scout Bike (1), Tank (1), Attack Helicopter (1) | Turret (0) |
