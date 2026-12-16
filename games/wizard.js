HECKA.addGame({
  id: "wizard",
  name: "Wizard",
  bgg: 1465,
  designers: ["Ken Fisher"],
  year: 1984,
  players: { min: 3, max: 6 },
  ages: "10+",
  tags: ["trick-taking", "bidding", "trump"],
  status: "verified",
  source: "Wizard rules sheet, in Reference Rules/.",
  summary: "Predict exactly how many tricks you'll win each round. One card in round one, two in round two, and so on until the whole deck is dealt.",

  cards: {
    suits: 4,
    roles: [
      { label: "Number cards", ranks: ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"], desc: "2 is low and **{A} is high** (as 1–13 in the original: 2 lowest, Ace highest)." },
      { label: "Jesters", ranks: ["0"], desc: "The four 0s. Always lose (lowest of all). Not part of their suit." },
      { label: "Wizards", ranks: ["B"], desc: "The four Beasts. Always win (highest of all). Not part of their suit." },
    ],
  },

  components: [
    { name: "Pen & paper", type: "paper", note: "For recording bids and scores every round." },
    { name: "Coins or chips", type: "tokens", optional: true, note: "Handy for showing each player's bid." },
  ],

  quickRef: [
    { h: "Who wins the trick" },
    { steps: ["The **first Wizard** played.", "Otherwise, the **highest trump**.", "Otherwise, the **highest card of the suit led**."] },
    "Wizards and Jesters can be played at any time, even when you could follow suit.",
    { h: "Scoring" },
    "Bid exactly right: **20 + 10 per trick**. Wrong: **−10 per trick** you were over or under.",
  ],

  rules: {
    overview: [
      "Each round, predict how many tricks you will win. Hitting your prediction exactly scores points; missing it loses points. The highest total after the last round wins.",
    ],
    setup: [
      {
        steps: [
          "Deal everyone one card. The highest card deals first.",
          "Have pen and paper ready for bids and scores.",
        ],
      },
    ],
    gameplay: [
      { h: "The deal" },
      {
        list: [
          "Round 1 deals **1 card** each, round 2 deals **2 cards**, and so on.",
          "The dealer shuffles all 60 cards each round. The deal passes left after each round.",
          {
            text: "After dealing, turn the next card face up to set **trump**:",
            sub: [
              "A number card: its suit is trump.",
              "A Jester: no trump this round.",
              "A Wizard: the dealer picks the trump suit.",
              "In the last round every card is dealt, so there is no trump.",
            ],
          },
        ],
      },
      { h: "Bidding" },
      "Starting left of the dealer, each player says how many tricks they will win. Write the bids down. The bids don't have to add up to the number of tricks.",
      { h: "Playing tricks" },
      {
        list: [
          "The player left of the dealer leads any card. Go clockwise.",
          "You must follow the suit led if you can. If you can't, play anything, including trump.",
          "**Wizards and Jesters can be played at any time**, even if you could follow suit.",
          "The trick goes to the first Wizard played. With no Wizard, the highest trump wins. With no trump, the highest card of the suit led wins.",
          "The winner leads the next trick.",
        ],
      },
      { h: "Leading a Wizard or Jester" },
      {
        list: [
          "**Wizard led:** it wins the trick. Everyone else may play anything.",
          "**Jester led:** the next card played sets the suit to follow. Jesters always lose, unless *only* Jesters are played, in which case the first one wins.",
        ],
      },
      "Keep the tricks you've won in view so everyone can see how players are doing against their bids.",
    ],
    end: [
      "Keep playing rounds until the round where the entire deck is dealt out. That's the last round.",
      {
        table: {
          head: ["Players", "Rounds"],
          rows: [["3", "20"], ["4", "15"], ["5", "12"], ["6", "10"]],
        },
      },
      "The highest total score wins.",
    ],
    scoring: [
      {
        list: [
          "**Exactly right:** 20 points + 10 per trick won.",
          "**Wrong:** −10 points for each trick you were over or under.",
        ],
      },
      {
        table: {
          head: ["Bid", "Won", "Score"],
          rows: [["0", "0", "**+20**"], ["1", "1", "**+30**"], ["2", "1", "**−10**"], ["0", "1", "**−10**"]],
        },
      },
    ],
    variants: [
      {
        list: [
          "**Hidden bids:** everyone reveals their bid at the same time.",
          "**Secret bids:** everyone writes their bid down. Reveal them after the round is played.",
          "**No even bids:** if the last bidder is in the lead outright, they may not bid a number that makes the total bids equal the tricks available. This guarantees someone misses.",
        ],
      },
    ],
    heckadeckNotes: [
      "The 0s and Beasts are only Jesters and Wizards here. Their suit symbol doesn't matter, so ignore it.",
      "Remember that **Aces are high** in this game.",
      "Alternative: use the 4 Jokers as Wizards and 4 Arrows as Jesters, and leave the 0s and Beasts out.",
    ],
  },
});
