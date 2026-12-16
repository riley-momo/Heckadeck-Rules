/*
 * Copy this file to games/<game-id>.js, fill it in, and add a
 * <script src="games/<game-id>.js"></script> line to index.html.
 *
 * Any rules section you leave out shows "Not written yet" on the page,
 * so a half-done game still displays fine.
 *
 * Inline formatting allowed in any text:
 *   **bold**   *italic*   {K} → a little card-rank chip (0 A 2–10 11 J Q K B)
 *
 * Content blocks (used in rules.* and quickRef):
 *   "A plain paragraph"
 *   { h: "Sub-heading" }
 *   { steps: ["numbered", "list"] }
 *   { list: ["bullet", { text: "with nested", sub: ["items"] }] }
 *   { note: "Highlighted callout" }
 *   { table: { head: ["A", "B"], rows: [["1", "2"]] } }
 */
HECKA.addGame({
  id: "game-id",                 // URL slug, matches the file name
  name: "Game Name",
  bgg: null,                     // BoardGameGeek id (number in the BGG URL), or null
  designers: ["Designer"],
  year: null,
  players: { min: 2, max: 4 },  // or { counts: [2, 4] } for "2 or 4 players"
  time: "20 min",                // optional
  ages: "10+",                   // optional
  tags: [],                      // searchable keywords
  status: "draft",               // "verified" (from rulebook) | "draft" | "stub"
  source: "Where these rules came from.",
  summary: "One sentence: what you do and how you win.",

  // ----- What you need -----
  cards: {
    // Either a number ("any N suits") or a list of specific suit ids:
    // hearts diamonds spades clubs knives acorns planets clouds
    suits: 4,
    suitNote: "",                // optional
    // Every rank used comes from these roles. Ranks: 0 A 2 3 4 5 6 7 8 9 10 11 J Q K B
    roles: [
      { label: "Number cards", ranks: ["A", "2", "3"], desc: "What these cards do." },
    ],
    // Optional extra cards outside the suits × ranks grid, e.g. from unused suits (counted in the total):
    extras: [
      // { qty: 2, label: "Jesters", desc: "The {0} and {10} from one other suit." },
    ],
    // Optional per-suit tweaks; delta changes the total (use 0 for a swap):
    exceptions: [
      // { text: "**Green suit only:** swap its 5 for its {0}.", delta: 0 },
    ],
    // Optional special cards: traveler hunter watcher arrow talisman omnihedron joker crone darkness
    // optional: true = only for a variant, not counted in the total.
    specials: [
      // { id: "joker", qty: 2, role: "Wild", optional: false },
    ],
    // Optional, for games whose deck changes with player count.
    // Give `cards` explicitly when it isn't just suits × ranks.
    // byPlayers: [ { players: 2, suits: 4, ranks: "A–J", cards: 48, note: "15 each" } ],
    note: "",                    // optional callout under the cards
  },

  // type: dice | tokens | paper | board | timer | other
  // short: optional shorter label for the tag on the game list
  components: [
    // { name: "Six-sided dice", qty: 2, type: "dice", short: "Dice", note: "", optional: false },
  ],

  // Optional at-the-table cheat sheet, shown above the rules.
  quickRef: [],

  // Always shown in this order.
  rules: {
    overview: [],
    setup: [],
    gameplay: [],
    end: [],
    scoring: [],
    variants: [],
    heckadeckNotes: [],
  },
});
