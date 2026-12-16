HECKA.addGame({
  id: "hats",
  name: "Hats",
  bgg: null,
  designers: ["Gabriele Bubola"],
  year: 2019,
  players: { min: 2, max: 4 },
  tags: ["set collection", "tableau", "team play"],
  status: "verified",
  source: "Hats teaching aid, in Reference Rules/, checked against the publisher's rulebook (ThunderGryph Games, 2019) for the deck and setup. Card values are read off the rulebook's pictures (see notes).",
  summary: "Swap hats with the six-space tea table to set what each hat type is worth, while collecting the types you're betting on. After eight turns, your last card names your favourite hat for a bonus.",

  cards: {
    suits: 7,
    suitNote: "Each suit is one hat type (colour).",
    roles: [
      { label: "Hat cards", ranks: ["A", "2", "3", "4", "5", "6"], desc: "Value 1–6 ({A} = 1). The value matters when exchanging and for the favourite hat score." },
    ],
    byPlayers: [
      { players: 2, suits: 5, cards: 30, note: "Remove two whole suits. Use 5 table spaces." },
      { players: "3–4", suits: 7, cards: 42, note: "All 6 table spaces." },
    ],
    note: "The rulebook lists 42 hat cards in 7 types; the six values per type are taken from the card pictures.",
  },

  components: [
    { name: "Tea table", qty: 1, type: "board", short: "Table spaces", note: "Six spaces in a row numbered 1–6. A spare suit's {A}–{6} laid in a row makes a good stand-in." },
    { name: "Cookie token", qty: 1, type: "tokens", short: "Token", note: "Any marker. Worth 5 points to whoever holds it at the end." },
    { name: "Pen and paper", qty: 1, type: "paper", short: "Paper", note: "For scoring." },
  ],

  quickRef: [
    { h: "Your turn: do one" },
    {
      list: [
        "**Exchange:** swap a hand card with a tea-table card of the **same type**, or with one whose number is **lower** than yours. Put the taken card face up in your collection.",
        "**Black hat:** put a hand card face down in your collection (1 point).",
        "**Any time, optional:** discard 1 card and draw 1. (4 players: secretly swap 1 card with your partner instead.)",
      ],
    },
    { h: "Scoring" },
    {
      table: {
        head: ["Category", "Points"],
        rows: [
          ["Hat collection", "Each hat scores its type's table position (1–6); black hats 1; no matching type on the table 0"],
          ["Favourite hat", "Sum of your collected hats of your final card's type, minus the final card's value"],
          ["Last cookie", "5 points for the most different types (black hats count as a type)"],
        ],
      },
    },
  ],

  rules: {
    overview: [
      "It's tea time at the Mad Hatter's. Each turn you swap a card from your hand with one on the tea table, a row of six numbered spaces. Whatever type sits in a space is worth that space's number at the end, so each swap changes the value of the hats everyone has collected. After eight turns your last card becomes your favourite hat for a bonus. Highest score wins.",
    ],
    setup: [
      {
        steps: [
          "Put the tea table (spaces 1–6) where everyone can reach it, and the cookie by the score sheet.",
          "Shuffle the hat cards into a face-down draw deck. **2 players:** first remove all cards of two types.",
          "Fill each table space with a card from the deck, face up. **2 players:** fill only spaces 1–5.",
          "The player who most recently ate a cookie goes first and deals **9 cards** to each player. Keep your hand secret.",
        ],
      },
    ],
    gameplay: [
      "On your turn, do **one** of these two actions.",
      { h: "1. Exchange hats" },
      "Play a card from your hand face up onto a table space, and take the card that was there. You may do this only if:",
      {
        list: [
          "both cards are the **same type**, **or**",
          "your card's number is **higher** than the number of the card you take.",
        ],
      },
      "Put the card you took face up in front of you, in your **collection**. Cards are only ever exchanged with the table, never between players.",
      { h: "2. Make a black hat" },
      "Put a card from your hand face down in your collection. It's a **black hat**, worth 1 point at the end.",
      { h: "Optional action" },
      "Once at any time during your turn you may discard a card face down and draw a replacement. If the deck runs out, shuffle the discards into a new deck.",
      { h: "The cookie" },
      "During play, pass the cookie to whoever has the most **different types** in their collection (black hats count as one type). For ties, see Scoring.",
    ],
    end: [
      "The game ends when everyone has played **8** cards, leaving one card in each hand.",
      {
        steps: [
          "Everyone reveals their last card: its type is their **favourite hat**.",
          "If two or more cards of the same type are on the table, keep only the one in the **lowest-numbered** space face up. Turn the others of that type face down.",
        ],
      },
    ],
    scoring: [
      { h: "Hat collection" },
      "Each hat in your collection scores the number of the table space showing its type. For example, with a red hat face up in space 3, every red hat you collected is worth 3. Black hats are worth 1 each. Hats of a type with no face-up card on the table score 0.",
      { h: "Favourite hat" },
      "Add up the **numbers** on the hats in your collection that match your favourite hat's type, then **subtract** the number on your favourite hat card itself. The favourite card isn't part of your collection. This score can be negative.",
      { note: "Tip from the teaching aid: aim to keep a **low** card for last, since its value is subtracted." },
      { h: "Last cookie" },
      "The cookie is worth **5**. If players tie for most types, it goes to whoever has the **lowest-numbered** hat in their collection; if still tied, compare the second-lowest, and so on.",
      { h: "Winner" },
      "Highest total wins. Ties go to the player with more black hats, then to the cookie holder.",
    ],
    variants: [
      { h: "4 players: teams" },
      {
        list: [
          "Play in two teams of two, with partners sitting opposite each other.",
          "Instead of the discard-and-draw option, once during your turn you may swap one card face down with your partner. You may talk about it, but not name a card's type, colour or number.",
          "Score each player as normal and add the partners' scores together.",
        ],
      },
    ],
    heckadeckNotes: [
      "Each Heckadeck suit is one hat type, and {A}–{6} are the values 1–6. Seven suits × 6 = the original 42 cards; the 2-player game removes two suits.",
      "The rulebook's text never lists the card values. The pictures show each type numbered 1–6, which matches 7 types × 6 cards, but check against a real copy if you can.",
      "The eighth suit's {A}–{6} make a handy tea table: lay them in a row to number the six spaces.",
    ],
  },
});
