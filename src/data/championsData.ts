export const championsData = [
  {
    id: "viego",
    name: "Viego",
    title: "The Ruined King",
    image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/champion/Viego.png",
    description: "Once ruler of a long-lost kingdom, Viego perished over a thousand years ago when his attempt to bring his wife back from the dead triggered magical catastrophe known as the Ruination.",
    difficulty: 3,
    baseStats: {
      "Health": { base: 630, perLevel: 109 },
      "Attack Damage": { base: 60, perLevel: 3.5 },
      "Armor": { base: 34, perLevel: 4 },
      "Magic Resist": { base: 32, perLevel: 1.25 },
      "Attack Speed": { base: 0.658, perLevel: 0.025 },
      "Movement Speed": { base: 345, perLevel: 0 }
    },
    optimalItems: ["divine-sunderer", "botrk", "steraks", "deaths-dance", "maw", "ninja-tabi", "galeforce", "kraken-slayer", "infinity-edge"],
    abilities: [
      {
        name: "Blade of the Ruined King",
        key: "P",
        description: "Viego can temporarily possess enemy champions he helps kill, healing for a portion of their max health and gaining access to their basic abilities.",
        cooldown: "N/A",
        cost: "N/A",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/passive/Viego_Passive.png"
      },
      {
        name: "Blade of the Ruined King",
        key: "Q",
        description: "Viego thrusts his blade forward, dealing damage to all enemies hit. The blade deals bonus damage to monsters.",
        cooldown: "5s",
        cost: "No Cost",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/ViegoQ.png"
      },
      {
        name: "Spectral Maw",
        key: "W",
        description: "Viego charges up and dashes forward, stunning and damaging the first enemy hit.",
        cooldown: "13/12/11/10/9s",
        cost: "No Cost",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/ViegoW.png"
      },
      {
        name: "Harrowed Path",
        key: "E",
        description: "Viego spreads Black Mist around a nearby wall. While in the mist, Viego gains camouflage and increased attack speed.",
        cooldown: "20/19/18/17/16s",
        cost: "No Cost",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/ViegoE.png"
      },
      {
        name: "Heartbreaker",
        key: "R",
        description: "Viego discards any body he is possessing and teleports forward, attacking the enemy champion with the lowest percent health and dealing bonus damage based on their missing health.",
        cooldown: "120/100/80s",
        cost: "No Cost", 
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/ViegoR.png"
      }
    ],
    builds: [
      {
        type: "Standard",
        description: "A balanced build focusing on sustained damage and survivability.",
        itemSets: [
          {
            phase: "Starting Items",
            recommendedLevel: null,
            items: [
              {
                id: "dorans-blade",
                name: "Doran's Blade",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/1055.png",
                cost: 450,
                description: "Good starting item that provides early combat stats.",
                stats: {
                  "Attack Damage": 8,
                  "Health": 80,
                  "Life Steal": "2.5%"
                }
              },
              {
                id: "health-potion",
                name: "Health Potion",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/2003.png",
                cost: 50,
                description: "Consume to restore 150 Health over 15 seconds.",
                stats: {
                  "Health Regen": "150 over 15s"
                }
              }
            ]
          },
          {
            phase: "Core Items",
            recommendedLevel: 6,
            items: [
              {
                id: "blade-of-the-ruined-king",
                name: "Blade of the Ruined King",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3153.png",
                cost: 3300,
                description: "Drains enemy champions, dealing physical damage and stealing movement speed.",
                stats: {
                  "Attack Damage": 40,
                  "Attack Speed": "25%",
                  "Life Steal": "8%"
                },
                levelScaling: {
                  "On-Hit Damage": {
                    base: 60,
                    perLevel: 4
                  }
                }
              },
              {
                id: "kraken-slayer",
                name: "Kraken Slayer",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/6672.png",
                cost: 3400,
                description: "Every third attack deals bonus true damage to champions.",
                stats: {
                  "Attack Damage": 65,
                  "Attack Speed": "25%",
                  "Critical Strike Chance": "20%"
                },
                levelScaling: {
                  "True Damage": {
                    base: 60,
                    perLevel: 10
                  }
                }
              }
            ]
          },
          {
            phase: "Mid Game",
            recommendedLevel: 11,
            items: [
              {
                id: "deaths-dance",
                name: "Death's Dance",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/6333.png",
                cost: 3300,
                description: "Delays damage taken and heals on takedowns.",
                stats: {
                  "Attack Damage": 55,
                  "Ability Haste": 15,
                  "Armor": 45
                }
              },
              {
                id: "steraks-gage",
                name: "Sterak's Gage",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3053.png",
                cost: 3100,
                description: "Grants a shield when taking high damage.",
                stats: {
                  "Attack Damage": 50,
                  "Health": 400
                },
                levelScaling: {
                  "Shield Strength": {
                    base: 200,
                    perLevel: 60
                  }
                }
              }
            ]
          },
          {
            phase: "Late Game",
            recommendedLevel: 16,
            items: [
              {
                id: "guardian-angel",
                name: "Guardian Angel",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3026.png",
                cost: 2800,
                description: "Revives champion upon death.",
                stats: {
                  "Attack Damage": 45,
                  "Armor": 40
                }
              },
              {
                id: "spirit-visage",
                name: "Spirit Visage",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3065.png",
                cost: 2900,
                description: "Increases all healing received.",
                stats: {
                  "Health": 450,
                  "Magic Resist": 40,
                  "Health Regen": "100%",
                  "Ability Haste": 10
                }
              }
            ]
          }
        ]
      },
      {
        type: "Burst",
        description: "Focuses on high burst damage to quickly eliminate priority targets.",
        itemSets: [
          {
            phase: "Starting Items",
            recommendedLevel: null,
            items: [
              {
                id: "dorans-blade",
                name: "Doran's Blade",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/1055.png",
                cost: 450,
                description: "Good starting item that provides early combat stats.",
                stats: {
                  "Attack Damage": 8,
                  "Health": 80,
                  "Life Steal": "2.5%"
                }
              }
            ]
          },
          {
            phase: "Core Items",
            recommendedLevel: 6,
            items: [
              {
                id: "duskblade",
                name: "Duskblade of Draktharr",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/6691.png",
                cost: 3200,
                description: "Attacking a champion deals bonus damage and grants invisibility on takedowns.",
                stats: {
                  "Attack Damage": 60,
                  "Ability Haste": 20,
                  "Lethality": 18
                },
                levelScaling: {
                  "Bonus Damage": {
                    base: 65,
                    perLevel: 10
                  }
                }
              },
              {
                id: "essence-reaver",
                name: "Essence Reaver",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3508.png",
                cost: 2800,
                description: "After using an ability, your next attack deals bonus damage and restores mana.",
                stats: {
                  "Attack Damage": 45,
                  "Critical Strike Chance": "20%",
                  "Ability Haste": 20
                }
              }
            ]
          }
        ]
      }
    ],
    runes: [
      {
        name: "Conqueror",
        description: "Best choice for extended fights where Viego can stack up damage over time",
        primaryPath: "Precision",
        primaryRunes: [
          {
            name: "Conqueror",
            description: "Gain stacks of Adaptive Force when attacking enemy champions. When fully stacked, heal for a portion of damage dealt to champions."
          },
          {
            name: "Triumph",
            description: "Takedowns restore health and grant bonus gold."
          },
          {
            name: "Legend: Alacrity",
            description: "Gain attack speed for every Legend stack, up to 10 stacks."
          },
          {
            name: "Coup de Grace",
            description: "Deal more damage to low health enemy champions."
          }
        ],
        secondaryPath: "Domination",
        secondaryRunes: [
          {
            name: "Sudden Impact",
            description: "Gain Lethality and Magic Penetration after using a dash, leap, blink, teleport, or leaving stealth."
          },
          {
            name: "Relentless Hunter",
            description: "Gain out-of-combat Movement Speed for each unique takedown."
          }
        ],
        statShards: ["Attack Speed", "Adaptive Force", "Armor"]
      }
    ],
    counters: {
      strongAgainst: [
        {
          champion: "Annie",
          reason: "Can easily dodge her abilities and reset with possessions"
        },
        {
          champion: "Jinx",
          reason: "Can gap close and burst her down before she can escape"
        }
      ],
      weakAgainst: [
        {
          champion: "Rammus",
          reason: "High armor makes it difficult for Viego to deal damage quickly"
        },
        {
          champion: "Malzahar",
          reason: "His suppression prevents Viego from using abilities or possessing champions"
        }
      ]
    },
    tips: [
      "Use W to stun enemies before engaging with your ultimate for guaranteed damage",
      "Try to finish enemies with your R to immediately get a possession, allowing you to continue the fight",
      "Your E grants camouflage, use it to set up ganks or escape dangerous situations",
      "Prioritize possessing enemy champions with powerful ultimates in team fights"
    ]
  },
  {
    id: "nunu",
    name: "Nunu & Willump",
    title: "The Boy and His Yeti",
    image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/champion/Nunu.png",
    description: "Once upon a time, there was a boy who wanted to prove he was a hero by slaying a fearsome monster—only to discover that the beast was a lonely yeti who just needed a friend.",
    difficulty: 2,
    baseStats: {
      "Health": { base: 580, perLevel: 90 },
      "Attack Damage": { base: 61, perLevel: 3.5 },
      "Armor": { base: 29, perLevel: 4 },
      "Magic Resist": { base: 32, perLevel: 1.25 },
      "Attack Speed": { base: 0.625, perLevel: 0.025 },
      "Movement Speed": { base: 340, perLevel: 0 }
    },
    optimalItems: ["sunfire", "thornmail", "force-nature", "abyssal", "randuins", "merc-treads", "frostfire"],
    abilities: [
      {
        name: "Call of the Freljord",
        key: "P",
        description: "Nunu and Willump's spells and attacks mark champions, large monsters, and large minions with Snowbind, causing their next attack to root.",
        cooldown: "N/A",
        cost: "N/A",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/passive/NunuPassive.png"
      },
      {
        name: "Consume",
        key: "Q",
        description: "Willump takes a bite out of an enemy, dealing true damage to monsters and healing himself.",
        cooldown: "12/11/10/9/8s",
        cost: "60 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/NunuQ.png"
      },
      {
        name: "Biggest Snowball Ever!",
        key: "W",
        description: "Nunu and Willump roll a snowball that grows in size and speed, damaging and knocking up enemies when it hits them.",
        cooldown: "14s",
        cost: "50 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/NunuW.png"
      },
      {
        name: "Snowball Barrage",
        key: "E",
        description: "Nunu throws up to 3 snowballs that damage and slow enemies, with the final snowball rooting them.",
        cooldown: "14/13/12/11/10s",
        cost: "50 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/NunuE.png"
      },
      {
        name: "Absolute Zero",
        key: "R",
        description: "Nunu and Willump create an ice storm that slows enemies and deals massive damage after channeling.",
        cooldown: "120/110/100s",
        cost: "100 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/NunuR.png"
      }
    ],
    builds: [
      {
        type: "Tank",
        description: "Focuses on survivability and utility to disrupt enemy teams and protect allies.",
        itemSets: [
          {
            phase: "Starting Items",
            recommendedLevel: null,
            items: [
              {
                id: "hailblade",
                name: "Hailblade",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/4638.png",
                cost: 350,
                description: "Jungle starter item that enhances damage against monsters.",
                stats: {
                  "Health": 150,
                  "Omnivamp vs. Monsters": "8%"
                }
              },
              {
                id: "refillable-potion",
                name: "Refillable Potion",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/2031.png",
                cost: 150,
                description: "Refills when visiting the shop.",
                stats: {
                  "Charges": 2,
                  "Health per Charge": 125
                }
              }
            ]
          },
          {
            phase: "Core Items",
            recommendedLevel: 6,
            items: [
              {
                id: "turbo-chemtank",
                name: "Turbo Chemtank",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/6664.png",
                cost: 2800,
                description: "Grants movement speed to engage enemies.",
                stats: {
                  "Health": 450,
                  "Armor": 25,
                  "Magic Resist": 25,
                  "Ability Haste": 20
                },
                levelScaling: {
                  "Movement Speed Bonus": {
                    base: 40,
                    perLevel: 2
                  }
                }
              },
              {
                id: "deadmans-plate",
                name: "Dead Man's Plate",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3742.png",
                cost: 2900,
                description: "Build momentum as you move, your next attack expends momentum to deal damage.",
                stats: {
                  "Health": 400,
                  "Armor": 45,
                  "Movement Speed": "5%"
                }
              }
            ]
          },
          {
            phase: "Mid Game",
            recommendedLevel: 11,
            items: [
              {
                id: "force-of-nature",
                name: "Force of Nature",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/4401.png",
                cost: 2900,
                description: "Taking magic damage grants stacks that reduce subsequent magic damage.",
                stats: {
                  "Health": 400,
                  "Magic Resist": 60,
                  "Movement Speed": "5%"
                }
              },
              {
                id: "warmogs-armor",
                name: "Warmog's Armor",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3083.png",
                cost: 3000,
                description: "Grants massive health regeneration when out of combat.",
                stats: {
                  "Health": 800,
                  "Health Regen": "200%",
                  "Ability Haste": 10
                }
              }
            ]
          },
          {
            phase: "Late Game",
            recommendedLevel: 16,
            items: [
              {
                id: "gargoyle-stoneplate",
                name: "Gargoyle Stoneplate",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3193.png",
                cost: 3300,
                description: "Active grants a large shield, especially when surrounded by multiple enemies.",
                stats: {
                  "Armor": 60,
                  "Magic Resist": 60,
                  "Ability Haste": 15
                },
                levelScaling: {
                  "Shield Amount": {
                    base: 100,
                    perLevel: 35
                  }
                }
              },
              {
                id: "randuins-omen",
                name: "Randuin's Omen",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3143.png",
                cost: 2700,
                description: "Reduces damage from critical strikes and slows nearby enemies when activated.",
                stats: {
                  "Health": 400,
                  "Armor": 60
                }
              }
            ]
          }
        ]
      },
      {
        type: "AP",
        description: "Focuses on ability power for increased damage with Consume and Absolute Zero.",
        itemSets: [
          {
            phase: "Starting Items",
            recommendedLevel: null,
            items: [
              {
                id: "hailblade",
                name: "Hailblade",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/4638.png",
                cost: 350,
                description: "Jungle starter item that enhances damage against monsters.",
                stats: {
                  "Health": 150,
                  "Omnivamp vs. Monsters": "8%"
                }
              }
            ]
          },
          {
            phase: "Core Items",
            recommendedLevel: 6,
            items: [
              {
                id: "hextech-rocketbelt",
                name: "Hextech Rocketbelt",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3152.png",
                cost: 3200,
                description: "Active dash that deals damage in an area.",
                stats: {
                  "Ability Power": 90,
                  "Health": 250,
                  "Ability Haste": 15,
                  "Magic Penetration": 6
                },
                levelScaling: {
                  "Active Damage": {
                    base: 125,
                    perLevel: 15
                  }
                }
              },
              {
                id: "cosmic-drive",
                name: "Cosmic Drive",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/4629.png",
                cost: 3000,
                description: "Gain movement speed when dealing damage with abilities.",
                stats: {
                  "Ability Power": 75,
                  "Health": 250,
                  "Ability Haste": 30,
                  "Movement Speed": "5%"
                }
              }
            ]
          }
        ]
      }
    ],
    runes: [
      {
        name: "Aftershock",
        description: "Increases defenses after immobilizing an enemy, perfect for Nunu's engage style",
        primaryPath: "Resolve",
        primaryRunes: [
          {
            name: "Aftershock",
            description: "After immobilizing an enemy champion, increase Armor and Magic Resist, then explode dealing magic damage."
          },
          {
            name: "Font of Life",
            description: "Immobilizing an enemy champion marks them. Allies who attack marked champions heal over time."
          },
          {
            name: "Conditioning",
            description: "After 12 min, gain Armor and Magic Resist and increase Armor and Magic Resist by 5%."
          },
          {
            name: "Unflinching",
            description: "Gain tenacity and slow resistance. These bonuses increase when you cast Summoner Spells."
          }
        ],
        secondaryPath: "Inspiration",
        secondaryRunes: [
          {
            name: "Magical Footwear",
            description: "Receive free Slightly Magical Footwear at 12 min, but you cannot buy boots before then."
          },
          {
            name: "Cosmic Insight",
            description: "Gain 18 Summoner Spell Haste and 10 Item Haste."
          }
        ],
        statShards: ["Attack Speed", "Armor", "Health"]
      }
    ],
    counters: {
      strongAgainst: [
        {
          champion: "Karthus",
          reason: "Can interrupt Karthus' clear and outsmite with Consume + Smite combo"
        },
        {
          champion: "Kindred",
          reason: "Can counter-gank effectively and sustain through their damage"
        }
      ],
      weakAgainst: [
        {
          champion: "Olaf",
          reason: "Can ignore Nunu's CC during his ultimate and has high dueling potential"
        },
        {
          champion: "Lillia",
          reason: "Can kite Nunu easily and avoid his snowball engages"
        }
      ]
    },
    tips: [
      "Use your W (snowball) to quickly clear camps and move between objectives",
      "Your Q (consume) combined with Smite provides one of the strongest objective securing combos in the game",
      "Time your ultimate in bushes or from fog of war for maximum effectiveness",
      "Focus on securing dragons and Heralds early to help your team gain an advantage"
    ]
  },
  {
    id: "gwen",
    name: "Gwen",
    title: "The Hallowed Seamstress",
    image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/champion/Gwen.png",
    description: "A doll brought to life by magic, Gwen wields the very tools that once created her and carries the love that made her in every stitch.",
    difficulty: 4,
    baseStats: {
      "Health": { base: 550, perLevel: 85 },
      "Attack Damage": { base: 63, perLevel: 3.5 },
      "Armor": { base: 39, perLevel: 4 },
      "Magic Resist": { base: 32, perLevel: 1.25 },
      "Attack Speed": { base: 0.69, perLevel: 0.025 },
      "Movement Speed": { base: 340, perLevel: 0 }
    },
    optimalItems: ["riftmaker", "nashors", "zhonyas", "cosmic", "rabadons", "merc-treads", "banshees"],
    abilities: [
      {
        name: "Thousand Cuts",
        key: "P",
        description: "Gwen's attacks deal bonus magic damage on-hit based on a percentage of her enemies' maximum health.",
        cooldown: "N/A",
        cost: "N/A",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/passive/Gwen_Passive.png"
      },
      {
        name: "Snip Snip!",
        key: "Q",
        description: "Gwen snips her scissors 2-6 times, dealing magic damage in a cone. The center of each snip deals true damage and applies Thousand Cuts.",
        cooldown: "6.5s",
        cost: "50 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/GwenQ.png"
      },
      {
        name: "Hallowed Mist",
        key: "W",
        description: "Gwen creates a mist for 5 seconds that grants her bonus armor and magic resist. Enemies outside the mist cannot target Gwen.",
        cooldown: "20s",
        cost: "70 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/GwenW.png"
      },
      {
        name: "Skip 'n Slash",
        key: "E",
        description: "Gwen dashes and gains attack speed, range, and on-hit magic damage for 4 seconds. Each attack reduces this ability's cooldown.",
        cooldown: "13s",
        cost: "40 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/GwenE.png"
      },
      {
        name: "Needlework",
        key: "R",
        description: "Gwen fires needles in a line that deal magic damage and slow enemies. She can recast this ability 2 more times with increased effects.",
        cooldown: "120/100/80s",
        cost: "100 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/GwenR.png"
      }
    ],
    builds: [
      {
        type: "Fighter",
        description: "Focuses on sustained damage and dueling potential in the top lane.",
        itemSets: [
          {
            phase: "Starting Items",
            recommendedLevel: null,
            items: [
              {
                id: "dorans-ring",
                name: "Doran's Ring",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/1056.png",
                cost: 400,
                description: "Good starting item that enhances ability power and mana regeneration.",
                stats: {
                  "Ability Power": 15,
                  "Health": 70,
                  "Mana Regeneration": "50%"
                }
              },
              {
                id: "health-potion",
                name: "Health Potion",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/2003.png",
                cost: 50,
                description: "Consume to restore health over time.",
                stats: {
                  "Health Regen": "150 over 15s"
                }
              }
            ]
          },
          {
            phase: "Core Items",
            recommendedLevel: 6,
            items: [
              {
                id: "riftmaker",
                name: "Riftmaker",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/4633.png",
                cost: 3200,
                description: "Dealing damage to champions grants stacks, at max stacks deal bonus true damage and gain Omnivamp.",
                stats: {
                  "Ability Power": 80,
                  "Health": 300,
                  "Omnivamp": "7%",
                  "Ability Haste": 15
                },
                levelScaling: {
                  "True Damage": {
                    base: 3,
                    perLevel: 0.3
                  }
                }
              },
              {
                id: "nashors-tooth",
                name: "Nashor's Tooth",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3115.png",
                cost: 3000,
                description: "Basic attacks deal bonus magic damage on-hit.",
                stats: {
                  "Ability Power": 90,
                  "Attack Speed": "50%",
                  "Ability Haste": 15
                },
                levelScaling: {
                  "On-Hit Damage": {
                    base: 15,
                    perLevel: 5
                  }
                }
              }
            ]
          },
          {
            phase: "Mid Game",
            recommendedLevel: 11,
            items: [
              {
                id: "zhonyas-hourglass",
                name: "Zhonya's Hourglass",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3157.png",
                cost: 2600,
                description: "Put yourself in stasis for 2.5 seconds, rendering you untargetable and invulnerable but unable to take actions.",
                stats: {
                  "Ability Power": 65,
                  "Armor": 45,
                  "Ability Haste": 15
                }
              },
              {
                id: "demonic-embrace",
                name: "Demonic Embrace",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/4637.png",
                cost: 3000,
                description: "Dealing ability damage burns enemies for max health damage over time.",
                stats: {
                  "Ability Power": 60,
                  "Health": 450
                }
              }
            ]
          },
          {
            phase: "Late Game",
            recommendedLevel: 16,
            items: [
              {
                id: "rabadons-deathcap",
                name: "Rabadon's Deathcap",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3089.png",
                cost: 3600,
                description: "Increases your total Ability Power by 35%.",
                stats: {
                  "Ability Power": 120
                }
              },
              {
                id: "void-staff",
                name: "Void Staff",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3135.png",
                cost: 2800,
                description: "Grants magic penetration.",
                stats: {
                  "Ability Power": 65,
                  "Magic Penetration": "40%"
                }
              }
            ]
          }
        ]
      },
      {
        type: "Burst",
        description: "Focuses on bursting down targets quickly with high AP.",
        itemSets: [
          {
            phase: "Starting Items",
            recommendedLevel: null,
            items: [
              {
                id: "dorans-ring",
                name: "Doran's Ring",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/1056.png",
                cost: 400,
                description: "Good starting item that enhances ability power and mana regeneration.",
                stats: {
                  "Ability Power": 15,
                  "Health": 70,
                  "Mana Regeneration": "50%"
                }
              }
            ]
          },
          {
            phase: "Core Items",
            recommendedLevel: 6,
            items: [
              {
                id: "night-harvester",
                name: "Night Harvester",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/4636.png",
                cost: 3200,
                description: "Damaging an enemy champion deals bonus magic damage and grants movement speed.",
                stats: {
                  "Ability Power": 90,
                  "Health": 300,
                  "Ability Haste": 25
                },
                levelScaling: {
                  "Bonus Damage": {
                    base: 125,
                    perLevel: 15
                  }
                }
              },
              {
                id: "lichbane",
                name: "Lich Bane",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3100.png",
                cost: 3000,
                description: "After using an ability, your next attack deals bonus magic damage.",
                stats: {
                  "Ability Power": 75,
                  "Movement Speed": "8%",
                  "Ability Haste": 15
                },
                levelScaling: {
                  "Spellblade Damage": {
                    base: 75,
                    perLevel: 25
                  }
                }
              }
            ]
          }
        ]
      }
    ],
    runes: [
      {
        name: "Conqueror",
        description: "Best for sustained fights, helps Gwen stack damage over time and heal",
        primaryPath: "Precision",
        primaryRunes: [
          {
            name: "Conqueror",
            description: "Gain stacks of Adaptive Force when attacking enemy champions. When fully stacked, heal for a portion of damage dealt to champions."
          },
          {
            name: "Triumph",
            description: "Takedowns restore health and grant bonus gold."
          },
          {
            name: "Legend: Alacrity",
            description: "Gain attack speed for every Legend stack."
          },
          {
            name: "Last Stand",
            description: "Deal more damage when you're low on health."
          }
        ],
        secondaryPath: "Resolve",
        secondaryRunes: [
          {
            name: "Bone Plating",
            description: "After taking damage from an enemy champion, reduce the damage taken from their next 3 attacks or abilities."
          },
          {
            name: "Revitalize",
            description: "Gain increased healing and shielding power. This is amplified when below 40% health."
          }
        ],
        statShards: ["Attack Speed", "Adaptive Force", "Magic Resist"]
      },
      {
        name: "Lethal Tempo",
        description: "Provides attack speed to maximize Gwen's passive damage",
        primaryPath: "Precision",
        primaryRunes: [
          {
            name: "Lethal Tempo",
            description: "Gain attack speed when attacking an enemy champion, stacking up to 6 times. At max stacks, gain attack range."
          },
          {
            name: "Presence of Mind",
            description: "Restore mana or energy on takedowns and increase energy regeneration when damaging champions."
          },
          {
            name: "Legend: Alacrity",
            description: "Gain attack speed for every Legend stack."
          },
          {
            name: "Coup de Grace",
            description: "Deal more damage to low health enemy champions."
          }
        ],
        secondaryPath: "Domination",
        secondaryRunes: [
          {
            name: "Taste of Blood",
            description: "Heal when you damage an enemy champion."
          },
          {
            name: "Ravenous Hunter",
            description: "Heal for a percentage of the damage dealt by your abilities, increased for each unique champion takedown."
          }
        ],
        statShards: ["Attack Speed", "Adaptive Force", "Armor"]
      }
    ],
    counters: {
      strongAgainst: [
        {
          champion: "Malphite",
          reason: "Can sustain through his poke and dodge his ultimate with W"
        },
        {
          champion: "Nasus",
          reason: "Can harass him early and prevent him from stacking"
        }
      ],
      weakAgainst: [
        {
          champion: "Jax",
          reason: "Can dodge her auto attacks and outscale her in duels"
        },
        {
          champion: "Warwick",
          reason: "His healing reduction and sustain make it difficult for Gwen to win trades"
        }
      ]
    },
    tips: [
      "Use your W (Hallowed Mist) strategically to block ranged attacks and abilities",
      "Your E (Skip 'n Slash) provides attack speed and on-hit healing – use it before engaging",
      "Position properly to hit enemies with the center of your Q (Snip Snip!) for maximum damage",
      "Stack your passive on minions before trading with enemies for better healing and damage"
    ]
  },
  {
    id: "hecarim",
    name: "Hecarim",
    title: "The Shadow of War",
    image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/champion/Hecarim.png",
    description: "Hecarim is a spectral fusion of man and beast, cursed to ride down the souls of the living for all eternity. When the Blessed Isles fell into shadow, this proud knight was obliterated by the destructive energies of the Ruination.",
    difficulty: 2,
    baseStats: {
      "Health": { base: 625, perLevel: 106 },
      "Attack Damage": { base: 66, perLevel: 4 },
      "Armor": { base: 32, perLevel: 5.45 },
      "Magic Resist": { base: 32, perLevel: 2.05 },
      "Attack Speed": { base: 0.67, perLevel: 0.025 },
      "Movement Speed": { base: 345, perLevel: 0 }
    },
    optimalItems: ["trinity-force", "deadmans", "ninja-tabi", "merc-treads", "frozen-heart", "randuins", "force-nature"],
    abilities: [
      {
        name: "Warpath",
        key: "P",
        description: "Hecarim gains bonus attack damage based on his bonus movement speed. The faster he goes the harder he hits.",
        cooldown: "N/A",
        cost: "N/A",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/passive/Hecarim_Passive.png"
      },
      {
        name: "Rampage",
        key: "Q",
        description: "Hecarim cleaves nearby enemies. Hitting a champion or monster stacks up bonus damage and lowers the cooldown.",
        cooldown: "4s",
        cost: "28/30/32/34/36 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/HecarimRapidSlash.png"
      },
      {
        name: "Spirit of Dread",
        key: "W",
        description: "Hecarim gains armor and magic resist and deals magic damage to enemies around him, healing off the damage they take.",
        cooldown: "14s",
        cost: "50 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/HecarimW.png"
      },
      {
        name: "Devastating Charge",
        key: "E",
        description: "Hecarim gains ramping movement speed and his next attack knocks the target back, dealing more damage the further he ran.",
        cooldown: "20/19/18/17/16s",
        cost: "60 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/HecarimRamp.png"
      },
      {
        name: "Onslaught of Shadows",
        key: "R",
        description: "Hecarim summons spectral riders and charges forward, dealing damage and fearing enemies where he lands.",
        cooldown: "140/120/100s",
        cost: "100 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/HecarimUlt.png"
      }
    ],
    builds: [
      {
        type: "Standard",
        description: "Bruiser build that stacks move speed for passive damage while still being tanky enough to dive.",
        itemSets: [
          {
            phase: "Starting Items",
            recommendedLevel: null,
            items: [
              {
                id: "gustwalker",
                name: "Gustwalker Hatchling",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/1102.png",
                cost: 450,
                description: "Jungle pet that gives bonus movement speed in brush and after killing monsters.",
                stats: {
                  "Movement Speed": "20%"
                }
              },
              {
                id: "health-potion",
                name: "Health Potion",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/2003.png",
                cost: 50,
                description: "Consume to restore 120 Health over 15 seconds.",
                stats: {
                  "Health Regen": "120 over 15s"
                }
              }
            ]
          },
          {
            phase: "Core Items",
            recommendedLevel: 7,
            items: [
              {
                id: "trinity-force",
                name: "Trinity Force",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3078.png",
                cost: 3333,
                description: "After using an ability your next attack deals bonus damage. Attacking gives movement speed.",
                stats: {
                  "Attack Damage": 35,
                  "Attack Speed": "30%",
                  "Health": 300,
                  "Ability Haste": 20
                }
              },
              {
                id: "ninja-tabi",
                name: "Plated Steelcaps",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3047.png",
                cost: 1100,
                description: "Reduces damage from attacks by 12%.",
                stats: {
                  "Armor": 20,
                  "Movement Speed": 45
                }
              }
            ]
          },
          {
            phase: "Mid Game",
            recommendedLevel: 11,
            items: [
              {
                id: "deadmans",
                name: "Dead Man's Plate",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3742.png",
                cost: 2900,
                description: "Build momentum as you move and deal extra damage when you attack.",
                stats: {
                  "Health": 300,
                  "Armor": 45,
                  "Movement Speed": "5%"
                }
              },
              {
                id: "black-cleaver",
                name: "Black Cleaver",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3071.png",
                cost: 3000,
                description: "Physical damage shreds enemy armor and gives you movement speed.",
                stats: {
                  "Attack Damage": 40,
                  "Health": 400,
                  "Ability Haste": 20
                }
              }
            ]
          },
          {
            phase: "Late Game",
            recommendedLevel: 15,
            items: [
              {
                id: "steraks-gage",
                name: "Sterak's Gage",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3053.png",
                cost: 3100,
                description: "Grants a shield when taking high damage.",
                stats: {
                  "Attack Damage": 50,
                  "Health": 400
                }
              },
              {
                id: "guardian-angel",
                name: "Guardian Angel",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3026.png",
                cost: 2800,
                description: "Revives champion upon death.",
                stats: {
                  "Attack Damage": 45,
                  "Armor": 40
                }
              }
            ]
          }
        ]
      },
      {
        type: "Lethality",
        description: "Glass cannon build for one shotting carries when you're ahead. Not great if you're behind.",
        itemSets: [
          {
            phase: "Core Items",
            recommendedLevel: 6,
            items: [
              {
                id: "eclipse",
                name: "Eclipse",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/6692.png",
                cost: 3100,
                description: "Hitting a champion with 2 separate attacks or abilities deals bonus damage and gives a shield.",
                stats: {
                  "Attack Damage": 70,
                  "Ability Haste": 15
                }
              },
              {
                id: "seryldas-grudge",
                name: "Serylda's Grudge",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/6694.png",
                cost: 3200,
                description: "Gives armor penetration and abilities slow enemies.",
                stats: {
                  "Attack Damage": 45,
                  "Ability Haste": 20,
                  "Armor Penetration": "30%"
                }
              }
            ]
          }
        ]
      }
    ],
    runes: [
      {
        name: "Phase Rush",
        description: "Run around faster which means more passive damage, and it makes it way easier to get in and out of fights",
        primaryPath: "Sorcery",
        primaryRunes: [
          {
            name: "Phase Rush",
            description: "Hitting an enemy champion with 3 attacks or abilities gives a burst of movement speed."
          },
          {
            name: "Nimbus Cloak",
            description: "Using your ultimate gives a short burst of movement speed."
          },
          {
            name: "Celerity",
            description: "Bonus movement speed is more effective."
          },
          {
            name: "Waterwalking",
            description: "Gain movement speed and adaptive force in the river."
          }
        ],
        secondaryPath: "Precision",
        secondaryRunes: [
          {
            name: "Triumph",
            description: "Takedowns restore health and grant bonus gold."
          },
          {
            name: "Legend: Tenacity",
            description: "Gain tenacity for every Legend stack."
          }
        ],
        statShards: ["Adaptive Force", "Adaptive Force", "Armor"]
      },
      {
        name: "First Strike",
        description: "Better when you're snowballing and want more gold off early ganks",
        primaryPath: "Inspiration",
        primaryRunes: [
          {
            name: "First Strike",
            description: "Hitting a champion first gives bonus damage and gold."
          },
          {
            name: "Magical Footwear",
            description: "Get free boots later in the game."
          },
          {
            name: "Biscuit Delivery",
            description: "Get biscuits that restore health and mana."
          },
          {
            name: "Cosmic Insight",
            description: "Gain summoner spell and item haste."
          }
        ],
        secondaryPath: "Sorcery",
        secondaryRunes: [
          {
            name: "Celerity",
            description: "Bonus movement speed is more effective."
          },
          {
            name: "Waterwalking",
            description: "Gain movement speed and adaptive force in the river."
          }
        ],
        statShards: ["Adaptive Force", "Adaptive Force", "Armor"]
      }
    ],
    counters: {
      strongAgainst: [
        {
          champion: "Kindred",
          reason: "Can run her down and she has a hard time kiting a fed Hecarim"
        },
        {
          champion: "Shaco",
          reason: "Hecarim clears faster and is way tankier in skirmishes"
        }
      ],
      weakAgainst: [
        {
          champion: "Rammus",
          reason: "Armor stacking and taunt shut down everything Hecarim wants to do"
        },
        {
          champion: "Warwick",
          reason: "Wins early 1v1s and his ult stops Hecarim's engage cold"
        }
      ]
    },
    tips: [
      "Spam Q while clearing, it stacks and the cooldown gets shorter each hit",
      "Start E from really far away, the knockback does more damage the longer you run",
      "Ult first then E into the backline so they can't walk away from the charge",
      "W heals you off damage your team does near you, so stay close in teamfights"
    ]
  },
  {
    id: "kindred",
    name: "Kindred",
    title: "The Eternal Hunters",
    image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/champion/Kindred.png",
    description: "Separate, but never parted, Kindred represents the twin essences of death. Lamb's bow offers a swift release to those who accept their fate. Wolf hunts those who run from their end.",
    difficulty: 3,
    baseStats: {
      "Health": { base: 595, perLevel: 104 },
      "Attack Damage": { base: 65, perLevel: 3.25 },
      "Armor": { base: 29, perLevel: 4.7 },
      "Magic Resist": { base: 30, perLevel: 1.3 },
      "Attack Speed": { base: 0.625, perLevel: 0.035 },
      "Movement Speed": { base: 325, perLevel: 0 }
    },
    optimalItems: ["kraken-slayer", "botrk", "infinity-edge", "lord-dominiks", "berserkers", "galeforce"],
    abilities: [
      {
        name: "Mark of the Kindred",
        key: "P",
        description: "Kindred mark targets to hunt. Killing marked champions and big monsters permanently buffs their other abilities and attack range.",
        cooldown: "N/A",
        cost: "N/A",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/passive/Kindred_Passive.png"
      },
      {
        name: "Dance of Arrows",
        key: "Q",
        description: "Lamb dashes and fires arrows at up to 3 nearby targets, then gains attack speed.",
        cooldown: "9s",
        cost: "35 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/KindredQ.png"
      },
      {
        name: "Wolf's Frenzy",
        key: "W",
        description: "Wolf gets angry and attacks enemies around him. Lamb builds up stacks by moving and attacking to heal.",
        cooldown: "18/17/16/15/14s",
        cost: "40 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/KindredW.png"
      },
      {
        name: "Mounting Dread",
        key: "E",
        description: "Lamb slows a target. Her third attack on them after that calls Wolf to pounce for bonus damage based on missing health.",
        cooldown: "14/12.5/11/9.5/8s",
        cost: "70 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/KindredEWrapper.png"
      },
      {
        name: "Lamb's Respite",
        key: "R",
        description: "Lamb blesses the ground below her. Nothing inside can die for a few seconds, then everyone inside gets healed.",
        cooldown: "180/150/120s",
        cost: "100 Mana",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/KindredR.png"
      }
    ],
    builds: [
      {
        type: "Standard",
        description: "On-hit build that wins long fights and scales well as you get more marks.",
        itemSets: [
          {
            phase: "Starting Items",
            recommendedLevel: null,
            items: [
              {
                id: "scorchclaw",
                name: "Scorchclaw Pup",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/1101.png",
                cost: 450,
                description: "Jungle pet that burns and slows champions you hit with attacks or abilities.",
                stats: {
                  "Damage to Monsters": "Bonus"
                }
              },
              {
                id: "health-potion",
                name: "Health Potion",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/2003.png",
                cost: 50,
                description: "Consume to restore 120 Health over 15 seconds.",
                stats: {
                  "Health Regen": "120 over 15s"
                }
              }
            ]
          },
          {
            phase: "Core Items",
            recommendedLevel: 7,
            items: [
              {
                id: "kraken-slayer",
                name: "Kraken Slayer",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/6672.png",
                cost: 3400,
                description: "Every third attack deals bonus true damage to champions.",
                stats: {
                  "Attack Damage": 65,
                  "Attack Speed": "25%",
                  "Critical Strike Chance": "20%"
                },
                levelScaling: {
                  "True Damage": {
                    base: 60,
                    perLevel: 10
                  }
                }
              },
              {
                id: "berserkers",
                name: "Berserker's Greaves",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3006.png",
                cost: 1100,
                description: "Enhances movement and attack speed.",
                stats: {
                  "Attack Speed": "35%",
                  "Movement Speed": 45
                }
              }
            ]
          },
          {
            phase: "Mid Game",
            recommendedLevel: 11,
            items: [
              {
                id: "botrk",
                name: "Blade of the Ruined King",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3153.png",
                cost: 3200,
                description: "Attacks deal a percent of the target's current health as bonus damage.",
                stats: {
                  "Attack Damage": 40,
                  "Attack Speed": "25%",
                  "Life Steal": "8%"
                }
              },
              {
                id: "guinsoos",
                name: "Guinsoo's Rageblade",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3124.png",
                cost: 3000,
                description: "Attacks deal bonus on-hit damage and every third attack applies on-hit effects twice.",
                stats: {
                  "Attack Damage": 30,
                  "Ability Power": 30,
                  "Attack Speed": "25%"
                }
              }
            ]
          },
          {
            phase: "Late Game",
            recommendedLevel: 16,
            items: [
              {
                id: "lord-dominiks",
                name: "Lord Dominik's Regards",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3036.png",
                cost: 3000,
                description: "Deal bonus damage to champions with more max health than you.",
                stats: {
                  "Attack Damage": 35,
                  "Critical Strike Chance": "20%",
                  "Armor Penetration": "30%"
                }
              },
              {
                id: "guardian-angel",
                name: "Guardian Angel",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3026.png",
                cost: 2800,
                description: "Revives champion upon death.",
                stats: {
                  "Attack Damage": 45,
                  "Armor": 40
                }
              }
            ]
          }
        ]
      },
      {
        type: "Crit",
        description: "Better if you're getting a lot of marks and can stay in the back of fights.",
        itemSets: [
          {
            phase: "Core Items",
            recommendedLevel: 9,
            items: [
              {
                id: "infinity-edge",
                name: "Infinity Edge",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3031.png",
                cost: 3400,
                description: "Critical strikes deal bonus damage.",
                stats: {
                  "Attack Damage": 70,
                  "Critical Strike Chance": "20%"
                }
              },
              {
                id: "navori",
                name: "Navori Quickblades",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/6675.png",
                cost: 3400,
                description: "Critical strikes lower your basic ability cooldowns.",
                stats: {
                  "Attack Damage": 60,
                  "Critical Strike Chance": "20%",
                  "Ability Haste": 20
                }
              }
            ]
          }
        ]
      }
    ],
    runes: [
      {
        name: "Lethal Tempo",
        description: "Best overall since she's all about attacking for a long time",
        primaryPath: "Precision",
        primaryRunes: [
          {
            name: "Lethal Tempo",
            description: "Attacking a champion stacks up bonus attack speed and attack range."
          },
          {
            name: "Triumph",
            description: "Takedowns restore health and grant bonus gold."
          },
          {
            name: "Legend: Alacrity",
            description: "Gain attack speed for every Legend stack, up to 10 stacks."
          },
          {
            name: "Coup de Grace",
            description: "Deal more damage to low health enemy champions."
          }
        ],
        secondaryPath: "Domination",
        secondaryRunes: [
          {
            name: "Sudden Impact",
            description: "Gain Lethality and Magic Penetration after using a dash, leap, blink, teleport, or leaving stealth."
          },
          {
            name: "Treasure Hunter",
            description: "Gain bonus gold for unique takedowns."
          }
        ],
        statShards: ["Attack Speed", "Adaptive Force", "Armor"]
      }
    ],
    counters: {
      strongAgainst: [
        {
          champion: "Master Yi",
          reason: "Her ult and kiting make it hard for Yi to actually kill her"
        },
        {
          champion: "Evelynn",
          reason: "Can invade and take camps early before Eve is strong"
        }
      ],
      weakAgainst: [
        {
          champion: "Rengar",
          reason: "Jumps on her out of brush and she has no time to kite"
        },
        {
          champion: "Lee Sin",
          reason: "Wins the early game and can kick her out of her own ult"
        }
      ]
    },
    tips: [
      "Always try to take your marks, the extra range and damage add up fast",
      "Q over walls in the jungle to dodge ganks or chase people down",
      "Don't ult too early, wait until someone is about to die so the heal actually matters",
      "E then 2 more autos makes Wolf pounce, line it up right before you finish someone"
    ]
  },
  {
    id: "rengar",
    name: "Rengar",
    title: "The Pridestalker",
    image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/champion/Rengar.png",
    description: "A ferocious vastayan hunter who tracks, hunts, and kills dangerous creatures, Rengar takes joy in each kill as he collects trophies and seeks out ever greater challenges.",
    difficulty: 3,
    baseStats: {
      "Health": { base: 590, perLevel: 104 },
      "Attack Damage": { base: 68, perLevel: 3 },
      "Armor": { base: 34, perLevel: 4.7 },
      "Magic Resist": { base: 32, perLevel: 2.05 },
      "Attack Speed": { base: 0.667, perLevel: 0.03 },
      "Movement Speed": { base: 345, perLevel: 0 }
    },
    optimalItems: ["galeforce", "ninja-tabi", "infinity-edge", "lord-dominiks"],
    abilities: [
      {
        name: "Unseen Predator",
        key: "P",
        description: "In brush or camouflage Rengar leaps to his target on attack. He builds Ferocity from his abilities and can empower his next ability at max stacks.",
        cooldown: "N/A",
        cost: "N/A",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/passive/Rengar_P.png"
      },
      {
        name: "Savagery",
        key: "Q",
        description: "Rengar's next attack stabs twice and gives attack speed. Empowered it crits and gives even more attack speed.",
        cooldown: "6/5.5/5/4.5/4s",
        cost: "No Cost",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/RengarQ.png"
      },
      {
        name: "Battle Roar",
        key: "W",
        description: "Rengar roars, damaging nearby enemies and healing back some recent damage. Empowered it also removes crowd control.",
        cooldown: "16/14.5/13/11.5/10s",
        cost: "No Cost",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/RengarW.png"
      },
      {
        name: "Bola Strike",
        key: "E",
        description: "Rengar throws a bola that slows the first enemy hit. Empowered it roots instead.",
        cooldown: "10s",
        cost: "No Cost",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/RengarE.png"
      },
      {
        name: "Thrill of the Hunt",
        key: "R",
        description: "Rengar goes camouflaged, reveals the closest enemy champion, and can leap on them from way further than normal.",
        cooldown: "110/100/90s",
        cost: "No Cost",
        icon: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/spell/RengarR.png"
      }
    ],
    builds: [
      {
        type: "Standard",
        description: "Lethality one shot build. Jump out of brush, delete the carry, leave.",
        itemSets: [
          {
            phase: "Starting Items",
            recommendedLevel: null,
            items: [
              {
                id: "gustwalker",
                name: "Gustwalker Hatchling",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/1102.png",
                cost: 450,
                description: "Jungle pet that gives bonus movement speed in brush and after killing monsters.",
                stats: {
                  "Movement Speed": "20%"
                }
              },
              {
                id: "health-potion",
                name: "Health Potion",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/2003.png",
                cost: 50,
                description: "Consume to restore 120 Health over 15 seconds.",
                stats: {
                  "Health Regen": "120 over 15s"
                }
              }
            ]
          },
          {
            phase: "Core Items",
            recommendedLevel: 6,
            items: [
              {
                id: "eclipse",
                name: "Eclipse",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/6692.png",
                cost: 3100,
                description: "Hitting a champion with 2 separate attacks or abilities deals bonus damage and gives a shield.",
                stats: {
                  "Attack Damage": 70,
                  "Ability Haste": 15
                }
              },
              {
                id: "lucidity-boots",
                name: "Ionian Boots of Lucidity",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3158.png",
                cost: 950,
                description: "Reduces summoner spell cooldowns.",
                stats: {
                  "Ability Haste": 15,
                  "Movement Speed": 45
                }
              }
            ]
          },
          {
            phase: "Mid Game",
            recommendedLevel: 10,
            items: [
              {
                id: "youmuus",
                name: "Youmuu's Ghostblade",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3142.png",
                cost: 2800,
                description: "Active: gain a big burst of movement speed.",
                stats: {
                  "Attack Damage": 55,
                  "Lethality": 18
                }
              },
              {
                id: "axiom-arc",
                name: "Axiom Arc",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/6696.png",
                cost: 3000,
                description: "Takedowns refund part of your ultimate cooldown.",
                stats: {
                  "Attack Damage": 55,
                  "Ability Haste": 20,
                  "Lethality": 18
                }
              }
            ]
          },
          {
            phase: "Late Game",
            recommendedLevel: 15,
            items: [
              {
                id: "seryldas-grudge",
                name: "Serylda's Grudge",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/6694.png",
                cost: 3200,
                description: "Gives armor penetration and abilities slow enemies.",
                stats: {
                  "Attack Damage": 45,
                  "Ability Haste": 20,
                  "Armor Penetration": "30%"
                }
              },
              {
                id: "edge-of-night",
                name: "Edge of Night",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3814.png",
                cost: 3000,
                description: "Gives a spell shield that blocks the next enemy ability.",
                stats: {
                  "Attack Damage": 50,
                  "Health": 250,
                  "Lethality": 10
                }
              }
            ]
          }
        ]
      },
      {
        type: "Bruiser",
        description: "Tankier build for when the enemy team has a lot of cc or you just keep getting blown up.",
        itemSets: [
          {
            phase: "Core Items",
            recommendedLevel: 7,
            items: [
              {
                id: "black-cleaver",
                name: "Black Cleaver",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3071.png",
                cost: 3000,
                description: "Physical damage shreds enemy armor and gives you movement speed.",
                stats: {
                  "Attack Damage": 40,
                  "Health": 400,
                  "Ability Haste": 20
                }
              },
              {
                id: "steraks-gage",
                name: "Sterak's Gage",
                image: "https://ddragon.leagueoflegends.com/cdn/13.24.1/img/item/3053.png",
                cost: 3100,
                description: "Grants a shield when taking high damage.",
                stats: {
                  "Attack Damage": 50,
                  "Health": 400
                }
              }
            ]
          }
        ]
      }
    ],
    runes: [
      {
        name: "Electrocute",
        description: "Best for the one shot build, the extra burst is usually what finishes them",
        primaryPath: "Domination",
        primaryRunes: [
          {
            name: "Electrocute",
            description: "Hitting a champion with 3 separate attacks or abilities deals bonus damage."
          },
          {
            name: "Sudden Impact",
            description: "Gain Lethality and Magic Penetration after using a dash, leap, blink, teleport, or leaving stealth."
          },
          {
            name: "Eyeball Collection",
            description: "Collect eyeballs on takedowns for bonus adaptive force."
          },
          {
            name: "Treasure Hunter",
            description: "Gain bonus gold for unique takedowns."
          }
        ],
        secondaryPath: "Precision",
        secondaryRunes: [
          {
            name: "Triumph",
            description: "Takedowns restore health and grant bonus gold."
          },
          {
            name: "Coup de Grace",
            description: "Deal more damage to low health enemy champions."
          }
        ],
        statShards: ["Adaptive Force", "Adaptive Force", "Armor"]
      }
    ],
    counters: {
      strongAgainst: [
        {
          champion: "Kindred",
          reason: "She's squishy and can't do much once you leap on her"
        },
        {
          champion: "Graves",
          reason: "Can burst him before he gets his shotgun going"
        }
      ],
      weakAgainst: [
        {
          champion: "Rammus",
          reason: "Way too tanky to one shot and the taunt ruins your combo"
        },
        {
          champion: "Warwick",
          reason: "Heals through your burst and can see you coming when you're low"
        }
      ]
    },
    tips: [
      "Stand in brush before every fight, the leap is basically your whole kit",
      "Save your empowered ability for what you need, empowered E to root or empowered W to cleanse",
      "Ult reveals the closest champion so use it to find who's alone",
      "Your trophy stacks from the passive give bonus AD, go for kills early to get them"
    ]
  }
];
