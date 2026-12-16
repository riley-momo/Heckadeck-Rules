HECKA.addGame({
  id: "scoundrel",
  name: "Scoundrel",
  bgg: null,
  designers: ["Zach Gage", "Kurt Bieg"],
  year: 2011,
  players: { min: 1, max: 1 },
  tags: ["solo", "solitaire", "dungeon crawl", "roguelike"],
  status: "verified",
  source: "Scoundrel rules sheet (v1.0), in Reference Rules/. Two small slips in the sheet are corrected (see notes).",
  summary: "A solo dungeon crawl. Work through the deck four cards (one room) at a time, fighting monsters, swapping weapons and drinking potions. Survive to the end with as much health as you can.",

  cards: {
    suits: ["hearts", "diamonds", "spades", "clubs"],
    suitNote: "Use the four **classic** suits: each one has its own job (monsters, weapons, potions).",
    roles: [
      { label: "Number cards", ranks: ["2", "3", "4", "5", "6", "7", "8", "9", "10"], desc: "Value = the number. In ♠/♣ they're monsters, in ♦ weapons, in ♥ health potions." },
      { label: "Big monsters (♠ ♣ only)", ranks: ["J", "Q", "K", "A"], desc: "{J} = 11, {Q} = 12, {K} = 13, {A} = 14." },
    ],
    exceptions: [{ text: "**Hearts and Diamonds:** leave out their {J}, {Q}, {K} and {A}.", delta: -8 }],
    note: "44 cards: 26 monsters (all spades and clubs), 9 weapons (♦ 2–10) and 9 potions (♥ 2–10).",
  },

  components: [
    { name: "Pen and paper", qty: 1, type: "paper", short: "Paper", note: "To track your health, starting at 20. Keeping it in your head works too.", optional: true },
  ],

  quickRef: [
    { h: "Cards" },
    {
      table: {
        head: ["Suit", "Is a…", "Effect"],
        rows: [
          ["♠ ♣", "Monster", "Damage = its value ({J} 11, {Q} 12, {K} 13, {A} 14)"],
          ["♦", "Weapon", "Must be equipped; reduces a monster's damage by its value"],
          ["♥", "Potion", "Heal by its value, max 20 health, max one per turn"],
        ],
      },
    },
    { h: "Turn" },
    { steps: ["Fill the room to 4 face-up cards.", "Either avoid it (not twice in a row) or face 3 of the 4 cards, one at a time.", "The 4th card stays for the next room."] },
  ],

  rules: {
    overview: [
      "You're a scoundrel working through a dungeon, which is the deck. Each turn you face a **room** of four cards: monsters to fight, weapons to equip and potions to drink. You start with 20 health. Reach the bottom of the deck alive to win; your score is the health you have left.",
    ],
    setup: [
      {
        steps: [
          "Shuffle the 44 cards and put them face down on your left. This is the **Dungeon**.",
          "Leave room on the right for a face-down discard pile.",
          "Note your starting health: **20**.",
        ],
      },
    ],
    gameplay: [
      { h: "Building a room" },
      "Flip cards off the Dungeon one at a time until **4** are face up in front of you. That's the room.",
      { h: "Avoid it or face it" },
      {
        list: [
          "**Avoid:** pick up all four cards together and put them at the bottom of the Dungeon. You can avoid as many rooms as you like, but **never two in a row**.",
          "**Face:** resolve **3** of the 4 cards, one at a time, in any order you choose. Leave the last card face up; it becomes part of the next room.",
        ],
      },
      { h: "Weapons (♦)" },
      "If you pick a weapon, you **must** equip it: put it face up in front of you. Your old weapon, and every monster stacked on it, goes to the discard pile.",
      { h: "Potions (♥)" },
      "Add its value to your health, then discard it. Health can't go above 20. Only **one potion per turn** counts: a second potion taken in the same turn is simply discarded.",
      { h: "Monsters (♠ ♣)" },
      {
        list: [
          "**Barehanded:** lose health equal to the monster's value, then discard it.",
          {
            text: "**With your weapon:** put the monster on top of the weapon, staggered so the weapon's number still shows. You lose only the monster's value minus the weapon's value (never less than 0).",
            sub: ["Example: a 5 weapon against a 3 monster: no damage. A 5 weapon against a {J} (11): you lose 6."],
          },
          "**Weapons wear down.** Once a weapon has killed a monster, it can only be used on monsters **no stronger than the last one it killed**. Against anything stronger you must fight barehanded, but you keep the weapon for weaker monsters.",
          { text: "Example: a 5 weapon kills a {Q} (12), then you face a 6: you can use it. If instead it had killed a 6 first, a later {Q} must be fought barehanded." },
        ],
      },
      { note: "The sheet describes the limit as \"lower (less than equal)\" than the last kill. Read it as **equal or lower**: a monster of exactly the same value can still be fought with the weapon." },
    ],
    end: [
      "The game ends when your health reaches **0** (you lose), or when you've made it through the whole Dungeon (you win).",
    ],
    scoring: [
      {
        list: [
          "**You died:** add up the values of all monsters still left in the Dungeon and subtract them from your health. This negative number is your score.",
          "**You survived:** your score is your remaining health. If your health is exactly 20 and the last card you took was a potion, add that potion's value too.",
        ],
      },
    ],
    variants: ["The rules sheet has no variants."],
    heckadeckNotes: [
      "Played with a standard deck minus the Jokers, red face cards and red Aces. That's exactly the 44 cards above from the classic suits.",
      "Ace is **high** here ({A} = 14), as a monster.",
      "The sheet's worked example says a {J} against a 5 weapon does \"5 damage\"; it's 11 − 5 = **6**, corrected above.",
      "The Heckadeck's {0}, {11} and Beast aren't used. Leave them in the box.",
    ],
  },
});
