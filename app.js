// Mech Attack - splash screen with a menu: play against the AI, or the units reference.
import { VERSION, CHANGELOG } from "./version.js?v=0.92";
import { GROUPS, STATS, UNIT_SHEET, IDEAS, notes } from "./units.js?v=0.92";
import { openGame, hasSavedGame, savedLink, recentMaps, newMapId } from "./game.js?v=0.92";
import { confirmDialog } from "./dialog.js?v=0.92";
import { showTip, resetTips } from "./tips.js?v=0.92";
import { RULES } from "./rules-config.js?v=0.92";
import { MISSIONS, missionsDone, missionRanks } from "./campaign.js?v=0.92";
import { LEVELS, levelById, storedLevel, storeLevel } from "./difficulty.js?v=0.92";
import { MAP_SIZES, MAP_SHAPES, shapeBlocks } from "./maps.js?v=0.92";
import {
  wireMultiplayer, showTeamSetup, rejoinGame, resumeHosted,
} from "./multiplayer.js?v=0.92";
import { TEAM_CAMPAIGNS, teamMissionsDone } from "./team-campaigns.js?v=0.92";
import { unitImage } from "./board.js?v=0.92";
import { watchMaintenance } from "./maintenance.js?v=0.92";

// Register the service worker so the app is installable and works offline.
// The relative path resolves correctly on the GitHub Pages /<slug>/ subpath.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch((err) => {
      console.warn("Service worker registration failed:", err);
    });
  });
}


// Sound effects from freesound.org, all Creative Commons 0 (see CREDITS.md).
const SOUND_CREDITS = [
  ["S20-48 A squad firing 37mm anti tank guns", "craigsmith", 675587],
  ["tracks moving", "christerljung", 849062],
  ["Autocannon Three Shot Burst", "qubodup", 854186],
  ["Sea-king Helicopter", "Sandermotions", 333505],
  ["weird cowbell 1", "patchytherat", 532806],
  ["Footsteps_Mountain_Boots_Wet_Sand_Sequence_Mono", "Nox_Sound", 564893],
  ["whatever.wav", "aust_paul", 30937],
];

watchMaintenance();

const splash = document.getElementById("splash");
const units = document.getElementById("units");

renderUnits();
renderVersionBadge();

const resume = document.getElementById("menu-resume");
refreshMenu();

const picker = document.getElementById("map-picker");

// Skirmish: a one-off battle against the AI (the map picker), or with other players (the
// multiplayer setup, multiplayer.js). Back from either returns here.
const skirmishMenu = document.getElementById("skirmish-menu");
document.getElementById("menu-skirmish").addEventListener("click", () => {
  skirmishMenu.hidden = false;
});
document.getElementById("skirmish-cancel").addEventListener("click", () => {
  skirmishMenu.hidden = true;
});
for (const id of ["menu-play", "menu-multi"]) {
  document.getElementById(id).addEventListener("click", () => {
    skirmishMenu.hidden = true;
  });
}
document.getElementById("mp-cancel").addEventListener("click", () => {
  skirmishMenu.hidden = false;
});

document.getElementById("menu-play").addEventListener("click", async () => {
  const replace = !hasSavedGame() || await confirmDialog({
    title: "New game?",
    text: "You have a game in progress. Starting a new one ends it.",
    confirm: "New game",
    cancel: "Keep it",
  });
  if (replace) showMapPicker();
});
// Resume brings back the game last played: a game joined on another device is joined again,
// and one hosted here is hosted again for the others to rejoin.
resume.addEventListener("click", () => {
  const linked = savedLink();
  if (linked && linked.role === "client") {
    rejoinGame(linked.code);
  } else if (linked && linked.role === "host") {
    resumeHosted(linked);
  } else {
    play({ resume: true });
  }
});
document.getElementById("menu-units").addEventListener("click", showUnits);

// The campaign: missions in order, each unlocked by finishing the one before.
const campaignPicker = document.getElementById("campaign-picker");
document.getElementById("menu-campaign").addEventListener("click", showCampaign);
document.getElementById("campaign-cancel").addEventListener("click", () => {
  campaignPicker.hidden = true;
});
document.getElementById("campaign-list").addEventListener("click", async (e) => {
  const button = e.target.closest("button[data-mission]");
  if (!button || button.disabled) return;
  const replace = !hasSavedGame() || await confirmDialog({
    title: "Start this mission?",
    text: "You have a game in progress. Starting the mission ends it.",
    confirm: "Start",
    cancel: "Keep it",
  });
  if (!replace) return;
  campaignPicker.hidden = true;
  play({ mission: Number(button.dataset.mission), level: campaignLevel.value });
});

