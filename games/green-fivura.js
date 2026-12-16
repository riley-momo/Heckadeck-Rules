HECKA.addGame({
  id: "green-fivura",
  name: "Fives",
  designers: ["Taiki Shinzawa"],
  players: { min: 3, max: 4 },
  time: "30–40 min",
  ages: "11+",
  tags: ["trick-taking", "trump"],
  status: "verified",
  source: "The Green Fivura rules sheet, in Reference Rules/.",
  summary: "Win tricks so that the cards you win them with add up close to 25 without going over. Any card can be played face down as a green 5.",

  cards: {
    suits: 4,
    suitNote: "Pick 4 suits and name them: one is **purple** (trump), one is **green**, and two are plain (orange and pink in the original).",
    roles: [{ label: "Number cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "J", "Q"], desc: "{A} = 1, {J} = 12, {Q} = 13." }],
    exceptions: [{ text: "**Green suit only:** take out its 5 and add its {0}. Green runs 0–4, 6–13.", delta: 0 }],
    byPlayers: [
      { players: 3, ranks: "A–9 (remove 10, 11, J, Q)", cards: 36, note: "12 cards each" },
      { players: 4, ranks: "A–Q", cards: 52, note: "13 cards each" },
    ],
  },

  components: [
    { name: "Score chips", type: "tokens", short: "Chips", note: "About 20. Each player starts with 4. Chips work better than paper because of the bonus pot. Pen & paper also works." },
  ],

  quickRef: [
    { h: "Green 5" },
    "Any card played **face down** is a green 5. Only one per trick.",
    { h: "Who wins the trick" },
    "The highest **purple** card. With no purple, the highest card of the suit led.",
    { h: "Your round total" },
    "Add up only the cards you **won tricks with**. Aim for 25 without going over.",
  ],

  rules: {
    overview: [
      "A trick-taking game where only the card you win each trick with counts. Over the round, try to get those winning cards to total as close to 25 as you can **without going over**. Play 4 rounds; the most points wins.",
    ],
    setup: [
      {
        steps: [
          "With 3 players, remove the 10, 11, {J} and {Q} of every suit. With 4 players, use all 52 cards.",
          "Shuffle and deal all the cards: 12 each with 3 players, 13 each with 4.",
          "Give each player 4 points (4 chips).",
          "The player holding the **green 0** leads the first trick.",
        ],
      },
    ],
    gameplay: [
      { h: "Playing a trick" },
      {
        list: [
          "The leader plays any card. Others play in clockwise order.",
          "If you have a card of the suit led, you must play one of them. Otherwise, play anything.",
        ],
      },
      { h: "The green 5" },
      "Any card may be played **face down**, and then it counts as a green 5. **Only one green 5 per trick.** Once one is down, everyone else plays face up. You can play one:",
      {
        list: [
          "When you **lead**. Others must then follow with green if they can.",
          "When **green was led**, even if you hold other green cards.",
          "When you **can't follow suit**.",
          "When you have **exactly one card** of the suit led. You must play that card, but you may play it face down as the green 5.",
        ],
      },
      { h: "Winning a trick" },
      {
        list: [
          "If any **purple** card was played, the highest purple wins.",
          "Otherwise, the highest card of the suit led wins. Off-suit cards can't win.",
          "The winner collects the trick, keeping each card face up or face down as it was played, with **their own winning card on top**. Then they lead the next trick.",
        ],
      },
      "Keep going until all cards are played (12 tricks with 3 players, 13 with 4).",
    ],
    end: [
      "After scoring a round, reshuffle (face-down side up) and deal again. The green 0's holder leads.",
      "After **4 rounds**, the highest score wins. Tiebreak: whoever was closest to 25 (without going over) in the last round. If that's tied too, share the win.",
    ],
    scoring: [
      "Each player adds up the ranks of **the cards they won tricks with** (the top card of each trick pile).",
      {
        table: {
          head: ["Result", "3 players", "4 players"],
          rows: [
            ["Closest to 25 (not over)", "+2", "+3"],
            ["2nd closest", "+1", "+2"],
            ["3rd closest", "—", "+1"],
            ["Exactly 25", "+1 extra", "+1 extra"],
            ["Over 25", "−1", "−1"],
          ],
        },
      },
      {
        list: [
          "Tied players count as the **lower** place and both get that place's points.",
          "**Bonus pot:** the closest player also takes the points paid by everyone who went over 25. If two or more tie for closest, nobody takes it and it carries to the next round.",
        ],
      },
      { note: "Tip from the rules: when you go over 25, move a chip to the middle straight away so nobody forgets the bonus." },
    ],
    variants: [],
    heckadeckNotes: [
      "Before dealing, say out loud which suit is **purple (trump)** and which is **green**.",
      "Heckadeck backs are all the same, so a face-down card can't give anything away. It works exactly like the original's green-5 backs.",
      "The green 0 marks the starting player each round.",
    ],
  },
});
