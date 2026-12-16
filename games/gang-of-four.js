HECKA.addGame({
  id: "gang-of-four",
  name: "Gang of Four",
  players: { min: 3, max: 4 },
  tags: ["climbing", "shedding", "poker hands"],
  status: "verified",
  source: "Gang of Four rules summary, in Reference Rules/. One rule is corrected (see the note in Gameplay).",
  summary: "A climbing game with poker hands. Beat the last play or pass, and be first to empty your hand. Points are penalties, so the lowest score wins.",

  cards: {
    suits: 6,
    suitNote: "Pair up 6 suits into 3 **colours**, each with two copies of 1–10. For example: **Red** = Hearts + Diamonds, **Yellow** = Planets + Clouds, **Green** = Clubs + Acorns. Colour rank: **Red > Yellow > Green**.",
    roles: [{ label: "Number cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10"], desc: "Values 1–10. {A} = 1." }],
    extras: [
      { qty: 2, label: "Phoenixes (11)", desc: "The {11} of one green suit and one yellow suit." },
      { qty: 1, label: "Dragon (12)", desc: "The Beast of a red suit." },
    ],
    specials: [{ id: "omnihedron", qty: 1, role: "The **multicoloured 1**: beats any other 1. Its holder starts the first hand." }],
  },

  components: [{ name: "Pen & paper", type: "paper", note: "Scores run to 100." }],

  quickRef: [
    { h: "Combinations" },
    "Single · Pair · Three of a kind · 5-card hand (Straight < Flush < Full House < Straight Flush) · **Gang of Four** (four of a kind, beats everything).",
    { h: "Ties" },
    "Equal numbers: **Red > Yellow > Green**. The multicoloured 1 beats any 1.",
    { h: "Penalty per card left" },
    { table: { head: ["Cards left", "1–7", "8–10", "11–13", "14–15", "16"], rows: [["Points each", "1", "2", "3", "4", "5"]] } },
  ],

  rules: {
    overview: [
      "Players take turns beating the previous play with a higher combination of the same size. Empty your hand first to end the hand; everyone else takes penalty points for the cards they still hold. When someone reaches 100, **the lowest score wins**.",
    ],
    setup: [
      {
        steps: [
          "The dealer shuffles and cuts. They look at the card revealed by the cut and count that many players **counter-clockwise**, starting with themselves. Deal starts with that player.",
          "Deal out the **entire deck**.",
          "Whoever holds the **multicoloured 1** goes first and must include it in their opening play.",
        ],
      },
    ],
    gameplay: [
      { h: "Legal plays" },
      {
        list: [
          "Single card",
          "Pair",
          "Three of a kind",
          "Five-card combination: straight, flush, full house or straight flush",
          "**Gang of Four** (four of a kind)",
        ],
      },
      { h: "Following" },
      "Each player in turn must play the **same number of cards** as the lead, at a **higher rank**, or pass. Ranking:",
      {
        list: [
          "The multicoloured 1 beats any other 1.",
          "Straight Flush > Full House > Flush > Straight.",
          "Between equal numbers: Red > Yellow > Green.",
          "A Gang of Four beats anything else.",
          "The **Phoenixes** (11) can be played as a single or as a pair. The **Dragon** (12) can only be played as a single.",
        ],
      },
      {
        note: "The rules sheet says the reverse (Dragons as singles or pairs, Phoenix only as a single). There is only one Dragon, so it can never be a pair. The sheet appears to have swapped them, and this page uses the corrected version.",
      },
      "When everyone has passed, the last player to play takes the trick and leads next.",
      { h: "Last card" },
      "Call **\"Last card\"** when you have one card left. If you forget, you're out of the hand, and play continues until someone else goes out.",
    ],
    end: [
      "A hand ends when someone plays their last card. Score, then play another hand.",
      { h: "Next hands" },
      {
        list: [
          "The winner of the last trick starts the next hand.",
          "Before playing, the player with the **most cards left** last hand gives their **highest card** to the previous winner, who gives back any card. Everyone may see both cards.",
          "If several players tie for most cards, the one with the highest total score gives. If still tied, the first tied player counter-clockwise from the winner gives.",
          "Hands alternate between clockwise and counter-clockwise play.",
        ],
      },
      "When someone reaches **100 points**, the lowest total wins.",
    ],
    scoring: [
      "Everyone except the winner scores penalty points for their remaining cards. The more cards you have left, the more each one costs:",
      {
        table: {
          head: ["Cards left", "Points per card", "Example"],
          rows: [["1–7", "1", "5 cards = 5"], ["8–10", "2", "9 cards = 18"], ["11–13", "3", "12 cards = 36"], ["14–15", "4", "15 cards = 60"], ["16", "5", "16 cards = 80"]],
        },
      },
    ],
    variants: [
      { h: "3 players" },
      "Deal a 4th hand to a dummy player. Nobody looks at or plays those cards. If nobody holds the multicoloured 1, the player to the right of the dealer starts.",
    ],
    heckadeckNotes: [
      "Tell everyone which suits form each colour before dealing. A flush means five cards of the same **colour**, so a mix of its two suits counts.",
      "The original has larger \"gangs\" (five or more of a kind). This rules sheet only covers the four-of-a-kind Gang.",
    ],
  },
});
