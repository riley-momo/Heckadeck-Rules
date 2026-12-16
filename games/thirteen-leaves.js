HECKA.addGame({
  id: "thirteen-leaves",
  name: "13 Leaves",
  designers: ["Masato Uesugi"],
  players: { min: 3, max: 6 },
  tags: ["climbing", "shedding"],
  status: "verified",
  source: "13 Leaves rulebook (Cranio Creations), in Reference Rules/. The number of copies of each value is printed only on the cards, so it's inferred (see notes).",
  summary: "Extend a row of leaves at either end with sets that are at least as big as the end you play on. First to empty their hand wins.",

  cards: {
    suits: 8,
    suitNote: "Suits don't matter. You use different amounts of each suit (see Adjustments).",
    roles: [{ label: "Leaf values", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "J", "Q"], desc: "Values 1–13: {A} = 1, {J} = 12, {Q} = 13." }],
    exceptions: [
      {
        text: "Values near the middle have more copies (eight 7s, only two 1s and two 13s). Build the deck like this: suits 1–2: {A}–{Q} · suit 3: {2}–{J} · suit 4: {3}–{11} · suit 5: {4}–{10} · suit 6: {5}–{9} · suit 7: {6}–{8} · suit 8: just the {7}.",
        delta: -42,
      },
    ],
  },

  components: [{ name: "Pen & paper", type: "paper", optional: true, note: "Only for the Expert Variant's scoring." }],

  quickRef: [
    { h: "Copies of each value" },
    {
      table: {
        head: ["Value", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13"],
        rows: [["Copies", "2", "3", "4", "5", "6", "7", "8", "7", "6", "5", "4", "3", "2"]],
      },
    },
    { h: "Playing on the row" },
    "Play cards of one value **beyond** either end, or **equal** to either end. Play **at least as many** cards as are stacked on the end you play on. Never play a value in between the ends.",
  ],

  rules: {
    overview: [
      "Players build a single row of cards in number order. On your turn you can extend it at either end, but your set must be at least as big as the stack already at that end. **The first player to empty their hand wins.**",
    ],
    setup: [
      {
        steps: [
          "Shuffle the deck and deal: 12 cards each with 3 players, 11 with 4, 10 with 5, 9 with 6.",
          "Keep your hand hidden.",
          "Choose a random first player.",
        ],
      },
    ],
    gameplay: [
      "The game is played in rounds of clockwise turns. Cards on the table are kept in one row in number order, and cards of the same value are stacked so everyone can see how many there are.",
      { h: "Starting a round" },
      "The first player may play **any number of cards of one value**.",
      { h: "Later turns: play cards of one value that are" },
      {
        list: [
          "**Lower** than the lowest card in the row (added to the left), or **higher** than the highest (added to the right), **or**",
          "**Equal** to the value at either end (stacked on top of it).",
        ],
      },
      { h: "Minimum size" },
      "You must play **at least as many cards** as are in the stack at the end you're playing on. This applies whether you're extending past it or stacking on it.",
      "You can **never** play a value that falls between the two ends.",
      {
        note: "Example: the row's ends are a stack of three 6s and two 12s. You may play 6 or lower (at least 3 cards), or 12 or higher (at least 2 cards).",
      },
      { h: "Passing" },
      "If you can't or don't want to play, you pass:",
      {
        steps: [
          "Take **one card of your choice** from the row into your hand. Choose carefully: taking from an end may help players still in the round.",
          "Turn your hand face down. You're out until the next round.",
        ],
      },
    ],
    end: [
      { h: "End of a round" },
      "When every player but one has passed, the round ends. The last player still in clears the row and starts the next round with any cards they like.",
      { h: "End of the game" },
      "The game ends the moment someone plays their last card. **That player wins.**",
    ],
    scoring: ["In the basic game there's no scoring: first to empty their hand wins. See the Expert Variant for a points game."],
    variants: [
      { h: "Expert Variant" },
      "Play several games in a row. After each, the winner scores 0 and everyone else scores **1 point per card** left in hand (value doesn't matter). When anyone reaches **20 or more**, the lowest total wins.",
    ],
    heckadeckNotes: [
      "The rulebook only says there are 62 cards; how many copies of each value exist is printed on the cards themselves. The 2-to-8-to-2 pyramid here matches every number the rules give (five 4s, seven 6s and five 10s, from the examples and the card picture) and adds up to exactly 62. Check it against a real deck if you have one.",
      "A simple way to build it: lay out 8 suits and remove cards from the ends of each so every suit is centred on 7.",
    ],
  },
});
