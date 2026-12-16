HECKA.addGame({
  id: "no-loose-ends",
  name: "No Loose Ends",
  designers: ["Taiki Shinzawa"],
  year: 2025,
  players: { min: 2, max: 5 },
  tags: ["trick-taking", "bidding", "trump"],
  status: "verified",
  source: "No Loose Ends rulebook (GameHead), in Reference Rules/.",
  summary: "Bid by laying cards from your hand as \"evidence\", then win exactly the tricks that let you cover it. Every extra trick is a loose end.",

  cards: {
    suits: 4,
    suitNote: "Choose one suit to be **trump** (the blue \"key evidence\" suit in the original).",
    roles: [{ label: "Number cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "J", "Q", "K", "B"], desc: "Values 1–15: {A} = 1, {J} = 12, {Q} = 13, {K} = 14, Beast = 15." }],
    specials: [{ id: "joker", qty: 4, optional: true, role: "**Getaway cards**, only with the Getaway rule (see Variants)." }],
    byPlayers: [
      { players: 2, ranks: "A–J (1–12)", cards: 48, note: "15 cards each, max bid 6" },
      { players: 3, ranks: "A–J (1–12)", cards: 48, note: "16 cards each, max bid 5" },
      { players: 4, ranks: "A–Beast (1–15)", cards: 60, note: "15 cards each, max bid 4" },
      { players: 5, ranks: "A–Beast (1–15)", cards: 60, note: "12 cards each, max bid 3" },
    ],
  },

  components: [{ name: "Pen & paper", type: "paper", note: "Replaces the point tokens. Everyone starts with 5 points." }],

  quickRef: [
    { h: "Covering a bid card" },
    "When you win a trick, cover one of your bid cards that matches **the winning card's number**, **the winning card's suit**, or **the lead suit**. No match? The trick goes face up below your bids as a **loose end**.",
    { h: "Round scoring" },
    {
      table: {
        head: ["", "Normal", "If someone snitched successfully"],
        rows: [
          ["Covered bid card", "+2", "+2"],
          ["Loose end (uncovered bid or extra trick)", "−1", "−2"],
          ["Perfect crime (no loose ends)", "+5", "—"],
          ["Snitch who won 0 tricks", "—", "+10"],
        ],
      },
    },
  ],

  rules: {
    overview: [
      "Plan a heist over 3 rounds. In the planning phase you bid by laying cards from your hand face up as **evidence**. In the trick phase, you try to win only the tricks that let you cover each piece of evidence. Uncovered evidence and unplanned tricks are **loose ends**. Most points after 3 rounds wins.",
    ],
    setup: [
      {
        steps: [
          "Give each player 5 points (write them down).",
          "Leave out the getaway cards (Jokers) unless using that rule.",
          "With 2–3 players, remove the {Q}, {K} and Beast (13–15) of every suit.",
          "Shuffle and deal by the table above. Set any leftovers aside.",
          "Announce the trump suit.",
          "The player who most recently made a masterful plan goes first (or pick at random).",
        ],
      },
    ],
    gameplay: [
      "Each round has three phases: **planning**, **trick-taking**, **scoring**.",
      { h: "1. Planning" },
      "Clockwise from the first player, on your turn either:",
      {
        list: [
          "**Increase your bid:** place any card from your hand face up in front of you. Once you reach the max bid for your player count, you must pass next turn.",
          "**Pass:** you're done bidding for this round. You may pass on your very first turn (that's **snitching**: see Scoring).",
        ],
      },
      "Continue until everyone has passed.",
      { h: "2. Trick-taking" },
      {
        list: [
          "The **last player to pass** leads any card.",
          "Clockwise, follow the lead suit if you can. Otherwise, play anything.",
          "The highest **trump** wins. With no trump, the highest card of the **lead suit** wins.",
          "The winner leads the next trick.",
          "The phase ends as soon as **any** player has no cards left. Players who bid more cards have fewer in hand, so the biggest bidder controls the length.",
        ],
      },
      { h: "Covering bids" },
      "When you win a trick, you may cover a bid card that matches **any** of:",
      { list: ["the winning card's **number**", "the winning card's **suit**", "the **lead suit** of the trick"] },
      "Stack the trick's cards face down on that bid card. If several are eligible, you choose. If **none** are (or all are already covered), place the trick face up below your bids. It's a **loose end**.",
    ],
    end: ["After **3 rounds**, the most points wins. Tiebreak: most points scored in the final round. If still tied, share the win."],
    scoring: [
      { h: "Normal scoring" },
      {
        list: [
          "**+2** per covered bid card.",
          "**−1** per uncovered bid card, and **−1** per trick that didn't cover anything.",
          "**+5** perfect-crime bonus if you have no loose ends at all.",
        ],
      },
      { h: "Snitching" },
      "If you bid **no cards** and then win **no tricks**, you score **+10**. When that happens, nobody else can earn the perfect-crime bonus, and everyone's loose ends cost **−2** instead of −1. If a snitch wins any tricks, those are loose ends and everyone scores normally.",
      { h: "Example" },
      "Kaylen covers 2 of 4 bid cards: +4 − 2 = **2**. Teresa covers all 3 but wins one extra trick: +6 − 1 = **5**. Taylor covers both bids with no extra tricks: +4 + 5 = **9**.",
    ],
    variants: [
      { h: "Double-cross" },
      "Each round, the **first** player to pass may immediately take all their bid cards back into hand and snitch instead.",
      { h: "Getaway cards" },
      "Shuffle in the 4 getaway cards (Jokers). They can't be bid. They may be played on **any** turn, even when you could follow suit. They're suitless, so nobody has to follow suit until a normal card is played. A getaway card never wins, unless only getaway cards were played, in which case the first one wins.",
      { h: "Simplified scoring" },
      { list: ["No loose ends: **+4**", "1 loose end: **+2**", "2+ loose ends: **−1 each**"] },
    ],
    heckadeckNotes: ["Pick a trump suit that stands out, so everyone spots it easily."],
  },
});
