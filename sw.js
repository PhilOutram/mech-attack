// Minimal offline-first service worker.
// Bump the version in CACHE whenever you change the cached files, and keep ASSETS
// in sync with the files the app needs to work offline.
const CACHE = "mech-attack-v0.92";
const UNIT_TYPES = [
  "scout-bike", "tank", "heavy-cannon", "artillery", "light-harvester", "light-medic",
];
// Unit tokens in each player's colour (the Spotter Drone has no older PNG).
const TOKEN_TYPES = [
  ...UNIT_TYPES, "spotter-drone", "blast-cannon", "sonic-tank", "anti-aircraft-jeep",
  "attack-helicopter", "fighter", "infantry", "transporter", "chinook", "turret", "vip",
  "heavy-tank", "twin-turret", "crystal-seeder",
];
// Player colours (more than two in multiplayer games).
const COLOURS = ["blue", "green", "yellow", "purple", "pink", "orange", "white"];
const TILES = [
  "plain-1", "plain-2", "plain-3", "plain-4", "plain-5", "rocky-1", "rocky-2", "mountain-1",
  "chasm-n", "chasm-centre", "chasm-sw", "chasm-single",
];
const SOUND_FILES = [
  "tank-moving", "helicopter", "infantry-firing", "tank-firing", "capture-beep", "footsteps",
  "sonic-boom", "harvest", "capture-weld", "capture-clang",
];
const ASSETS = [
  ".",
  "index.html",
  "styles.css?v=0.92",
  "app.js?v=0.92",
  "version.js?v=0.92",
  "units.js?v=0.92",
  "game.js?v=0.92",
  "dialog.js?v=0.92",
  "maintenance.js?v=0.92",
  "board.js?v=0.92",
  "engine.js?v=0.92",
  "ai.js?v=0.92",
  "hex.js?v=0.92",
  "maps.js?v=0.92",
  "ai-personalities.js?v=0.92",
  "ai-personalities-multi.js?v=0.92",
  "rules-config.js?v=0.92",
  "sound.js?v=0.92",
  "capture-scene.js?v=0.92",
  "tips.js?v=0.92",
  "combat-report.js?v=0.92",
  "campaign.js?v=0.92",
  "team-campaigns.js?v=0.92",
  "team-scenario.js?v=0.92",
  "team-campaign-2.js?v=0.92",
  "team-campaign-3.js?v=0.92",
  "team-campaign-4.js?v=0.92",
  "counters.js?v=0.92",
  "difficulty.js?v=0.92",
  "multiplayer.js?v=0.92",
  "net.js?v=0.92",
  "manifest.webmanifest",
  "icon.png",
  "favicon.png",
  "icon-maskable.png",
  "apple-touch-icon.png",
  "splash.jpg",
  "tiles/tiles.json?v=0.92",
  ...TILES.map((t) => `tiles/${t}.png`),
  ...UNIT_TYPES.map((u) => `units/${u}.png`),
  ...TOKEN_TYPES.flatMap((u) => COLOURS.map((colour) => `units/${u}-${colour}.svg`)),
  // Factory tiles: every combination of upgrades, for each player and for an unused factory.
  ...[...COLOURS, "neutral"].flatMap((colour) =>
    ["", "-lab", "-airfield", "-airfield-lab", "-heavy", "-heavy-lab", "-heavy-airfield",
      "-heavy-airfield-lab"].map((parts) => `units/factory${parts}-${colour}.webp`)),
  "units/crystals.svg",
  "units/explosion.svg",
  "units/sonic-boom.png",
  "units/ruin.svg",
  "units/upgrade-airfield.svg",
  "units/upgrade-heavy-works.svg",
  "units/upgrade-lab.svg",
  "units/upgrade-comms.svg",
  ...SOUND_FILES.map((f) => `audio/${f}.mp3`),
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

// Delete only this app's older caches. Every app on philoutram.github.io shares one
// origin and so one set of caches, and deleting the others would break their offline
// copies.
const isOldCache = (name) => name.startsWith("mech-attack-v") && name !== CACHE;
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter(isOldCache).map((k) => caches.delete(k)))
      )
  );
  self.clients.claim();
});

// The page itself comes from the network when online (checking with the server, not the
// browser's own cache), so a new version shows on the first open after publishing; offline,
// the cached copy is used. Everything else is cache-first: its URLs carry ?v= and change with
// each version.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request, { cache: "no-cache" })
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put("index.html", copy));
          }
          return response;
        })
        .catch(() => caches.match("index.html"))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((hit) => hit || fetch(event.request))
  );
});
