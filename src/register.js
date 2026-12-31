/**
 * Registers the add-on's relics with The First Relics.
 *
 * `core` is the core module's extension API (src/extension-api.js). It is passed in instead of
 * imported so this file can be tested outside Foundry.
 */
import data from "./relics/data.js";
import bandolierFirstSlayer from "./relics/bandolier-first-slayer.js";
import gauntletFirstMaker from "./relics/gauntlet-first-maker.js";
import lanternFirstMourner from "./relics/lantern-first-mourner.js";

export const MODULE_ID = "the-first-relics-expanded";
export const RELIC_DEFINITIONS = [gauntletFirstMaker, bandolierFirstSlayer, lanternFirstMourner];

/**
 * The feature Restless Workshop restores: Flash of Genius when the bearer has it and no uses
 * remain, otherwise Tinker's Magic if a use is spent. Null when neither needs a use.
 */
export function restlessWorkshopFeature(core, actor) {
  const spent = identifier => Number(core.TFRFeatureWithUses(actor, identifier)?.system.uses.spent) || 0;
  const flash = core.TFRFeatureWithUses(actor, "flash-of-genius");
  if (flash && spent("flash-of-genius") >= (Number(flash.system.uses.max) || 0)) return "flash-of-genius";
  return spent("tinkers-magic") > 0 ? "tinkers-magic" : null;
}

/** Restless Workshop (Gauntlet of the First Maker): temporary hit points and a feature use when combat starts. */
async function restlessWorkshop(core, actor) {
  const gauntlet = core.TFRActivePassiveItem(actor, "gauntlet_first_maker", 1);
  if (!gauntlet) return;
  await core.TFRApplyTempHp(actor, core.TFRProficiency(actor) + await core.TFRPassiveRelicBonus(gauntlet), core.TFRT("Restless Workshop"));
  const identifier = restlessWorkshopFeature(core, actor);
  const regained = identifier ? await core.TFRRegainFeatureUses(actor, identifier, 1, core.TFRT("Restless Workshop")) : 0;
  if (!regained) return;
  const name = core.TFREscapeHtml(actor.name);
  await core.TFRPassiveChat(actor, gauntlet, 1, identifier === "flash-of-genius"
    ? core.TFRT("{actor} regains a use of Flash of Genius.", { actor: name })
    : core.TFRT("{actor} regains a use of Tinker's Magic.", { actor: name }));
}

/** Unspent Grief (Lantern of the First Mourner): five times the relic bonus back into the Charnel Touch pool when combat starts. */
async function unspentGrief(core, actor) {
  const lantern = core.TFRActivePassiveItem(actor, "lantern_first_mourner", 0);
  if (!lantern || !core.TFRFeatureWithUses(actor, "charnel-touch")) return;
  const regained = await core.TFRRegainFeatureUses(actor, "charnel-touch", 5 * await core.TFRPassiveRelicBonus(lantern), core.TFRT("Unspent Grief"));
  if (regained) await core.TFRPassiveChat(actor, lantern, 0, core.TFRT("{actor} regains {amount} Charnel Touch points.", { actor: core.TFREscapeHtml(actor.name), amount: regained }));
}

/**
 * Adds the status Weight of Sorrow applies. Midi-QOL has no key for blocking Reactions: it looks for
 * an effect with this dnd5e icon, and the core module gives a condition's effect its status icon.
 */
export function registerStatuses(config) {
  if (config.statusEffects.some(status => status.id === "grieving")) return;
  config.statusEffects.push({ id: "grieving", _id: "tfrgrieving00000", name: "Grieving", img: "systems/dnd5e/icons/svg/statuses/no-reactions.svg", hud: false });
}

/** Live-test scenarios for the add-on's hook-driven passives. */
function smokeScenarios(core) {
  const kinds = core.TFRSmokeKinds;
  return {
    gauntlet_first_maker: {
      1: {
        items: [kinds.feature("tinkers-magic", 4, 1)],
        phase: "combat",
        run: async lab => {
          const want = lab.prof + kinds.SMOKE_BONUS;
          const spent = () => Number(lab.item("Smoke feature (tinkers-magic)")?.system.uses.spent);
          const ok = await lab.waitFor(() => spent() === 0 && Number(lab.actor.system.attributes.hp.temp) === want);
          return ok
            ? kinds.passed(`Tinker's Magic use restored and ${want} temporary hit points`)
            : kinds.failed(`Tinker's Magic spent uses: ${spent()}, temporary hit points: ${lab.actor.system.attributes.hp.temp}; expected 0 and ${want}`);
        }
      },
      3: kinds.classSpellDamage("artificer")
    },
    lantern_first_mourner: {
      0: kinds.regainOnCombat("charnel-touch", { max: 20, spent: 20, expectSpent: 20 - 5 * kinds.SMOKE_BONUS }),
      3: kinds.classSpellDamage("necromancer")
    }
  };
}

export function register(core) {
  const definitions = Object.fromEntries(RELIC_DEFINITIONS.map(definition => [definition.id, definition]));
  for (const relic of data) {
    core.TFRRegisterRelic({ data: relic, definition: definitions[relic.id] });
    // Worlds that used these relics while they shipped with the core module point at the old art.
    const file = relic.icon.split("/").pop();
    core.TFRRegisterMovedArt(`modules/${core.TFR_MODULE_ID}/art/icons/v1/${file}`, relic.icon);
    for (const form of ["dormant", "awakened", "exalted", "final-form"]) {
      const folder = file.replace(/\.webp$/, "");
      core.TFRRegisterMovedArt(`modules/${core.TFR_MODULE_ID}/art/icons/stages/${folder}/${form}.webp`, `modules/${MODULE_ID}/art/icons/stages/${folder}/${form}.webp`);
    }
  }
  // Arcane Calibration: once per turn, Intelligence modifier + relic bonus on Artificer spell damage and healing.
  if (!core.TFR_SPELL_DAMAGE_PASSIVES.some(entry => entry.relicId === "gauntlet_first_maker")) {
    core.TFR_SPELL_DAMAGE_PASSIVES.push({ relicId: "gauntlet_first_maker", index: 3, sourceClass: "artificer", ability: "int", flag: "arcaneCalibrationTurn", healing: true });
  }
  // Dirge of Ash: once per turn, Intelligence modifier + relic bonus on Necromancer spell damage.
  if (!core.TFR_SPELL_DAMAGE_PASSIVES.some(entry => entry.relicId === "lantern_first_mourner")) {
    core.TFR_SPELL_DAMAGE_PASSIVES.push({ relicId: "lantern_first_mourner", index: 3, sourceClass: "necromancer", ability: "int", flag: "dirgeOfAshTurn" });
  }
  for (const [relicId, run] of [["gauntlet_first_maker", restlessWorkshop], ["lantern_first_mourner", unspentGrief]]) {
    if (core.TFR_COMBAT_START_PASSIVES.some(passive => passive.relicId === relicId)) continue;
    const passive = actor => run(core, actor);
    passive.relicId = relicId;
    core.TFR_COMBAT_START_PASSIVES.push(passive);
  }
  Object.assign(core.TFR_SMOKE_SCENARIOS, smokeScenarios(core));
}
