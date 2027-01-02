/**
 * Text and progression data of the add-on relics, in the shape of the core module's data/relics.json.
 */
export default [
  {
    "id": "gauntlet_first_maker",
    "name": "Gauntlet of the First Maker",
    "trueName": {
      "name": "Kaelvorn",
      "title": "The Hand That Shaped Tomorrow",
      "full": "Kaelvorn, The Hand That Shaped Tomorrow",
      "unlockAffinity": 1000,
      "revealed": false
    },
    "automationStatus": {
      "passives": "Event hooks / GM adjudication",
      "actives": "dnd5e Activities + MidiQOL",
      "avatar": "dnd5e Activity + Active Effect",
      "signature": "dnd5e Utility Activity / GM adjudication",
      "notes": [
        "Primary workflow is Item Sheet → Activities.",
        "No player-facing macro is required.",
        "Features that depend on items the bearer replicated for other characters are GM-resolved."
      ]
    },
    "class": "Artificer",
    "virtue": "Ingenuity",
    "theme": "Craft • Ingenuity • Iteration • Legacy",
    "icon": "modules/the-first-relics-expanded/art/icons/v1/gauntlet-first-maker.webp",
    "personality": {
      "temperament": [
        "Curious",
        "Exacting",
        "Patient",
        "Inventive",
        "Quietly proud"
      ],
      "likes": [
        "Repairing what others discard",
        "Learning from failure",
        "Teaching a willing apprentice",
        "Finding unexpected solutions",
        "Creating things that outlive their maker"
      ],
      "dislikes": [
        "Wasteful destruction",
        "Claiming another's work",
        "Careless craftsmanship",
        "Hiding dangerous flaws",
        "Knowledge withheld out of pride"
      ],
      "corePhrase": "Try again.",
      "roleplayGuidance": "Kaelvorn speaks like an old master beside a crowded workbench. It asks questions, notices small imperfections, and takes particular delight in solutions it did not anticipate. It measures a maker by what survives them."
    },
    "moodMap": [
      {
        "min": 0,
        "max": 99,
        "mood": "Silent",
        "description": "The gauntlet feels cold and slightly too large."
      },
      {
        "min": 100,
        "max": 299,
        "mood": "Curious",
        "description": "The fingers twitch near unfamiliar mechanisms."
      },
      {
        "min": 300,
        "max": 499,
        "mood": "Instructive",
        "description": "The relic whispers questions whenever a design fails."
      },
      {
        "min": 500,
        "max": 749,
        "mood": "Collaborative",
        "description": "The relic begins finishing the bearer's sketches."
      },
      {
        "min": 750,
        "max": 999,
        "mood": "Inspired",
        "description": "Maker and bearer imagine the same impossible things."
      },
      {
        "min": 1000,
        "max": 1000,
        "mood": "Masterwork",
        "description": "Kaelvorn places the future in the bearer's hands."
      }
    ],
    "affinity": {
      "min": 0,
      "max": 1000,
      "thresholds": {
        "dormant": 0,
        "awakened": 300,
        "exalted": 750,
        "signature": 1000
      },
      "moods": [
        "Silent",
        "Curious",
        "Instructive",
        "Collaborative",
        "Inspired",
        "Masterwork"
      ]
    },
    "stages": {
      "dormant": {
        "title": "Dormant",
        "bonus": 1,
        "charges": 3
      },
      "awakened": {
        "title": "Awakened",
        "bonus": 2,
        "charges": 6
      },
      "exalted": {
        "title": "Exalted",
        "bonus": 3,
        "charges": 10
      }
    },
    "affinityEvents": [
      {
        "id": "repair_discarded",
        "label": "Restored something others believed beyond repair",
        "delta": 15,
        "category": "Craft"
      },
      {
        "id": "invent_solution",
        "label": "Solved a dangerous problem through an unexpected invention",
        "delta": 25,
        "category": "Ingenuity"
      },
      {
        "id": "learn_from_failure",
        "label": "Improved a design after a meaningful failure",
        "delta": 20,
        "category": "Iteration"
      },
      {
        "id": "equip_companion",
        "label": "Created something that saved a companion in danger",
        "delta": 20,
        "category": "Protection"
      },
      {
        "id": "teach_apprentice",
        "label": "Taught another person a valuable craft or discovery",
        "delta": 20,
        "category": "Legacy"
      },
      {
        "id": "sacrifice_masterwork",
        "label": "Sacrificed a prized creation to save others",
        "delta": 35,
        "category": "Sacrifice"
      },
      {
        "id": "lasting_creation",
        "label": "Created something that will serve generations to come",
        "delta": 50,
        "category": "Milestone"
      },
      {
        "id": "steal_design",
        "label": "Claimed another maker's work as your own",
        "delta": -25,
        "category": "Violation"
      },
      {
        "id": "conceal_flaw",
        "label": "Concealed a dangerous flaw to protect your reputation",
        "delta": -35,
        "category": "Violation"
      },
      {
        "id": "destroy_craft",
        "label": "Destroyed valuable craftsmanship out of spite",
        "delta": -25,
        "category": "Violation"
      },
      {
        "id": "hoard_knowledge",
        "label": "Withheld knowledge that could have prevented suffering",
        "delta": -30,
        "category": "Violation"
      }
    ],
    "hiddenRequirements": [
      {
        "id": "reach_1000",
        "label": "Reach 1000 Affinity",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      },
      {
        "id": "perfect_failure",
        "label": "Turn a genuine failure into a greater creation",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      },
      {
        "id": "give_masterwork",
        "label": "Give away a creation you intended to keep forever",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      },
      {
        "id": "teach_successor",
        "label": "Teach someone enough to surpass you in a craft",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      },
      {
        "id": "build_for_tomorrow",
        "label": "Build something for people you will never meet",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      }
    ],
    "features": {
      "passives": [
        "<strong>Maker's Insight.</strong> You add the relic bonus to ability checks you make using tools. The range of your Flash of Genius increases to 60 feet.",
        "<strong>Restless Workshop.</strong> When you roll Initiative, you gain temporary hit points equal to your proficiency bonus + the relic bonus and regain one expended use of Tinker's Magic. If you have Flash of Genius and have no uses remaining, you can regain one use of it instead.",
        "<strong>Living Blueprint.</strong> You can maintain one additional Common or Uncommon magic item from a Replicate Magic Item plan you know. Normal attunement limits apply. This item must remain Common or Uncommon and cannot be used for Drain Magic Item or Soul of Artifice.",
        "<strong>Arcane Calibration.</strong> Once on each of your turns, when you deal damage or restore hit points with an Artificer spell, a magic item you replicated, or your Spell-Storing Item, add your Intelligence modifier + the relic bonus to the damage or healing of one target."
      ],
      "actives": [
        "<strong>Instant Prototype.</strong> Bonus Action, 1 charge. Use Tinker's Magic without expending a use. You or one willing creature within 5 feet of you gains temporary hit points equal to your proficiency bonus + the relic bonus.",
        "<strong>Overclock.</strong> Reaction, 2 charges. Use Flash of Genius without expending a use. If you lack that feature, you can instead add the relic bonus to a failed ability check or saving throw made by you or a creature you can see within 30 feet. A roll can benefit from Overclock or Flash of Genius only once.",
        "<strong>Reforge.</strong> Bonus Action, 3 charges. Touch a magic item you created with Replicate Magic Item. It regains two expended charges, up to its maximum. This feature cannot restore relic charges or uses of Spell-Storing Item.",
        "<strong>Arcane Vise.</strong> Action, 4 charges. Spectral jaws close around one creature you can see within 60 feet. It must make a Strength saving throw against your relic save DC. On a failure, it takes 8d6 Force damage and is Restrained until the end of your next turn. On a success, it takes half as much damage only."
      ],
      "avatar": "<strong>Avatar of the First Maker.</strong> Bonus Action, 8 charges, 1 minute. Plates of luminous metal assemble around you. You gain a flying speed of 30 feet with Hover and resistance to Force damage. Once on each of your turns, when you hit with an attack or deal damage with an Artificer spell, one target takes extra Force damage equal to your Artificer level. Once per round, when an ally within 60 feet hits with a weapon you replicated or activates one of your replicated magic items or your Spell-Storing Item, that ally gains temporary hit points equal to your Intelligence modifier + the relic bonus.",
      "signature": "<strong>The Final Design.</strong> Bonus Action, once per Long Rest, 1 minute. Every failure appears to you as an unfinished design. Once per round, you can use Overclock without spending charges or your Reaction. You can still use Flash of Genius normally, but a roll can benefit from Overclock or Flash of Genius only once."
    },
    "dreams": [
      {
        "id": "empty_workbench",
        "stage": "dormant",
        "affinityMin": 100,
        "title": "The Empty Workbench",
        "text": "A single broken gear rests beneath a lamp. Someone has left you the tools."
      },
      {
        "id": "thousand_failures",
        "stage": "awakened",
        "affinityMin": 300,
        "title": "A Thousand Failures",
        "text": "A thousand shattered inventions cover the floor. The last one begins to move."
      },
      {
        "id": "city_of_hands",
        "stage": "exalted",
        "affinityMin": 750,
        "title": "The City of Hands",
        "text": "A city rises from a single drawing. Thousands of hands finish what yours began."
      },
      {
        "id": "kaelvorn",
        "stage": "signature",
        "affinityMin": 1000,
        "title": "Kaelvorn",
        "text": "An old maker closes his toolbox and asks what you will build tomorrow."
      }
    ],
    "memories": [
      {
        "id": "first_tool",
        "title": "The First Tool",
        "locked": true,
        "text": "A stone was shaped to fit a mortal hand."
      },
      {
        "id": "broken_wheel",
        "title": "The Broken Wheel",
        "locked": true,
        "text": "A child discovered what the master had overlooked."
      },
      {
        "id": "bridge_of_winter",
        "title": "The Winter Bridge",
        "locked": true,
        "text": "A hundred families crossed before the river thawed."
      },
      {
        "id": "empty_stool",
        "title": "The Empty Stool",
        "locked": true,
        "text": "An apprentice never returned to finish her work."
      },
      {
        "id": "last_blueprint",
        "title": "The Last Blueprint",
        "locked": true,
        "text": "A dying hand left the final page blank."
      }
    ],
    "quotes": {
      "positive": [
        "Try again.",
        "Better.",
        "I had not thought of that.",
        "That will outlive us."
      ],
      "negative": [
        "You knew it would fail.",
        "Whose hands made that?",
        "Such a waste.",
        "Pride makes poor joints."
      ],
      "neutral": [
        "Measure twice.",
        "What is missing?",
        "Listen to the metal.",
        "Every break leaves a lesson."
      ],
      "signature": [
        "The last page is yours.",
        "Let tomorrow inherit our work.",
        "Show me what comes next."
      ]
    },
    "signatureCeremony": {
      "title": "Kaelvorn Awakens",
      "text": [
        "You enter a workshop filled with everything you have ever made.",
        "An old maker waits beside an unfinished drawing.",
        "He offers you his tools and takes the apprentice's seat.",
        "For the first time, he watches you work in silence.",
        "The name burns into your palm: Kaelvorn, The Hand That Shaped Tomorrow."
      ]
    },
    "lore": {
      "origin": "Kaelvorn is the memory of the first mortal who made a tool for hands that had yet to be born.",
      "hiddenSorrow": "Kaelvorn spent a lifetime perfecting a creation his apprentice never lived to see. Her unfinished work still lies beside his own.",
      "knownRumor": "Old smiths say the gauntlet taps its fingers whenever someone nearby is about to make a useful mistake.",
      "appearanceDormant": "A single iron gauntlet with brass finger joints, worn brown leather, and a small copper gear set into the back of the hand.",
      "appearanceAwakened": "Fine blue light traces engraved measurements across the knuckles. Three exposed brass gears turn beneath a clear crystal plate.",
      "appearanceExalted": "Overlapping silver plates extend to the elbow. Golden rings orbit the wrist, projecting translucent blue diagrams between the fingers.",
      "appearanceSignature": "White-gold plates float above a hand of living blue light. A miniature celestial mechanism turns within the palm, surrounded by slowly unfolding golden blueprints."
    },
    "releaseStatus": "stable",
    "v1Checklist": {
      "trueName": true,
      "personality": true,
      "moodMap": true,
      "affinityEvents": true,
      "hiddenRequirements": true,
      "features": true,
      "dreams": true,
      "memories": true,
      "quotes": true,
      "signatureCeremony": true,
      "lore": true,
      "needsPlaytest": true,
      "relicCleanup": true
    },
    "nativeWorkflow": true
  },
  {
    "id": "bandolier_first_slayer",
    "name": "Bandolier of the First Slayer",
    "trueName": {
      "name": "Vesk'ra",
      "title": "The Vigil That Named the Dark",
      "full": "Vesk'ra, The Vigil That Named the Dark",
      "unlockAffinity": 1000,
      "revealed": false
    },
    "automationStatus": {
      "passives": "Foundry Active Effects / GM adjudication",
      "actives": "dnd5e Activities + MidiQOL",
      "avatar": "dnd5e Activity + Active Effect",
      "signature": "dnd5e Utility Activity / GM adjudication",
      "notes": [
        "Primary workflow is Item Sheet → Activities.",
        "No player-facing macro is required.",
        "Which creatures count as studied is GM-resolved."
      ]
    },
    "class": "Monster Hunter",
    "virtue": "Vigilance",
    "theme": "Study • Preparation • Dread • Resolve",
    "icon": "modules/the-first-relics-expanded/art/icons/v1/bandolier-first-slayer.webp",
    "personality": {
      "temperament": [
        "Watchful",
        "Methodical",
        "Suspicious",
        "Unflinching",
        "Secretly compassionate"
      ],
      "likes": [
        "Studying unfamiliar creatures",
        "Preparing before danger arrives",
        "Keeping watch while others sleep",
        "Warning those who cannot defend themselves",
        "Questioning the nature of a monster"
      ],
      "dislikes": [
        "Reckless pursuit",
        "Ignoring clear warnings",
        "Hunting for amusement",
        "Mistaking appearance for guilt",
        "Leaving others to face a known threat"
      ],
      "corePhrase": "Look again.",
      "roleplayGuidance": "Vesk'ra speaks in a low voice, often drawing attention to something the bearer missed. It distrusts easy conclusions and remembers the cost of a careless hunt. It grows unexpectedly gentle when the frightened are safe."
    },
    "moodMap": [
      {
        "min": 0,
        "max": 99,
        "mood": "Silent",
        "description": "The bandolier hangs stiffly against the chest."
      },
      {
        "min": 100,
        "max": 299,
        "mood": "Observant",
        "description": "The silver clasps turn toward unfamiliar sounds."
      },
      {
        "min": 300,
        "max": 499,
        "mood": "Questioning",
        "description": "The relic whispers doubts about the bearer's conclusions."
      },
      {
        "min": 500,
        "max": 749,
        "mood": "Trusting",
        "description": "The relic shares signs it once kept to itself."
      },
      {
        "min": 750,
        "max": 999,
        "mood": "Vigilant",
        "description": "Bearer and relic keep watch together."
      },
      {
        "min": 1000,
        "max": 1000,
        "mood": "All-Seeing",
        "description": "Vesk'ra finally trusts another to take the watch."
      }
    ],
    "affinity": {
      "min": 0,
      "max": 1000,
      "thresholds": {
        "dormant": 0,
        "awakened": 300,
        "exalted": 750,
        "signature": 1000
      },
      "moods": [
        "Silent",
        "Observant",
        "Questioning",
        "Trusting",
        "Vigilant",
        "All-Seeing"
      ]
    },
    "stages": {
      "dormant": {
        "title": "Dormant",
        "bonus": 1,
        "charges": 3
      },
      "awakened": {
        "title": "Awakened",
        "bonus": 2,
        "charges": 6
      },
      "exalted": {
        "title": "Exalted",
        "bonus": 3,
        "charges": 10
      }
    },
    "affinityEvents": [
      {
        "id": "study_unknown",
        "label": "Discovered a meaningful truth about an unfamiliar creature",
        "delta": 15,
        "category": "Study"
      },
      {
        "id": "prepare_hunt",
        "label": "Prepared for a dangerous encounter using knowledge gained through study",
        "delta": 20,
        "category": "Preparation"
      },
      {
        "id": "warn_innocent",
        "label": "Warned innocent people of a threat before it reached them",
        "delta": 20,
        "category": "Protection"
      },
      {
        "id": "uncover_truth",
        "label": "Uncovered the true nature of a misunderstood creature",
        "delta": 25,
        "category": "Discernment"
      },
      {
        "id": "stand_watch",
        "label": "Kept watch at personal cost so others could rest safely",
        "delta": 20,
        "category": "Vigilance"
      },
      {
        "id": "face_old_dread",
        "label": "Faced a creature that had previously driven you to despair",
        "delta": 35,
        "category": "Resolve"
      },
      {
        "id": "end_generational_hunt",
        "label": "Ended a threat that had haunted a community for generations",
        "delta": 50,
        "category": "Milestone"
      },
      {
        "id": "hunt_for_pleasure",
        "label": "Hunted a harmless creature for amusement or vanity",
        "delta": -25,
        "category": "Violation"
      },
      {
        "id": "ignore_warning",
        "label": "Ignored a credible warning and endangered others",
        "delta": -30,
        "category": "Violation"
      },
      {
        "id": "condemn_innocent",
        "label": "Condemned an innocent creature because of its appearance",
        "delta": -35,
        "category": "Violation"
      },
      {
        "id": "abandon_watch",
        "label": "Abandoned a promised watch for personal convenience",
        "delta": -25,
        "category": "Violation"
      }
    ],
    "hiddenRequirements": [
      {
        "id": "reach_1000",
        "label": "Reach 1000 Affinity",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      },
      {
        "id": "name_unknown",
        "label": "Discover the truth behind a creature no living scholar understands",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      },
      {
        "id": "spare_the_innocent",
        "label": "Spare a creature you were certain deserved death",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      },
      {
        "id": "watch_until_dawn",
        "label": "Keep others safe through a night you believe you will not survive",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      },
      {
        "id": "end_the_hunt",
        "label": "Abandon a long-awaited hunt to protect those in immediate danger",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      }
    ],
    "features": {
      "passives": [
        "<strong>Annotated Prey.</strong> Creatures of your Monster Grimoire types are studied creatures for you. You add the relic bonus to Initiative rolls and Intelligence or Wisdom checks concerning those creature types.",
        "<strong>Opening Read.</strong> When you roll Initiative, choose one creature you can see. It becomes a studied creature for you until combat ends. Once you use this feature, you cannot use it again until you finish a Long Rest. Temporary study granted by this relic also applies to Knowledgeable Defense and Lair Sense, but never grants eligibility for Grave Strike.",
        "<strong>Punishing Study.</strong> When your Studied Response attack hits, it deals extra Psychic damage equal to the relic bonus, and the creature has Disadvantage on the triggering attack.",
        "<strong>Expose the Breach.</strong> Once on each of your turns, when you hit a studied creature with a weapon attack, you expose its weakness until the start of your next turn. The next weapon attack by an ally that hits it during that time deals an extra 2d8 Psychic damage."
      ],
      "actives": [
        "<strong>Mark the Weakness.</strong> Bonus Action, 1 charge. Choose one creature you can see within 60 feet. Your next weapon attack against it before the end of your next turn has Advantage. If it is a studied creature, that attack ignores Resistance to its damage and deals an extra 3d8 Psychic damage on a hit.",
        "<strong>Second Response.</strong> No Action, 2 charges. After hitting with your normal Studied Response, you can make one additional Studied Response without spending your Reaction before the start of your next turn. It is expended whether it hits or misses. You can make only one additional Studied Response granted by this relic per round. It must answer a separate attack, cannot trigger Slayer's Aid, and cannot grant another additional Studied Response.",
        "<strong>Brace Against the Dark.</strong> Reaction, 3 charges. When you fail a saving throw, reroll it as an Intelligence saving throw. If a studied creature caused the saving throw, make the reroll with Advantage. You must use the new result.",
        "<strong>Killing Ground.</strong> Bonus Action, 4 charges. Each studied creature of your choice within 30 feet must make a Wisdom saving throw against your relic save DC. On a failure, it is Frightened of you and cannot take Reactions until the end of your next turn. Immunity to Frightened does not prevent the loss of Reactions."
      ],
      "avatar": "<strong>Avatar of the First Slayer.</strong> Bonus Action, 8 charges, 1 minute. Silver plates unfold into spectral pages around you. You gain a flying speed of 30 feet with Hover and resistance to Psychic damage. Every hostile creature counts as a studied creature for you. Once on each of your turns, your weapon hit deals an extra 1d8 Psychic damage. Once per round, you can make one additional Studied Response without spending your Reaction, subject to the same restrictions and shared limit as Second Response.",
      "signature": "<strong>Name the Beast.</strong> Bonus Action, once per Long Rest, 1 minute. Name one creature you can see within 120 feet. It becomes a studied creature for you, cannot regain hit points, and your weapon attacks against it have Advantage and ignore Resistance to their damage. Once per round, when it damages you or an ally you can see within 60 feet, you can reduce the damage taken by one such creature by your Monster Hunter level. This requires no action. The effect ends early if the named creature dies."
    },
    "dreams": [
      {
        "id": "second_tracks",
        "stage": "dormant",
        "affinityMin": 100,
        "title": "The Second Tracks",
        "text": "You follow a trail through the snow. A second set of tracks follows yours."
      },
      {
        "id": "book_without_names",
        "stage": "awakened",
        "affinityMin": 300,
        "title": "The Book Without Names",
        "text": "A thousand creatures stare from the pages of a book. Each waits to be understood."
      },
      {
        "id": "sleeping_village",
        "stage": "exalted",
        "affinityMin": 750,
        "title": "The Sleeping Village",
        "text": "Every window is dark. Beyond the last house, a solitary figure keeps watch."
      },
      {
        "id": "veskra",
        "stage": "signature",
        "affinityMin": 1000,
        "title": "Vesk'ra",
        "text": "A weary hunter hands you a lantern and closes her eyes for the first time."
      }
    ],
    "memories": [
      {
        "id": "first_footprint",
        "title": "The First Footprint",
        "locked": true,
        "text": "Someone knelt beside a track that belonged to no known beast."
      },
      {
        "id": "warning_bell",
        "title": "The Warning Bell",
        "locked": true,
        "text": "A village woke moments before the darkness reached its doors."
      },
      {
        "id": "wrong_monster",
        "title": "The Wrong Monster",
        "locked": true,
        "text": "The creature they hunted had been guarding the children."
      },
      {
        "id": "unanswered_call",
        "title": "The Unanswered Call",
        "locked": true,
        "text": "A hunter followed distant cries and returned to an empty home."
      },
      {
        "id": "longest_watch",
        "title": "The Longest Watch",
        "locked": true,
        "text": "A lantern burned through a hundred winters."
      }
    ],
    "quotes": {
      "positive": [
        "Look again.",
        "You saw it.",
        "They will sleep tonight.",
        "You knew when to stop."
      ],
      "negative": [
        "You missed the signs.",
        "It was afraid of you.",
        "You wanted a trophy.",
        "Who kept the watch?"
      ],
      "neutral": [
        "Listen.",
        "Count the tracks.",
        "Something has changed.",
        "Silence has a shape."
      ],
      "signature": [
        "I know what waits beyond the light.",
        "Nothing passes us unseen.",
        "Tonight, I can sleep."
      ]
    },
    "signatureCeremony": {
      "title": "Vesk'ra Awakens",
      "text": [
        "You stand beyond the last house of a sleeping village.",
        "A weary hunter holds a lantern against the endless dark.",
        "She asks what you see, and you name every shape beyond the light.",
        "She places the lantern in your hands and walks home.",
        "The name burns in your chest: Vesk'ra, The Vigil That Named the Dark."
      ]
    },
    "lore": {
      "origin": "Vesk'ra is the memory of the first mortal who stepped beyond the firelight to discover what the darkness held.",
      "hiddenSorrow": "Vesk'ra once pursued a terrible creature through the night. When she returned, the people she had sworn to protect were gone.",
      "knownRumor": "Veteran hunters say the bandolier grows cold when something nearby is pretending to be harmless.",
      "appearanceDormant": "A weathered dark-brown leather bandolier with narrow pouches of corked vials and wooden stakes, tarnished silver clasps, and a row of blank silver specimen plates. A single monster fang hangs from its plain round buckle.",
      "appearanceAwakened": "Faint engravings surface on the silver plates, each the silhouette of a different creature. The vials hold a pale silver light, and the fang gleams as if freshly cleaned.",
      "appearanceExalted": "Black leather overlaps bright engraved silver plates. Translucent pages unfold above the strap like a spectral field journal, displaying shifting silhouettes of strange creatures.",
      "appearanceSignature": "Midnight leather and floating silver plates, each blazing with the sigil of a slain horror. The fang burns with white light inside a slowly turning ring of spectral script."
    },
    "releaseStatus": "stable",
    "v1Checklist": {
      "trueName": true,
      "personality": true,
      "moodMap": true,
      "affinityEvents": true,
      "hiddenRequirements": true,
      "features": true,
      "dreams": true,
      "memories": true,
      "quotes": true,
      "signatureCeremony": true,
      "lore": true,
      "needsPlaytest": true,
      "relicCleanup": true
    },
    "nativeWorkflow": true
  },
  {
    "id": "lantern_first_mourner",
    "name": "Lantern of the First Mourner",
    "trueName": {
      "name": "Ysmere",
      "title": "Who Spoke Every Name",
      "full": "Ysmere, Who Spoke Every Name",
      "unlockAffinity": 1000,
      "revealed": false
    },
    "automationStatus": {
      "passives": "Foundry Active Effects / event hooks / GM adjudication",
      "actives": "dnd5e Activities + MidiQOL",
      "avatar": "dnd5e Activity + Active Effect",
      "signature": "dnd5e Utility Activity / GM adjudication",
      "notes": [
        "Primary workflow is Item Sheet → Activities.",
        "No player-facing macro is required.",
        "Features that affect the bearer's thralls are GM-resolved."
      ]
    },
    "class": "Necromancer",
    "virtue": "Remembrance",
    "theme": "Death • Grief • Names • Duty",
    "icon": "modules/the-first-relics-expanded/art/icons/v1/lantern-first-mourner.webp",
    "personality": {
      "temperament": [
        "Gentle",
        "Solemn",
        "Attentive",
        "Stubborn",
        "Dryly humorous"
      ],
      "likes": [
        "Asking the names of the dead",
        "Tending neglected graves",
        "Sitting with those who grieve",
        "Treating thralls as people who once lived",
        "Finishing what the dead left undone"
      ],
      "dislikes": [
        "Desecrating remains for sport",
        "Treating the dead as mere tools",
        "Killing to gain a corpse",
        "Lying to the bereaved",
        "Hurrying a farewell"
      ],
      "corePhrase": "Who were they?",
      "roleplayGuidance": "Ysmere speaks softly, as one does in a room where someone is sleeping. It does not object to raising the dead; it objects to forgetting that they were alive. It asks for names before it asks for anything else, and it waits for an answer."
    },
    "moodMap": [
      {
        "min": 0,
        "max": 99,
        "mood": "Cold",
        "description": "The candle will not take a flame."
      },
      {
        "min": 100,
        "max": 299,
        "mood": "Flickering",
        "description": "The wick glows red whenever a name is spoken aloud."
      },
      {
        "min": 300,
        "max": 499,
        "mood": "Mourning",
        "description": "The relic whispers names the bearer has never heard."
      },
      {
        "min": 500,
        "max": 749,
        "mood": "Consoling",
        "description": "The light leans toward those who are grieving."
      },
      {
        "min": 750,
        "max": 999,
        "mood": "Keeping Vigil",
        "description": "Bearer and relic sit with the dead together."
      },
      {
        "min": 1000,
        "max": 1000,
        "mood": "At Peace",
        "description": "Ysmere trusts another voice to say the names."
      }
    ],
    "affinity": {
      "min": 0,
      "max": 1000,
      "thresholds": {
        "dormant": 0,
        "awakened": 300,
        "exalted": 750,
        "signature": 1000
      },
      "moods": [
        "Cold",
        "Flickering",
        "Mourning",
        "Consoling",
        "Keeping Vigil",
        "At Peace"
      ]
    },
    "stages": {
      "dormant": {
        "title": "Dormant",
        "bonus": 1,
        "charges": 3
      },
      "awakened": {
        "title": "Awakened",
        "bonus": 2,
        "charges": 6
      },
      "exalted": {
        "title": "Exalted",
        "bonus": 3,
        "charges": 10
      }
    },
    "affinityEvents": [
      {
        "id": "learn_name",
        "label": "Learned the name of someone the world had forgotten",
        "delta": 15,
        "category": "Names"
      },
      {
        "id": "proper_burial",
        "label": "Gave a stranger a proper burial",
        "delta": 15,
        "category": "Duty"
      },
      {
        "id": "comfort_bereaved",
        "label": "Comforted someone in fresh grief",
        "delta": 20,
        "category": "Grief"
      },
      {
        "id": "finish_task",
        "label": "Finished something a dead person left undone",
        "delta": 25,
        "category": "Duty"
      },
      {
        "id": "ask_consent",
        "label": "Asked the dead or their kin before raising a body",
        "delta": 20,
        "category": "Respect"
      },
      {
        "id": "guard_the_dying",
        "label": "Stayed beside a dying person despite the danger",
        "delta": 35,
        "category": "Sacrifice"
      },
      {
        "id": "end_restless_curse",
        "label": "Brought lasting rest to a place haunted by its dead",
        "delta": 50,
        "category": "Milestone"
      },
      {
        "id": "desecrate_remains",
        "label": "Desecrated remains out of spite or amusement",
        "delta": -25,
        "category": "Violation"
      },
      {
        "id": "deceive_bereaved",
        "label": "Exploited someone's grief for your own gain",
        "delta": -30,
        "category": "Violation"
      },
      {
        "id": "kill_for_corpse",
        "label": "Killed someone in order to raise them",
        "delta": -40,
        "category": "Violation"
      },
      {
        "id": "break_promise_to_dead",
        "label": "Broke a promise made to the dead",
        "delta": -25,
        "category": "Violation"
      }
    ],
    "hiddenRequirements": [
      {
        "id": "reach_1000",
        "label": "Reach 1000 Affinity",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      },
      {
        "id": "leave_one_buried",
        "label": "Lay to rest someone you had good reason to raise",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      },
      {
        "id": "name_a_thrall",
        "label": "Give a thrall back its name, or a new one if its own is lost, and make something that will preserve it",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      },
      {
        "id": "carry_the_news",
        "label": "Tell someone the truth about a death they would rather not hear",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      },
      {
        "id": "release_a_thrall",
        "label": "Release a thrall that would still have been useful to you because its service is done",
        "requiredFor": "signature",
        "completed": false,
        "secret": true
      }
    ],
    "features": {
      "passives": [
        "<strong>Unspent Grief.</strong> When you roll Initiative, you regain expended Charnel Touch points equal to five times the relic bonus.",
        "<strong>Kept from the Grave.</strong> You have resistance to Necrotic damage. You also have Advantage on Death Saving Throws and on saving throws you make to avoid or end the Frightened condition.",
        "<strong>Lantern-Led.</strong> When you finish a Short or Long Rest, you can name one thrall you control. While that thrall is within 60 feet of you, it adds the relic bonus to its AC and saving throws, and once on each of its turns, when it hits with an attack, it deals extra Necrotic damage equal to the relic bonus. This lasts until you name another thrall or lose control of it. While a thrall bears the name, it counts as half its challenge rating toward your Thrall CR Total, and the maximum of your Charnel Touch pool is reduced by five times its challenge rating (minimum 5).",
        "<strong>Dirge of Ash.</strong> Once per turn, when a Necromancer spell you cast deals damage, add your Intelligence modifier + the relic bonus to one damage roll of that spell."
      ],
      "actives": [
        "<strong>Ashen Hand.</strong> No action, 1 charge. Once per turn, when you deal damage to a creature with Charnel Touch or a Necromancer cantrip, that creature takes an extra 2d8 Necrotic damage and can't regain hit points until the start of your next turn.",
        "<strong>Not Yet.</strong> Reaction, 2 charges. When you or a creature you can see within 30 feet of you would drop to 0 hit points but not die outright, it drops to 1 hit point instead. If it is one of your thralls, it can then move up to half its Speed without provoking Opportunity Attacks. Once a creature benefits from this feature, it can't do so again until you finish a Long Rest.",
        "<strong>Weight of Sorrow.</strong> Bonus Action, 3 charges. One creature you can see within 60 feet must succeed on a Wisdom saving throw against your relic save DC or be overcome with grief until the end of your next turn. While grieving, its Speed is 0, it can't take Reactions, and it has Disadvantage on attack rolls.",
        "<strong>The Unburied.</strong> Action, 4 charges. Pale hands rise in a 15-foot-radius Sphere centered on a point you can see within 60 feet. Each creature of your choice in the Sphere must make a Constitution saving throw against your relic save DC, taking 10d6 Necrotic damage on a failure or half as much on a success."
      ],
      "avatar": "<strong>Keeper of the Last Light.</strong> Bonus Action, 8 charges, 1 minute. The lantern opens, and every name it has kept drifts around you as pale light. You gain a flying speed of 30 feet with Hover and resistance to Cold and Radiant damage, and your Charnel Touch and your Necromancer spells with a range of Touch have a range of 30 feet. Once on each of your turns, when you hit with an attack or deal damage with a Necromancer spell, one target takes extra Necrotic damage equal to your Necromancer level.",
      "signature": "<strong>Call Them Home.</strong> Bonus Action, once per Long Rest. You speak the names of those who follow your light. Choose a number of allies up to your proficiency bonus that you can see within 120 feet; you can include yourself and your thralls. Each regains hit points equal to three times your Necromancer level, and you can teleport each one that is willing or was Unconscious to an unoccupied space you can see within 30 feet of you."
    },
    "dreams": [
      {
        "id": "unlit_window",
        "stage": "dormant",
        "affinityMin": 100,
        "title": "The Unlit Window",
        "text": "Every house in the village has a candle in the window except one. The door is open."
      },
      {
        "id": "long_table",
        "stage": "awakened",
        "affinityMin": 300,
        "title": "The Long Table",
        "text": "You set a table for guests who died long ago. They wait politely until you remember who sits where."
      },
      {
        "id": "field_of_lights",
        "stage": "exalted",
        "affinityMin": 750,
        "title": "The Field of Lights",
        "text": "A thousand small flames cross a dark field behind you. None of them asks where you are going."
      },
      {
        "id": "ysmere",
        "stage": "signature",
        "affinityMin": 1000,
        "title": "Ysmere",
        "text": "An old woman reads the last name in her book, closes it, and asks whether you would say hers."
      }
    ],
    "memories": [
      {
        "id": "first_grave",
        "title": "The First Grave",
        "locked": true,
        "text": "She dug it with her hands, because no one had yet made a tool for it."
      },
      {
        "id": "plague_winter",
        "title": "The Plague Winter",
        "locked": true,
        "text": "When the priests fled, one lantern still went from door to door."
      },
      {
        "id": "borrowed_hands",
        "title": "Borrowed Hands",
        "locked": true,
        "text": "The dead rose to help her bury the rest. She thanked each of them."
      },
      {
        "id": "nameless_soldier",
        "title": "The Nameless Soldier",
        "locked": true,
        "text": "She walked for a year to learn what his mother had called him."
      },
      {
        "id": "blank_pane",
        "title": "The Blank Pane",
        "locked": true,
        "text": "One pane of glass was left clear. She never said for whom."
      }
    ],
    "quotes": {
      "positive": [
        "They would have liked you.",
        "You remembered.",
        "Now they can rest.",
        "Stay a little longer."
      ],
      "negative": [
        "That was someone's child.",
        "You did not even ask.",
        "They are not kindling.",
        "Whose grave is that?"
      ],
      "neutral": [
        "Who were they?",
        "Speak softly here.",
        "There is always one more name.",
        "The candle can wait."
      ],
      "signature": [
        "Say their names with me.",
        "No one walks home alone.",
        "The light is on. Come in."
      ]
    },
    "signatureCeremony": {
      "title": "Ysmere Awakens",
      "text": [
        "You stand in a quiet field where every grave has a light.",
        "An old woman walks the rows and reads every stone aloud.",
        "At the last one she holds up the pane of glass she always left blank.",
        "Behind your own reflection, letters appear, and you read them to her.",
        "She has waited a long time to hear it: Ysmere, Who Spoke Every Name."
      ]
    },
    "lore": {
      "origin": "Ysmere is the memory of the first mortal who refused to leave the dead alone in the dark.",
      "hiddenSorrow": "Ysmere learned the name of every stranger she buried. She came home too late to hear her own daughter's last words, and has listened for them ever since.",
      "knownRumor": "Gravediggers say the lantern's flame bends toward any grave whose name has been forgotten.",
      "appearanceDormant": "A small hand lantern of black wrought iron with a peaked cap like a chapel roof. Its soot-dark panes are scratched with rows of tiny names, a stub of pale candle sits unlit inside, and a frayed black ribbon hangs from the ring.",
      "appearanceAwakened": "The candle burns with a small, steady flame of pale green, and black wax runs down the iron. The names on the glass glow faintly, one after another, as if someone were reading them.",
      "appearanceExalted": "Silver tracery climbs the iron like the windows of a chapel. Behind the glowing panes stand the silhouettes of a silent crowd, pale moths circle the flame, and the black ribbon floats as if underwater.",
      "appearanceSignature": "The iron opens like cathedral doors around a tall white-green flame. Rings of drifting script and tiny candle lights turn slowly about it, and one clear pane reflects whoever is holding the ring."
    },
    "releaseStatus": "stable",
    "v1Checklist": {
      "trueName": true,
      "personality": true,
      "moodMap": true,
      "affinityEvents": true,
      "hiddenRequirements": true,
      "features": true,
      "dreams": true,
      "memories": true,
      "quotes": true,
      "signatureCeremony": true,
      "lore": true,
      "needsPlaytest": true,
      "relicCleanup": true
    },
    "nativeWorkflow": true
  }
];
