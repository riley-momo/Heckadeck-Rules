HECKA.addGame({
  id: "nana",
  name: "Nana",
  players: { min: 2, max: 5 },
  tags: ["memory", "set collection", "trio"],
  status: "verified",
  source: "Nana condensed card-sized rules, in Reference Rules/.",
  summary: "Find three of a kind by asking players for their highest or lowest card or flipping cards on the table. A wrong guess ends your turn.",

  cards: {
    suits: 3,
    suitNote: "Suits don't matter. You need three copies of each number.",
    roles: [{ label: "Number cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "J"], desc: "Values 1–12: {A} = 1, {J} = 12." }],
    byPlayers: [
      { players: 2, ranks: "A–10", cards: 30, note: "Deal 10 each, grid of 10" },
      { players: 3, ranks: "A–11", cards: 33, note: "Deal 8 each, grid of 9" },
      { players: 4, ranks: "A–J", cards: 36, note: "Deal 7 each, grid of 8" },
      { players: 5, ranks: "A–J", cards: 36, note: "Deal 6 each, grid of 6" },
    ],
  },

  components: [],

  quickRef: [
    { h: "Each reveal, choose one" },
    { list: ["Ask any player (or yourself) for their **biggest** or **smallest** card.", "Flip any face-down card in the middle."] },
    "Keep going until you have **3 of a kind** (take them) or reveal a **mismatch** (put everything back).",
    { h: "Win by collecting" },
    "**3 sets**, or **2 sets that add or subtract to 7**, or **the set of 7s**.",
  ],

  rules: {
    overview: [
      "Collect sets of three matching numbers by revealing cards from players' hands and from a face-down grid. **Win immediately** with three sets, two sets whose numbers add or subtract to 7, or the set of 7s.",
    ],
    setup: [
      {
        steps: [
          "With 2 players remove the 11s and 12s. With 3 players remove the 12s.",
          "Shuffle and deal 10 / 8 / 7 / 6 cards to each player (2 / 3 / 4 / 5 players).",
          "Lay out 10 / 9 / 8 / 6 cards face down in a neat grid in the middle.",
          "Everyone sorts their hand into **numerical order**. Cards are only ever revealed from either end of a hand.",
          "Whoever last had something lucky happen goes first.",
        ],
      },
    ],
    gameplay: [
      "On your turn, keep revealing cards one at a time. Each reveal is one of:",
      {
        list: [
          "**Reveal from a hand:** choose any player (yourself included) and ask for their **biggest** or **smallest** card. They place it face up in front of them. You may ask the same player again. If they hold several of that number, they reveal only one.",
          "**Reveal from the table:** flip any face-down card in the grid.",
        ],
      },
      "Your turn ends when:",
      {
        list: [
          "**Success:** you've revealed **3 cards of the same number**. Take them as a set in front of you.",
          "**Failure:** you reveal a card that **doesn't match** the ones already revealed. Revealed hand cards go back to their owners and revealed grid cards are turned face down again.",
        ],
      },
      "Then the next player takes their turn.",
    ],
    end: [
      "You win immediately when you have:",
      { list: ["**3 sets**, or", "**2 sets** whose numbers **add or subtract to 7** (e.g. 3 + 4, or 9 − 2), or", "the **set of 7s**."] },
    ],
    scoring: ["There are no points. The first player to meet a win condition wins."],
    variants: [
      { h: "Christmas variant" },
      "Whenever a player completes a set of **2, 4, 6, 8 or 10**, everyone says \"Merry Christmas\" and passes their whole hand to the player on their left.",
    ],
    heckadeckNotes: ["Any 3 suits work. The suit doesn't matter, only the number."],
  },
});
