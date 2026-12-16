HECKA.addGame({
  id: "parade",
  name: "Parade",
  designers: ["Naoki Homma"],
  year: 2008,
  players: { min: 2, max: 6 },
  time: "30 min",
  ages: "10+",
  tags: ["set collection", "negative scoring"],
  status: "verified",
  source: "Parade rules (Grimpeur), in Reference Rules/. That PDF is scanned images, so it was read visually.",
  summary: "Add a card to the end of the parade; cards it can't protect leave the parade and come to you. The fewest penalty points wins.",

  cards: {
    suits: 6,
    suitNote: "Each suit is one of the 6 colours.",
    roles: [{ label: "Parade cards", ranks: ["0", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10"], desc: "Values 0–10. {A} = 1." }],
  },

  components: [
    { name: "Pen & paper", type: "paper", optional: true, note: "For final scoring." },
    { name: "Front marker", type: "other", optional: true, note: "Anything to mark the front of the parade (the original uses the game box)." },
  ],

  quickRef: [
    { h: "Your turn" },
    { steps: ["Put a card at the **end** of the parade.", "Count back from the end, not counting your card. Cards past position *N* (your card's value) are at risk.", "From those, take every card that is **the same colour** or **≤ your value**.", "Draw back to 5."] },
    "A **0** puts the whole parade at risk.",
    { h: "Scoring" },
    "Majority in a colour: **1 point per card**. Otherwise: **sum of the values**. Lowest total wins.",
  ],

  rules: {
    overview: [
      "Play cards into a shared parade without being forced to take cards out of it. Cards you take are penalty points at the end, so **the fewest points wins**.",
    ],
    setup: [
      {
        steps: [
          "Choose a start player. Play goes clockwise.",
          "The start player shuffles and deals 5 cards face down to each player.",
          "Lay 6 cards face up in a row in the middle: this is the parade. Mark one end as the **front**; the other end is the **end**.",
          "The rest form a face-down draw pile.",
        ],
      },
    ],
    gameplay: [
      "On your turn:",
      { h: "1. Join the parade" },
      "Play a card from your hand face up at the **end** of the parade. It never counts in the next step.",
      { h: "2. Leave the parade (maybe)" },
      {
        list: [
          "If the parade (not counting your card) has **as many cards as your card's value or fewer**, nothing happens.",
          "Otherwise, count back from the end of the parade (not counting your card). Every card **beyond** that many positions is at risk, or \"in removal mode\".",
          {
            text: "From the cards at risk, you must take **all** that are:",
            sub: ["the **same colour** as your card, or", "of **value equal to or less than** your card."],
          },
          "A **0** puts **every** card in the parade at risk.",
          "Lay the cards you take face up in front of you, sorted by colour and overlapped so every value stays visible. Close up the gaps in the parade.",
        ],
      },
      { h: "3. Draw" },
      "Draw a card to get back to 5.",
      { h: "Example" },
      "The parade from the front: Blue 5, Green 0, Green 7, Red 3, Blue 7, Red 1, Green 4. You play Green 3. The last 3 cards (Blue 7, Red 1, Green 4) are safe. The other 4 are at risk, and you must take Green 0 and Green 7 (same colour) and Red 3 (value 3 or less). Blue 5 stays.",
    ],
    end: [
      { h: "Last round" },
      "The last round starts when **a player has collected all 6 colours**, or **the draw pile runs out**.",
      {
        list: [
          "**6th colour:** that player finishes their turn. Then everyone, including them, takes **one more turn** without drawing.",
          "**Draw pile empty:** everyone takes one more turn. The game ends when everyone has 4 cards left in hand.",
          "Collecting a 6th colour during the last round has no further effect.",
        ],
      },
    ],
    scoring: [
      {
        steps: [
          "Each player picks **2 cards** from their hand to discard, and adds the other 2 to their collection by colour. Cards still in the parade don't count.",
          "For each colour, whoever has the **most cards** in it turns them face down: they're worth **1 point each**. Tied players all count it this way.",
          "Everyone else scores the **sum of the values** of their cards in that colour.",
          "Add up all colours. The **lowest** total wins.",
        ],
      },
      {
        table: {
          head: ["Player", "Red", "Blue", "Purple", "Green", "Grey", "Orange", "Total"],
          rows: [
            ["A", "10+8+3 = 21", "**5 cards = 5**", "0", "4+2 = 6", "**3 cards = 3**", "–", "35"],
            ["B", "1+0 = 1", "8", "**4 cards = 4**", "–", "**3 cards = 3**", "10+1 = 11", "**27 (wins)**"],
            ["C", "**4 cards = 4**", "4+3 = 7", "2+1 = 3", "**4 cards = 4**", "10", "**3 cards = 3**", "31"],
          ],
        },
      },
    ],
    variants: [
      { h: "2 players" },
      "Only scoring changes: you score a colour at **1 point per card** only if you have **at least 2 more** cards in it than your opponent. Otherwise add up the values.",
    ],
    heckadeckNotes: ["This is a perfect fit: the original's 6 colours of 0–10 are exactly 6 Heckadeck suits of 0–10."],
  },
});
