HECKA.addGame({
  id: "arboretum",
  name: "Arboretum",
  players: { min: 2, max: 3 },
  tags: ["set collection", "tableau", "hand management"],
  status: "verified",
  source: "Arboretum \"Plain and Simple Guide\", in Reference Rules/.",
  summary: "Plant trees in your own grid to make rising paths. You only get to score a suit's path if you also hold the most of that suit in your hand at the end.",

  cards: {
    suits: 6,
    suitNote: "Each suit is one tree species.",
    roles: [{ label: "Tree cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8"], desc: "Values 1–8. {A} = 1." }],
    byPlayers: [
      { players: 2, suits: 6, note: "Official count" },
      { players: 3, suits: 8, note: "Official count" },
      { players: 4, suits: 8, note: "House rule: the original uses 10 suits (80 cards)" },
    ],
    note: "The original uses **10 suits** for 4 players, and the Heckadeck has 8. 2 and 3 players are exact. See Variants for a 4-player house rule.",
  },

  components: [{ name: "Pen & paper", type: "paper", note: "For final scoring." }],

  quickRef: [
    { h: "Your turn" },
    { steps: ["**Draw 2** (deck or the top of any discard pile, yours included).", "**Plant 1** in your arboretum, next to an existing card.", "**Discard 1** onto your own discard pile."] },
    { h: "Path points" },
    {
      list: [
        "1 per card",
        "+1 per card if all one suit and 4+ long",
        "+1 if it starts with a 1",
        "+2 if it ends with an 8",
      ],
    },
  ],

  rules: {
    overview: [
      "Each player plants cards in their own arboretum (a grid in front of them). At the end you score **paths**: chains of adjacent cards with rising values that start and end with the same suit. But you only get to score a suit if you hold the **highest total of that suit in your hand** at the end, so you have to keep good cards back.",
    ],
    setup: [
      {
        steps: [
          "Use 6 suits for 2 players or 8 suits for 3. Which suits doesn't matter.",
          "Agree a start player. The player to their right deals.",
          "Shuffle and deal 7 cards face down to each player. The rest form the deck.",
          "Everyone starts with an empty personal discard pile.",
        ],
      },
    ],
    gameplay: [
      "Starting with the start player and going clockwise, each turn has three steps:",
      { h: "1. Draw 2 cards" },
      "One at a time, from the deck or from the **top of any player's discard pile** (including your own). They can come from the same pile or different ones.",
      { h: "2. Plant 1 card" },
      "Place a card face up in your arboretum. Your first card can go anywhere. After that, each card must be **orthogonally adjacent** to a card already there (not diagonal), in the same orientation. Planted cards can't be moved, removed or covered.",
      { h: "3. Discard 1 card" },
      "Put exactly one card on your own discard pile. You end your turn with 7 cards.",
    ],
    end: [
      "When the deck is empty, the player who drew the last card finishes their turn, then go to final scoring.",
      "Most points wins. Tiebreak: the player with the most different suits in their arboretum. (If still tied, the rules suggest each plants a real tree and whoever's is taller after 5 years wins!)",
    ],
    scoring: [
      { h: "1. Who may score each suit" },
      "The dealer calls each suit in turn. Everyone reveals their cards of that suit **in hand** and adds them up. The highest total may score **one path** of that suit.",
      {
        list: [
          "**8 vs 1:** if you hold the 8 of a suit and someone else holds its 1, your 8 counts as 0.",
          "**Ties:** all tied players may score.",
          "**Nobody holds that suit:** everyone may score it.",
          "You can win the right to a suit and have no path in it. That scores nothing, but it blocks others.",
        ],
      },
      { h: "2. Scoring a path" },
      "A path is a chain of orthogonally adjacent cards with **rising values**, whose **first and last cards are the same suit** (the middle can be any suit). At least 2 cards. Only one path per suit, and a card can be part of several paths.",
      {
        table: {
          head: ["Path feature", "Points"],
          rows: [
            ["Each card in the path", "1"],
            ["All one suit and at least 4 cards", "+1 per card"],
            ["Starts with a 1", "+1"],
            ["Ends with an 8", "+2"],
          ],
        },
      },
    ],
    variants: [
      { h: "Original start (removed in this guide)" },
      "The original rules had the dealer put one card in everyone's discard pile except the start player's. The guide drops this to reduce the start player's advantage.",
      { h: "4 players (house rule)" },
      "The real game uses 10 suits for 4 players. With a Heckadeck you can try **all 8 suits** (64 cards). There will be fewer turns and more competition for each suit. This is untested.",
    ],
    heckadeckNotes: ["Use suits that look clearly different. Paths depend on spotting matching suits at both ends."],
  },
});
