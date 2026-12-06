// The units reference screen (Phil, 6 December 2026: one table of units). Every figure on it
// comes from the game's own rules (rules-config.js), so the screen always shows what the game
// plays. This file only says how each unit is shown: its code and group (as on the printed
// unit table), its picture and a line on what it does. Units that are in Unit Table.xlsx but
// not yet in the game are listed separately as ideas, with the spreadsheet's figures.

export const GROUPS = [
  { prefix: "L", name: "Land Attack" },
  { prefix: "A", name: "Air" },
  { prefix: "D", name: "Defences" },
  { prefix: "F", name: "Factories" },
  { prefix: "H", name: "Harvesters" },
  { prefix: "M", name: "Medics" },
  { prefix: "R", name: "Reconnaissance" },
];

export const STATS = [
  { key: "cost", label: "Cost" },
  { key: "move", label: "Move" },
  { key: "defence", label: "Defence" },
  { key: "attack", label: "Attack" },
  { key: "range", label: "Range" },
  { key: "storage", label: "Crystals" },
  { key: "sight", label: "Sight" },
];

// The game's units, by their type in rules-config.js. role: what it is for. icon: a file in
// units/ (Phil's own drawings where there is one). about(rules): what it does, with any figures
// taken from the rules. Commander Jeanne is left out: she only appears in one mission.
export const UNIT_SHEET = [
  { type: "tank", code: "L1", role: "Offensive", icon: "tank.png", about: () => "" },
  { type: "heavyCannon", code: "L2", role: "Offensive", icon: "heavy-cannon.png",
    about: () => "The toughest gun on Kharon." },
  { type: "artillery", code: "L3", role: "Offensive", icon: "artillery.png",
    about: () => "Must set up before it can fire, and cannot move while set up. Fires over " +
      "mountains, at anything one of your units can see." },
  { type: "blastCannon", code: "L4", role: "Offensive", icon: "blast-cannon-green.svg",
    about: (rules) => "Fires every other turn. Cluster bomb: enemies next to the target take " +
      `${share(rules.units.blastCannon.splash)} of its attack, and crystal piles there are ` +
      "destroyed." },
  { type: "sonicTank", code: "L5", role: "Offensive", icon: "sonic-tank-green.svg",
    about: () => "Sonic boom: hits every enemy in a straight line up to its range, ground " +
      "and air. Stops at mountains." },
  { type: "antiAircraftJeep", code: "L6", role: "Anti-air", icon: "anti-aircraft-jeep-green.svg",
    about: () => "Hits air units only." },
  { type: "infantry", code: "L7", role: "Capture", icon: "infantry-green.svg",
    about: () => "The only unit that can overrun a factory: start a turn next to it, then " +
      "move in. Hits ground and air. Rides in a Transporter or a Chinook." },
  { type: "transporter", code: "L8", role: "Transport", icon: "transporter-green.svg",
    about: (rules) => `Carries ${rules.units.transporter.carries} Infantry and drops them off ` +
      "next to it or into a factory." },
  { type: "heavyTank", code: "L9", role: "Offensive", icon: "heavy-tank-green.svg",
    about: (rules) => `Fires ${rules.units.heavyTank.shots} times a turn, each at a different ` +
      "target next to it." },
  { type: "fighter", code: "A1", role: "Anti-air", icon: "fighter-green.svg",
    about: () => "Hits air units only." },
  { type: "attackHelicopter", code: "A2", role: "Offensive", icon: "attack-helicopter-green.svg",
    about: () => "Hits ground and air units." },
  // The unit table's A3 Transport, an air transport, is the Chinook in the game.
  { type: "chinook", code: "A3", role: "Transport", icon: "chinook-green.svg",
    about: () => "Carries one vehicle or two Infantry over anything." },
  { type: "turret", code: "D2", role: "Defence", icon: "turret-green.svg",
    about: () => "Built where it stands and never moves. Overwatch: fires at an enemy moving " +
      "into its range, even outside its own turn." },
  { type: "twinTurret", code: "D3", role: "Defence", icon: "twin-turret-green.svg",
    about: (rules) => `Never moves. Fires ${rules.units.twinTurret.shots} times a turn, each ` +
      "at a different unit next to it, with overwatch like the Turret." },
  { type: "factory", code: "F2", role: "Factory", icon: "factory-green.webp",
    about: (rules) => "Builds light ground units. Heavy works " +
      `(${rules.factoryUpgrades.heavyWorks.cost}) adds heavy units, an Airfield ` +
      `(${rules.factoryUpgrades.airfield.cost}) air units, and a Crystal lab ` +
      `(${rules.factoryUpgrades.lab.cost}) makes ${rules.factoryUpgrades.lab.income} ` +
      "crystals a turn. It cannot be fired on: only Infantry can overrun it." },
  { type: "lightHarvester", code: "H1", role: "Harvester", icon: "light-harvester.png",
    about: () => "Harvests crystal piles and unloads next to one of your factories." },
  { type: "crystalSeeder", code: "H3", role: "Harvester", icon: "crystal-seeder-green.svg",
    about: (rules) => `Loads up to ${rules.units.crystalSeeder.seeds} crystals at a factory ` +
      `and plants ${rules.units.crystalSeeder.seedAmount} at a time, starting a new pile.` },
  { type: "lightMedic", code: "M1", role: "Medic", icon: "light-medic.png",
    about: () => "Gives a damaged unit next to it a life back." },
  { type: "scoutBike", code: "R1", role: "Reconnaissance", icon: "scout-bike.png",
    about: () => "Fast, and can carry crystals home." },
  { type: "spotterDrone", code: "R2", role: "Reconnaissance", icon: "spotter-drone-green.svg",
    about: () => "A flying eye: sees far, and moves in two parts." },
];

