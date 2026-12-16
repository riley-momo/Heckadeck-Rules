HECKA.addGame({
  id: "vivo",
  name: "Vivo",
  designers: ["Vic Village", "LEO"],
  players: { min: 3, max: 4 },
  time: "20 min",
  ages: "10+",
  tags: ["trick-taking"],
  status: "verified",
  source: "Vivo rulebook, in Reference Rules/.",
  summary: "A trick-taking game where each trick must contain an exact number of different suits. The highest and the lowest card both score.",

  cards: {
    suits: 4,
    suitNote: "These are the playing cards. The harmony cards come from other suits (below).",
    roles: [{ label: "Playing cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "J"], desc: "{A} = 1, {J} = 12." }],
    extras: [
      {
        qty: 12,
        label: "Harmony cards",
        desc: "Taken from suits you aren't playing with: {A} = Solo (1 suit), {2} = Duet (2 suits), {3} = Trio (3 suits), {4} = Quartet (4 suits). See the table for which ones.",
      },
    ],
    byPlayers: [
      { players: 3, suits: 3, cards: 48, note: "36 playing cards (drop any 1 suit) + 12 harmony: A, 2, 3 from 4 other suits (no Quartets)" },
      { players: 4, suits: 4, cards: 60, note: "48 playing cards + 12 harmony: A, 2, 3, 4 from 3 other suits" },
    ],
  },

  components: [{ name: "Pen & paper", type: "paper", note: "For scoring the two rounds." }],

  quickRef: [
    { h: "Following the harmony" },
    "By the end of the trick, exactly the number of different suits on the harmony card must have been played. If enough suits are already out, play one of those suits. If a new suit is still needed and only you can supply it, you must play a new suit.",
    "Can't do either? Play any card **off-harmony**. It's ignored when scoring.",
    { h: "Scoring a trick" },
    "**Highest** card: flip it face down into your row (worth 2). **Lowest** card: keep it face up in your row (worth its rank). Ties go to whoever played later.",
  ],

  rules: {
    overview: [
      "Play 2 rounds of 12 tricks. In each trick, players try to make exactly as many different suits appear as the current harmony card shows. Both the highest and the lowest card in each trick score. Most points after 2 rounds wins.",
    ],
    setup: [
      {
        steps: [
          "Grab pen and paper.",
          "Build the decks for your player count (see the table above). With 3 players: use 3 playing suits, and no Quartets in the harmony deck.",
          "Shuffle the harmony cards. Put 1 face up in the middle. Stack the rest nearby and turn the top one face up, so everyone sees what's coming next.",
          "Shuffle the playing cards and deal 12 to each player.",
          "The player who most recently sang a song leads the first trick.",
        ],
      },
    ],
    gameplay: [
      { h: "Playing a trick" },
      "The leader plays any card. Everyone else plays one card in turn, clockwise, and must **follow the harmony** if possible.",
      { h: "Following the harmony" },
      "The harmony card in the middle says how many different suits must be played in this trick (Solo 1, Duet 2, Trio 3, Quartet 4). On your turn:",
      {
        list: [
          "If that many suits are **already** in the trick, you must play one of those suits.",
          "If not, you may play any suit, **as long as** the required number can still be reached by the end of the trick.",
          "If the only way to reach the number is for you to add a new suit, you **must** play a new suit.",
        ],
      },
      { h: "Playing off-harmony" },
      "If you have no card that follows the harmony, play any card face up. It's **off-harmony**: it's ignored when scoring and can't score for you.",
      { h: "Scoring the trick" },
      "Ignore off-harmony cards, then:",
      {
        list: [
          "**Highest rank:** that player turns their card **face down** and adds it to their scoring row.",
          "**Lowest rank:** that player adds their card **face up** to their scoring row.",
          "Discard everything else face down.",
          "**Ties:** whoever played later wins the tie. If *everyone* ties, the tie winner scores as highest and nobody scores lowest.",
        ],
      },
      { h: "Next trick" },
      "Discard the harmony card and replace it with the top of the harmony pile, then flip the next one face up. The player who scored **lowest** leads next. If nobody did, the player who scored highest leads.",
      { h: "Clarifications" },
      {
        list: [
          "You may not look at the discards or at other players' face-down scored cards.",
          "**Solo:** everyone must play the leader's suit.",
          "**Trio with 3 players / Quartet with 4:** every player must play a different suit.",
          "If the required number can't be reached no matter what you play, you must still play a new suit.",
        ],
      },
    ],
    end: [
      "A round ends after 12 tricks. Score it, then play a second round. The player who scored lowest in the last trick of round 1 leads round 2.",
      "After round 2, the most points wins. Ties share the victory.",
    ],
    scoring: [
      { list: ["Each **face-down** card in your row: **2 points**.", "Each **face-up** card: points equal to its **rank**."] },
      "Example: three low cards totalling 13, plus four highs (4 × 2 = 8), make a round total of **21**.",
    ],
    variants: [],
    heckadeckNotes: [
      "Keep the harmony pile clearly apart from the playing cards. Using suits that look very different from your playing suits helps.",
      "The harmony deck makeup (4 Solo, 4 Duet, 4 Trio, 3 Quartet) is worked out from the setup table: 15 cards in all, 4 players remove one each of Solo, Duet and Trio, 3 players remove all 3 Quartets. The Heckadeck version builds the 12-card harmony deck directly.",
    ],
  },
});
