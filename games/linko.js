HECKA.addGame({
  id: "linko",
  name: "Linko (Abluxxen)",
  designers: ["Wolfgang Kramer", "Michael Kiesling"],
  year: 2014,
  players: { min: 2, max: 5 },
  ages: "10+",
  tags: ["shedding", "take that", "abluxxen"],
  status: "verified",
  source: "Linko English rules (Ravensburger), in Reference Rules/.",
  summary: "Lay down sets of cards and snatch other players' sets by beating them with the same number of higher cards. Laid-down cards score, cards in hand cost.",

  cards: {
    suits: 8,
    suitNote: "All 8 suits. Suits don't matter, only numbers.",
    roles: [{ label: "Number cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "J", "Q"], desc: "Values 1–13: {A} = 1, {J} = 12, {Q} = 13." }],
    specials: [
      { id: "joker", qty: 4, role: "**Jokers** (X)." },
      { id: "omnihedron", qty: 1, role: "The **5th Joker**." },
    ],
  },

  components: [{ name: "Turn marker", type: "other", optional: true, note: "Replaces the optional Linko card. Any spare card (e.g. a {K}) passed left after each turn." }],

  quickRef: [
    { h: "Snatching" },
    "After playing, compare your cards with each other player's **top** stack, clockwise. If you played the **same number of cards** with a **higher number**, you must snatch them:",
    {
      list: [
        "**You take them** into your hand, and the robbed player draws that many cards, **or**",
        "You don't, and the **robbed player** either takes them back into hand or discards them and draws that many.",
      ],
    },
    { h: "Scoring" },
    "+1 per card in your stacks, −1 per card in hand.",
  ],

  rules: {
    overview: [
      "Try to lay down as many cards as possible in front of you. Each laid card is +1 point and each card left in hand is −1. The catch: others can **snatch** your top cards by beating them, and you can snatch theirs.",
    ],
    setup: [
      {
        steps: [
          "Give the turn marker to the youngest player.",
          "Shuffle and deal 13 cards to each player.",
          "The rest form the draw pile. Leave room on its left for a discard pile, and lay its top 6 cards face up in a row on its right.",
        ],
      },
    ],
    gameplay: [
      "The youngest player starts. Play goes clockwise.",
      { h: "1. Play cards" },
      "Lay down **one card**, or **several cards of the same number**, face up in front of you. If you already have cards there, overlap the new ones on top. They don't need to match what's underneath.",
      { h: "Jokers" },
      "A Joker played with number cards takes their number. Played alone, it's **higher than 13**.",
      { h: "2. Snatch" },
      "Compare your play with the **top** cards of each other player's stack, once each, going clockwise from your left. If you played **the same number of cards** and your number is **higher**, their top cards are snatched. This is not optional.",
      {
        list: [
          "**Do you want them?** If yes, add them to your hand. The robbed player must draw the same number of cards.",
          "**If not,** the robbed player chooses: take them back into hand, **or** discard them and draw that many.",
          "Whenever someone draws, each card can come from the face-up row or the draw pile. Refill the row to 6 only after all drawing is done.",
        ],
      },
      "You can snatch from several players in one turn, but each player only once. Then your turn ends.",
      { h: "Remember" },
      {
        list: [
          "Snatching works with single cards too, from the second player's first turn onward.",
          "Only the active player snatches, and only the **top** cards of a stack.",
          "Snatched cards never stay in the stack. They go to a hand or the discard pile.",
        ],
      },
    ],
    end: [
      "The game ends **as soon as** either:",
      {
        list: [
          "a player has **no cards left** in hand (no more snatching after that last play), or",
          "the face-up row and the draw pile are **both used up**, even in the middle of a turn.",
        ],
      },
    ],
    scoring: [
      { list: ["**+1** per card in your stacks.", "**−1** per card in your hand."] },
      "Card numbers don't matter. Most points wins; ties share the win.",
      "For several games, keep a running total and rotate the start player.",
    ],
    variants: [],
    heckadeckNotes: ["This is a perfect fit: the original's 8 sets of 1–13 are exactly 8 Heckadeck suits of A–Q."],
  },
});