const share = (fraction) => (fraction === 0.5 ? "half" : `${Math.round(fraction * 100)}%`);

// Units in Unit Table.xlsx that are not in the game yet, with the spreadsheet's figures
// (Phil, 6 December 2026: keep them on the screen as ideas). Range here is the furthest.
export const IDEAS = [
  { code: "D1", name: "Fort", role: "Defence", size: "Heavy", cost: 18, move: 2, defence: 10,
    attack: 0, range: 0, storage: 0, sight: 2,
    about: "Moved into place, then constructed (below)." },
  { code: "D1", name: "Fort (constructed)", role: "Defence", size: "Heavy", cost: 95, move: 0,
    defence: 50, attack: 20, range: 2, storage: 0, sight: 3,
    about: "Fires first (once) on anything in range. Heals 10." },
  { code: "D2", name: "Turret, moved then constructed", role: "Defence", size: "Heavy",
    cost: 18, move: 2, defence: 10, attack: 0, range: 0, storage: 0, sight: 2,
    about: "The table's Turret is moved into place and then constructed (below). In the " +
      "game a Turret is built where it stands." },
  { code: "D2", name: "Turret (constructed)", role: "Defence", size: "Heavy", cost: 130,
    move: 0, defence: 50, attack: 50, range: 3, storage: 0, sight: 3,
    about: "Heals 10, at range 1." },
  { code: "F1", name: "Light Factory", role: "Factory", size: "Heavy", cost: 182, move: 3,
    defence: 20, attack: 0, range: 0, storage: 150, sight: 2,
    about: "Moved into place, then constructed (below). Makes light units only." },
  { code: "F1", name: "Light Factory (constructed)", role: "Factory", size: "Heavy", cost: 220,
    move: 0, defence: 40, attack: 0, range: 0, storage: 150, sight: 3, about: "Heals 25." },
  { code: "H2", name: "Heavy Harvester", role: "Harvester", size: "Heavy", cost: 92, move: 3,
    defence: 30, attack: 0, range: 1, storage: 45, sight: 2, about: "" },
  { code: "M2", name: "Heavy Medic", role: "Medic", size: "Heavy", cost: 86, move: 4,
    defence: 30, attack: 0, range: 1, storage: 0, sight: 3, about: "Heals 30." },
];

// Rule notes under the cards, with figures from the rules.
export function notes(rules) {
  const { combat, terrain } = rules;
  return [
    `Every unit has ${rules.lives} lives. Attacks on a unit that reach its defence in one ` +
      "turn take a life (its tile flips over); twice its defence takes both.",
    "Attacks by several units on the same unit in one turn add up. Damage that took no life " +
      "is cleared at the end of the turn; lost lives stay lost.",
    `A unit with a range of ${combat.returnFireMaxRange} or less fires back at an attacker ` +
      "next to it, at the same time.",
    `Rocky ground costs ${terrain.rocky.moveCost} move to cross and gives a ground unit ` +
      `+${terrain.rocky.defenceBonus} defence. Mountains and chasms stop ground units; ` +
      "mountains also block sight. Air units fly over everything.",
    "Only attacks that hit air can touch air units: Infantry, the Anti-Aircraft Jeep, the " +
      "Fighter, the Attack Helicopter and the Sonic Tank.",
    "New units can act from the turn after they are built.",
  ];
}