// The rank for campaign missions: the same choice as for a single game, so changing it in
// either place changes both. It adjusts each mission on top of its design (difficulty.js).
const campaignLevel = document.getElementById("campaign-level");
campaignLevel.innerHTML = LEVELS.map((level) =>
  `<option value="${level.id}">${level.rank} (${level.level})</option>`).join("");
campaignLevel.addEventListener("change", () => {
  storeLevel(campaignLevel.value);
  levelSelect.value = campaignLevel.value;
  showPersona();
  showCampaignNote();
});

function showCampaignNote() {
  document.getElementById("campaign-level-note").textContent =
    levelById(campaignLevel.value).campaign.note;
}

const NUMBER_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight",
  "nine", "ten", "eleven", "twelve"];

// The campaign picker's tabs: the solo missions or the team ones. The tab last shown is
// remembered on this device.
const CAMPAIGN_TAB_KEY = "mech-attack.campaign-tab";

function showCampaignTab(tab) {
  for (const name of ["solo", "team"]) {
    document.getElementById(`campaign-${name}`).hidden = name !== tab;
    document.getElementById(`campaign-tab-${name}`).setAttribute("aria-selected",
      String(name === tab));
  }
  try {
    localStorage.setItem(CAMPAIGN_TAB_KEY, tab);
  } catch {
    // Not remembered; the tab still shows.
  }
}

function storedCampaignTab() {
  try {
    return localStorage.getItem(CAMPAIGN_TAB_KEY) === "team" ? "team" : "solo";
  } catch {
    return "solo";
  }
}

for (const button of document.querySelectorAll("[data-campaign-tab]")) {
  button.addEventListener("click", () => showCampaignTab(button.dataset.campaignTab));
}

function showCampaign() {
  showCampaignTab(storedCampaignTab());
  const done = missionsDone();
  const ranks = missionRanks();
  campaignLevel.value = storedLevel();
  showCampaignNote();
  const count = NUMBER_WORDS[MISSIONS.length] || String(MISSIONS.length);
  document.getElementById("campaign-intro").textContent = `${count[0].toUpperCase()}` +
    `${count.slice(1)} missions on Kharon, the red crystal world. Each one is built round a ` +
    "different unit or tactic, and finishing it opens the next.";
  document.getElementById("campaign-list").innerHTML = MISSIONS.map((m, i) => {
    const action = i > done ? `<span class="muted">Locked</span>`
      : `<button type="button" class="start-btn mission-play" data-mission="${i}">` +
        `${i < done ? "Replay" : "Play"}</button>`;
    const best = ranks[i] ? `<span class="mission-rank">Won as ${levelById(ranks[i]).rank}` +
      "</span>" : "";
    return `<li class="mission${i > done ? " locked" : ""}">` +
      `<span class="mission-name">${i + 1}. ${m.title}${best}</span>${action}</li>`;
  }).join("");
  document.getElementById("team-campaigns").innerHTML = TEAM_CAMPAIGNS.map((campaign) => {
    const teamDone = teamMissionsDone(campaign.id);
    const missions = campaign.missions.map((m, i) => {
      const action = i > teamDone ? `<span class="muted">Locked</span>`
        : `<button type="button" class="start-btn mission-play" ` +
          `data-team="${campaign.id}" data-mission-index="${i}">` +
          `${i < teamDone ? "Replay" : "Play"}</button>`;
      return `<li class="mission${i > teamDone ? " locked" : ""}">` +
        `<span class="mission-name">${i + 1}. ${m.title}</span>${action}</li>`;
    }).join("");
    return `<section class="team-campaign"><h3>${campaign.name}` +
      `<span class="mission-players">${campaign.players} players</span></h3>` +
      `<p class="campaign-intro">${campaign.intro}</p>` +
      `<ul class="map-recent">${missions}</ul></section>`;
  }).join("");
  campaignPicker.hidden = false;
}

