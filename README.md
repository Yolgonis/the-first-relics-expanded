# The First Relics: Expanded Classes

An add-on for [The First Relics](https://github.com/Yolgonis/the-first-relics) that adds three relics for classes outside the Player's Handbook:

- **Gauntlet of the First Maker**, for the Artificer (*Eberron: Forge of the Artificer*).
- **Bandolier of the First Slayer**, for the Monster Hunter (*Grim Hollow: Player's Guide*).
- **Lantern of the First Mourner**, for the Necromancer (*Valda's Spire of Secrets*).

All of them behave exactly like the twelve relics of the core module: Affinity, four forms with their own art, moods, dreams, memories, a bearer's journal and a Final Form.

## Requirements

- The First Relics 0.12.0 or later.
- Foundry Virtual Tabletop 14 and the dnd5e system 6.0.0 or later.
- The sourcebook of the class you use a relic with. This module contains no rules text from those books; it refers to the classes and their features by name.

## Install

Install and enable **The First Relics** first. Then, in Foundry, open **Add-on Modules → Install Module**, paste this into **Manifest URL**, and enable the module in the same world:

```
https://github.com/Yolgonis/the-first-relics-expanded/releases/latest/download/module.json
```
 As GM, open the Affinity Dashboard, go to **Control Panel** and choose **Create Missing World Items**: the relics are added to the Items sidebar.

If your world already had the Gauntlet and the Bandolier from The First Relics 0.9.0 to 0.11.1, enable this module before you load the world with The First Relics 0.12.0 or later. Their progress is kept and their images are repointed automatically.

## What is automated

| Relic | Automated | Left to the GM |
|---|---|---|
| Gauntlet of the First Maker | Universal bonus and charges; Restless Workshop (temporary hit points and a feature use when combat starts); Arcane Calibration on Artificer spell damage and healing; Arcane Vise (Strength save, 8d6 force, Restrained); the avatar's flight, resistance and once-per-turn force damage | Anything that depends on items the bearer replicated for other characters (Living Blueprint, Reforge, the avatar's ally temporary hit points); free uses of Tinker's Magic and Flash of Genius |
| Bandolier of the First Slayer | Universal bonus and charges; the initiative bonus; Mark the Weakness damage; Killing Ground's Wisdom save with the relic's own save DC; Brace Against the Dark's Intelligence save reroll; the avatar's flight, resistance and once-per-turn psychic damage | Which creatures count as *studied*; the additional Studied Response; Name the Beast |
| Lantern of the First Mourner | Universal bonus and charges; Unspent Grief (Charnel Touch points when combat starts); Kept from the Grave (the Advantage against Frightened needs Coven's Automation Toolkit); Dirge of Ash on Necromancer spell damage; Ashen Hand's damage; Weight of Sorrow (Wisdom save, Speed 0, Disadvantage on attack rolls, and no Reactions with Midi-QOL); The Unburied's Constitution save and damage; the avatar's flight, resistances, once-per-turn necrotic damage and, with Midi-QOL, the longer range of melee spell attacks | Lantern-Led; Ashen Hand's healing block; Not Yet; Call Them Home |

The core module's Compatibility Smoke Test also covers these relics while this add-on is enabled.

## License and credits

MIT; see `LICENSE.md`. The relic art is AI-assisted painted artwork prepared for this module.

This module is an independent product and is not affiliated with, endorsed or sponsored by Foundry Gaming LLC, Wizards of the Coast, Hasbro, Ghostfire Gaming, Mage Hand Press, or any other rights holder. *Dungeons & Dragons* and *Eberron* are trademarks of Wizards of the Coast; *Grim Hollow* is a trademark of Ghostfire Gaming; *Valda's Spire of Secrets* is a product of Mage Hand Press.
