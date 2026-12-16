HECKA.addGame({
  id: "clear-the-dungeon",
  name: "Clear the Dungeon",
  bgg: null,
  designers: ["Mark S. Ball"],
  year: 2019,
  players: { min: 1, max: 1 },
  tags: ["solo", "solitaire", "dungeon crawl"],
  status: "verified",
  source: "Clear the Dungeon rules (v1.3.0), in Reference Rules/. The alternative layouts are only shown as diagrams; they're written out here.",
  summary: "A solo puzzle. Defeat the 12 face-card monsters with three-card attacks: two cards that add up to the monster's power, then a trigger card of its suit. Don't let seven wasted cards pile up.",

  cards: {
    suits: 4,
    suitNote: "Any four suits. Use the **classic** four if you play the Special Abilities variant, since each King's power is tied to its suit.",
    roles: [
      { label: "Power deck", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10"], desc: "Attack value = the number ({A} = 1)." },
      { label: "Dungeon monsters", ranks: ["J", "Q", "K"], desc: "Power: {J} 11, {Q} 12, {K} 13." },
    ],
    specials: [{ id: "joker", qty: 2, role: "Wild: worth 10 as an attack card, and any suit as a trigger. They go in the power deck." }],
  },

  components: [],

  quickRef: [
    { h: "Turn" },
    { steps: ["**Draw** 3 cards.", "**Attack:** place cards on monsters.", "**Discard** any you don't play to the damage bar."] },
    { h: "Defeating a monster" },
    {
      table: {
        head: ["Card", "Rule"],
        rows: [
          ["1st + 2nd", "Any suits; together at least the monster's power ({J} 11, {Q} 12, {K} 13)"],
          ["3rd (trigger)", "Must match the monster's suit; any rank"],
        ],
      },
    },
    { note: "Lose at **7** cards in the damage bar. Win by clearing all 12 monsters before the power deck runs out." },
  ],

  rules: {
    overview: [
      "You're a monster exterminator. Twelve monsters (the Jacks, Queens and Kings) lurk in a dungeon of face-down cards. Draw three power cards a turn and use them to attack. Every card you can't use counts as damage, and seven damage ends the game. Clear every monster to win; your score is the number of cards left in your power deck.",
    ],
    setup: [
      {
        steps: [
          "Take out the 12 face cards ({J}, {Q}, {K}). Shuffle them into the **monster deck**.",
          "Deal them face down in **4 columns of 3**. Flip the top card of each column face up: these are the first monsters you can attack.",
          "Shuffle the {A}–10s and both Jokers into the **power deck** and put it face down in front of you.",
        ],
      },
    ],
    gameplay: [
      "Each turn has three phases: draw, attack, discard.",
      { h: "1. Draw" },
      "Draw 3 cards from the power deck. This is your hand. Every card in it must be played or discarded before you draw again.",
      { h: "2. Attack" },
      "Put cards from your hand on the face-up monsters you want to attack. A monster takes exactly **three cards** to defeat:",
      {
        steps: [
          "**Two attack cards** of any suit whose values add up to **at least** the monster's power ({J} 11, {Q} 12, {K} 13).",
          "A **trigger card** that matches the monster's **suit**. Its rank doesn't matter.",
        ],
      },
      "The moment the trigger is played, the monster is defeated. Put it and its three attack cards in your **clear pile**, then flip the next monster in that column.",
      { list: ["Example: against the {J} of Hearts, play two cards totalling 11 or more, then any heart to finish it."] },
      { note: "Cards placed on a monster stay there until it's defeated, so an attack can be built up over more than one turn. The rules imply this but don't say it outright." },
      { h: "Jokers" },
      "A Joker can be an attack card (worth **10**) or a trigger (any suit you need).",
      { h: "3. Discard" },
      "Cards you can't play, or choose not to, are discarded face up into your **damage bar** before you draw again.",
    ],
    end: [
      {
        list: [
          "**Lose** immediately when the damage bar holds **7** cards.",
          "**Win** by defeating all 12 monsters before the power deck runs out.",
        ],
      },
    ],
    scoring: ["If you win, your score is the number of cards still in the power deck. Cards left in your hand don't count."],
    variants: [
      { h: "Boomer-Ace" },
      "Aces are worth 11. An Ace used as a trigger card returns to your hand afterwards.",
      { h: "Power Reserve" },
      "On your first turn draw 5 cards instead of 3, and set 2 of them aside face up as your reserve. You can use them at any time as attack or trigger cards, but the reserve is never refilled. Each reserve card left when you win adds 1 to your score.",
      { h: "Special Abilities" },
      "Defeated Kings become items. Keep them face up in an inventory row. Using one discards it, along with the monster and attack cards it was used against.",
      {
        table: {
          head: ["King", "Ability"],
          rows: [
            ["{K} ♥", "Put one card from your hand on the bottom of the power deck"],
            ["{K} ♦", "Look at the bottom card of the power deck; you may move it to the top"],
            ["{K} ♠", "Double the value of one attack card"],
            ["{K} ♣", "Draw a card from the power deck right away"],
          ],
        },
      },
      { h: "Different dungeon layouts" },
      "Deal the 12 monsters face down in overlapping rows, each row partly covering the row above it. A monster is flipped face up as soon as nothing covers it. Row sizes, from the top (farthest) row to the bottom (nearest you):",
      {
        table: {
          head: ["Layout", "Rows, top to bottom"],
          rows: [
            ["Beginner (standard)", "4 · 4 · 4"],
            ["2", "3 · 3 · 3 · 3"],
            ["3", "2 · 3 · 3 · 4"],
            ["4", "2 · 2 · 3 · 2 · 3"],
            ["Extreme", "1 · 2 · 3 · 1 · 2 · 3"],
          ],
        },
      },
      { note: "Only the first and last layouts are named in the rules; the middle three are numbered here for reference." },
    ],
    heckadeckNotes: [
      "Played with a standard 54-card deck, so this is a straight fit: four suits {A}–{K} plus 2 Jokers.",
      "The game keeps its own monster powers ({J} 11, {Q} 12, {K} 13), so the Heckadeck's {11} isn't needed. Leave the {0}, {11} and Beast in the box.",
    ],
  },
});
