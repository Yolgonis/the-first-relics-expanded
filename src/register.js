/**
 * Registers the add-on's relics with The First Relics.
 *
 * `core` is the core module's extension API (src/extension-api.js). It is passed in instead of
 * imported so this file can be tested outside Foundry.
 */
import data from "./relics/data.js";
import bandolierFirstSlayer from "./relics/bandolier-first-slayer.js";
import gauntletFirstMaker from "./relics/gauntlet-first-maker.js";

export const MODULE_ID = "the-first-relics-expanded";
export const RELIC_DEFINITIONS = [gauntletFirstMaker, bandolierFirstSlayer];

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
  if (!core.TFR_COMBAT_START_PASSIVES.some(passive => passive.relicId === "gauntlet_first_maker")) {
    const passive = actor => restlessWorkshop(core, actor);
    passive.relicId = "gauntlet_first_maker";
    core.TFR_COMBAT_START_PASSIVES.push(passive);
  }
  Object.assign(core.TFR_SMOKE_SCENARIOS, smokeScenarios(core));
}
