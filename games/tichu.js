HECKA.addGame({
  id: "tichu",
  name: "Tichu",
  designers: ["Urs Hostettler"],
  players: { min: 4, max: 4 },
  tags: ["climbing", "shedding", "partnership", "team"],
  status: "verified",
  source: "Tichu card-sized rules summary (v1.1), in Reference Rules/.",
  summary: "The partnership climbing classic. Beat the last combination or pass, bomb out of turn, and bet on going out first with Tichu calls.",

  cards: {
    suits: 4,
    roles: [
      { label: "Number cards", ranks: ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"], desc: "2 is low, **{A} is high**." },
    ],
    extras: [
      { qty: 1, label: "Mah Jong", desc: "Any {0}. Value 1. Its holder leads first and makes a wish." },
      { qty: 1, label: "Dragon", desc: "Any Beast. The highest single card." },
    ],
    specials: [
      { id: "omnihedron", qty: 1, role: "**Phoenix**: wild in combinations; alone, half a step above the previous card." },
      { id: "hunter", qty: 1, role: "**Hound (Dog)**: passes the lead to your partner." },
    ],
  },

  components: [{ name: "Pen & paper", type: "paper", note: "Team scores to 1000." }],

  quickRef: [
    { h: "Combinations" },
    "Single · Pair · Run of pairs (e.g. 44 55) · Trio · Full house (ranked by the trio) · Straight (5+ in a row)",
    { h: "Bombs (any time)" },
    "Four of a kind, or a straight flush of 5+. Longer beats shorter; same length → higher.",
    { h: "Card points" },
    "{K} and {10}: 10 · {5}: 5 · Dragon: 25 · Phoenix: −25",
  ],

  rules: {
    overview: [
      "Two teams of two, partners sitting opposite. Shed your cards by beating the last combination played. Score points for cards captured in tricks, plus big bonuses or penalties for **Tichu** calls (betting you'll go out first). First team to **1000** wins.",
    ],
    setup: [
      {
        steps: [
          "Sit opposite your partner.",
          "Deal **8 cards** to each player. Anyone may now call **Grand Tichu**.",
          "Deal **6 more** to each player (14 total).",
          "**Push:** each player passes 1 card face down to each of the other 3 players.",
          "The holder of the **Mah Jong** leads.",
        ],
      },
    ],
    gameplay: [
      { h: "Turn order" },
      "Play goes **counter-clockwise** (to the right).",
      { h: "Playing a trick" },
      {
        list: [
          "The leader plays any legal combination.",
          "Each player then either plays a **higher combination of the same type and size**, or **passes** (and may play again if it comes back round).",
          "When 3 players pass in a row, the last player to play takes the trick into their score pile and leads. If they've gone out, the next player in turn leads.",
          "Once you're out of cards, you pass for the rest of the hand.",
        ],
      },
      { h: "Legal combinations" },
      {
        list: [
          "Single card",
          "Pair",
          "Run of consecutive pairs (e.g. 4 4 5 5)",
          "Trio",
          "Full house (trio + pair, valued by the trio)",
          "Straight: 5 or more consecutive cards",
        ],
      },
      { h: "Bombs" },
      "**Four of a kind**, or a **straight flush** of 5+ cards. No special cards allowed. A bomb beats any combination and can be played **at any time**, even out of turn. A longer bomb beats a shorter one; between equal lengths, the higher one wins.",
      { h: "Special cards" },
      {
        list: [
          "**Mah Jong:** value 1, alone or in a straight. When played, you may **wish** for a rank. Whoever holds that rank must play it on their next normal turn if they legally can. The wish lasts until it's fulfilled or the hand ends.",
          "**Hound:** single card, only when you have the lead. Passes the lead to your partner (or the next player if your partner is out).",
          "**Phoenix (−25):** alone, worth the previous card + ½ (1½ if led). It can't beat the Dragon. In a combination it's wild. It can't be part of a bomb.",
          "**Dragon (25):** single only, the highest card. Only a bomb beats it. If the Dragon wins a trick, give that trick to an **opponent** of your choice.",
        ],
      },
      { h: "Tichu calls" },
      {
        list: [
          "**Grand Tichu:** call before seeing your 9th card. Go out first: **+200**; otherwise **−200**.",
          "**Tichu:** call before playing your first card. Go out first: **+100**; otherwise **−100**.",
        ],
      },
    ],
    end: [
      { h: "End of a hand" },
      {
        list: [
          "When the **3rd** player goes out, the hand ends immediately and they take the current trick.",
          "The last player gives their **hand cards to the opponents'** score pile, and their **tricks to the player who went out first**.",
          "**Double victory:** if two partners go out 1st and 2nd, the hand ends at once. No card points; that team scores **200**.",
        ],
      },
      { h: "End of the game" },
      "When a team has **1000 or more** at the end of a hand, the higher score wins. If tied, play another hand.",
    ],
    scoring: [
      "Each hand, each team scores its captured card points (100 total per hand) **or** the 200 double-victory bonus, **plus or minus** any Tichu calls.",
      { table: { head: ["Card", "Points"], rows: [["{K}", "10"], ["{10}", "10"], ["{5}", "5"], ["Dragon", "25"], ["Phoenix", "−25"]] } },
    ],
    variants: [],
    heckadeckNotes: [
      "Four suits of 2–A cover the standard ranks. The 0 and Beast used as Mah Jong and Dragon can come from any suit, because those ranks aren't otherwise in play. Ignore their suit symbol. They can't be part of bombs or flushes.",
      "Many groups play Tichu clockwise. This rules sheet says counter-clockwise; just agree before starting.",
    ],
  },
});
