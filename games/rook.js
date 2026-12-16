HECKA.addGame({
  id: "rook",
  name: "Rook",
  year: 1906,
  players: { min: 4, max: 4 },
  tags: ["trick-taking", "bidding", "partnership", "team", "trump", "classic"],
  status: "draft",
  source: "\"Four-Player Partnership Rook: Official Rules Variations\" (in Reference Rules/) for the deck, point cards and scoring of each version. That sheet compares variants and doesn't explain bidding or play, so the Gameplay section is from general knowledge of Rook. Check it before relying on it.",
  summary: "The classic partnership trick-taker. Bid for the right to name trump, pick up the nest, and capture the point cards with your partner.",

  cards: {
    suits: 4,
    suitNote: "Shown for **Kentucky Discard (Tournament Rules)**, the most common version. Other versions use different cards (see Variants).",
    roles: [
      { label: "Point cards", ranks: ["5", "10", "K"], desc: "{5} = 5 pts, {10} = 10 pts, {K} (14) = 10 pts." },
      { label: "Other cards", ranks: ["6", "7", "8", "9", "11", "J", "Q"], desc: "No points. {J} = 12, {Q} = 13, {K} = 14." },
    ],
    specials: [{ id: "joker", qty: 1, role: "**The Rook**: worth 20 points and the highest trump." }],
  },

  components: [{ name: "Pen & paper", type: "paper", note: "For bids and running team scores." }],

  quickRef: [
    { h: "Kentucky Discard (Tournament)" },
    {
      list: [
        "41 cards: 5–14 in 4 suits + the Rook.",
        "Deal 9 each, **5 to the nest**.",
        "Points: Rook 20, 14s 10, 10s 10, 5s 5. Total **120**, and the nest goes to whoever wins the last trick.",
        "Minimum bid **70**. First team to **300** wins.",
      ],
    },
  ],

  rules: {
    overview: [
      "Four players in two partnerships (partners sit opposite). Each hand, players bid on how many points their team will capture. The high bidder takes the nest and names trump. Their team must make the bid or lose that many points. Capture point cards in tricks; first team to the target score wins.",
      { note: "Bidding and play below are from general knowledge of Rook. The rulebook sheet provided only compares versions. Point cards, totals, nest size, minimum bid and target score do come from that sheet." },
    ],
    setup: [
      {
        steps: [
          "Partners sit opposite each other.",
          "Use 5–14 in 4 suits plus the Rook (41 cards).",
          "Deal 9 cards to each player and 5 face down to the middle as **the nest**.",
        ],
      },
    ],
    gameplay: [
      { h: "Bidding" },
      {
        list: [
          "Starting left of the dealer, each player bids a number of points (in steps of 5, minimum 70) or passes. Once you pass, you're out of the bidding.",
          "Bidding goes around until all but one have passed. That player wins the bid.",
        ],
      },
      { h: "The nest and trump" },
      "The bid winner adds the nest to their hand, discards 5 cards face down, and names the trump suit.",
      { h: "Play" },
      {
        list: [
          "The player left of the dealer leads. Others must follow suit if they can. Otherwise they may play any card, including trump.",
          "The **Rook** is the highest trump and counts as a card of the trump suit.",
          "The highest trump wins the trick. With no trump played, the highest card of the suit led wins. The winner leads next.",
          "Whoever wins the **last trick** also scores the points in the discarded nest.",
        ],
      },
    ],
    end: ["Keep playing hands, rotating the deal, until a team reaches **300 points**."],
    scoring: [
      {
        list: [
          "Count the point cards each team captured (total 120 per hand).",
          "**Bidding team:** if they captured at least their bid, they score what they captured. If not, they **lose the bid amount**.",
          "**Other team:** scores what they captured.",
        ],
      },
    ],
    variants: [
      "Official versions, as compared on the rules sheet. Card numbers 1–14 map to {A}–{K} (11 = 11, {J} = 12, {Q} = 13, {K} = 14). The Rook is a Joker.",
      {
        table: {
          head: ["Version", "Cards", "Deal", "Point cards", "Extra points", "Hand / min bid / win"],
          rows: [
            ["**Kentucky Discard** (Tournament)", "5–14 + Rook (41)", "Nest 5, 9 each", "Rook 20 (high trump), 14 & 10 = 10, 5 = 5", "Last trick takes nest", "120 / 70 / 300"],
            ["Kentucky Discard (Original)", "5–14 (40)", "Nest 4, 9 each", "14 & 10 = 10, 5 = 5", "Last trick takes nest", "100 / 50 / 200"],
            ["Regular Partnership", "1–14 (56)", "No nest, 14 each", "14 & 10 = 10, 5 = 5", "20 for most tricks", "120 / none / 200"],
            ["1-High Partnership", "1–14 + Rook (57)", "Nest 1, 14 each", "Rook 20 (*lowest* trump), 1 = 15 (high in suit), 14 & 10 = 10, 5 = 5", "20 for most tricks", "200 / 75 / 500"],
            ["The Red 1", "5–14 + Rook + red 1 (42)", "Nest 6, 9 each", "Red 1 = 30 (top trump), Rook 20 (2nd), 14 & 10 = 10, 5 = 5", "Last trick takes nest", "150 / – / 500"],
            ["Buckeye", "1, 5–14 + Rook (45)", "Nest 5, 10 each", "Rook 20 (top trump), 1 = 15 (high in suit), 14 & 10 = 10, 5 = 5", "Last trick takes nest", "180 / 100 / 500"],
            ["200 (Deux Cents)", "5–14 (40)", "No nest, 10 each", "14 & 10 = 10, 5 = 5", "—", "100 / 50 / 200"],
            ["Dixie", "1–14 (56)", "Nest 4, 13 each", "**13** & 10 = 10, 5 = 5", "20 for most tricks; last trick takes nest", "120 / 70 / 200"],
            ["Display", "1–14 (56)", "No nest, 14 each; declarer plays partner's hand face up", "14 & 10 = 10, 5 = 5", "2 per trick", "100 / 70 / 200"],
            ["Boston", "1–14 (56)", "As Display", "14 & 10 = 10, 5 = 5", "4–10 per trick depending on trump suit", "156–240 / 70 / 1000"],
          ],
        },
      },
      "With regular playing cards, 1-High is often played with two changes: the 20 points go to the last trick, and after bidding each player passes 3 cards to a neighbour (alternating left and right), as in Hearts.",
      "For **The Red 1**, pick one suit to be \"red\" and add its {A}.",
    ],
    heckadeckNotes: [
      "4 suits × A–K gives the full 1–14 range most versions use. Add 1 Joker as the Rook.",
      "In Kentucky Discard, leave out A–4 of every suit.",
    ],
  },
});
