HECKA.addGame({
  id: "woo",
  name: "Woo",
  designers: ["Bert Trobaugh", "Dan Vieu", "Taylor Reiner"],
  players: { counts: [2, 4] },
  time: "25 min",
  ages: "10+",
  tags: ["climbing", "shedding", "team", "partnership"],
  status: "verified",
  source: "Woo rulebook, in Reference Rules/.",
  summary: "A team climbing game where you start a meld and your partner has to finish it. First team to shed a hand twice wins.",

  cards: {
    suits: 6,
    suitNote: "Suits don't matter in Woo. You just need six copies of each number.",
    roles: [{ label: "Number cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9"], desc: "{A} = 1." }],
  },

  components: [],

  quickRef: [
    { h: "Melds" },
    {
      table: {
        head: ["Meld", "Cards"],
        rows: [
          ["**Set**", "2–3 of the same value"],
          ["**Run**", "2–4 consecutive values"],
          ["**Stairs**", "2 consecutive pairs (e.g. 7 7 8 8)"],
          ["**Love Bomb**", "4 of the same value: beats any other meld"],
        ],
      },
    },
    { h: "Flow" },
    "Lead plays a **partial meld** (1–3 cards). Partner **completes** it (adds 1–3) or **passes**. Next opponent **responds** with a higher partial meld of the same type and size, or **concedes**.",
  ],

  rules: {
    overview: [
      "Two teams of two. Melds are built **together**: one partner starts it and the other finishes it. When either player on a team empties their hand, that team scores 1 point. **First team to 2 points wins** (usually 2–3 rounds).",
    ],
    setup: [
      {
        steps: [
          "Split into 2 teams. Sit across from your partner.",
          "The player who most recently went on a date is the first lead player.",
          "Shuffle and deal 13 cards to each player.",
          "Turn the last 2 cards face up. The player left of the lead picks one of them for their team and decides which teammate takes it. The next player clockwise takes the other card for their team the same way.",
        ],
      },
    ],
    gameplay: [
      { h: "Valid melds" },
      {
        list: [
          "**Set:** 2–3 cards of the same value.",
          "**Run:** 2–4 cards in consecutive order.",
          "**Stairs:** 2 consecutive pairs.",
          "**Love Bomb:** 4 cards of the same value.",
        ],
      },
      { h: "Leading" },
      "The lead player plays a **partial meld**: 1–3 cards that *could* become a valid meld once more cards are added.",
      { h: "Partner: complete or pass" },
      {
        list: [
          "**Complete:** add 1–3 cards to make a valid meld of any type.",
          {
            text: "**Pass:** the turn ends at once. The partial meld goes back to that team's hands **one card at a time**, starting with the player who played it. Partners can't discuss who takes what.",
            sub: ["If the partial meld was a **single card** and the partner passes, that card is discarded for the round instead."],
          },
        ],
      },
      { h: "Opponent: respond or concede" },
      "Once a meld is completed, the opponent to the left of whoever started it either:",
      {
        list: [
          "**Responds:** plays a partial meld (1–3 cards) that can become a meld of the **same type and size** with **higher values**. Their partner must then complete or pass.",
          "**Concedes:** all played melds are discarded.",
        ],
      },
      "After any pass or concede, the player to the left of whoever passed or conceded becomes the new lead and starts a fresh partial meld of any type.",
      { h: "Love Bombs" },
      "A Love Bomb beats a valid meld of any type. Only a higher Love Bomb beats a Love Bomb.",
    ],
    end: [
      "The round ends as soon as one player has shed every card. Their team scores 1 point.",
      "If no team has 2 points yet, play another round. The player left of whoever went out leads.",
      "The first team to **2 points** wins.",
    ],
    scoring: ["1 point to the team of the player who goes out first. That's all the scoring there is."],
    variants: [
      { h: "2-player game" },
      "Same rules, with these changes:",
      {
        list: [
          "No teams.",
          "Deal 13 cards each. The rest form a draw pile. Deal 4 cards face up between you: this is **the Board**.",
          "The lead player plays a partial meld and completes it **themselves**, using at least 1 card from the Board. Refill the Board after each valid meld. Once the draw pile is empty, the Board doesn't refill.",
          "When you concede, you may take 1 card from the Board into your hand.",
          "If the lead player can't make any valid meld without the Board, they must play a single card. A single card can only be beaten by a higher single card or a Love Bomb.",
        ],
      },
    ],
    heckadeckNotes: ["Same 54 cards as Odin: 6 suits of A–9. Ignore the suits."],
  },
});
