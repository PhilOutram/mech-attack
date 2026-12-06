// The units reference screen: one entry for every unit in the game, with its figures taken
// from the rules, and the unit table's other units kept apart as ideas.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { RULES } from "../rules-config.js";
import { UNIT_SHEET, IDEAS, STATS, notes } from "../units.js";

// Only in one mission, so not on the screen.
const MISSION_ONLY = ["vip"];

test("every unit in the game is on the screen once, and nothing else", () => {
  const inGame = Object.keys(RULES.units).filter((type) => !MISSION_ONLY.includes(type));
  assert.deepEqual(UNIT_SHEET.map((entry) => entry.type).sort(), [...inGame].sort());
});

test("the screen keeps no figures of its own for the game's units", () => {
  for (const entry of UNIT_SHEET) {
    for (const { key } of STATS) assert.ok(!(key in entry), `${entry.type} has its own ${key}`);
  }
});

test("codes are unique, each unit's picture exists, and each line on it reads", () => {
  const codes = UNIT_SHEET.map((entry) => entry.code);
  assert.equal(new Set(codes).size, codes.length);
  for (const entry of UNIT_SHEET) {
    const file = fileURLToPath(new URL(`../units/${entry.icon}`, import.meta.url));
    assert.ok(existsSync(file), entry.icon);
    assert.equal(typeof entry.about(RULES), "string", entry.type);
    assert.ok(!entry.about(RULES).includes("undefined"), entry.type);
  }
});

test("the ideas are not units the game already has", () => {
  const names = Object.values(RULES.units).map((stats) => stats.name);
  for (const idea of IDEAS) {
    assert.ok(!names.includes(idea.name), idea.name);
    for (const { key } of STATS) assert.ok(key in idea, `${idea.name} has no ${key}`);
  }
});

test("the rule notes take their figures from the rules", () => {
  const text = notes(RULES).join(" ");
  assert.ok(!text.includes("undefined"));
  assert.ok(text.includes(`+${RULES.terrain.rocky.defenceBonus} defence`));
});