// A team mission: choose where each player plays, then start or host it (multiplayer.js).
document.getElementById("team-campaigns").addEventListener("click", async (e) => {
  const button = e.target.closest("button[data-team]");
  if (!button) return;
  const replace = !hasSavedGame() || await confirmDialog({
    title: "Start this mission?",
    text: "You have a game in progress. Starting the mission ends it.",
    confirm: "Start",
    cancel: "Keep it",
  });
  if (!replace) return;
  campaignPicker.hidden = true;
  showTeamSetup(button.dataset.team, Number(button.dataset.missionIndex));
});
// Help: the units reference, and turning the tips back on (they show again as you play,
// starting with the welcome).
const helpMenu = document.getElementById("help-menu");
document.getElementById("menu-help").addEventListener("click", () => {
  helpMenu.hidden = false;
});
document.getElementById("help-cancel").addEventListener("click", () => {
  helpMenu.hidden = true;
});
document.getElementById("help-about").addEventListener("click", () => {
  helpMenu.hidden = true;
  showChangelog();
});
document.getElementById("help-table").addEventListener("click", () => {
  helpMenu.hidden = true;
  renderUnitTable();
  document.getElementById("unit-table").hidden = false;
});
document.getElementById("unit-table-back").addEventListener("click", () => {
  document.getElementById("unit-table").hidden = true;
  helpMenu.hidden = false;
});
document.getElementById("help-tips").addEventListener("click", () => {
  helpMenu.hidden = true;
  resetTips();
  showTip("welcome", RULES);
});
document.getElementById("home").addEventListener("click", showSplash);
// Back from the units page returns to the Help menu it was opened from.
document.getElementById("units-back").addEventListener("click", () => {
  showSplash();
  helpMenu.hidden = false;
});
// Multiplayer: back to the menu when a game ends, or hide it as one starts.
wireMultiplayer({ leaveTo: (menu) => {
  if (menu) showSplash();
  else splash.hidden = true;
} });

// The rank you play at picks your opponent (see difficulty.js); it is remembered.
const levelSelect = document.getElementById("level");
levelSelect.innerHTML = LEVELS.map((level) =>
  `<option value="${level.id}">${level.rank} (${level.level}) vs ${level.opponent}</option>`)
  .join("");
levelSelect.value = storedLevel();
showPersona();
levelSelect.addEventListener("change", () => {
  storeLevel(levelSelect.value);
  showPersona();
});

function showPersona() {
  document.getElementById("level-persona").textContent = levelById(levelSelect.value).persona;
}

// The size and shape chosen in the picker apply to New map and to a map typed by number.
// "Any" shape picks one of that size: at random for a new map, by number for a typed one.
const SIZE_KEY = "mech-attack.map-size";
const sizeSelect = document.getElementById("map-size");
const shapeSelect = document.getElementById("map-shape");
const MAP_SHAPE_COUNT = Object.keys(MAP_SHAPES).length;
const shapesOfSize = (size) => Object.keys(MAP_SHAPES).filter((s) => MAP_SHAPES[s].size === size);
sizeSelect.innerHTML = Object.entries(MAP_SIZES)
  .map(([size, name]) => `<option value="${size}">${name}</option>`).join("");
sizeSelect.value = storedSize();
fillShapes();
sizeSelect.addEventListener("change", () => {
  fillShapes();
  try {
    localStorage.setItem(SIZE_KEY, sizeSelect.value);
  } catch {
    // Not remembered; the picker still works.
  }
});

function storedSize() {
  try {
    const size = localStorage.getItem(SIZE_KEY);
    return MAP_SIZES[size] ? size : "small";
  } catch {
    return "small";
  }
}

function fillShapes() {
  shapeSelect.innerHTML = `<option value="any">Any</option>` +
    shapesOfSize(sizeSelect.value).map((shape) => {
      const label = `${MAP_SHAPES[shape].name} (${shapeBlocks(shape)} blocks)`;
      return `<option value="${shape}">${label}</option>`;
    }).join("");
}

// The chosen shape; for "Any", the one at index (wrapping round) among shapes of the size.
function chosenShape(index) {
  if (shapeSelect.value !== "any") return shapeSelect.value;
  const shapes = shapesOfSize(sizeSelect.value);
  return shapes[index % shapes.length];
}

const shapedId = (number) => {
  const shape = chosenShape(number);
  return shape === "classic" ? `map-${number}` : `map-${number}-${shape}`;
};
document.getElementById("map-new").addEventListener("click", () =>
  play({ mapId: newMapId(chosenShape(Math.floor(Math.random() * MAP_SHAPE_COUNT))) }));
