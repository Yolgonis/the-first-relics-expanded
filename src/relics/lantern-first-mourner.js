/**
 * Lantern of the First Mourner (Necromancer, Valda's Spire of Secrets): the game definitions the module code reads.
 * Lore, feature text, stages and affinity events are in data.js.
 */
export default {
  id: "lantern_first_mourner",
  /** Damage type of the relic's damage abilities. */
  damageType: "necrotic",
  /** The six abilities by slot: what the item's activities are built from. */
  abilities: {
    active1: { name: "Ashen Hand", type: "damage", activation: "special", charges: 1, range: 120, target: "creature", damage: { number: 2, denomination: 8, type: "necrotic" } },
    active2: { name: "Not Yet", type: "utility", activation: "reaction", charges: 2, range: 30, target: "creature" },
    active3: { name: "Weight of Sorrow", type: "save", activation: "bonus", charges: 3, range: 60, target: "creature", save: "wis" },
    active4: { name: "The Unburied", type: "save", activation: "action", charges: 4, range: 60, target: "creature", save: "con", damage: { number: 10, denomination: 6, type: "necrotic" } },
    avatar: { name: "Keeper of the Last Light", type: "utility", activation: "bonus", charges: 8, range: 0, target: "self" },
    signature: { name: "Call Them Home", type: "utility", activation: "bonus", charges: 0, range: 120, target: "creature" }
  },
  /** Per-slot overrides on top of `abilities` that describe how each activity is automated. */
  automation: {
    active1: { role: "bonus-damage", note: "Extra necrotic damage after Charnel Touch or a Necromancer cantrip; the healing block is GM-resolved." },
    active2: { role: "zero-hp-rescue", note: "The creature drops to 1 hit point instead of 0; GM-resolved." },
    active3: { role: "save-control", note: "WIS save; Speed 0 and Disadvantage on attack rolls on a failure. Blocking Reactions needs Midi-QOL." },
    active4: { role: "save-damage", note: "CON save; 10d6 necrotic (half on a success). Target every creature you choose in the area." },
    avatar: { role: "self-buff", effect: true, note: "Flight, hover, cold and radiant resistance, and with Midi-QOL the longer range of melee spell attacks; the necrotic damage is added once on each of your turns to an attack or Necromancer spell damage roll." },
    signature: { role: "ally-rescue", note: "Healing and teleporting the named creatures; GM-resolved." }
  },
  /** Extra damage while the avatar is active, added to the bearer's damage rolls (see TFRAddAvatarRider). */
  avatarRider: { on: "attack-or-class-spell", classSpell: "necromancer", limit: "own-turn", level: "necromancer", type: "necrotic" },
  /** Always-on passives as Active Effects: passive index -> { changes, aura?, note? }. */
  passiveEffects: {
    // dnd5e has no field for Advantage on saves against one condition; Coven's Automation Toolkit reads this flag.
    1: {
      changes: [["system.traits.dr.value", "ADD", "necrotic"], ["system.attributes.death.roll.mode", "ADD", "1"], ["flags.cat.CR.frightened", "CUSTOM", "true"]],
      noteText: "Resistance and Death Saving Throws are automated; Advantage against Frightened needs Coven's Automation Toolkit."
    }
  },
  /** Passives run by hooks in 27-passive-triggers.js: passive index -> { note? }. */
  passiveTriggers: { 0: {}, 3: { noteText: "Automated for Necromancer spells." } },
  /** Active Effect changes applied when an ability is used, by slot. `bonus` is the stage bonus. */
  abilityEffects: ({ bonus, add, upgrade, override, custom }) => ({
    avatar: [
      { key: "system.attributes.movement.speeds.fly", mode: upgrade, value: "30", priority: 20 },
      { key: "system.attributes.movement.hover", mode: override, value: "true", priority: 20 },
      { key: "system.traits.dr.value", mode: add, value: "cold", priority: 20 },
      { key: "system.traits.dr.value", mode: add, value: "radiant", priority: 20 },
      { key: "flags.midi-qol.range.msak", mode: override, value: "25", priority: 20 }
    ]
  }),
  /** What the module does when an ability is used, by slot (helper effects, conditions, reminders). `mode` gives an Active Effect mode by name. */
  runtime: ({ mode }) => ({
    active1: { note: "Ashen Hand: use it once per turn, after Charnel Touch or a Necromancer cantrip deals damage to the target. The target can't regain hit points until the start of your next turn." },
    active2: { note: "Not Yet is manual: a creature that would drop to 0 hit points but not die outright drops to 1 instead. A thrall can then move up to half its Speed without provoking Opportunity Attacks. The same creature can't benefit again until you finish a Long Rest." },
    active3: {
      // "grieving" is registered in register.js; its icon is what Midi-QOL reads as "no Reactions".
      condition: "grieving", targetName: "Grieving — Weight of Sorrow", rounds: 1, seconds: 6, expiry: "turnEnd",
      extraTargetChanges: [
        { key: "system.attributes.movement.multiplier", mode: mode("OVERRIDE"), value: "0", priority: 20 },
        { key: "system.rolls.attack.mode", mode: mode("ADD"), value: "-1", priority: 20 }
      ]
    },
    active4: { note: "The Unburied: target every creature you choose in a 15-foot-radius Sphere centered on a point within 60 feet." },
    avatar: { selfEffect: true, note: "Once on each of your turns the extra necrotic damage is added to a damage roll. If that roll has several targets, only one of them takes the extra damage. Charnel Touch and your Necromancer spells with a range of Touch have a range of 30 feet." },
    signature: { note: "Call Them Home is manual, once per Long Rest: up to your proficiency bonus allies you can see within 120 feet, which can include yourself and your thralls, each regain hit points equal to three times your Necromancer level, and you can teleport each one that is willing or was Unconscious to an unoccupied space you can see within 30 feet of you." }
  })
};
