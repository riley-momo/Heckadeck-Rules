HECKA.addGame({
  id: "regicide",
  name: "Regicide",
  designers: ["Paul Abrahams", "Luke Badger", "Andy Richdale"],
  players: { min: 1, max: 4 },
  tags: ["cooperative", "solo"],
  status: "verified",
  source: "Regicide rulebook (A4, v2), in Reference Rules/.",
  summary: "A co-op card battle. Defeat all 12 corrupted royals using suit powers to heal, draw, shield and double damage. If anyone can't absorb a counter-attack, everyone loses.",

  cards: {
    suits: ["hearts", "diamonds", "spades", "clubs"],
    suitNote: "Use the four **classic** suits, because each suit's power is tied to it.",
    roles: [
      { label: "Number cards", ranks: ["2", "3", "4", "5", "6", "7", "8", "9", "10"], desc: "Attack value = the number." },
      { label: "Animal Companions", ranks: ["A"], desc: "Count as 1. Can be paired with one other card." },
      { label: "Enemies (Castle deck)", ranks: ["J", "Q", "K"], desc: "The 12 enemies to defeat. Once defeated they may join the Tavern deck." },
    ],
    specials: [{ id: "joker", qty: 2, role: "**Jesters**: 0 with 1–2 players, 1 with 3 players, 2 with 4 players. Solo uses both for a special power." }],
  },

  components: [],

  quickRef: [
    { h: "Turn" },
    { steps: ["Play a card (or a combo) **or yield**.", "Activate its suit power.", "Deal damage. Enemy defeated?", "If not, suffer the enemy's attack by discarding cards."] },
    { h: "Suit powers" },
    {
      table: {
        head: ["Suit", "Power"],
        rows: [
          ["♥ Hearts", "Heal: shuffle the discard, put that many cards under the Tavern deck"],
          ["♦ Diamonds", "Draw: players draw that many cards in turn, up to max hand size"],
          ["♣ Clubs", "Double damage"],
          ["♠ Spades", "Shield: reduce this enemy's attack (cumulative)"],
        ],
      },
    },
    { h: "Enemies" },
    { table: { head: ["", "Attack", "Health"], rows: [["Jack", "10", "20"], ["Queen", "15", "30"], ["King", "20", "40"]] } },
  ],

  rules: {
    overview: [
      "A cooperative game. Together, defeat all 12 enemies (the 4 Jacks, then the 4 Queens, then the 4 Kings). Players play cards to deal damage, and each suit grants a special power. After each attack the enemy strikes back, and the current player must discard cards worth at least the enemy's attack. **If anyone can't, everyone loses.** Win by defeating the last King.",
    ],
    setup: [
      {
        steps: [
          "**Castle deck:** shuffle the 4 Kings and put them face down. Shuffle the 4 Queens and put them on top. Shuffle the 4 Jacks and put them on top of that. Flip the top card: a Jack, the first enemy.",
          "**Tavern deck:** shuffle all the 2–10s, the 4 Aces (Animal Companions) and the right number of Jesters (see table).",
          "Deal each player cards up to their maximum hand size.",
          "The player who most recently committed regicide goes first.",
        ],
      },
      { table: { head: ["Players", "Jesters", "Max hand size"], rows: [["1", "0 (see Solo)", "8"], ["2", "0", "7"], ["3", "1", "6"], ["4", "2", "5"]] } },
      "Discarded cards go to a shared face-up discard pile beside the Tavern deck.",
    ],
    gameplay: [
      { h: "Step 1: play a card or yield" },
      {
        list: [
          "**Play** a card in front of you. Its number is the attack value.",
          "**Combo:** 2, 3 or 4 cards of the same number with a total of 10 or less (pairs of 2–5, triples of 2 or 3, four 2s). All their suit powers apply at the combined value.",
          "**Animal Companion:** play it alone or paired with **one** other card (not a Jester), including another companion. It adds 1, and its suit power applies too. It can't join a combo.",
          "**Yield:** skip straight to Step 4. You can't yield if every other player yielded on their last turn.",
        ],
      },
      { h: "Step 2: activate the suit power" },
      "Red suit powers resolve now; black suit powers take effect in later steps. Powers are mandatory.",
      {
        list: [
          "**♥ Hearts, heal:** shuffle the discard pile, count out cards equal to the attack value, put them face down under the Tavern deck (no peeking), then return the rest face up.",
          "**♦ Diamonds, draw:** you draw 1, then the other players in clockwise order, one card at a time, until cards equal to the attack value are drawn. Skip players at max hand size. No penalty if the Tavern deck runs out.",
          "**♣ Clubs, double damage:** in Step 3, this card's damage counts double.",
          "**♠ Spades, shield:** in Step 4, the enemy's attack is reduced by this value. Shields from all players add up until this enemy is defeated.",
          "If Hearts and Diamonds resolve together, heal first, then draw.",
        ],
      },
      { h: "Enemy immunity" },
      "An enemy is **immune to its own suit's power**. For example, diamonds draw nothing against the Jack of Diamonds, though they still deal damage. A Jester cancels the immunity.",
      { h: "Step 3: deal damage" },
      "Add the damage to the total dealt to this enemy by all players. If it reaches the enemy's **health**:",
      {
        steps: [
          "Put the enemy in the discard pile. If the damage was **exactly** equal to its health, put it face down on top of the Tavern deck instead.",
          "Discard all cards played against it.",
          "Reveal the next Castle card.",
          "The player who defeated it **skips Step 4** and starts a new turn against the new enemy.",
        ],
      },
      { h: "Step 4: suffer damage" },
      "The enemy attacks the current player for its attack value minus all spades played against it. Discard cards from your hand, one at a time, totalling **at least** that much (Animal Companions count 1, Jesters 0). An empty hand is fine. If you can't cover it, **everyone loses**. Otherwise play passes clockwise.",
      { h: "The Jester" },
      "Played alone in Step 1 with value 0, it cancels the enemy's immunity. Spades played earlier start working against a Spades enemy, but earlier clubs don't retroactively double. Skip Steps 3 and 4. The Jester's player then **chooses who goes next**. Until that player starts, everyone may say in general terms whether they'd like to go (\"I have a good play\"), but not reveal their cards.",
      { h: "Defeated enemies in hand" },
      "Jacks count as 10, Queens 15 and Kings 20, both for attacking and for discarding. Their suit power works as normal.",
      { h: "Communication" },
      "You may not reveal or hint at your hand (\"I've got a 10 of clubs\", \"I hope someone plays a diamond\"). Public facts are fine (\"I have two cards\", \"3 cards left in the Tavern\").",
    ],
    end: [
      "**Win:** defeat the last King.",
      "**Lose:** a player can't discard enough to cover an attack, or a player can't play a card or yield on their turn.",
    ],
    scoring: ["Co-op: you win or lose together. In solo play, the number of Jesters used sets your medal (see Variants)."],
    variants: [
      { h: "Solo" },
      {
        list: [
          "Set both Jesters aside. Play a single hand of up to 8 cards.",
          "Twice per game you may flip a Jester to **discard your hand and refill to 8**. This doesn't count as drawing for Diamond immunity and doesn't cancel immunity. Use it at the start of Step 1, or at the start of Step 4 before taking damage.",
          "Win with 2 Jesters used = **Bronze**, 1 = **Silver**, 0 = **Gold**.",
        ],
      },
    ],
    heckadeckNotes: [
      "Regicide is played with a standard 54-card deck, so this is a perfect fit: the four classic suits plus 2 Jokers.",
      "The new suits have no powers in Regicide. Leave them in the box.",
    ],
  },
});
