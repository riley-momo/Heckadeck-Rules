HECKA.addGame({
  id: "david-and-goliath",
  name: "David & Goliath",
  designers: ["Reinhard Staupe"],
  year: 1997,
  players: { min: 3, max: 5 },
  time: "20 min",
  ages: "8+",
  tags: ["trick-taking"],
  status: "verified",
  source: "David & Goliath rules (English translation), in Reference Rules/.",
  summary: "The highest card takes the trick, but the lowest card steals the highest. One or two cards of a colour score face value; three or more score just 1 each.",

  cards: {
    suits: 5,
    roles: [{ label: "Number cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "J", "Q", "K", "B"], desc: "Values 1–15: {A} = 1, {J} = 12, {Q} = 13, {K} = 14, Beast = 15." }],
    byPlayers: [
      { players: 3, ranks: "A–9", cards: 45, note: "15 cards each" },
      { players: 4, ranks: "A–J (1–12)", cards: 60, note: "15 cards each" },
      { players: 5, ranks: "A–Beast (1–15)", cards: 75, note: "15 cards each" },
    ],
    note: "The original supports **6 players** with values up to 18, which a Heckadeck suit doesn't reach. See Variants for a 6-player house rule.",
  },

  components: [{ name: "Pen & paper", type: "paper", note: "For totals across rounds." }],

  quickRef: [
    {
      list: [
        "Follow the colour led if you can.",
        "**Lowest** card (any colour) takes the **highest** card.",
        "**Highest** card takes **everything else** and leads next.",
        "Ties: the card played **later** counts as higher or lower.",
      ],
    },
    { h: "Scoring each colour" },
    "**1–2 cards:** face value each. **3+ cards:** 1 point each.",
  ],

  rules: {
    overview: [
      "High cards are strong but clumsy; low cards are weak but sneaky. Each trick, the player with the **lowest** card captures the **highest** card, and the player with the **highest** card captures everything else. At the end, colours where you hold only 1 or 2 cards score their face value, and bigger collections score 1 per card.",
    ],
    setup: [
      {
        steps: [
          "Use cards by player count (see the table above).",
          "Shuffle and deal all cards evenly: 15 each.",
          "The player left of the dealer leads.",
        ],
      },
    ],
    gameplay: [
      { h: "Playing a trick" },
      "The leader plays any card face up in front of themselves. Clockwise, everyone else plays one card. You **must follow the colour led** if you can. Otherwise, play any colour.",
      { h: "Resolving the trick" },
      {
        steps: [
          "Find the **highest** card by number, ignoring colour. If several are tied, the one played **last** counts as highest.",
          "Find the **lowest** card by number, ignoring colour. If several are tied, the one played **last** counts as lowest.",
          "The player with the lowest card takes **the highest card** and places it face up in front of themselves.",
          "The player with the highest card takes **all the remaining cards**.",
          "The player who had the highest card leads the next trick.",
        ],
      },
      "Keep your captured cards face up and **sorted by colour**, with every card visible.",
      { h: "Example" },
      "Frank leads green 4. Sabine plays green 9, Peter (no green) plays red 2, Andrea plays green 7. Peter's red 2 is lowest, so he takes Sabine's green 9. Sabine had the highest, so she takes the other three cards and leads next.",
    ],
    end: [
      "A round ends after 15 tricks, when all hands are empty. Score it.",
      "Play **as many rounds as there are players**. The highest total wins.",
    ],
    scoring: [
      "Score each colour separately:",
      { list: ["**1 or 2 cards** of a colour: score each card's face value.", "**3 or more** cards of a colour: score **1 point per card**."] },
      {
        table: {
          head: ["Colour", "Cards", "Points"],
          rows: [
            ["Red", "4, 10, 11", "3"],
            ["Yellow", "8", "8"],
            ["Green", "5, 9", "14"],
            ["Blue", "2, 3, 6, 10, 12", "5"],
            ["Violet", "10, 12", "22"],
            ["**Total**", "", "**52**"],
          ],
        },
      },
    ],
    variants: [
      { h: "6 players (house rule, not in the original)" },
      "The original uses 5 colours of 1–18 for 6 players. With a Heckadeck, a close substitute is **6 suits of A–Beast (1–15)**: 90 cards, 15 each. Scoring per colour works the same, but it's an untested change.",
    ],
    heckadeckNotes: ["Pick 5 suits that look clearly different, since you'll be sorting captured cards by colour all game."],
  },
});
