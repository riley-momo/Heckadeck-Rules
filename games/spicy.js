HECKA.addGame({
  id: "spicy",
  name: "Spicy",
  designers: ["Zoltán Győri"],
  year: 2020,
  players: { min: 2, max: 6 },
  time: "15–20 min",
  ages: "10+",
  tags: ["bluffing"],
  status: "verified",
  source: "Spicy rulebook (HeidelBÄR Games), in Reference Rules/. Player count from a published review. The Heckadeck version is a reduced deck (see notes).",
  summary: "Play cards face down, declare a higher number in the same spice, and bluff when you must. Get caught and you draw; catch someone and you take the pile.",

  cards: {
    suits: 6,
    suitNote: "Pair up 6 suits into the **3 spices**, e.g. **Chili** = Hearts + Diamonds, **Wasabi** = Clubs + Acorns, **Pepper** = Spades + Knives.",
    roles: [{ label: "Spicy cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10"], desc: "Values 1–10. {A} = 1." }],
    specials: [
      { id: "arrow", qty: 5, role: "**Wild number**: counts as any number, but has **no spice**." },
      { id: "talisman", qty: 5, role: "**Wild spice**: counts as any spice, but has **no number**." },
      { id: "traveler", qty: 3, role: "**Trophies** (+10 points each). Kept beside the deck, not shuffled in." },
      { id: "darkness", qty: 1, role: "**World's End** card." },
    ],
    note: "**Smaller deck than the original.** Spicy has 3 copies of each spice and number (100 cards), which would need 9 suits. This version uses 2 copies (70 cards in the draw deck), so expect shorter games and slightly different odds when bluffing.",
  },

  components: [{ name: "Pen & paper", type: "paper", optional: true, note: "For final scoring, or just count your piles." }],

  quickRef: [
    { h: "On your turn" },
    {
      list: [
        "**Play** 1 card face down and declare a number + spice. First card of a stack: 1, 2 or 3 in any spice. After that: **same spice, higher number**. After a 10, declare 1–3 in the same spice.",
        "**Or pass** and draw 1 card.",
      ],
    },
    { h: "Challenge" },
    "Anyone can challenge the top card: \"**Wrong number!**\" or \"**Wrong spice!**\". Only that trait is checked. The winner takes the whole stack as points; the loser draws 2.",
  ],

  rules: {
    overview: [
      "A bluffing game. Play cards face down onto a shared stack, claiming each is a higher number in the same spice. Anyone may challenge the claim. Win challenges to collect cards as points, and empty your hand to earn trophies. **Two trophies win instantly**; otherwise the most points wins.",
    ],
    setup: [
      {
        steps: [
          "Shuffle the spicy cards and wilds, and deal 6 cards to each player. The rest form the draw deck.",
          "Insert the World's End card into the deck. The original card shows how deep to put it for each player count; that chart isn't in the rulebook. **House rule:** slide it in about a quarter of the way up from the bottom.",
          "Put the 3 trophies next to the deck.",
          "The youngest player goes first.",
        ],
      },
    ],
    gameplay: [
      "Play goes clockwise until someone challenges.",
      { h: "Play a card" },
      "Play 1 card face down on the stack and **declare** a number and spice. The declaration may be a lie.",
      {
        list: [
          "**First card of a stack:** declare a 1, 2 or 3 in any spice.",
          "**Later cards:** declare the **same spice** with a **higher number**. After a 10, declare a 1, 2 or 3 of that spice.",
          "If you make an illegal declaration (e.g. the wrong spice), take your card back and pass.",
        ],
      },
      { h: "Or pass" },
      "Say \"pass\" and draw 1 card. The top card can still be challenged after a pass.",
      { note: "Don't look at face-down cards. Penalty: draw 1 card." },
      { h: "Challenge" },
      "Any player can put their hand on the stack and call **\"Wrong number!\"** or **\"Wrong spice!\"**. Reveal the top card: only the named trait matters. (Reveal without naming a trait and you lose the challenge.)",
      {
        list: [
          "If the trait is wrong, the challenger wins. Otherwise the player who played the card wins.",
          "**Wilds:** a wild number counts as every number but has no spice. A wild spice counts as every spice but has no number. Each is always wrong if challenged on the trait it lacks.",
          "**Winner:** takes the whole stack face down in front of them as points, without looking.",
          "**Loser:** draws 2 cards, then starts a new stack.",
        ],
      },
      { h: "Trophies" },
      "When you play your last card, announce it. (Forgot? Take it back, pass and draw 1.) Everyone decides whether to challenge before the next card is played. If nobody challenges, or you win the challenge, take a trophy. Otherwise play continues as normal. After taking a trophy, if the game isn't over, draw 6 cards.",
    ],
    end: [
      "The game ends immediately when:",
      { list: ["a player takes their **2nd trophy** (they win outright), or", "the **last trophy** is taken, or", "the **World's End** card appears on top of the draw deck. Stop drawing at once."] },
    ],
    scoring: [
      "Unless someone has two trophies: **+1** per won card, **+10** per trophy, **−1** per card in hand. Most points wins; ties share the win.",
      "Example: 1 trophy + 24 won cards − 4 in hand = **30**.",
    ],
    variants: [
      { h: "Spice It Up" },
      "Add one of these rules for the whole game (advanced players can add two):",
      {
        list: [
          "**We Love Chili (1–3):** when you could legally declare 1–3 in any spice, you may declare chili instead, switching the stack to chili.",
          "**Start It Up (1–3):** after an 8, 9 or 10 you may also declare 1, 2 or 3 (same spice).",
          "**Spice Raider (4):** when you declare a 4, put your hand on the stack. If it isn't challenged, you win all cards under your hand when the next card is played, and the stack continues with just that new card.",
          "**Change Your Luck (5):** when you declare a 5, add up to 2 more cards from hand under it and draw that many. Those extra cards aren't affected by challenges.",
          "**Turn It Up (6, 9):** 6 and 9 may be declared as each other. If either is challenged, a revealed 6 or 9 wins.",
          "**Copy Cat (1–10):** after another player plays, you may copy their declaration exactly, even out of turn. Play continues to your left. Copies can be copied (but not your own). A challenge after a copy cat is just \"Wrong!\": the copy cat wins only if **both** number and spice are right. It doesn't affect earlier cards.",
        ],
      },
    ],
    heckadeckNotes: [
      "Tell everyone the spice pairs before you start. A suit's spice is its pair, not the suit itself.",
      "If you have a second Heckadeck, 9 suits (3 per spice) gives you the original's full 100-card deck.",
    ],
  },
});
