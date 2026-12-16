HECKA.addGame({
  id: "dungeon-bounty",
  name: "Dungeon Bounty",
  bgg: null,
  designers: ["Theo Peters", "Aaron Camponi"],
  year: 2020,
  players: { min: 1, max: 3 },
  tags: ["solo", "solitaire", "dungeon crawl", "cooperative", "one vs many"],
  status: "verified",
  source: "Dungeon Bounty rulebook (Noble Pig Games, 2020), in Reference Rules/. Two unclear spots are flagged in notes.",
  summary: "A bounty hunter clears a dungeon two cards at a time: equip weapons, cast spells and hoard gems to slay the Jacks, Queens and Kings, which grow tougher with every kill. Play solo, co-op with a dice-rolling Wild Mage, or against an Overlord.",

  cards: {
    suits: ["hearts", "diamonds", "spades", "clubs"],
    suitNote: "Use the four **classic** suits: each one is a different kind of item.",
    roles: [
      { label: "Item cards", ranks: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10"], desc: "Value 1–10. ♣ weapons, ♠ spell scrolls, ♦ gems, ♥ your strength track (kept out of the dungeon)." },
      { label: "Enemies", ranks: ["J", "Q", "K"], desc: "Health and bounty from the table below. All four suits, hearts included." },
    ],
    specials: [
      { id: "joker", qty: 2, role: "**Merchants**: trade gems for cards from the discard pile." },
      { id: "talisman", qty: 3, optional: true, role: "Co-op and three-player modes only: the Wild Mage's **Striking Staff**, **Paragon Diamond** and **Magic Tome**. Any three spare cards will do." },
    ],
  },

  components: [
    { name: "Six-sided die", qty: 1, type: "dice", short: "d6", note: "Co-op and three-player modes only (the Wild Mage).", optional: true },
    { name: "Pen and paper", qty: 1, type: "paper", short: "Paper", note: "For recording your score. The original also has play mats, a score chart and a turn token; none are needed.", optional: true },
  ],

  quickRef: [
    { h: "What each card is" },
    {
      table: {
        head: ["Card", "Is a…", "Use"],
        rows: [
          ["♣ {A}–10", "Weapon", "Equip up to 2; each must be ≤ your strength. Kept after attacking."],
          ["♠ {A}–10", "Spell scroll", "Hold any number. Discarded after use."],
          ["♦ {A}–10", "Gem", "Hold any number. Points at the end; pays merchants."],
          ["♥ {A}–10", "Strength", "Your health track; never in the dungeon."],
          ["{J} {Q} {K}", "Enemy", "Must be slain before you loot its cavern."],
          ["Joker", "Merchant", "Sells cards from the discard pile for gems."],
        ],
      },
    },
    { h: "Enemies (solo)" },
    {
      table: {
        head: ["Enemy", "Level 1 health", "Level 2 health", "Bounty"],
        rows: [["{J}", "5", "10", "10"], ["{Q}", "10", "20", "20"], ["{K}", "15", "30", "30"]],
      },
    },
    { note: "Add **+1 health per enemy you've already slain**. Score = bounties + gems." },
  ],

  rules: {
    overview: [
      "You're a bounty hunter paid to clear monsters out of the King's mines. The deck is the dungeon: each **cavern** is two cards, which may be weapons, spells, gems, merchants or enemies. Slay the enemies to claim their bounty and loot the cavern. Every kill makes you stronger, but also makes the next enemy tougher. Go through the dungeon twice; your score is your bounties plus the gems you're still carrying.",
    ],
    setup: [
      {
        steps: [
          "Take out the hearts {A}–10. This is your **strength** track. Stack them face up in order so the card on top shows your current strength (see Difficulty, below; Beginner starts at **5**). Keep the higher cards behind the stack, ready to add as you level up.",
          "Shuffle everything else (the ♣ ♠ ♦ {A}–10s, all 12 face cards and both Jokers) into the face-down **dungeon deck**.",
          "**Scout:** look at the top 5 cards of the dungeon deck. Choose one weapon, spell or gem to start with. Put the other four back on the top or bottom of the deck, in any order and mix you like.",
        ],
      },
    ],
    gameplay: [
      { h: "Caverns" },
      "Turn over the top two dungeon cards. This is a **cavern**.",
      {
        list: [
          "**Enemy present:** you must slay it before you can take anything. If both cards are enemies, fight them one at a time.",
          "**No enemies:** take one card and put the other in the dungeon discard pile.",
          "Taken cards go to the right place: ♣ to your weapon slots, ♠ to your spells, ♦ to your gems.",
        ],
      },
      { h: "Attacking" },
      "Add together any of your equipped weapons and spells. If the total reaches the enemy's health, it's slain. Weapons stay equipped; spells used go to the discard pile.",
      {
        list: [
          "Enemy health = base health (see quick reference) **+ 1 for each enemy you've slain so far**. For example, after 3 kills a level 1 {J} has 5 + 3 = 8 health.",
          "A spell spent on one enemy can't carry over to the other enemy in the same cavern. Excess is lost.",
          "**Slain:** the enemy leaves play into your bounty pile (it isn't discarded). Take the other cavern card, and raise your strength by 1 (add the next heart to the top of the track).",
        ],
      },
      { h: "Failing to slay" },
      "If you can't (or don't) slay it, choose one:",
      {
        list: [
          "**Take damage:** lose 1 strength.",
          "**Be looted:** the enemy steals one weapon, gem or spell of your choice.",
        ],
      },
      "Either way, the enemy, the other cavern card and anything looted go to the discard pile. If your strength drops below an equipped weapon's value, that weapon is looted and discarded too.",
      { h: "Weapons (♣)" },
      "You can equip **two**, each with a value no higher than your current strength. To take a better weapon, discard one you have equipped.",
      { h: "Combining items" },
      {
        list: [
          "**Cursed weapon (♠ + ♣):** cast a spell with the same number as an equipped weapon. For that attack the weapon counts double, plus the spell's value; e.g. 7♣ + 7♠ = 14 + 7 = **21**. The spell is discarded and the weapon goes back to normal.",
          "**Enchanted weapon (♦ + ♣):** attach a gem to an equipped weapon of the same number, at any time. The pair permanently counts as **double** the weapon (5♦ + 5♣ = 10). If it's looted, both cards are discarded. An attached gem doesn't score.",
          "**Volatile relic (♦ + ♠ + ♣):** combine a gem, spell and weapon of the same number for one attack worth all three added together and **doubled** (7 + 7 + 7 = 21 × 2 = **42**). It's then discarded. It ignores enemy powers and can hit both enemies in a cavern at once.",
        ],
      },
      { h: "Merchants (Jokers)" },
      "In a cavern with a merchant you can buy any cards from the dungeon discard pile with gems. A card's number is its minimum price in gems, and no change is given (a 10♦ could buy a 7♠ and a 3♣). You can't buy while an unslain enemy shares the cavern. If the merchant's cavern-mate is an item, you may take it before buying.",
      { h: "Aces (♠ ♣ ♦)" },
      "An Ace is a weak spell, weapon or gem worth 1. Alternatively, discard it to **clear a cavern** of one or both cards: they go to the **bottom** of the dungeon deck (only the Ace goes to the discard pile).",
      { h: "Enemy powers (Intermediate and harder)" },
      {
        table: {
          head: ["Enemy suit", "Power"],
          rows: [
            ["♣", "Takes only half damage from weapons"],
            ["♠", "Takes only half damage from spells"],
            ["♥", "Deals 2 strength damage if you don't let it loot"],
            ["♦", "Gains +1 health for every gem you hold"],
          ],
        },
      },
      "Halves round up (half of 11 is 6).",
      { h: "Levels" },
      "**Level 1** ends when every cavern is resolved. Shuffle the dungeon discard pile into a new dungeon deck and play **Level 2**, where enemy base health is **doubled**. If a single card is left at the end of a level, resolve it before moving on.",
    ],
    end: ["The game ends when Level 2's caverns are all resolved, or when your strength drops to **0**."],
    scoring: [
      "Add up the bounties of the enemies you slew ({J} 10, {Q} 20, {K} 30) plus the values of the gems you hold. Gems attached to weapons don't count.",
      {
        table: {
          head: ["Rank", "Beginner", "Intermediate", "Advanced", "Bloodlust"],
          rows: [
            ["Stable hand", "0–59", "0–49", "0–39", "0–34"],
            ["Tavern favourite", "60–119", "50–99", "40–79", "35–69"],
            ["Foot soldier", "120–179", "100–149", "80–119", "70–104"],
            ["Knight", "180–239", "150–194", "120–159", "105–139"],
            ["King's champion", "240+", "195–239", "160–199", "140–174"],
            ["Folk hero", "—", "240+", "200–239", "175–209"],
            ["Legend", "—", "—", "240+", "210–239"],
            ["Saviour of the world", "—", "—", "—", "240+"],
          ],
        },
      },
    ],
    variants: [
      { h: "Difficulty" },
      { table: { head: ["Level", "Starting strength", "Enemy powers"], rows: [["Beginner", "5", "No"], ["Intermediate", "5", "Yes"], ["Advanced", "3", "Yes"], ["Bloodlust", "1", "Yes"]] } },
      { h: "The Wild Mage (2-player co-op)" },
      "One player is the bounty hunter (normal rules) and one is the Wild Mage, who uses the same deck plus a d6 and three item cards. The Mage has no strength, but if the hunter dies, the Mage does too. Enemies are tougher:",
      { table: { head: ["Enemy", "Level 1 health", "Level 2 health", "Bounty"], rows: [["{J}", "15", "30", "10"], ["{Q}", "20", "40", "20"], ["{K}", "25", "50", "30"]] } },
      {
        list: [
          "After the hunter clears a cavern, and before the next is drawn, the Mage may take the **top card of the discard pile**. (When the hunter discards several cards at once they choose the order, so plan together.) The Mage holds at most 5 cards.",
          "When an enemy appears, the Mage rolls the die. Before rolling, they may play cards totalling a multiple of 10 for **+1 per 10** (10 + 5 + 6 + 9 = 30 → +3). Played cards go to the discard pile; if nothing new is discarded, the Mage may take one back.",
        ],
      },
      {
        table: {
          head: ["Roll (with bonuses)", "Attack"],
          rows: [["1", "Backfire"], ["2", "Miss"], ["3–4", "5"], ["5", "10"], ["6", "15"], ["7", "20"], ["8", "25"], ["9", "30"], ["10", "40"], ["11", "50"], ["12", "60"]],
        },
      },
      "A **backfire** costs the hunter 1 strength.",
      "**Crafting:** discard two or more cards of one suit that add up to exactly 10 to gain that suit's item (one of each at most):",
      {
        list: [
          "♣ **Striking Staff:** +5 to every attack.",
          "♦ **Paragon Diamond:** one reroll on every attack.",
          "♠ **Magic Tome:** +1 to every die roll.",
        ],
      },
      "Against ♦ enemies, count the Mage's gems as well as the hunter's, and the Mage's attacks are halved.",
      { h: "The Overlord (2-player versus)" },
      {
        list: [
          "The hunter starts at strength **8**, picks any one weapon from the deck to start with, and scouts without taking a card (only reordering the five). Level 2 health is **not** doubled.",
          "**Overlord turn:** draw the top two dungeon cards. Play at least one into the cavern; the other goes to your hand. You may then play a second card from your hand into the cavern, or else flip the next deck card into the second spot.",
          "You may hold up to 5 cards and must discard down to 5 before the hunter faces the cavern. Your discards, and cards you play, go to the **bottom** of the dungeon deck in any order, not the discard pile.",
          "When the deck runs out in either level, play two cards from your hand into the cavern (or your last one).",
          "If the hunter is much more or less experienced, raise or lower their starting strength.",
        ],
      },
      "**Card plays:** at any point in your turn, play cards from your hand for an effect. Choose one effect from the column; if all the cards are the same suit, choose two.",
      {
        table: {
          head: ["Cards in a row", "Effects"],
          rows: [
            ["2", "Add 3 to an enemy's health, **or** take one of the hunter's gems or spells into your hand"],
            ["3", "Add 6 to an enemy's health, **or** reduce the hunter's strength by 1"],
            ["4", "Add 12 to an enemy's health, **or** take one unenchanted weapon (or the gem from an enchanted one)"],
            ["5", "Add 24 to an enemy's health, **or** take one of the hunter's weapons, **or** reduce the hunter's strength by 2"],
          ],
        },
      },
      { note: "The rulebook says \"in a row\" without defining it. Read it as a run of consecutive numbers (e.g. 4-5-6)." },
      { h: "The Trio (3 players)" },
      "The hunter and Wild Mage team up against the Overlord. Use the Overlord setup and the co-op enemy health, without doubling in Level 2. The Overlord gains two extra effects: with **2 in a row**, take one of the Mage's cards; with **5 in a row**, take one of the Mage's crafted items.",
      { note: "The rulebook's Trio table lists the Level 2 {Q} at 30 while the text says health doesn't double. That looks like a misprint; keep it at 20 unless you want Queens tougher." },
    ],
    heckadeckNotes: [
      "Solo play uses one standard 54-card deck: the four classic suits {A}–{K} plus 2 Jokers. That's an exact fit.",
      "The rulebook lists a second standard deck for co-op and versus, but only the three Wild Mage item cards seem to come from it. Any three spare Heckadeck cards work; three Talismans are suggested above.",
      "Card values follow the game ({A} = 1, face cards are enemies with their own health), so the Heckadeck's {0}, {11} and Beast aren't used.",
    ],
  },
});
