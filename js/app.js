/*
 * Heckadeck Rules: a tiny static reference app.
 * Routes (hash based so it works straight from file://):
 *   #/              game list
 *   #/game/<id>     one game
 *   #/deck          the full deck
 */
(function () {
  const H = window.HECKA;
  const app = document.getElementById("app");

  // Fixed section order: every game page is laid out the same way.
  const SECTIONS = [
    { key: "overview", title: "Overview & goal" },
    { key: "setup", title: "Setup" },
    { key: "gameplay", title: "Gameplay" },
    { key: "end", title: "End of the game" },
    { key: "scoring", title: "Scoring" },
    { key: "variants", title: "Variants" },
    { key: "heckadeckNotes", title: "Heckadeck notes" },
  ];

  const ROLE_COLORS = ["#1f6feb", "#d97706", "#7c3aed", "#059669", "#db2777", "#0891b2"];

  const COMPONENT_ICONS = {
    dice: "🎲",
    tokens: "🪙",
    paper: "📝",
    board: "🗺️",
    timer: "⏳",
    other: "📦",
  };

  const ICON = {
    players: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14.5c2.4.2 4 1.8 4.5 4.5"/></svg>',
    time: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    cards: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="7" y="3" width="12" height="17" rx="2"/><path d="M4.5 6.5v12a2.5 2.5 0 0 0 2.5 2.5h8"/></svg>',
    age: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M5 21c.8-4 3.6-6 7-6s6.2 2 7 6"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  };

  const state = { q: "", players: null, cardsOnly: false };

  /* ---------- theme ---------- */

  function currentTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  function toggleTheme() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
    document.querySelectorAll(".theme-toggle").forEach((b) => (b.innerHTML = themeIcon()));
  }

  function themeIcon() {
    return currentTheme() === "dark" ? ICON.sun : ICON.moon;
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest(".theme-toggle")) toggleTheme();
  });

  /* ---------- helpers ---------- */

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Light inline formatting: **bold**, *italic*, {K} rank chips.
  function fmt(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/\{(0|A|[2-9]|10|11|J|Q|K|B)\}/g, '<span class="chip">$1</span>');
  }

  function suitIcon(id, size = 18) {
    const s = H.suits.find((x) => x.id === id);
    if (!s) return "";
    return `<svg class="suit-icon" width="${size}" height="${size}" viewBox="0 0 24 24" style="fill:var(--suit-${id}, ${s.color})" aria-label="${esc(s.name)}" role="img"><title>${esc(s.name)}</title>${H.suitIcons[id]}</svg>`;
  }

  function playersText(p) {
    if (!p) return "?";
    if (p.counts) return p.counts.join(" or ");
    return p.min === p.max ? `${p.min}` : `${p.min}–${p.max}`;
  }

  function supportsPlayers(p, n) {
    if (p.counts) return n === 8 ? p.counts.some((c) => c >= 8) : p.counts.includes(n);
    return n === 8 ? p.max >= 8 : n >= p.min && n <= p.max;
  }

  function suitCount(cards) {
    return Array.isArray(cards.suits) ? cards.suits.length : cards.suits || 0;
  }

  function usedRanks(cards) {
    const set = new Set();
    (cards.roles || []).forEach((r) => r.ranks.forEach((k) => set.add(k)));
    return H.ranks.filter((r) => set.has(r.id)).map((r) => r.id);
  }

  const sum = (arr, f) => (arr || []).reduce((n, x) => n + (f(x) || 0), 0);

  function specialsTotal(cards) {
    return sum(cards.specials, (s) => (s.optional ? 0 : s.qty));
  }

  function extrasTotal(cards) {
    return sum(cards.extras, (x) => x.qty) + sum(cards.exceptions, (x) => x.delta);
  }

  function totalCards(cards) {
    return suitCount(cards) * usedRanks(cards).length + specialsTotal(cards) + extrasTotal(cards);
  }

  // Number of cards, or a range when it changes with player count.
  function cardCountText(cards) {
    if (cards.byPlayers) {
      const counts = cards.byPlayers.map((p) => rowCards(cards, p));
      const lo = Math.min(...counts);
      const hi = Math.max(...counts);
      return lo === hi ? `${lo}` : `${lo}–${hi}`;
    }
    return `${totalCards(cards)}`;
  }

  function rowCards(cards, p) {
    if (p.cards != null) return p.cards;
    const suits = p.suits ?? suitCount(cards);
    return suits * usedRanks(cards).length + specialsTotal(cards) + extrasTotal(cards);
  }

  function hasComponents(g) {
    return (g.components || []).some((c) => !c.optional);
  }

  function statusBadge(status) {
    const map = {
      verified: ["ok", "From rulebook"],
      draft: ["warn", "Draft: unverified"],
      stub: ["muted", "Incomplete"],
    };
    const [cls, label] = map[status] || map.stub;
    return `<span class="badge badge-${cls}">${label}</span>`;
  }

  function bggLink(g) {
    const url = g.bgg
      ? `https://boardgamegeek.com/boardgame/${g.bgg}`
      : `https://boardgamegeek.com/geeksearch.php?action=search&objecttype=boardgame&q=${encodeURIComponent(g.name)}`;
    return `<a class="ext" href="${url}" target="_blank" rel="noopener">BoardGameGeek ↗</a>`;
  }

  /* ---------- content blocks ---------- */

  function renderBlocks(blocks) {
    return (blocks || [])
      .map((b) => {
        if (typeof b === "string") return `<p>${fmt(b)}</p>`;
        if (b.h) return `<h4>${fmt(b.h)}</h4>`;
        if (b.steps) return `<ol class="steps">${b.steps.map((x) => `<li>${renderItem(x)}</li>`).join("")}</ol>`;
        if (b.list) return `<ul>${b.list.map((x) => `<li>${renderItem(x)}</li>`).join("")}</ul>`;
        if (b.note) return `<div class="note">${fmt(b.note)}</div>`;
        if (b.table)
          return `<div class="table-wrap"><table><thead><tr>${b.table.head
            .map((h) => `<th>${fmt(h)}</th>`)
            .join("")}</tr></thead><tbody>${b.table.rows
            .map((r) => `<tr>${r.map((c) => `<td>${fmt(c)}</td>`).join("")}</tr>`)
            .join("")}</tbody></table></div>`;
        return "";
      })
      .join("");
  }

  // A list item can be a string, or {text, sub: [...]} for nesting.
  function renderItem(x) {
    if (typeof x === "string") return fmt(x);
    return `${fmt(x.text)}${x.sub ? `<ul>${x.sub.map((s) => `<li>${renderItem(s)}</li>`).join("")}</ul>` : ""}`;
  }

  /* ---------- views ---------- */

  function header(active) {
    return `
      <header class="site-header">
        <a href="#/" class="brand">
          <span class="brand-suits">${["hearts", "knives", "acorns", "planets"].map((s) => suitIcon(s, 16)).join("")}</span>
          Heckadeck Rules
        </a>
        <nav>
          <a href="#/" class="${active === "list" ? "active" : ""}">Games</a>
          <a href="#/deck" class="${active === "deck" ? "active" : ""}">The deck</a>
          <button class="theme-toggle" type="button" title="Toggle dark mode" aria-label="Toggle dark mode">${themeIcon()}</button>
        </nav>
      </header>`;
  }

  function filteredGames() {
    const q = state.q.trim().toLowerCase();
    return H.games
      .filter((g) => {
        if (q) {
          const hay = [g.name, g.summary, ...(g.designers || []), ...(g.tags || [])].join(" ").toLowerCase();
          if (!hay.includes(q)) return false;
        }
        if (state.players && !supportsPlayers(g.players, state.players)) return false;
        if (state.cardsOnly && hasComponents(g)) return false;
        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  function renderList() {
    const games = filteredGames();
    const playerBtns = [null, 1, 2, 3, 4, 5, 6, 7, 8]
      .map(
        (n) =>
          `<button class="pill ${state.players === n ? "on" : ""}" data-players="${n ?? ""}">${
            n === null ? "Any" : n === 8 ? "8+" : n
          }</button>`
      )
      .join("");

    const tiles = games
      .map((g) => {
        const extras = (g.components || []).filter((c) => !c.optional);
        return `
        <a class="tile" href="#/game/${esc(g.id)}">
          <div class="tile-top">
            <h3>${esc(g.name)}</h3>
            ${g.status !== "verified" ? statusBadge(g.status) : ""}
          </div>
          <p class="tile-summary">${fmt(g.summary || "")}</p>
          <div class="tile-meta">
            <span title="Players">${ICON.players} ${playersText(g.players)}</span>
            ${g.time ? `<span title="Play time">${ICON.time} ${esc(g.time)}</span>` : ""}
            <span title="Cards needed">${ICON.cards} ${cardCountText(g.cards)} cards</span>
          </div>
          <div class="tile-needs">
            ${
              extras.length
                ? extras.map((c) => `<span class="tag">${COMPONENT_ICONS[c.type] || COMPONENT_ICONS.other} ${esc(c.short || c.name)}</span>`).join("")
                : `<span class="tag tag-plain">Cards only</span>`
            }
          </div>
        </a>`;
      })
      .join("");

    app.innerHTML = `
      ${header("list")}
      <main class="container">
        <section class="filters">
          <input type="search" id="q" placeholder="Search games, designers, mechanics…" value="${esc(state.q)}" autocomplete="off">
          <div class="filter-row">
            <span class="filter-label">Players</span>
            <div class="pills">${playerBtns}</div>
          </div>
          <label class="check"><input type="checkbox" id="cardsOnly" ${state.cardsOnly ? "checked" : ""}> Cards only (nothing extra needed)</label>
        </section>
        <p class="count">${games.length} of ${H.games.length} games</p>
        <section class="grid">${tiles || `<p class="empty">No games match those filters.</p>`}</section>
      </main>`;

    const q = document.getElementById("q");
    q.addEventListener("input", (e) => {
      state.q = e.target.value;
      const pos = e.target.selectionStart;
      renderList();
      const again = document.getElementById("q");
      again.focus();
      again.setSelectionRange(pos, pos);
    });
    app.querySelectorAll("[data-players]").forEach((b) =>
      b.addEventListener("click", () => {
        state.players = b.dataset.players ? Number(b.dataset.players) : null;
        renderList();
      })
    );
    document.getElementById("cardsOnly").addEventListener("change", (e) => {
      state.cardsOnly = e.target.checked;
      renderList();
    });
  }

  function renderCardsPanel(g) {
    const c = g.cards;
    const used = usedRanks(c);
    const roles = (c.roles || []).map((r, i) => ({ ...r, color: r.color || ROLE_COLORS[i % ROLE_COLORS.length] }));
    const roleOf = (rankId) => roles.find((r) => r.ranks.includes(rankId));
    const rankLabel = (k) => H.ranks.find((x) => x.id === k)?.label ?? k;

    const strip = H.ranks
      .map((r) => {
        const role = roleOf(r.id);
        return role
          ? `<div class="rank used" style="--c:${role.color}" title="${esc(r.name)}: ${esc(role.label)}">${r.label}</div>`
          : `<div class="rank unused" title="${esc(r.name)}: not used">${r.label}</div>`;
      })
      .join("");

    const legend = roles
      .map(
        (r) => `
        <li><span class="swatch" style="background:${r.color}"></span>
          <span><strong>${esc(r.label)}</strong> <span class="muted">(${r.ranks.map(rankLabel).join(", ")})</span>${
          r.desc ? `<br><span class="role-desc">${fmt(r.desc)}</span>` : ""
        }</span></li>`
      )
      .join("");

    let suitsHtml;
    if (Array.isArray(c.suits)) {
      suitsHtml = `<div class="suit-row">${H.suits
        .map((s) => `<span class="suit ${c.suits.includes(s.id) ? "" : "faded"}">${suitIcon(s.id, 22)}<small>${esc(s.name)}</small></span>`)
        .join("")}</div>`;
    } else {
      suitsHtml =
        c.suits >= H.suits.length
          ? `<p class="big-line">All <strong>${H.suits.length}</strong> suits</p>`
          : `<p class="big-line">Any <strong>${c.suits}</strong> of the ${H.suits.length} suits</p>`;
    }

    const exceptions = (c.exceptions || []).map((x) => `<li>${fmt(x.text)}</li>`).join("");

    const extras = (c.extras || [])
      .map((x) => `<li><strong>${x.qty} × ${fmt(x.label)}</strong>${x.desc ? `: ${fmt(x.desc)}` : ""}</li>`)
      .join("");

    const specials = (c.specials || [])
      .map((s) => {
        const def = H.specials.find((x) => x.id === s.id);
        return `<li><strong>${s.qty} × ${esc(def ? def.name : s.id)}</strong>${s.optional ? ' <span class="badge badge-muted">optional</span>' : ""}${
          s.role ? `: ${fmt(s.role)}` : ""
        }</li>`;
      })
      .join("");

    let byPlayers = "";
    if (c.byPlayers) {
      const showRanks = c.byPlayers.some((p) => p.ranks);
      const head = ["Players", "Suits", ...(showRanks ? ["Ranks"] : []), "Cards", "Notes"];
      const rows = c.byPlayers.map((p) => [
        String(p.players),
        String(p.suits ?? suitCount(c)),
        ...(showRanks ? [p.ranks || "All shown"] : []),
        `**${rowCards(c, p)}**`,
        p.note || "",
      ]);
      byPlayers = `<h4>By player count</h4>${renderBlocks([{ table: { head, rows } }])}`;
    }

    const sc = suitCount(c);
    const formula = [
      `${sc} suit${sc === 1 ? "" : "s"} × ${used.length} rank${used.length === 1 ? "" : "s"}`,
      sum(c.extras, (x) => x.qty) ? `${sum(c.extras, (x) => x.qty)} extra` : "",
      specialsTotal(c) ? `${specialsTotal(c)} special` : "",
    ]
      .filter(Boolean)
      .join(" + ");

    const comps = g.components || [];
    const compsHtml = comps.length
      ? `<ul class="components">${comps
          .map(
            (x) => `<li><span class="comp-icon">${COMPONENT_ICONS[x.type] || COMPONENT_ICONS.other}</span>
              <span><strong>${x.qty ? esc(x.qty) + " × " : ""}${esc(x.name)}</strong>${x.optional ? ' <span class="badge badge-muted">optional</span>' : ""}${
              x.note ? `<br><span class="muted">${fmt(x.note)}</span>` : ""
            }</span></li>`
          )
          .join("")}</ul>`
      : `<p class="muted">Nothing else. Just the cards.</p>`;

    return `
      <section class="needs" id="sec-needs">
        <div class="needs-cards">
          <div class="needs-head">
            <h2>Cards you need</h2>
            <div class="total"><span>${totalCards(c)}</span> cards<small>${formula}</small>${
      c.byPlayers ? `<small>(${cardCountText(c)} by player count)</small>` : ""
    }</div>
          </div>
          ${suitsHtml}
          ${c.suitNote ? `<p class="muted">${fmt(c.suitNote)}</p>` : ""}
          <h4>Ranks from each suit</h4>
          <div class="rank-strip">${strip}</div>
          <ul class="legend">${legend}</ul>
          ${exceptions ? `<h4>Adjustments</h4><ul class="plain-list">${exceptions}</ul>` : ""}
          ${extras ? `<h4>Extra cards</h4><ul class="specials">${extras}</ul>` : ""}
          ${specials ? `<h4>Special cards</h4><ul class="specials">${specials}</ul>` : ""}
          ${byPlayers}
          ${c.note ? `<div class="note">${fmt(c.note)}</div>` : ""}
        </div>
        <div class="needs-other">
          <h2>Also need</h2>
          ${compsHtml}
        </div>
      </section>`;
  }

  function renderGame(id) {
    const g = H.games.find((x) => x.id === id);
    if (!g) {
      app.innerHTML = `${header()}<main class="container"><p class="empty">No game called “${esc(id)}”. <a href="#/">Back to the list</a></p></main>`;
      return;
    }
    const r = g.rules || {};
    const sectionsHtml = SECTIONS.map(
      (s) => `
      <section class="rules-section" id="sec-${s.key}">
        <h2>${s.title}</h2>
        ${r[s.key] && r[s.key].length ? renderBlocks(r[s.key]) : `<p class="missing">Not written yet. Add this from the rulebook.</p>`}
      </section>`
    ).join("");

    const toc = [
      ["needs", "What you need"],
      ...(g.quickRef ? [["quickref", "Quick reference"]] : []),
      ...SECTIONS.map((s) => [s.key, s.title]),
    ]
      .map(([k, t]) => `<a href="#" data-jump="sec-${k}">${t}</a>`)
      .join("");

    const credit = [g.designers && g.designers.join(", "), g.year].filter(Boolean).join(" · ");
    const pl = playersText(g.players);

    app.innerHTML = `
      ${header()}
      <main class="container game">
        <a href="#/" class="back">← All games</a>
        <div class="game-head">
          <div>
            <h1>${esc(g.name)}</h1>
            ${credit ? `<p class="credit">${esc(credit)}</p>` : ""}
          </div>
          <div class="game-meta">
            <span class="meta-chip">${ICON.players} ${pl} player${pl === "1" ? "" : "s"}</span>
            ${g.time ? `<span class="meta-chip">${ICON.time} ${esc(g.time)}</span>` : ""}
            ${g.ages ? `<span class="meta-chip">${ICON.age} ${esc(g.ages)}</span>` : ""}
            ${statusBadge(g.status)}
            ${bggLink(g)}
          </div>
        </div>
        ${g.summary ? `<p class="lede">${fmt(g.summary)}</p>` : ""}
        <div class="game-body">
          <aside class="toc">${toc}</aside>
          <div class="game-main">
            ${renderCardsPanel(g)}
            ${
              g.quickRef
                ? `<section class="quickref" id="sec-quickref"><h2>Quick reference</h2>${renderBlocks(g.quickRef)}</section>`
                : ""
            }
            ${sectionsHtml}
            ${g.source ? `<p class="source">Source: ${fmt(g.source)}</p>` : ""}
          </div>
        </div>
      </main>`;

    app.querySelectorAll("[data-jump]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById(a.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" });
      })
    );
    window.scrollTo(0, 0);
  }

  function renderDeck() {
    const head = `<tr><th></th>${H.ranks.map((r) => `<th class="${r.isNew ? "new" : ""}" title="${esc(r.name)}">${r.label}</th>`).join("")}</tr>`;
    const rows = H.suits
      .map(
        (s) =>
          `<tr><th class="suit-cell ${s.isNew ? "new" : ""}">${suitIcon(s.id, 18)} ${esc(s.name)}</th>${H.ranks
            .map(() => `<td><span class="dot" style="background:var(--suit-${s.id}, ${s.color})"></span></td>`)
            .join("")}</tr>`
      )
      .join("");
    const specials = H.specials
      .map((s) => `<tr><td><strong>${esc(s.name)}</strong></td><td>${s.qty}</td><td>${esc(s.desc)}</td></tr>`)
      .join("");
    const specialTotal = H.specials.reduce((n, s) => n + s.qty, 0);

    app.innerHTML = `
      ${header("deck")}
      <main class="container">
        <h1>The Heckadeck</h1>
        <p class="lede">${H.suits.length} suits × ${H.ranks.length} ranks = ${H.suits.length * H.ranks.length} suited cards, plus ${specialTotal} special cards: <strong>${
      H.suits.length * H.ranks.length + specialTotal
    } cards</strong>. Highlighted columns and rows are additions to a standard deck.</p>
        <div class="table-wrap"><table class="deck-table">${head}${rows}</table></div>
        <p class="muted">Rank B = Beast. When a game needs numbers above 11, the usual mapping on this site is J = 12, Q = 13, K = 14, Beast = 15.</p>
        <h2>Special cards</h2>
        <div class="table-wrap"><table><thead><tr><th>Card</th><th>Qty</th><th>Type</th></tr></thead><tbody>${specials}</tbody></table></div>
      </main>`;
    window.scrollTo(0, 0);
  }

  /* ---------- router ---------- */

  function route() {
    const h = location.hash.replace(/^#\/?/, "");
    const [view, arg] = h.split("/");
    if (view === "game" && arg) renderGame(decodeURIComponent(arg));
    else if (view === "deck") renderDeck();
    else renderList();
    const g = view === "game" && H.games.find((x) => x.id === decodeURIComponent(arg));
    document.title = g ? `${g.name} · Heckadeck Rules` : "Heckadeck Rules";
  }

  window.addEventListener("hashchange", route);
  route();
})();
