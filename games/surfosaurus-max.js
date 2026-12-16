HECKA.addGame({
  id: "surfosaurus-max",
  name: "Surfosaurus MAX",
  designers: ["Ikhwan Kwon"],
  year: 2023,
  players: { min: 2, max: 6 },
  tags: ["poker hands", "card drafting"],
  status: "verified",
  source: "Surfosaurus MAX rules (Loosey Goosey Games), in Reference Rules/. The point values per card were read off the rulebook's card illustrations.",
  summary: "Everyone plays cards into a shared poker hand. The strongest combination on the table scores, and so does everyone who added a card to it. Low cards are worth the most.",

  cards: {
    suits: 7,
    roles: [{ label: "Surf cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "J"], desc: "Values 1–12: {A} = 1, {J} = 12. Each card's victory points depend on its value (see table)." }],
    byPlayers: [
      { players: 2, cards: 60, note: "Shuffle all 84, remove 24 unseen" },
      { players: 3, cards: 72, note: "Remove 12 unseen" },
      { players: 4, cards: 84, note: "Use all" },
      { players: 5, cards: 80, note: "Remove 4 unseen" },
      { players: 6, cards: 84, note: "Use all" },
    ],
  },

  components: [
    { name: "Pen & paper", type: "paper", optional: true, note: "For adding up VPs at the end, or just count your scored piles." },
    { name: "First-player marker", type: "other", optional: true, note: "Any token. Replaces the Surfosaurus meeple." },
  ],

  quickRef: [
    { h: "Victory points by card value" },
    {
      table: {
        head: ["Value", "A–2", "3–4", "5–6", "7–8", "9–10", "11–J"],
        rows: [
          ["Full VP", "12", "10", "8", "6", "4", "2"],
          ["Half VP", "6", "5", "4", "3", "2", "1"],
        ],
      },
    },
    { h: "Combinations, strongest first" },
    {
      steps: [
        "**Same-suit sequence** (straight flush)",
        "**Same number** (4 or 5 of a kind)",
        "**Same suit** (flush)",
        "**Sequence** (straight)",
        "**Highest values** (high cards)",
      ],
    },
  ],

  rules: {
    overview: [
      "Each round, every player plays a few cards face up in front of themselves. Then find the **strongest combination** that can be made from *all* the cards on the table. Everyone who contributed a card to it scores that card's victory points. Lower values are worth more VPs, but high values make it into combinations more easily.",
    ],
    setup: [
      {
        steps: [
          "Shuffle all 84 cards. Remove the number shown in the table for your player count without looking at them.",
          "Deal 7 cards to each player. The rest form the draw pile.",
          "The most experienced surfer (or palaeontologist) is the starting player and takes the first-player marker.",
        ],
      },
    ],
    gameplay: [
      { h: "Playing cards" },
      "On your turn, play 1 card face up in front of yourself and **immediately draw** a replacement. Play goes clockwise until everyone has played their quota:",
      {
        table: {
          head: ["Players", "Cards each per round", "Combination size", "Rounds each player starts"],
          rows: [["2", "3", "4", "3"], ["3", "3", "4", "2"], ["4", "2", "4", "2"], ["5", "2", "5", "1"], ["6", "2", "5", "1"]],
        },
      },
      { h: "Finding the winning combination" },
      "Look at every face-up card on the table and find the strongest possible combination of the right size (4 or 5 cards):",
      {
        steps: [
          "**Same-suit sequence:** consecutive values, all one suit.",
          "**Same number:** all the same value.",
          "**Same suit:** all one suit.",
          "**Sequence:** consecutive values.",
          "**Highest values:** the highest cards on the table.",
        ],
      },
      {
        list: [
          "If more cards fit than are needed (e.g. 5 same-suit cards for a 4-card flush), use the **highest** ones. The lowest don't score.",
          "Whenever possible, resolve ties in favour of higher values.",
          "**Truly tied** cards score only **half VPs**. These are cards of equal value where the combination could use either one, such as two players each contributing an 8 to a sequence.",
        ],
      },
      { h: "Scoring the round" },
      {
        list: [
          "Each player who contributed to the winning combination scores those cards. Keep full-VP cards in one pile and half-VP cards in another.",
          "Remove every other played card from the game.",
          "The player to the left of the current starting player takes the marker and starts the next round.",
          "**Keep your hand** between rounds. Don't discard it.",
        ],
      },
    ],
    end: [
      "The game ends once every player has started their number of rounds (see table). If the draw pile runs out before then, keep playing without refilling your hand.",
    ],
    scoring: [
      "Add up the VPs of your scored cards (full VP pile + half VP pile). Most VPs wins. Tiebreak: whoever scored more cards. If still tied, share the win.",
      "VP per card: values 1–2 = 12, 3–4 = 10, 5–6 = 8, 7–8 = 6, 9–10 = 4, 11–12 = 2. Half VPs are half of that.",
    ],
    variants: [
      { h: "2-player game" },
      "After you've each played your 1st card, reveal 1 random card from the draw pile. Do the same after your 2nd cards (not after the 3rd). Treat these 2 cards as if a third player had played them when finding the winning combination. Remove both after the round, whether or not they scored.",
    ],
    heckadeckNotes: [
      "Heckadeck cards don't show VPs, so keep the table in the quick reference handy. Values go up in pairs, and each step up costs 2 VP: A–2 → 12, 3–4 → 10, … 11–J → 2.",
      "The original's 7 blank spare cards and the coconut and surfboard cards aren't needed.",
    ],
  },
});
