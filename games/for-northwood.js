HECKA.addGame({
  id: "for-northwood",
  name: "For Northwood!",
  players: { min: 1, max: 1 },
  tags: ["solo", "trick-taking", "hand management"],
  status: "verified",
  source: "For Northwood! rulebook (2022-08-27), in Reference Rules/. Fief star values are inferred, and character abilities aren't in the rulebook (see notes).",
  summary: "Solo trick-taking. Visit eight fiefs and hit each ruler's exact target score, using your allies' abilities to steer your hand.",

  cards: {
    suits: 4,
    suitNote: "Name the 4 suits after the original's Claws, Flowers, Leaves and Eyes, or just use them as they are.",
    roles: [
      { label: "Dialogue cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8"], desc: "Values 1–8. {A} = 1." },
      { label: "Characters", ranks: ["J", "Q", "K"], desc: "Intro game: the four {J}s are your **allies**. The {Q}s and {K}s are the 8 **rulers**. A ruler's suit is its trump suit." },
    ],
    extras: [{ qty: 8, label: "Fief cards", desc: "{0}, {A}–7 of a fifth suit, laid out in a row as fiefs 0–7. Each card's number is that fief's target score." }],
    note: "**You also need the ability list.** Every ally and ruler has a once-per-visit ability printed on its original card, and the rulebook doesn't list them. Write each ability next to its J/Q/K. The designer's FAQ has examples: bit.ly/ForNorthwoodFAQ",
  },

  components: [
    { name: "Character ability list", type: "other", short: "Ability list", note: "The text of each ally and ruler ability, taken from the original cards." },
    { name: "Visiting marker", type: "other", optional: true, note: "Any token or a spare card (e.g. a Joker) to show which fief you're visiting." },
  ],

  quickRef: [
    { h: "Each dialogue" },
    {
      steps: [
        "Optionally use one unexhausted ally ability.",
        "Flip the top deck card into the discard pile: the ruler's **statement**.",
        "Respond with a card, following suit if you can.",
        "**Score** if you played a higher card of the same suit, *or* the statement is off-trump and you played trump. Scoring cards go to the score pile; others go to the discard.",
      ],
    },
    "**Visit ends** when your hand or the deck is empty. Score pile count must **exactly equal** the fief number.",
  ],

  rules: {
    overview: [
      "Unite the woodland kingdom by winning over the ruler of each of 8 fiefs. Each visit is a series of tricks (\"dialogues\") against the ruler. You need to end with **exactly** that fief's target score (0–7). Allies give one-shot abilities, and rulers you win over can stand in for allies later. Win with **16+ victory points**.",
    ],
    setup: [
      { h: "Introductory game" },
      {
        steps: [
          "Lay out the 8 fief cards in a row, 0 to 7.",
          "Place the four {J}s in a row below as your **allies** (any order).",
          "Shuffle the {Q}s and {K}s and deal one onto each fief, slightly offset so the fief number shows. These are the **rulers**.",
          "Put the visiting marker above the row.",
          "Shuffle the 32 dialogue cards (A–8) into a deck below your allies. Leave space for a discard pile and a score pile.",
          "Draw 8 cards as your hand.",
        ],
      },
    ],
    gameplay: [
      { h: "A. Choose a fief" },
      "Look at your hand, then choose an **unvisited** fief and move the marker above it. You must visit every fief exactly once. Choose based on your hand, the ruler's suit (trump) and your available abilities.",
      { h: "B. Bring in friendly rulers (optional)" },
      "Any rulers you've already won over may each substitute for one ally for this visit only. Place them on top of the ally they replace. Any ruler can replace any ally.",
      { h: "C. Play out dialogues" },
      "Repeat until your hand or the deck runs out:",
      {
        steps: [
          "You may activate **one** ally ability (rotate the ally to show it's used). Each ally can be used once per visit. Do exactly what it says.",
          "Flip the top deck card face up onto the discard pile. This is the ruler's **statement**.",
          "Respond with one card from your hand. You must follow the statement's suit if you can. If you can't, play anything.",
          {
            text: "You **score** if either:",
            sub: ["your card is a **higher card of the same suit**, or", "the statement **isn't** the ruler's suit but your card **is** (changing to their favourite topic)."],
          },
          "A scoring card goes face up to the score pile. Otherwise it goes to the discard pile.",
        ],
      },
      { h: "D. End the visit" },
      "Right after a dialogue or an ability, if your **hand or the deck is empty**, the visit ends. You can't end early.",
      {
        list: [
          "If your score pile **exactly equals** the fief's target, the ruler becomes **friendly** (slide it down a bit).",
          "If not, remove that ruler from the game and flip the fief face down.",
          "Remove every substitute you brought in, used or not.",
          "Reset all allies. Shuffle all 32 dialogue cards into a new deck, draw 8, and choose the next fief.",
        ],
      },
    ],
    end: [
      "After all 8 fiefs are visited, each friendly fief scores its stars. This includes fiefs whose ruler you used as a substitute.",
      {
        table: {
          head: ["Medal", "Difficulty", "Points to win"],
          rows: [["Bronze", "Standard", "16"], ["Silver", "Advanced", "18"], ["Gold", "Idealist", "20"]],
        },
      },
      "If a fief is lost and winning is out of reach, you can stop or play on for score.",
    ],
    scoring: [
      "Fiefs at the edges are worth the most. The rulebook gives the star values only on the fief cards themselves.",
      {
        table: {
          head: ["Fief", "0", "1", "2", "3", "4", "5", "6", "7"],
          rows: [["Stars (inferred)", "4", "3", "2", "1", "1", "2", "3", "4"]],
        },
      },
      { note: "These star values are **inferred**: the rulebook says edge fiefs are worth more, its example adds to 16 from six fiefs (4 + 3 + 2 + 1 + 2 + 4), and winning all 8 should hit the Gold threshold of 20. Check them against the real fief cards." },
    ],
    variants: [
      { h: "Full game" },
      "Use all 24 characters (6 per suit, including the 12 crowned ones). Shuffle them and deal face up one at a time. The first of each suit becomes an ally. The 2nd and 3rd of each suit become rulers on the leftmost empty fief. Discard any further cards of that suit. Stop at 4 allies and 8 rulers.",
      "With a Heckadeck, the extra 12 characters could be the {11}, {B} and {0} of each dialogue suit, with their abilities written on your list.",
      { h: "FAQ" },
      {
        list: [
          "You may look through the discard and score piles at any time, but don't rearrange them.",
          "If an ability can be carried out, you must do it. If it can't, it does nothing.",
          "When moving several cards at once, you choose the order.",
          "If told to draw or move more cards than a pile has, do as much as you can.",
        ],
      },
    ],
    heckadeckNotes: [
      "The game is fully playable with Heckadeck cards **once you have the ability text** for each character.",
    ],
  },
});