document.getElementById("map-fixed").addEventListener("click", () => play({ mapId: "fixed-1" }));
document.getElementById("map-cancel").addEventListener("click", () => {
  picker.hidden = true;
  skirmishMenu.hidden = false;
});
document.getElementById("map-number-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const number = Number(document.getElementById("map-number").value);
  if (Number.isInteger(number) && number >= 1) play({ mapId: shapedId(number) });
});
document.getElementById("map-recent").addEventListener("click", (e) => {
  const button = e.target.closest("button[data-map]");
  if (button) play({ mapId: button.dataset.map });
});

// The unit table in Help: every unit you can build (and the turrets), one row each, with the
// numbers the game plays by (rules-config.js), ground units first and then air, each by cost.
const HITS_SHORT = { ground: "G", air: "A", both: "G+A" };
const NEEDS_SHORT = { heavyWorks: "Heavy", airfield: "Air" };
// Shorter names where the full one would make the table too wide for a phone.
const TABLE_NAMES = { antiAircraftJeep: "AA Jeep", attackHelicopter: "Helicopter",
  lightHarvester: "Harvester", crystalSeeder: "Seeder" };
// The units are shown in blue, the player's colour.
const TABLE_OWNER = 0;

function renderUnitTable() {
  const units = Object.entries(RULES.units).filter(([, u]) => !u.isFactory && u.cost !== null)
    .sort(([, a], [, b]) => Number(Boolean(a.air)) - Number(Boolean(b.air)) || a.cost - b.cost);
  const range = (r) => (!r ? "–" : r[0] === r[1] ? `${r[0]}` : `${r[0]}–${r[1]}`);
  document.getElementById("unit-table-body").innerHTML = units.map(([type, u]) => {
    const attack = !u.attack ? "–" : u.shots > 1 ? `${u.attack}×${u.shots}` : `${u.attack}`;
    const hits = u.attack ? HITS_SHORT[u.hits || "ground"] : "–";
    return `<tr class="${u.air ? "unit-air" : "unit-ground"}"><td>` +
      `<img src="${unitImage(type, TABLE_OWNER)}" alt="" class="unit-table-token">` +
      `${TABLE_NAMES[type] || u.name}</td>` +
      `<td>${u.cost}</td><td>${u.move}</td><td>${attack}</td><td>${u.defence}</td>` +
      `<td>${range(u.range)}</td><td>${u.sight}</td><td>${hits}</td>` +
      `<td>${NEEDS_SHORT[u.needs] || "–"}</td></tr>`;
  }).join("");
}

// Tapping outside a menu's card does what its Back button does (Phil, 29 October 2026). The
// hosting lobby is left out: its button cancels the game being set up, too much for a stray
// tap. Confirmation boxes and tips already close this way (dialog.js, tips.js).
const BACK_ON_BACKDROP = [["campaign-picker", "campaign-cancel"], ["map-picker", "map-cancel"],
  ["mp-setup", "mp-cancel"], ["mp-join", "mp-join-cancel"], ["help-menu", "help-cancel"],
  ["skirmish-menu", "skirmish-cancel"], ["unit-table", "unit-table-back"]];
for (const [overlayId, backId] of BACK_ON_BACKDROP) {
  const overlay = document.getElementById(overlayId);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) document.getElementById(backId).click();
  });
}

function refreshMenu() {
  resume.hidden = !hasSavedGame();
}

// Pick a map: a new one, the fixed map, one by number, or one played before.
function showMapPicker() {
  const list = recentMaps();
  document.getElementById("map-recent").innerHTML = list.length
    ? list.map((m) => `<li><button type="button" class="recent-map" data-map="${m.id}">` +
        `<span>${m.name}</span><span class="muted">won ${m.wins} · lost ${m.losses}</span>` +
        `</button></li>`).join("")
    : `<li class="muted">None yet.</li>`;
  picker.hidden = false;
}

function play(options) {
  picker.hidden = true;
  splash.hidden = true;
  openGame({ level: levelSelect.value, ...options, onLeave: showSplash });
}

function showUnits() {
  helpMenu.hidden = true;
  splash.hidden = true;
  units.hidden = false;
  window.scrollTo(0, 0);
}

