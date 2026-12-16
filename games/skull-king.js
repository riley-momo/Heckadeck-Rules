HECKA.addGame({
  id: "skull-king",
  name: "Skull King",
  players: { min: 2, max: 6 },
  time: "30 min",
  ages: "8+",
  tags: ["trick-taking", "bidding", "trump"],
  status: "verified",
  source: "Grandpa Beck's Skull King basic rules, in Reference Rules/.",
  summary: "Bid exactly how many tricks you'll win over 10 rounds of growing hands, using pirates, escapes, the Tigress and the Skull King himself.",

  cards: {
    suits: 4,
    suitNote: "Pick one suit as the black **Jolly Roger** trump suit (Spades is a natural choice). The other three are the plain suits (green, yellow, purple).",
    roles: [{ label: "Number cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "J", "Q", "K"], desc: "Values 1–14: {A} = 1, {J} = 12, {Q} = 13, {K} = 14." }],
    extras: [
      { qty: 5, label: "Pirates", desc: "Five Beasts (any suits). Their suit is ignored." },
      { qty: 5, label: "Escapes", desc: "Five {0}s (any suits). Their suit is ignored." },
    ],
    specials: [
      { id: "darkness", qty: 1, role: "**Skull King**." },
      { id: "crone", qty: 1, role: "**Tigress**: play as a Pirate or an Escape (say which)." },
    ],
  },

  components: [{ name: "Pen & paper", type: "paper", note: "Score sheet for bids and points over 10 rounds." }],

  quickRef: [
    { h: "Card strength, high to low" },
    { steps: ["**Skull King**", "**Pirates** (and Tigress as Pirate). Among them, the first played wins.", "**Jolly Roger** (trump) suit", "Suit led", "Other suits (lose)", "**Escapes** (and Tigress as Escape)"] },
    { h: "Scoring" },
    {
      list: [
        "Bid 1+ and made it: **+20 per trick** (+ bonuses).",
        "Missed: **−10 per trick** off.",
        "Bid 0 and made it: **+10 × cards dealt**. Missed: **−10 × cards dealt**.",
      ],
    },
  ],

  rules: {
    overview: [
      "Over **10 rounds**, predict exactly how many tricks you'll win. Round 1 deals 1 card each, round 2 deals 2, up to 10. Correct bids score and wrong bids lose points. The highest score after round 10 wins.",
    ],
    setup: [
      {
        steps: [
          "Choose the Jolly Roger suit and shuffle all the cards together (4 suits A–K, 5 Pirates, 5 Escapes, Skull King, Tigress: 68 cards).",
          "Pick an honest scorekeeper with a sheet for bids and points.",
          "Round 1: deal 1 card to each player.",
        ],
      },
    ],
    gameplay: [
      { h: "Bidding" },
      "Everyone looks at their hand. Then all players pound the table three times chanting \"Yo, Ho, Ho!\" and on the third pound show their bid on their fingers (say bids above 5 out loud). The scorekeeper writes the bids down.",
      { h: "Tricks" },
      "The player left of the dealer leads.",
      {
        list: [
          "**Number card led:** everyone must follow that suit if they can, but may always play a special card instead. If you can't follow, play anything.",
          "**Pirate led** (or Skull King, or Tigress as Pirate): there's no suit to follow. Play anything.",
          "**Escape led:** the next player's card sets the suit. If all cards are Escapes, the first one wins.",
        ],
      },
      { h: "Who wins" },
      {
        list: [
          "The **Skull King** beats everything.",
          "Otherwise, **Pirates** beat all number cards. If there are several, the first Pirate played wins.",
          "Otherwise, the highest **Jolly Roger** card wins. It can only be played if you can't follow suit, or if it was led.",
          "Otherwise, the highest card of the **suit led** wins. Other suits always lose.",
          "**Escapes** always lose, unless every card is an Escape.",
          "**Tigress:** announce when you play her whether she's a Pirate or an Escape.",
        ],
      },
      "The winner takes the trick and leads next. After all tricks, score the round. The deal passes left and each round deals one more card.",
    ],
    end: ["After **round 10** (10 cards each), the highest total wins."],
    scoring: [
      {
        table: {
          head: ["Bid", "Result", "Points"],
          rows: [
            ["1 or more", "Exactly right", "**+20 per trick won**"],
            ["1 or more", "Wrong", "**−10 per trick** over or under"],
            ["0", "Won no tricks", "**+10 × cards dealt** this round"],
            ["0", "Won any tricks", "**−10 × cards dealt** this round"],
          ],
        },
      },
      { h: "Bonuses (only if your bid was right)" },
      {
        list: [
          "Capturing a plain-suit 14 ({K}): **+10** each.",
          "Capturing the Jolly Roger 14: **+20**.",
          "Capturing Pirates **with the Skull King**: **+30 per Pirate** played before him in that trick.",
        ],
      },
      "Examples: bid 3, won 3 → +60. Bid 3, won 2 → −10. Bid 0 in round 7, won none → +70.",
    ],
    variants: [
      "These are the **basic** rules. The Legendary Expansion cards aren't covered here.",
    ],
    heckadeckNotes: [
      "The 0s (Escapes) and Beasts (Pirates) are ranks the number suits don't use, so they can come from any suits. Just ignore their suit symbol.",
      "No bid cards are needed. Show bids on your fingers and write them down.",
    ],
  },
});
