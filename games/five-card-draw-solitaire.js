HECKA.addGame({
  id: "five-card-draw-solitaire",
  name: "5-Card Draw In-Hand Solitaire",
  bgg: null,
  designers: ["John Burton"],
  year: null,
  players: { min: 1, max: 1 },
  tags: ["solo", "solitaire", "poker", "push your luck", "travel"],
  status: "verified",
  source: "5-Card Draw In-Hand Solitaire rules, in Reference Rules/.",
  summary: "Draw poker against a dummy hand, played entirely in your hand. Bet 1–3 points a round, and the bigger your bet, the more cards the dummy draws. Climb from 5 to 10 points before you hit 0.",

  cards: {
    suits: 4,
    roles: [
      { label: "Poker cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"], desc: "Normal poker ranks, Ace high. One card also marks your score (see Setup)." },
    ],
    specials: [{ id: "joker", qty: 2, optional: true, role: "Optional wild cards: each can be any card not already in your hand." }],
  },

  components: [],

  quickRef: [
    { h: "Bet and dummy hand" },
    {
      table: {
        head: ["Times you discarded", "Minimum bet", "May raise to"],
        rows: [["Once", "1", "2 or 3"], ["Twice", "2", "3"], ["Three times", "3", "—"]],
      },
    },
    { table: { head: ["Bet", "Dummy draws", "and keeps"], rows: [["1", "6 cards", "best 5"], ["2", "7 cards", "best 5"], ["3", "8 cards", "best 5"]] } },
    { h: "Poker hands, best first" },
    { list: ["Royal flush", "Straight flush", "Four of a kind", "Full house", "Flush", "Straight", "Three of a kind", "Two pair", "One pair", "High card"] },
  ],

  rules: {
    overview: [
      "A push-your-luck version of five-card draw poker that needs no table: the deck stays in your hands. Each round you build a poker hand, bet on it, then deal a dummy opponent a hand that grows with your bet. Start on 5 points; reach **10** to win, drop to **0** and you lose.",
    ],
    setup: [
      {
        steps: [
          "Shuffle the deck (with or without the Jokers).",
          "Take out any **5**, flip it face up and put it on the **bottom** of the deck. This is your **score card**: it shows your current score.",
        ],
      },
    ],
    gameplay: [
      "Each round, do these steps in order.",
      {
        steps: [
          "**Shuffle**, keeping the score card on the bottom.",
          "**Draw 5** cards off the top into your other hand, face up.",
          "**Play or fold.** To fold, put the five cards back face down on top and reshuffle. Folding costs nothing, but folding **more than 3 times in a row** loses the game.",
          "**Discard and redraw.** Take out the cards you don't want, turn them face down and push them into the deck near the bottom so they won't come up again this round. Draw the same number from the top. You may do this up to 3 times in total.",
          "**Your hand is set.** It's ranked by normal poker rules (see the quick reference). Jokers, if used, are wild.",
          "**Bet.** Your minimum bet equals the number of times you discarded and redrew; you can raise as the table shows, up to 3. Then turn your hand sideways and tuck it behind the deck.",
          "**Deal the dummy** 5 cards **plus 1 per point bet** (6, 7 or 8 cards) from the top, face up.",
          "**Pick the dummy's best 5.** You can set the extras aside in the middle of the deck, or just note the hand.",
          "**Compare.** The better poker hand wins. If both are the same type, the higher cards in the combination win (three {K}s beat three 7s). For a full house, compare the three-of-a-kind ({K}{K}{K}88 beats 999{A}{A}).",
          "**Update the score card.** Add your bet if you won, subtract it if you lost, and swap the score card for a card of the new rank (Ace = 1).",
        ],
      },
      { note: "The rules don't say what happens if you keep your first five cards without discarding (the bet chart starts at one discard), or if the hands tie exactly. Treating a pat hand as a bet of 1, and an exact tie as no change, are sensible house rules." },
      { h: "Shuffling tip" },
      "To keep the score card on the bottom, riffle-shuffle so the half holding the bottom card starts the riffle. If you need to, put the score card on the table while you shuffle.",
    ],
    end: ["You win as soon as your score reaches **10**. You lose if it reaches **0**, or if you fold more than three times in a row."],
    scoring: [
      "Your score starts at 5 and moves by your bet each round. For example: score 5, bet 2 and win → swap the 5 for a 7.",
    ],
    variants: ["Leave the Jokers out for a harder game, or shuffle them in as wild cards."],
    heckadeckNotes: [
      "Played with a standard 52-card deck (Jokers optional): four suits {A}–{K}.",
      "**Score card tip:** instead of swapping deck cards in and out, use a spare suit's {0}–10 as a separate score track (the {0} marks a loss). The only difference is that all 52 cards stay in play, instead of 51 with one parked on the bottom as the score card.",
      "The Heckadeck's {0}, {11} and Beast don't fit poker ranks. Leave them out of the deck.",
    ],
  },
});