function showSplash() {
  units.hidden = true;
  splash.hidden = false;
  refreshMenu();
}

// The units screen: every game unit with its figures from the rules, then the units in the
// unit table that are not in the game yet.
function renderUnits() {
  const list = document.getElementById("unit-list");
  const groups = GROUPS.map((g) => {
    const members = UNIT_SHEET.filter((entry) => entry.code.startsWith(g.prefix));
    return (
      `<section class="group"><h2>${g.name}</h2>` +
      `<div class="cards">${members.map(gameUnitCard).join("")}</div></section>`
    );
  });
  const ideas =
    `<section class="group ideas"><h2>Not in the game yet</h2>` +
    "<p class=\"ideas-intro\">Units from the unit table that the game does not have yet, " +
    "with the table's figures.</p>" +
    `<div class="cards">${IDEAS.map(ideaCard).join("")}</div></section>`;
  list.innerHTML = groups.join("") + ideas;

  document.getElementById("notes-list").innerHTML =
    notes(RULES).map((n) => `<li>${n}</li>`).join("");
}

function gameUnitCard(entry) {
  const stats = RULES.units[entry.type];
  const range = stats.range
    ? (stats.range[0] === stats.range[1] ? `${stats.range[0]}` : stats.range.join("-")) : null;
  return unitCard({
    code: entry.code,
    name: stats.name,
    tags: `${entry.role} &middot; ${unitClass(stats)}`,
    art: `<img src="units/${entry.icon}" alt="" loading="lazy" />`,
    figures: { ...stats, range },
    about: entry.about(RULES),
  });
}

function ideaCard(idea) {
  return unitCard({
    code: idea.code,
    name: idea.name,
    tags: `${idea.role} &middot; ${idea.size} &middot; idea`,
    art: `<span class="placeholder">${idea.code}</span>`,
    figures: idea,
    about: idea.about,
  });
}

// Light, heavy (needs Heavy works) or air (needs an Airfield).
function unitClass(stats) {
  if (stats.air) return "Air: needs an Airfield";
  if (stats.needs === "heavyWorks") return "Heavy: needs Heavy works";
  return "Light";
}

function unitCard({ code, name, tags, art, figures, about }) {
  const stats = STATS.map(
    (s) => `<div class="stat"><dt>${s.label}</dt><dd>${statText(figures[s.key])}</dd></div>`
  ).join("");
  const abilities = about ? `<p class="abilities">${about}</p>` : "";
  return (
    `<article class="card">` +
    `<div class="art">${art}</div>` +
    `<div class="info">` +
    `<h3><span class="code">${code}</span>${name}</h3>` +
    `<p class="tags">${tags}</p>` +
    `<dl class="stats">${stats}</dl>${abilities}` +
    `</div></article>`
  );
}

// Zero and undecided values show as a dash, as on the printed unit table.
function statText(value) {
  return value ? value : "-";
}

// Version badge: shows the current version; click to see the changelog.
function renderVersionBadge() {
  const badge = document.createElement("button");
  badge.className = "version-badge";
  badge.textContent = VERSION;
  badge.title = "Changelog";
  badge.addEventListener("click", (e) => {
    e.stopPropagation();
    showChangelog();
  });
  document.body.appendChild(badge);
}

function showChangelog() {
  const overlay = document.createElement("div");
  overlay.className = "changelog-overlay";
  overlay.addEventListener("click", () => overlay.remove());

  const panel = document.createElement("div");
  panel.className = "changelog";
  panel.addEventListener("click", (e) => e.stopPropagation());
  panel.innerHTML =
    "<h2>Changelog</h2>" +
    CHANGELOG.map(
      (e) =>
        `<section><h3>${e.version} <span class="muted">${e.date}</span></h3>` +
        `<ul>${e.notes.map((n) => `<li>${n}</li>`).join("")}</ul></section>`
    ).join("") +
    "<h2>Sound credits</h2><p class=\"muted\">From freesound.org, Creative Commons 0. " +
    "Thank you!</p><ul>" +
    SOUND_CREDITS.map(([title, author, id]) =>
      `<li><a href="https://freesound.org/people/${author}/sounds/${id}/" target="_blank" ` +
      `rel="noopener">${title}</a> by ${author}</li>`).join("") +
    "</ul>";
  overlay.appendChild(panel);
  document.body.appendChild(overlay);
}
