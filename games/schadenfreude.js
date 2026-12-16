HECKA.addGame({
  id: "schadenfreude",
  name: "Schadenfreude",
  designers: ["Yoshiharu Nakahara"],
  players: { min: 3, max: 5 },
  tags: ["trick-taking"],
  status: "verified",
  source: "Schadenfreude rulebook (Office Dog Games), in Reference Rules/.",
  summary: "The second-highest card wins the trick, duplicate values cancel out, and anyone who goes over 40 points falls off the castle.",

  cards: {
    suits: 4,
    roles: [
      { label: "Positive cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9"], desc: "Worth 1–9. {A} = 1." },
      { label: "Negative cards", ranks: ["J", "Q", "K"], desc: "{J} = −1, {Q} = −2, {K} = −3. They are the **lowest** cards in their suit." },
    ],
    extras: [{ qty: 2, label: "Jesters", desc: "The {0} and {10} from one other suit. They count as whatever suit was led." }],
    byPlayers: [
      { players: 3, cards: 38, note: "Remove {J} (−1), {Q} (−2) and 9 of each suit. 12 cards each, 2 set aside unseen." },
      { players: 4, cards: 50, note: "12 cards each, 2 set aside unseen." },
      { players: 5, cards: 50, note: "10 cards each." },
    ],
  },

  components: [{ name: "Pen & paper", type: "paper", note: "Replaces the score track. Scores can't go below 0." }],

  quickRef: [
    {
      list: [
        "The **second-highest** card of the lead suit wins the trick. If only one card is in the lead suit, it wins.",
        "The winner takes **their own card** plus any **off-suit** cards (never Jesters). Discard the rest.",
        "**Duplicates cancel:** a value you already have in your score area is discarded along with the match.",
        "Over **40** and you're out. The highest score of 40 or less wins.",
      ],
    },
    { h: "Card order, low to high" },
    "{K} (−3), {Q} (−2), {J} (−1), Jester {0}, {A}, 2 … 9, Jester {10}",
  ],

  rules: {
    overview: [
      "A trick-taking game where you want to score, but not too much. The **second-highest** card wins each trick. Cards you collect add to your score, duplicates cancel each other out, and anyone who goes **over 40** is eliminated. The highest score that's still 40 or under wins.",
    ],
    setup: [
      {
        steps: [
          "With 5 players, deal 10 cards each from all 50.",
          "With 4 players, deal 12 each from all 50 and set the 2 leftovers aside face down.",
          "With 3 players, first remove the −2, −1 and 9 of each suit. Deal 12 each and set the 2 leftovers aside face down.",
          "Everyone starts at 0 points.",
          "The player who most recently laughed at someone else's misfortune leads (or pick at random).",
        ],
      },
    ],
    gameplay: [
      { h: "Playing a trick" },
      {
        steps: [
          "The lead player plays any card.",
          "Clockwise, everyone else must follow suit if able. If not, play any card.",
          "When everyone has played, the **second-highest card of the lead suit** wins. If only 1 card of the lead suit was played, it wins.",
          "The winner leads the next trick. Repeat until hands are empty.",
        ],
      },
      { h: "Jesters (0 and 10)" },
      {
        list: [
          "Jesters always count as the **lead suit** and can be played on any trick, even if you could follow suit. You're never forced to play one.",
          "If a Jester is led, the next normal card played sets the lead suit.",
          "Example: red 4 led, then red 7, red 9 and the Jester 10. The 10 is highest, so the red 9 is second-highest and wins.",
        ],
      },
      { h: "Taking the trick" },
      "The winner takes **the card they played** plus any **non-Jester cards that didn't follow the lead suit**, and places them face up in their score area. Discard all other cards in the trick.",
      { h: "Duplicates cancel" },
      {
        list: [
          "If you take a card with the **same value** as one already in your score area, discard both.",
          "If 2 cards of the same value come in one trick, discard both. If 3 come in, discard 2 and keep 1.",
          "You can never have two cards of the same value in your score area.",
        ],
      },
    ],
    end: [
      { h: "End of a round" },
      "When hands are empty, everyone adds up the values in their score area and adds that to their total (negative totals subtract, but you can't go below 0).",
      { h: "Next round" },
      "If nobody is over 40, shuffle everything and deal again. The player with the **lowest** score leads. If players tie for lowest, skip them and the next-lowest leads. If everyone is tied, pick at random.",
      { h: "End of the game" },
      {
        list: [
          "When anyone goes **over 40**, the game ends. Players over 40 can't win.",
          "The highest score of **40 or less** wins.",
          "If players tie for highest, they're all eliminated and the next-highest wins. It's possible nobody wins!",
          "If **everyone** went over 40 in the same round, the highest score wins.",
        ],
      },
    ],
    scoring: [
      "Each round: add up the values in your score area and add that to your running total.",
      "Example: you hold a 3 and a 7 and win a trick with another 7. The two 7s cancel, leaving 3.",
    ],
    variants: [],
    heckadeckNotes: [
      "Read {J} {Q} {K} as −1, −2, −3. Note that they are **low**: {K} is the lowest card in the suit.",
      "The Jesters' real numbers (0 and 10) match their values in the original, which makes them easy to remember.",
    ],
  },
});
