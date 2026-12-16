/*
 * The Heckadeck itself: 160 cards.
 *   8 suits × 16 ranks = 128 suited cards
 *   + 32 special cards
 *
 * Suit colours here are just for this site; change them freely.
 * Composition from publisher/retailer listings; correct anything that
 * doesn't match your copy.
 */
window.HECKA = {
  games: [],
  addGame(game) {
    this.games.push(game);
  },

  suits: [
    { id: "hearts",   name: "Hearts",   color: "#c8323c", isNew: false },
    { id: "diamonds", name: "Diamonds", color: "#e0752d", isNew: false },
    { id: "spades",   name: "Spades",   color: "#2b2d42", isNew: false },
    { id: "clubs",    name: "Clubs",    color: "#2f7a4b", isNew: false },
    { id: "knives",   name: "Knives",   color: "#6b7280", isNew: true },
    { id: "acorns",   name: "Acorns",   color: "#8a5a2b", isNew: true },
    { id: "planets",  name: "Planets",  color: "#6d3fb5", isNew: true },
    { id: "clouds",   name: "Clouds",   color: "#2b7bb9", isNew: true },
  ],

  // Every suit has these 16 ranks, in this order.
  ranks: [
    { id: "0",  label: "0",  name: "Zero",   isNew: true },
    { id: "A",  label: "A",  name: "Ace" },
    { id: "2",  label: "2",  name: "Two" },
    { id: "3",  label: "3",  name: "Three" },
    { id: "4",  label: "4",  name: "Four" },
    { id: "5",  label: "5",  name: "Five" },
    { id: "6",  label: "6",  name: "Six" },
    { id: "7",  label: "7",  name: "Seven" },
    { id: "8",  label: "8",  name: "Eight" },
    { id: "9",  label: "9",  name: "Nine" },
    { id: "10", label: "10", name: "Ten" },
    { id: "11", label: "11", name: "Eleven", isNew: true },
    { id: "J",  label: "J",  name: "Jack" },
    { id: "Q",  label: "Q",  name: "Queen" },
    { id: "K",  label: "K",  name: "King" },
    { id: "B",  label: "B",  name: "Beast",  isNew: true },
  ],

  // The 32 cards outside the suits.
  specials: [
    { id: "traveler",   name: "Traveler",   qty: 4, desc: "Two-suited" },
    { id: "hunter",     name: "Hunter",     qty: 4, desc: "Two-suited" },
    { id: "watcher",    name: "Watcher",    qty: 1, desc: "All-suited" },
    { id: "arrow",      name: "Arrow",      qty: 8, desc: "Unsuited" },
    { id: "talisman",   name: "Talisman",   qty: 8, desc: "Unsuited, one per colour" },
    { id: "omnihedron", name: "Omnihedron", qty: 1, desc: "All-colour" },
    { id: "joker",      name: "Joker",      qty: 4, desc: "Unsuited" },
    { id: "crone",      name: "Crone",      qty: 1, desc: "Unsuited" },
    { id: "darkness",   name: "Darkness",   qty: 1, desc: "Unsuited" },
  ],
};

/* Small inline SVG icons for each suit (24×24 viewBox). */
HECKA.suitIcons = {
  hearts:   '<path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"/>',
  diamonds: '<path d="M12 2l7.5 10L12 22 4.5 12z"/>',
  spades:   '<path d="M12 2s8 6 8 11a4 4 0 0 1-6.6 3l1.1 5h-5l1.1-5A4 4 0 0 1 4 13c0-5 8-11 8-11z"/>',
  clubs:    '<circle cx="12" cy="7" r="4"/><circle cx="7" cy="13.5" r="4"/><circle cx="17" cy="13.5" r="4"/><path d="M10.5 13h3l1.5 9h-6z"/>',
  knives:   '<path d="M17.5 2.5c1.7 1.7.6 6-3.5 10.1L11 15.5 8.5 13l3-3C15.5 6 16 3.5 17.5 2.5z"/><path d="M9.6 15.8l-4.4 4.4a1.6 1.6 0 0 1-2.3-2.3l4.4-4.4z"/>',
  acorns:   '<path d="M4 9.5C4 6.5 7.6 4.5 12 4.5s8 2 8 5H4z"/><path d="M11.2 1.5h1.6v3.2h-1.6z"/><path d="M5.5 11h13c0 5.5-3.5 9.5-6.5 11-3-1.5-6.5-5.5-6.5-11z"/>',
  planets:  '<circle cx="12" cy="12" r="6"/><path d="M2.2 16.6c-.9-1.6 2.6-4.5 7.9-6.5s10.3-2.2 11.6-.6c.6.7.1 1.9-1.1 3.1l-.3-1c-1.7-.9-5.9-.4-10.1 1.2S3.6 16.4 3.6 18.1l-.4.2c-.5-.4-.8-1-1-1.7z"/>',
  clouds:   '<path d="M6.5 19a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.5-1.2A4.6 4.6 0 0 1 18 19z"/>',
};
