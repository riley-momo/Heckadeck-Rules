HECKA.addGame({
  id: "pinatas",
  name: "Piñatas",
  designers: ["Reiner Knizia"],
  year: 2025,
  players: { min: 2, max: 5 },
  time: "30 min",
  ages: "8+",
  tags: ["trick-taking", "trump"],
  status: "verified",
  source: "Piñatas rulebook, in Reference Rules/.",
  summary: "Win your set number of tricks and go out, scoring the tricks everyone else has won. Stay in as long as you dare, but don't be the last one left.",

  cards: {
    suits: 5,
    roles: [
      { label: "Number cards", ranks: ["A", "2", "3", "4", "6", "8", "9", "10", "11", "J", "Q", "K", "B"], desc: "Face value. {J} = 12, {Q} = 13, {K} = 14, Beast = 15." },
      { label: "Zero", ranks: ["0"], desc: "Beats the **top card of its suit** if both are in the same trick." },
      { label: "Splitters", ranks: ["5", "7"], desc: "Win a trick with one and you split the trick into 2 piles (counts as 2 tricks)." },
    ],
    byPlayers: [
      { players: 2, ranks: "0–10", cards: 55, note: "13 cards each. Top card: 10" },
      { players: 3, ranks: "0–10", cards: 55, note: "13 cards each. Top card: 10" },
      { players: 4, ranks: "0–J (12)", cards: 65, note: "13 cards each. Top card: J" },
      { players: 5, ranks: "All 16", cards: 80, note: "14 cards each. Top card: Beast" },
    ],
  },

  components: [
    { name: "Pen & paper", type: "paper", note: "Replaces the point tokens. First to 25 wins." },
    { name: "Trump marker", type: "other", optional: true, note: "With 2–4 players, a removed card of the trump suit works. With 5, just remember it or write it down." },
  ],

  quickRef: [
    {
      table: {
        head: ["Players", "Cards", "Hand", "Tricks to go out"],
        rows: [["2", "0–10", "13", "7"], ["3", "0–10", "13", "4"], ["4", "0–J", "13", "3"], ["5", "All", "14", "3"]],
      },
    },
    "**Going out:** score 1 point per trick won by everyone else this round.",
    "**Last one left:** scores 1 per trick they won.",
  ],

  rules: {
    overview: [
      "A trick-taking game with a twist on timing. Each round you need a set number of tricks to **go out**. When you go out, you score the tricks *everyone else* has won so far, so waiting longer scores more. The last player still in scores only their own tricks. **First to 25 points wins.**",
    ],
    setup: [
      {
        steps: [
          "Remove cards for your player count (see table above).",
          "Shuffle and deal 13 cards each (14 with 5 players). The leftovers go face down as a discard pile.",
          "Choose a random trump suit for the first round: flip the top leftover card. Its suit is trump.",
          "The player who most recently went to a party goes first.",
        ],
      },
    ],
    gameplay: [
      { h: "Playing a trick" },
      {
        list: [
          "The first player leads any card, trump included. Its suit is the lead suit.",
          "Clockwise, everyone must play the lead suit if they have it. Otherwise, play any card.",
          "The highest **trump** wins. With no trump, the highest card of the **lead suit** wins.",
          "The winner keeps the trick as a separate face-down pile (each trick stays separate) and leads next.",
        ],
      },
      { h: "Special cards" },
      {
        list: [
          "**0:** if it's in the same trick as the **top card of its suit** (10, J or Beast depending on player count), it counts as the highest of that suit. It still loses to trump, unless it *is* trump.",
          "**5 and 7:** when you win a trick with your 5 or 7, split the trick's cards into **2 piles**, each counting as 1 trick. This can let you go out with 1 more than the required number. A trick can't be split more than once.",
        ],
      },
      { h: "Going out" },
      {
        list: [
          "As soon as you've won the required number of tricks, put your remaining hand face down on the discard pile. Keep your tricks.",
          "**Score** 1 point for every trick the *other* players have won this round, including players already out.",
          "The next player clockwise who's still in leads the next trick.",
        ],
      },
    ],
    end: [
      { h: "End of a round" },
      "When everyone but one player has gone out, the round ends. The remaining player scores 1 point per trick **they** won.",
      { h: "New round" },
      "Shuffle and deal as in setup. The last remaining player becomes first player. After looking at their hand, they **choose** the trump suit, then lead.",
      { h: "End of the game" },
      "As soon as a player reaches **25+ points when going out**, they win immediately. Don't finish the round.",
    ],
    scoring: [
      {
        table: {
          head: ["Example", "Score"],
          rows: [
            ["Marie goes out first. Others have 1, 2 and 1 tricks.", "**4**"],
            ["Lukas goes out third. Others have 3, 3 and 2.", "**8**"],
            ["Antonio is last remaining with 2 tricks.", "**2**"],
          ],
        },
      },
    ],
    variants: [
      { h: "2-player rules" },
      "The round ends immediately when either player wins 7 tricks. The winner scores their opponent's tricks as normal. The opponent scores the number of tricks they were short of 7. (Marie wins her 7th trick while Lukas has 4: Marie scores 4, Lukas scores 3.)",
    ],
    heckadeckNotes: [
      "This is a perfect fit: Piñatas uses 5 suits of 0–15, which is exactly 5 full Heckadeck suits.",
      "Rank order: 0, A, 2–10, 11, J (12), Q (13), K (14), Beast (15).",
    ],
  },
});
