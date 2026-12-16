HECKA.addGame({
  id: "coloretto",
  name: "Coloretto",
  designers: ["Michael Schacht"],
  year: 2003,
  players: { min: 2, max: 5 },
  tags: ["set collection", "push your luck"],
  status: "verified",
  source: "Coloretto rulebook (Abacusspiele), in Reference Rules/. The 2-player row capacities (1, 2, 3) are printed on the original row cards, not in the rules text.",
  summary: "Add cards to rows or take a row for yourself. Only your best three colours score points; every other colour costs you.",

  cards: {
    suits: 7,
    suitNote: "Each suit is one colour. Only the suit matters, so the number on the card is ignored.",
    roles: [{ label: "Colour cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9"], desc: "9 per colour. The number doesn't matter." }],
    extras: [{ qty: 10, label: "+2 cards", desc: "The {4}–{10}, {11}, {J}, {Q} of the eighth suit. Each is worth +2 at the end." }],
    specials: [
      { id: "joker", qty: 3, role: "**Jokers**: assign each to a colour at the end." },
      { id: "darkness", qty: 1, role: "**Last round card**." },
      { id: "arrow", qty: 5, role: "**Row cards** (3–5 players: one per player)." },
    ],
    byPlayers: [
      { players: 2, suits: 5, cards: 62, note: "Remove 2 colours. Row cards: the eighth suit's {A}, {2}, {3} (capacity 1, 2, 3) instead of Arrows" },
      { players: 3, suits: 6, cards: 71, note: "Remove 1 colour. 3 Arrows as rows" },
      { players: 4, suits: 7, cards: 81, note: "4 Arrows as rows" },
      { players: 5, suits: 7, cards: 82, note: "5 Arrows as rows" },
    ],
  },

  components: [{ name: "Pen & paper", type: "paper", optional: true, note: "Handy for final scoring." }],

  quickRef: [
    { h: "On your turn, either" },
    { list: ["**Draw & place:** flip the top card and put it next to a row with fewer than 3 cards.", "**Take a row:** take a row card with at least 1 card next to it. You're out for the rest of this round."] },
    { h: "Scoring (cards in a colour → points)" },
    {
      table: {
        head: ["Cards", "1", "2", "3", "4", "5", "6+"],
        rows: [["Standard", "1", "3", "6", "10", "15", "21"], ["Alternative", "1", "4", "8", "7", "6", "5"]],
      },
    },
    "Your **3 best colours** score plus, all others score **minus**. Each +2 card: +2.",
  ],

  rules: {
    overview: [
      "Players collect coloured cards by taking rows from the middle. The more cards of a colour you have, the more it scores, but at the end only **three** of your colours score positive points and all the others count **against** you. Most points wins.",
    ],
    setup: [
      { h: "3–5 players" },
      {
        steps: [
          "Choose which scoring table to use (standard recommended for a first game).",
          "Put one row card (Arrow) per player in the middle.",
          "With 3 players, remove one colour completely.",
          "Set the last-round card (Darkness) aside.",
          "Each player takes **one card of a different colour** and places it face up in front of them.",
          "Shuffle the rest (colours, Jokers, +2s). Deal 15 cards face down into a pile, put the last-round card on top, then put the rest of the deck on top of that.",
          "Choose a start player randomly.",
        ],
      },
    ],
    gameplay: [
      "On your turn, do **one** of these:",
      { h: "A. Draw and place a card" },
      "Draw the top card and place it face up next to any row card. Each row holds **at most 3 cards**. If every row is full, you can't choose this action.",
      { h: "B. Take a row" },
      "Take any row card that has at least one card next to it, along with those cards. Sort them by colour in front of you. Set any Joker aside; you'll choose its colour at the end. You take no more turns this round (keep the row card in front of you as a reminder).",
      { note: "If everyone else has taken a row, the last player may keep drawing and placing as long as they want and can, then must take a row." },
      { h: "End of a round" },
      "When everyone has taken a row, put the row cards back in the middle. The player who took the last row starts the next round.",
    ],
    end: [
      "When the **last-round card** is drawn, set it aside (the player draws another card). Finish that round, and then the game ends.",
    ],
    scoring: [
      {
        steps: [
          "Assign each of your Jokers to a colour (they can differ).",
          "Count your cards in each colour. More than 6 scores no extra.",
          "Choose **3 colours** to score **plus** points on the table. All your other colours score **minus** points.",
          "Add **+2** for each +2 card.",
        ],
      },
      "Example (standard table): 1 Joker, 1 +2 card, 6 green, 4 yellow, 3 red, 2 blue. Green is already at the 6-card maximum, so the Joker goes to yellow. Score: green 21 + yellow (5) 15 + red 6 − blue 3 + 2 = **41**.",
      "Most points wins.",
    ],
    variants: [
      { h: "2 players" },
      {
        list: [
          "Remove 2 colours before starting.",
          "Each player starts with **two** cards of different colours.",
          "Use 3 special row cards that hold **1, 2 and 3** cards (use the eighth suit's {A}, {2}, {3} to show the capacity).",
          "When both players have taken a row, the third row is removed from the game.",
        ],
      },
    ],
    heckadeckNotes: [
      "Any 7 suits work as the colours. Use the eighth suit for the +2 cards (and the 2-player row cards).",
      "The Darkness card makes a fitting last-round marker.",
    ],
  },
});
