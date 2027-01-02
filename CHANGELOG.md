# Changelog

## v0.2.1

- **Lantern-Led** (Lantern of the First Mourner): the named thrall now counts as half its challenge rating toward the Thrall CR Total, and while it bears the name the maximum of the Charnel Touch pool is reduced by five times its challenge rating (minimum 5). GM-resolved, like the relic's other thrall features. Items already in a world show the new text with their next form, or when you use **Rebuild Existing Relics** in the Control Panel.

## v0.2.0

- New relic: the **Lantern of the First Mourner**, for the Necromancer (*Valda's Spire of Secrets*). Its Charnel Touch recovery, Kept from the Grave, Necromancer spell damage, Weight of Sorrow's effect and the avatar are automated; features that affect the bearer's thralls are GM-resolved.
- To add it to an existing world, open the Affinity Dashboard as GM, go to **Control Panel** and choose **Create Missing World Items**.
- Fixed: **Arcane Vise** (Gauntlet of the First Maker) and **Killing Ground** (Bandolier of the First Slayer) say "until the end of your next turn", but their conditions ended at its start. They now last as written. Items already in a world change with their next form, or when you use **Rebuild Existing Relics** in the Control Panel.
- Requires The First Relics 1.0.6.

## v0.1.2

- The Bandolier's initiative bonus and both relics' avatar fly speed target the dnd5e 6 fields (`init.roll.bonus`, `movement.speeds.fly`); the old paths go away in dnd5e 7. Existing items keep their effects until their next stage change.

## v0.1.1

- The avatar forms' hover now works without DAE (see The First Relics 1.0.0). Existing items are corrected by the core module on load.

## v0.1.0

- First release. The Gauntlet of the First Maker (Artificer) and the Bandolier of the First Slayer (Monster Hunter) move here from The First Relics 0.11.1, unchanged.
- Worlds that already contain these relics keep them: relic progress stays, and item and effect images are repointed to this module the next time a GM loads the world.
