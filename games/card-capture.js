HECKA.addGame({
  id: "card-capture",
  name: "Card Capture",
  bgg: null,
  designers: ["Lucas Gentry"],
  year: null,
  players: { min: 1, max: 1 },
  tags: ["solo", "solitaire", "deck building"],
  status: "verified",
  source: "Card Capture rules, in Reference Rules/.",
  summary: "A solo deck-builder. Start with a deck of tiny cards, capture enemy number cards with same-suit cards to grow your deck, and capture every Ace and face card without ever letting one fall into the enemy's hands.",

  cards: {
    suits: 4,
    roles: [
      { label: "Your starting deck", ranks: ["2", "3", "4"], desc: "Your Personal Draw Deck, with the Jokers." },
      { label: "Enemy number cards", ranks: ["5", "6", "7", "8", "9", "10"], desc: "Value = the number. Capture them to add them to your deck." },
      { label: "Enemy combatants", ranks: ["J", "Q", "K", "A"], desc: "{J} 11, {Q} 12, {K} 13, {A} 14. Capture all of them to win; lose if any reaches the Enemy Capture Pile." },
    ],
    specials: [{ id: "joker", qty: 2, role: "In your starting deck. Copies any one other card in your hand." }],
  },

  components: [],

  quickRef: [
    { h: "Round" },
    {
      steps: [
        "**Enemy:** slide row cards right to fill gaps, then refill from the Enemy Draw Deck.",
        "**Discard** any number of cards from your hand.",
        "**Draw** back up to 4.",
        "**Capture phase:** do one of the three options below.",
      ],
    },
    {
      table: {
        head: ["Option", "What happens"],
        rows: [
          ["Capture", "Spend same-suit cards worth ≥ an enemy card's value. Spent and captured cards go to your discard pile."],
          ["Be captured", "Position 1's card and one card from your hand go to the Enemy Capture Pile."],
          ["Sacrifice", "Two cards from your hand go to the Enemy Capture Pile; send one row card to the bottom of the Enemy Draw Deck."],
        ],
      },
    },
    { note: "Any {A}, {J}, {Q} or {K} in the Enemy Capture Pile = instant loss." },
  ],

  rules: {
    overview: [
      "The enemy has the high cards; you start with the 2s, 3s and 4s. Use the enemy's own weapons against them: capture their number cards to strengthen your deck, then capture their Aces and face cards (the **combatants**). Win when every enemy card is captured and no combatant has ever been lost to the enemy.",
    ],
    setup: [
      {
        steps: [
          "Shuffle the 2s, 3s, 4s and both Jokers together. Set them aside face down as your **Personal Draw Deck**.",
          "Shuffle the rest into the **Enemy Draw Deck** and put it face down on the left of your play area.",
          "To its right, lay out the **Enemy Row**: four spaces, Position 4, 3, 2, 1 from left to right. Leave room for the **Enemy Capture Pile** to the right of Position 1.",
          "Draw 4 enemy cards and place them face up in Positions 1, 2, 3 and 4, in that order.",
          "Put any {J}, {Q}, {K} or {A} among them on the bottom of the Enemy Draw Deck. The gaps are filled in the first Enemy phase.",
        ],
      },
    ],
    gameplay: [
      "Each round has four phases, in order.",
      { h: "1. Enemy phase" },
      "Slide the row's cards **right** (toward Position 1) to close any gaps, then fill the empty positions with cards from the Enemy Draw Deck. Once the Enemy Draw Deck is empty, skip this phase.",
      { h: "2. Discard phase" },
      "Discard any number of cards from your hand onto your discard pile, next to your Personal Draw Deck. You may never look through your discard pile.",
      { h: "3. Draw phase" },
      "Draw from your Personal Draw Deck until you hold 4 cards. If it runs out, shuffle your discard pile into a new Personal Draw Deck and keep drawing.",
      { h: "4. Capture phase" },
      "Do **one** of the following.",
      { h: "Capture an enemy card" },
      {
        list: [
          "Spend (discard) cards from your hand of the **same suit** as one enemy card in the row, with a total value **equal to or higher** than its value.",
          "The spent cards and the captured card all go to **your** discard pile, so captured cards join your deck.",
          "A **Joker** acts as a copy of any one other card in your hand.",
          { text: "Example: with a 3♣ and a Joker, the Joker becomes another 3♣ for 6 clubs, enough to capture a 5♣." },
        ],
      },
      { h: "Let the enemy capture" },
      "Put the card in **Position 1** and one card of your choice from your hand into the Enemy Capture Pile. Handy for thinning out weak cards, but if Position 1 is a combatant you lose.",
      { h: "Sacrifice" },
      "Put **two** cards from your hand into the Enemy Capture Pile, then choose any card in the Enemy Row and put it on the bottom of the Enemy Draw Deck. You can't sacrifice an {A}, {J}, {Q} or {K}.",
      { note: "You may never look through the Enemy Capture Pile. After the Capture phase there will always be a gap in the Enemy Row, filled in the next Enemy phase." },
    ],
    end: [
      {
        list: [
          "**Lose** immediately if any {A}, {J}, {Q} or {K} ends up in the Enemy Capture Pile, or if you're stuck with no legal way to avoid that.",
          "**Win** if, at the end of a Capture phase, the Enemy Draw Deck and all four positions are empty and no combatant was lost.",
        ],
      },
      "Otherwise, start a new round with the Enemy phase.",
    ],
    scoring: ["No points: you win or lose."],
    variants: ["The rules have no variants."],
    heckadeckNotes: [
      "Played with a standard 54-card deck, so this is a straight fit: four suits {2}–{A} plus 2 Jokers.",
      "Ace is **high** here ({A} = 14). The game keeps its own values ({J} 11, {Q} 12, {K} 13), so the Heckadeck's {11} isn't used. Leave the {0}, {11} and Beast in the box.",
    ],
  },
});
