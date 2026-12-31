// These tests load the core module's source from a sibling checkout (../the-first-relics), or
// from the folder named in TFR_CORE.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";

const coreRoot = pathToFileURL(path.resolve(process.env.TFR_CORE || new URL("../../the-first-relics", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")) + path.sep);
const load = file => import(new URL(file, coreRoot));
await load("tests/foundry-stub.mjs");
const core = await load("src/extension-api.js");
const { TFRLoadCanonicalRelics } = await load("src/00-core.js");
const { TFRBuildDescription, TFRBuildNativeActivityEffects } = await load("src/03-activities.js");
const { TFRBuildItem, TFRCurrentModuleArt, TFRPassiveAutomationAny, TFRPassiveAutomationNote, TFRUnlockedActivitySlots } = await load("src/04-items.js");
const { TFRAddAvatarRider, TFRAddSpellDamagePassive } = await load("src/27-passive-triggers.js");
const { TFRUnmappedSmokePassives } = await load("src/28-smoke-test.js");
const { TFRActorHasClass } = await load("src/02-attunement.js");
const { TFRAllRelicEffectChanges, TFR_DND5E_CONTRACT } = await load("src/dnd5e-contract.js");
const { MODULE_ID, RELIC_DEFINITIONS, register, registerStatuses, restlessWorkshopFeature } = await import("../src/register.js");

register(core);
const relics = await TFRLoadCanonicalRelics();
const gauntlet = relics.find(relic => relic.id === "gauntlet_first_maker");
const bandolier = relics.find(relic => relic.id === "bandolier_first_slayer");
const lantern = relics.find(relic => relic.id === "lantern_first_mourner");
const here = file => new URL(`../${file}`, import.meta.url);
const plain = html => String(html).replace(/<[^>]+>/g, "");
const read = (object, key) => key.split(".").reduce((value, part) => value?.[part], object);

test("the add-on adds its relics after the twelve", () => {
  assert.equal(relics.length, 15);
  assert.deepEqual(relics.slice(-3).map(relic => relic.id), ["gauntlet_first_maker", "bandolier_first_slayer", "lantern_first_mourner"]);
  assert.deepEqual([gauntlet.class, bandolier.class, lantern.class], ["Artificer", "Monster Hunter", "Necromancer"]);
  register(core);
  assert.equal(core.TFR_SPELL_DAMAGE_PASSIVES.filter(entry => entry.relicId === "gauntlet_first_maker").length, 1, "registering twice adds nothing twice");
  assert.equal(core.TFR_SPELL_DAMAGE_PASSIVES.filter(entry => entry.relicId === "lantern_first_mourner").length, 1);
  assert.deepEqual(core.TFR_COMBAT_START_PASSIVES.map(passive => passive.relicId), ["gauntlet_first_maker", "lantern_first_mourner"]);
});

test("every form of every relic builds, with art that exists in this module", () => {
  for (const relic of [gauntlet, bandolier, lantern]) {
    for (const [stage, signature] of [["dormant", false], ["awakened", false], ["exalted", false], ["exalted", true]]) {
      const item = TFRBuildItem(relic, stage, 13, signature);
      assert.deepEqual(Object.keys(item.system.activities), TFRUnlockedActivitySlots(stage, signature), `${relic.id} ${stage}`);
      assert.ok(item.img.startsWith(`modules/${MODULE_ID}/art/icons/stages/`), item.img);
      for (const image of [item.img, relic.icon]) assert.ok(fs.existsSync(here(image.replace(`modules/${MODULE_ID}/`, ""))), image);
    }
  }
});

test("definitions agree with the text", () => {
  for (const definition of RELIC_DEFINITIONS) {
    const relic = relics.find(candidate => candidate.id === definition.id);
    const charges = { active1: 1, active2: 2, active3: 3, active4: 4, avatar: 8, signature: 0 };
    for (const [slot, ability] of Object.entries(definition.abilities)) assert.equal(ability.charges, charges[slot], `${relic.id} ${slot}`);
    relic.features.actives.forEach((text, index) => {
      assert.equal(String(text).match(/<strong>(.*?)\.?<\/strong>/)[1], definition.abilities[`active${index + 1}`].name, `${relic.id} active${index + 1}`);
      assert.match(plain(text), new RegExp(`\\b${index + 1} charges?\\b`), `${relic.id} active${index + 1}`);
      const dice = definition.abilities[`active${index + 1}`].damage;
      if (dice) assert.ok(plain(text).includes(`${dice.number}d${dice.denomination}`), `${relic.id} active${index + 1}: dice in the text`);
    });
    const avatar = plain(relic.features.avatar).toLowerCase();
    assert.match(avatar, /once on each of your turns/, relic.id);
    assert.ok(avatar.includes(definition.avatarRider.type), relic.id);
    assert.equal(relic.trueName.full, `${relic.trueName.name}, ${relic.trueName.title}`);
    assert.ok(!TFRBuildDescription(relic, "exalted", false).includes(relic.trueName.name), `${relic.id}: true name sealed`);
  }
});

test("class names and articles", () => {
  const line = relic => TFRBuildDescription(relic, "dormant", false).match(/requires attunement by [^<]+/)[0];
  assert.equal(line(gauntlet), "requires attunement by an Artificer");
  assert.equal(line(bandolier), "requires attunement by a Monster Hunter");
  assert.equal(TFRActorHasClass({ classes: { "monster-hunter": {} } }, "Monster Hunter"), true);
  assert.equal(TFRActorHasClass({ classes: { artificer: {} } }, "Monster Hunter"), false);
});

test("Arcane Vise deals 8d6 force with a Strength save; Killing Ground uses the relic's own save DC", () => {
  const vise = TFRBuildItem(gauntlet, "awakened", 13, false).system.activities.active4;
  assert.deepEqual([vise.type, vise.save.ability, vise.damage.onSave, vise.damage.parts[0].number, vise.damage.parts[0].denomination], ["save", "str", "half", 8, 6]);
  assert.deepEqual(vise.save.dc, { calculation: "spellcasting", formula: "" }, "an Artificer uses the spell save DC");
  const ground = TFRBuildItem(bandolier, "exalted", 14, true).system.activities.active4;
  assert.deepEqual(ground.save.dc, { calculation: "", formula: "8 + @prof + @abilities.int.mod + 5" });
});

test("the Grieving status is registered once and stays out of the token HUD", () => {
  const config = { statusEffects: [{ id: "prone" }] };
  registerStatuses(config);
  registerStatuses(config);
  assert.deepEqual(config.statusEffects.map(status => status.id), ["prone", "grieving"]);
  assert.equal(config.statusEffects[1].hud, false);
  assert.equal(config.statusEffects[1]._id.length, 16);
});

test("The Unburied and Weight of Sorrow use the spell save DC; grief stops movement, Reactions and accuracy", () => {
  CONFIG.statusEffects = [];
  registerStatuses(CONFIG);
  const { active3: sorrow, active4: unburied } = TFRBuildItem(lantern, "awakened", 15, false).system.activities;
  assert.deepEqual([unburied.type, unburied.save.ability, unburied.damage.onSave, unburied.damage.parts[0].number, unburied.damage.parts[0].denomination], ["save", "con", "half", 10, 6]);
  assert.deepEqual([sorrow.type, sorrow.save.ability], ["save", "wis"]);
  for (const activity of [sorrow, unburied]) assert.deepEqual(activity.save.dc, { calculation: "spellcasting", formula: "" });
  const grief = TFRBuildNativeActivityEffects(lantern, "awakened").find(effect => effect.statuses?.includes("grieving"));
  assert.equal(sorrow.effects.find(ref => ref._id === grief._id).onSave, false, "only on a failed save");
  assert.deepEqual(grief.changes.map(change => change.key), [
    "system.attributes.movement.multiplier", "system.rolls.attack.mode"
  ]);
  assert.equal(grief.img, "systems/dnd5e/icons/svg/statuses/no-reactions.svg", "the icon Midi-QOL recognizes as no Reactions");
  assert.equal(grief.duration.expiry, "turnEnd", "until the end of the bearer's next turn");
});

test("Kept from the Grave gives Advantage against Frightened, not immunity", () => {
  const effect = TFRBuildItem(lantern, "dormant", 15, false).effects.find(candidate => candidate.name.includes("Kept from the Grave"));
  assert.deepEqual(effect.changes.map(change => [change.key, change.value]), [["system.traits.dr.value", "necrotic"], ["system.attributes.death.roll.mode", "1"], ["flags.cat.CR.frightened", "true"]]);
  assert.match(lantern.features.passives[1], /Advantage on Death Saving Throws and on saving throws .* Frightened/);
});

function relicItem(relicId, stage = "exalted", bonus = 3) {
  const item = {
    name: relicId, isOwner: true, flags: { "the-first-relics": { relicId, stage } },
    system: { equipped: true, attunement: "required", attuned: true },
    effects: [{ flags: { "the-first-relics": { relicBonus: true } }, changes: [{ key: "system.attributes.ac.bonus", value: `+${bonus}` }], disabled: false, isSuppressed: false }],
    getFlag: (scope, key) => read(item.flags[scope], key),
    setFlag: async (scope, key, value) => { item.flags[scope][key] = value; }
  };
  return item;
}
const spell = (actor, type = "damage", sourceItem = "class:artificer") => ({ subject: { type, actor, item: { type: "spell", system: { sourceItem, level: 1 } } }, rolls: [{ parts: ["1d10"] }] });

test("Arcane Calibration adds Intelligence modifier + relic bonus to Artificer damage and healing", () => {
  game.combat = null; game.combats = [];
  const maker = stage => ({ items: [relicItem("gauntlet_first_maker", stage)], system: { abilities: { int: { mod: 4 } } } });
  const damage = spell(maker("exalted")); TFRAddSpellDamagePassive(damage);
  assert.deepEqual(damage.rolls[0].parts, ["1d10", "7"]);
  const heal = spell(maker("exalted"), "heal"); TFRAddSpellDamagePassive(heal);
  assert.deepEqual(heal.rolls[0].parts, ["1d10", "7"]);
  const early = spell(maker("awakened")); TFRAddSpellDamagePassive(early);
  assert.deepEqual(early.rolls[0].parts, ["1d10"], "the fourth passive needs Exalted");
});

test("Dirge of Ash adds Intelligence modifier + relic bonus to Necromancer spell damage only", () => {
  game.combat = null; game.combats = [];
  const mourner = stage => ({ items: [relicItem("lantern_first_mourner", stage)], system: { abilities: { int: { mod: 4 } } } });
  const parts = (stage, ...rest) => { const config = spell(mourner(stage), ...rest); TFRAddSpellDamagePassive(config); return config.rolls[0].parts; };
  assert.deepEqual(parts("exalted", "damage", "class:necromancer"), ["1d10", "7"]);
  assert.deepEqual(parts("exalted", "heal", "class:necromancer"), ["1d10"]);
  assert.deepEqual(parts("exalted", "damage", "class:wizard"), ["1d10"]);
  assert.deepEqual(parts("awakened", "damage", "class:necromancer"), ["1d10"], "the fourth passive needs Exalted");
});

test("Unspent Grief returns five times the relic bonus to the Charnel Touch pool, never more than was spent", async () => {
  globalThis.ChatMessage = { create: async () => {}, getSpeaker: () => ({}) };
  const passive = core.TFR_COMBAT_START_PASSIVES.find(entry => entry.relicId === "lantern_first_mourner");
  const run = async (stage, spent) => {
    const charnel = { name: "Charnel Touch", system: { identifier: "charnel-touch", uses: { max: "55", spent } }, update: async change => { charnel.system.uses.spent = change["system.uses.spent"]; } };
    await passive({ name: "Mourner", items: [relicItem("lantern_first_mourner", stage), charnel] });
    return charnel.system.uses.spent;
  };
  assert.equal(await run("dormant", 40), 35);
  assert.equal(await run("exalted", 40), 25);
  assert.equal(await run("exalted", 4), 0);
  await passive({ name: "No pool", items: [relicItem("lantern_first_mourner")] });
});

test("Restless Workshop restores Flash of Genius only when it is empty, otherwise Tinker's Magic", () => {
  const feature = (identifier, spent, max) => ({ system: { identifier, uses: { spent, max } } });
  const pick = (...items) => restlessWorkshopFeature(core, { items });
  assert.equal(pick(feature("tinkers-magic", 2, 4), feature("flash-of-genius", 4, 4)), "flash-of-genius");
  assert.equal(pick(feature("tinkers-magic", 2, 4), feature("flash-of-genius", 3, 4)), "tinkers-magic");
  assert.equal(pick(feature("tinkers-magic", 1, 4)), "tinkers-magic", "below level 7 there is no Flash of Genius");
  assert.equal(pick(feature("tinkers-magic", 0, 4), feature("flash-of-genius", 1, 4)), null);
  assert.equal(pick(), null);
});

test("avatar riders: once on each of the bearer's own turns", () => {
  const avatar = relicId => ({ name: "Avatar", disabled: false, isSuppressed: false, flags: { "the-first-relics": { relicId, slot: "avatar" } } });
  const hunter = { name: "Hunter", items: [relicItem("bandolier_first_slayer")], effects: [avatar("bandolier_first_slayer")], classes: {} };
  const maker = { name: "Maker", items: [relicItem("gauntlet_first_maker")], effects: [avatar("gauntlet_first_maker")], classes: { artificer: { system: { levels: 9 } } }, system: { abilities: { int: { mod: 0 } } } };
  const weapon = actor => ({ subject: { type: "attack", actionType: "mwak", actor, item: { type: "weapon", system: {} }, attack: { type: { value: "melee", classification: "weapon" } } }, rolls: [{ parts: ["1d8"] }] });
  const parts = config => { TFRAddAvatarRider(config); return config.rolls[0].parts; };

  game.combat = null; game.combats = [];
  assert.deepEqual(parts(weapon(hunter)), ["1d8", "1d8[psychic]"]);
  assert.deepEqual(parts(weapon(maker)), ["1d8", "9[force]"], "any attack counts for the Gauntlet");

  game.combat = { id: "c", round: 1, turn: 0, started: true, combatant: { actor: maker }, combatants: [{ actor: hunter }, { actor: maker }] };
  assert.deepEqual(parts(weapon(hunter)), ["1d8"], "not on another creature's turn");
  game.combat.combatant = { actor: hunter };
  game.combat.turn = 1;
  assert.deepEqual(parts(weapon(hunter)), ["1d8", "1d8[psychic]"]);
  assert.deepEqual(parts(weapon(hunter)), ["1d8"], "once on that turn");
  game.combat = null;
});

test("a condition that lasts until the end of the bearer's next turn is set to end there", () => {
  const checked = [];
  for (const definition of RELIC_DEFINITIONS) {
    const relic = relics.find(candidate => candidate.id === definition.id);
    const runtime = definition.runtime({ mode: name => name });
    relic.features.actives.forEach((text, index) => {
      const spec = runtime[`active${index + 1}`];
      if (!spec?.condition || spec.rounds !== 1) return;
      const where = plain(text).match(/until the (start|end) of your next turn/)?.[1];
      assert.equal(spec.expiry, where === "end" ? "turnEnd" : undefined, `${relic.id} active${index + 1}`);
      if (where) checked.push(`${relic.id} active${index + 1}`);
    });
  }
  assert.deepEqual(checked, ["gauntlet_first_maker active4", "bandolier_first_slayer active4", "lantern_first_mourner active3"]);
});

test("the core module's checks cover the add-on relics", () => {
  assert.deepEqual(TFRUnmappedSmokePassives(), [], "every hook-driven passive has a live-test scenario");
  const listed = new Set(TFR_DND5E_CONTRACT.map(entry => entry.path));
  const keys = TFRAllRelicEffectChanges().filter(change => /gauntlet|bandolier|lantern/.test(change.source)).map(change => change.key);
  assert.ok(keys.includes("system.attributes.init.roll.bonus"));
  assert.deepEqual(keys.filter(key => !listed.has(key)), [], "every effect key is in the core compatibility list");
  assert.ok(keys.includes("system.attributes.death.roll.mode"), "Kept from the Grave");
  assert.match(TFRPassiveAutomationNote(TFRPassiveAutomationAny("bandolier_first_slayer", 0)), /Initiative is automated/);
});

test("art that used to ship with the core module is repointed", () => {
  assert.equal(TFRCurrentModuleArt("modules/the-first-relics/art/icons/v1/gauntlet-first-maker.webp"), `modules/${MODULE_ID}/art/icons/v1/gauntlet-first-maker.webp`);
  assert.equal(TFRCurrentModuleArt("modules/the-first-relics/art/icons/stages/bandolier-first-slayer/exalted.webp"), `modules/${MODULE_ID}/art/icons/stages/bandolier-first-slayer/exalted.webp`);
  assert.equal(TFRCurrentModuleArt("modules/the-first-relics/art/icons/v1/aegis-dawn.webp"), "modules/the-first-relics/art/icons/v1/aegis-dawn.webp", "core art is untouched");
});

test("the manifest requires the core module and matches the code", () => {
  const manifest = JSON.parse(fs.readFileSync(here("module.json"), "utf8"));
  assert.equal(manifest.id, MODULE_ID);
  assert.equal(manifest.relationships.requires[0].id, "the-first-relics");
  assert.ok(manifest.download.includes(`v${manifest.version}`));
  assert.ok(fs.readFileSync(here("CHANGELOG.md"), "utf8").includes(`## v${manifest.version}`));
});
