HECKA.addGame({
  id: "odin",
  name: "Odin",
  designers: ["Gary Kim", "Hope S. Hwang", "Yohan Goh"],
  players: { min: 2, max: 6 },
  time: "15 min",
  ages: "7+",
  tags: ["climbing", "shedding"],
  status: "verified",
  source: "Odin rulebook (English section), in Reference Rules/.",
  summary: "Beat the cards in the middle with a bigger number made from your cards, then take one of them back. Empty your hand to end the hand. Fewest points wins.",

  cards: {
    suits: 6,
    suitNote: "The original has six colours numbered 1–9.",
    roles: [{ label: "Number cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9"], desc: "{A} counts as 1." }],
  },

  components: [{ name: "Pen & paper", type: "paper", note: "For tracking points across hands." }],

  quickRef: [
    { h: "On your turn" },
    {
      list: [
        "**Play** the same number of cards as are in the middle, or one more. They must be all one colour or all one number, and worth more. Then take 1 of the cards you beat into your hand and discard the rest.",
        "**Or pass.** You can still play on your next turn.",
      ],
    },
    { h: "Value of a play" },
    "Arrange the cards as digits from highest to lowest: 2 + 8 → **82**; 9 + 4 + 2 → **942**.",
  ],

  rules: {
    overview: [
      "Be the first to get rid of all your cards. Cards still in your hand at the end of a hand are penalty points. When someone reaches the target score (15 for a first game), the **fewest points** wins.",
      "The game is played over several **hands**. Each hand is made up of **rounds** of beating the cards in the middle.",
    ],
    setup: [
      {
        steps: [
          "Shuffle all 54 cards.",
          "Deal 9 cards to each player as their hand. Keep it hidden.",
          "Choose a first player at random. Play goes clockwise.",
        ],
      },
    ],
    gameplay: [
      { h: "Starting a round" },
      "The first player of a round places **1 card** face up in the middle.",
      { h: "Each turn after that, either:" },
      { h: "1. Play 1 or more cards" },
      {
        list: [
          "Play **the same number of cards** as are in the middle, **or exactly one more**. If the middle holds 2 cards you may play 2 or 3, never 1 or 4.",
          "Several cards must share **the same colour or the same number**.",
          "Their value must be **higher** than the value in the middle. Value = the cards read as one number, digits from highest to lowest. A 2 and 8 make **82**, not 28.",
          {
            text: "Then you must **take exactly 1 card** from the cards you just beat (not one you just played) into your hand:",
            sub: ["If there was only 1 card, take it.", "If there was a set, choose 1 and discard the rest."],
          },
        ],
      },
      { h: "2. Pass" },
      "Play nothing. Passing doesn't stop you playing on a later turn.",
      { h: "End of a round" },
      "When everyone except one player has passed, the round ends. Discard the cards in the middle. The player who played last starts the next round.",
    ],
    end: [
      { h: "End of a hand" },
      "A hand ends in one of two ways:",
      {
        list: [
          "When you **start a round** and every card in your hand shares one colour or one number, you may play them all at once. The hand ends. (Otherwise, start the round with 1 card as normal.)",
          "When you play cards and your hand is **empty**, don't take a card from the middle. The hand ends.",
        ],
      },
      "For the next hand, shuffle all the cards and deal 9 each again. The player to the left of the previous hand's first player starts.",
      { h: "End of the game" },
      "When a player reaches **15 points or more**, the game ends. The player with the fewest points wins. Tied players share the win.",
    ],
    scoring: [
      "At the end of each hand, every player scores **1 point per card** left in their hand. Keep a running total.",
    ],
    variants: [
      {
        list: [
          "**Longer game:** play to 20 points.",
          "**Shorter game:** play to 10 points.",
          "**Very short game:** play a single hand.",
        ],
      },
    ],
    heckadeckNotes: [
      "Any six suits work. Only colour (suit) and number matter.",
      "Use Aces as 1s. Remove 0, 10, 11 and the face cards.",
    ],
  },
});
