HECKA.addGame({
  id: "lost-cities",
  name: "Lost Cities",
  bgg: 50,
  designers: ["Reiner Knizia"],
  year: 1999,
  players: { min: 2, max: 2 },
  time: "30 min",
  tags: ["two-player", "set collection", "push your luck"],
  ages: "10+",
  status: "verified",
  source: "Lost Cities rules summary (Esoteric Order of Gamers, v1.1), in Reference Rules/.",
  summary: "Mount up to five expeditions by laying cards in rising order. Each one you start costs 20 points, so only start the ones you can finish.",

  cards: {
    suits: 5,
    suitNote: "Each suit is one expedition. Use 6 suits for the six-expedition variant.",
    roles: [
      { label: "Expedition cards", ranks: ["2", "3", "4", "5", "6", "7", "8", "9", "10"], desc: "Worth their face value." },
      { label: "Investment (wager) cards", ranks: ["J", "Q", "K"], desc: "Stand in for the three handshake cards. All three work the same way." },
    ],
  },

  components: [
    { name: "Pen & paper", type: "paper", note: "To total scores across three rounds." },
    { name: "Expedition board", type: "board", optional: true, note: "Not needed: just keep one discard pile per suit in a row between you." },
  ],

  quickRef: [
    { h: "On your turn" },
    {
      steps: [
        "**Play** a card to your expedition of that suit (higher than its last card) **or discard** it face up onto that suit's discard pile.",
        "**Draw** one card: from the deck, or the top of any discard pile (not the card you just discarded).",
      ],
    },
    { h: "Score per expedition" },
    "(sum of cards − 20) × (investments + 1), then +20 if it has 8 or more cards.",
  ],

  rules: {
    overview: [
      "Each player builds up to five expeditions, one per suit, on their side of the table. Cards go into an expedition in strictly rising order. Every expedition you start begins at −20 points, so a short one loses you points.",
      "Play several rounds (three is usual). The highest total wins.",
    ],
    setup: [
      {
        steps: [
          "Agree how many rounds to play (three is usual).",
          "Shuffle the 60 cards.",
          "Deal 8 cards to each player.",
          "Put the rest face down as the draw deck.",
          "Leave room between the players for one discard pile per suit. Each player builds their own expeditions on their own side of that row.",
          "The oldest player goes first.",
        ],
      },
    ],
    gameplay: [
      "Take turns. Every turn has two steps, always in this order:",
      { h: "1. Play or discard one card" },
      {
        list: [
          {
            text: "**Play** it onto your expedition of the same suit.",
            sub: [
              "Each card must be higher than the last card already there. Gaps are fine (2, 5, 9 is legal).",
              "Investment cards ({J} {Q} {K}) may only go into an expedition **before any number card**. You may play up to three. Once a number card is down, no more investments can go there.",
            ],
          },
          "**Or discard** it face up onto the discard pile for its suit.",
        ],
      },
      { h: "2. Draw one card" },
      {
        list: [
          "Take the top card of the draw deck, **or**",
          "Take the top card of any discard pile, but not the card you discarded this turn.",
        ],
      },
      "You always end your turn with 8 cards.",
    ],
    end: [
      "The round ends **as soon as the last card is drawn from the deck**. You may count the deck at any time to plan for this. Then score the round.",
      "For each new round, shuffle everything and deal again. The player with the **highest total so far** starts.",
      "After the agreed number of rounds, the highest total wins.",
    ],
    scoring: [
      "Score each expedition you started on its own. Expeditions you never started score 0.",
      {
        steps: [
          "Add up the number cards.",
          "Subtract 20.",
          "Multiply by 1 + the number of investment cards (×2, ×3 or ×4). This applies to negative totals too.",
          "If the expedition has **8 or more cards** (wagers count), add a 20-point bonus. The bonus is not multiplied.",
        ],
      },
      {
        table: {
          head: ["Example", "Working", "Score"],
          rows: [
            ["3, 6, 7, 9 (no wagers)", "25 − 20 = 5", "**5**"],
            ["{J} + 4, 8, 10", "(22 − 20) × 2", "**4**"],
            ["{J} {Q} + 2, 3", "(5 − 20) × 3", "**−45**"],
            ["{J} + 2, 3, 4, 5, 6, 7, 8", "(35 − 20) × 2 + 20", "**50**"],
          ],
        },
      },
      "An expedition with no cards at all scores 0, not −20. A round score can be negative.",
    ],
    variants: [
      "**Six expeditions:** add a sixth suit (72 cards). Newer editions include this colour.",
    ],
    heckadeckNotes: [
      "Any five suits work. If you can, pick suits that look clearly different from each other.",
      "The {J} {Q} {K} investments are the cards you'll most often play by mistake. Tell new players before the game.",
    ],
  },
});
