HECKA.addGame({
  id: "animal-poker",
  name: "Animal Poker",
  year: 2021,
  players: { min: 4, max: 8 },
  time: "20 min+",
  ages: "8+",
  tags: ["climbing", "shedding", "card exchange"],
  status: "verified",
  source: "Animal Poker rulebook (HeidelBÄR Games), in Reference Rules/. Player count from the publisher's listing.",
  summary: "A climbing game of office politics. Go out early to grab a top job, then make the people below you hand over their best cards next session.",

  cards: {
    suits: 8,
    suitNote: "Use **one suit per player** (4 players = 4 suits). Suits otherwise don't matter.",
    roles: [{ label: "Number cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "J", "Q"], desc: "Values 1–13: {A} = 1, {J} = 12, {Q} = 13." }],
    specials: [{ id: "joker", qty: 3, role: "**Freelancers**: wild. With number cards they match that number; on their own they're the highest." }],
    byPlayers: [
      { players: 4, suits: 4, note: "Job markers: A–4 of a spare suit" },
      { players: 5, suits: 5 },
      { players: 6, suits: 6 },
      { players: 7, suits: 7 },
      { players: 8, suits: 8, note: "No spare suit for job markers; use paper slips" },
    ],
  },

  components: [
    {
      name: "Job markers",
      type: "other",
      note: "8 job cards ranked 1 (trainee) to 8 (CEO), one per player in play. Use {A} up to the player count from a suit you're not using, or numbered slips of paper.",
    },
  ],

  quickRef: [
    { h: "Card exchange before each session" },
    {
      table: {
        head: ["Pair", "Cards swapped"],
        rows: [["CEO ↔ trainee", "3"], ["2nd highest ↔ 2nd lowest", "2"], ["3rd highest ↔ 3rd lowest (6+ players)", "1"]],
      },
    },
    "Subordinates give their **highest** cards (freelancers count as highest); superiors give back their **lowest**.",
    { h: "A round" },
    "Everyone gets **exactly one turn**. Match the starter's number of cards with a higher number, or pass.",
  ],

  rules: {
    overview: [
      "Play **sessions** of climbing rounds. Be among the first to run out of cards to land a high job, and the job decides your seat and who has to swap cards with you next session. Agree up front how long to play (say 20 or 60 minutes). **Whoever took the CEO job last wins.**",
    ],
    setup: [
      {
        steps: [
          "Use one suit of {A}–{Q} per player, plus the 3 freelancers (Jokers).",
          "Take job markers 1 up to the number of players. Shuffle them and deal one face down to each player.",
        ],
      },
    ],
    gameplay: [
      { h: "Preparing a session" },
      {
        steps: [
          "**Reseat:** everyone reveals their job. The CEO stays put; everyone else moves so that ranks go down to the right of the CEO, with the trainee sitting on the CEO's right.",
          "**Deal:** the trainee shuffles and deals 13 cards to each player, and keeps the 3 extra cards too.",
          "**Superiors cash in:** paired jobs exchange cards (see quick reference). The subordinate gives their highest cards, the superior gives back their lowest. With 5 or 7 players the middle job doesn't exchange.",
        ],
      },
      { h: "Playing a round" },
      "A round goes clockwise from the starting player, and **each player takes exactly one turn**. The CEO starts the first round.",
      {
        list: [
          "**Starting player:** must play one or more cards of the same number (freelancers may join them as that number). Freelancers alone count as the highest number.",
          "**Everyone after:** plays the **same number of cards**, all one number (or freelancers), **higher** than the previous player's, **or passes**. Only freelancers can beat a 13.",
        ],
      },
      "When everyone has had their turn, the trainee puts the played cards face down in a discard pile. The player who played the highest cards starts the next round. If they just went out, the next player counter-clockwise who still has cards starts.",
      { h: "Getting a job" },
      "When you play your last card, take the **highest job still available** and place it face down in front of you. You're done for this session.",
    ],
    end: [
      { h: "End of a session" },
      "When only one player has cards left, the session ends. They take the trainee job. Then prepare the next session (reseat, deal, cash in).",
      { h: "End of the game" },
      "When your agreed time runs out, finish the current session. The player who took the CEO job last wins.",
    ],
    scoring: ["There are no points. Your job is your standing, and the last CEO wins."],
    variants: [
      { h: "Lazy Chaotic Numbers" },
      "Don't sort the cards by player count. The trainee shuffles everything, deals 13 to each player plus 3 extra to themselves, and puts the leftovers face down as the start of the discard pile.",
    ],
    heckadeckNotes: [
      "Up to 8 players works because each player adds one full suit of A–Q (13 cards).",
      "The Lazy Chaotic Numbers variant uses all 8 suits regardless of player count.",
    ],
  },
});
