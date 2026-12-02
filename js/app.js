/* =========================================================
   HERITAGE TRAIL — shared script
   Loaded after data.js on every page. Each page sets
   <body data-page="..."> and gets its own init below.
   ========================================================= */
{
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  localizeData();
  const tr = t;   // alias for places where a local variable is named t
  const eraOf = id => ERAS.find(e => e.id === id);
  const siteOf = id => SITES.find(s => s.id === id);
  const byAge = [...SITES].sort((a, b) => a.sortYear - b.sortYear);
  const short = s => s.short || s.name;

  /* ---------- colour helpers ---------- */
  const mix = (hex, to, t) => {
    const a = hex.match(/\w\w/g).map(h => parseInt(h, 16));
    const b = to.match(/\w\w/g).map(h => parseInt(h, 16));
    return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("");
  };

  /* ---------- monument silhouettes (local box 200 × 120, ground at y=120) ---------- */
  const F = "#f6ece0", S = "#dcc8b3";
  const arch = (x, y, w, h, c) => `<path d="M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}z" fill="${c}"/>`;
  const dome = (cx, y, r, fill = F) => `<path d="M${cx - r} ${y}a${r} ${r * 1.05} 0 0 1 ${r * 2} 0z" fill="${fill}"/><rect x="${cx - .8}" y="${y - r * 1.05 - 6}" width="1.6" height="7" fill="${fill}"/>`;

  const SHAPES = {
    city: c => `
      <path d="M0 120Q30 94 70 98Q110 90 140 99Q175 93 200 120z" fill="${S}"/>
      <rect x="28" y="70" width="44" height="34" fill="${F}"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${28 + i * 12}" y="63" width="7" height="8" fill="${F}"/>`).join("")}
      <rect x="94" y="80" width="30" height="22" fill="${S}"/>
      <rect x="140" y="64" width="30" height="38" fill="${F}"/>
      ${[0, 1, 2].map(i => `<rect x="${140 + i * 11}" y="57" width="7" height="8" fill="${F}"/>`).join("")}
      ${arch(150, 82, 10, 20, c)}`,
    vihara: c => `
      <rect x="6" y="104" width="188" height="16" fill="${S}"/>
      <rect x="32" y="84" width="136" height="20" fill="${F}"/><rect x="100" y="84" width="68" height="20" fill="${S}" opacity=".55"/>
      <rect x="54" y="64" width="92" height="20" fill="${F}"/><rect x="100" y="64" width="46" height="20" fill="${S}" opacity=".55"/>
      <rect x="74" y="46" width="52" height="18" fill="${F}"/><rect x="100" y="46" width="26" height="18" fill="${S}" opacity=".55"/>
      <rect x="89" y="30" width="22" height="16" fill="${F}"/>
      <rect x="93" y="84" width="14" height="36" fill="${c}" opacity=".45"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${40 + i * 21}" y="90" width="9" height="8" fill="${c}" opacity=".35"/>`).join("")}`,
    mosque: (c, n = 5, stars = false) => {
      const w = 160, step = w / n, r = Math.min(14, step / 2 - 2);
      return `
      <rect x="20" y="72" width="160" height="48" fill="${F}"/>
      <path d="M18 74Q100 62 182 74V78Q100 67 18 78z" fill="${S}"/>
      ${Array.from({ length: n }, (_, i) => dome(20 + step * (i + .5), 70, r)).join("")}
      ${Array.from({ length: n }, (_, i) => arch(20 + step * (i + .5) - 7, 90, 14, 30, c)).join("")}
      <rect x="12" y="58" width="12" height="62" fill="${S}"/>${dome(18, 58, 6, S)}
      <rect x="176" y="58" width="12" height="62" fill="${S}"/>${dome(182, 58, 6, S)}
      ${stars ? Array.from({ length: n }, (_, i) => `<circle cx="${20 + step * (i + .5)}" cy="${62}" r="2.4" fill="#2f63c8"/>`).join("") : ""}`;
    },
    temple: (c, spires = true) => `
      <rect x="34" y="102" width="132" height="18" fill="${S}"/>
      <rect x="44" y="64" width="112" height="38" fill="${F}"/>
      <path d="M40 66Q100 54 160 66V70Q100 59 40 70z" fill="${S}"/>
      <rect x="66" y="42" width="68" height="22" fill="${F}"/>
      <path d="M62 44Q100 34 138 44V47Q100 38 62 47z" fill="${S}"/>
      <rect x="84" y="26" width="32" height="16" fill="${F}"/>
      <path d="M81 28Q100 21 119 28V30Q100 24 81 30z" fill="${S}"/>
      ${spires ? [[100, 26, 13, 30], [72, 44, 8, 18], [128, 44, 8, 18], [50, 66, 8, 18], [150, 66, 8, 18]]
        .map(([x, y, w, h]) => `<path d="M${x - w} ${y}Q${x - w * .2} ${y - h * .7} ${x} ${y - h}Q${x + w * .2} ${y - h * .7} ${x + w} ${y}z" fill="${F}"/>`).join("") : ""}
      ${[0, 1, 2].map(i => arch(62 + i * 32, 76, 12, 26, c)).join("")}`,
    fort: c => `
      <rect x="8" y="78" width="184" height="42" fill="${S}"/>
      ${Array.from({ length: 14 }, (_, i) => `<rect x="${12 + i * 13}" y="72" width="7" height="7" fill="${S}"/>`).join("")}
      <rect x="146" y="60" width="34" height="22" fill="${F}"/>${dome(163, 60, 11)}
      <rect x="78" y="54" width="44" height="66" fill="${F}"/>
      <rect x="74" y="50" width="52" height="6" fill="${F}"/>
      ${arch(88, 72, 24, 48, c)}
      <rect x="6" y="62" width="24" height="58" fill="${F}"/>${dome(18, 62, 10)}
      <rect x="40" y="88" width="10" height="16" fill="${c}" opacity=".35"/>`,
    palace: c => `
      <rect x="6" y="72" width="188" height="48" fill="${F}"/>
      <rect x="6" y="92" width="188" height="3" fill="${S}"/>
      <rect x="80" y="48" width="40" height="24" fill="${F}"/>
      <path d="M76 49Q100 4 124 49z" fill="${F}"/><rect x="99" y="10" width="2" height="12" fill="${F}"/>
      ${Array.from({ length: 11 }, (_, i) => arch(14 + i * 16.4, 76, 8, 14, c)).join("")}
      ${Array.from({ length: 11 }, (_, i) => arch(14 + i * 16.4, 98, 8, 14, c)).join("")}
      <path d="M70 120L80 106H120L130 120z" fill="${S}"/>
      ${[0, 1, 2].map(i => `<rect x="${86 + i * 10}" y="54" width="5" height="12" fill="${c}" opacity=".5"/>`).join("")}`,
    town: c => [[4, 58, 46], [52, 48, 44], [98, 64, 48], [148, 52, 48]].map(([x, y, w], k) => `
      <rect x="${x}" y="${y}" width="${w}" height="${120 - y}" fill="${k % 2 ? S : F}"/>
      <rect x="${x - 2}" y="${y - 4}" width="${w + 4}" height="5" fill="${k % 2 ? F : S}"/>
      ${Array.from({ length: Math.floor((120 - y) / 22) }, (_, r) => [0, 1, 2].map(i =>
        arch(x + 6 + i * (w - 12) / 3 + 2, y + 8 + r * 22, 7, 14, c)).join("")).join("")}`).join(""),
    minar: () => {
      const col = (x, top, w = 14) => `<rect x="${x}" y="${top}" width="${w}" height="${108 - top}" fill="none" stroke="${F}" stroke-width="2.6"/>` +
        [1, 2].map(i => `<rect x="${x + i * w / 3 - .7}" y="${top}" width="1.4" height="${108 - top}" fill="${F}"/>`).join("");
      return `
      <circle cx="100" cy="56" r="34" fill="#d42a2a"/>
      <rect x="0" y="108" width="200" height="12" fill="${S}"/>
      ${col(46, 62)}${col(66, 50)}${col(120, 50)}${col(140, 62)}
      <path d="M88 108V42L94 30H116L112 42V108" fill="none" stroke="${F}" stroke-width="3"/>
      <path d="M94 30L90 22H118L116 30" fill="none" stroke="${F}" stroke-width="3"/>
      ${[95, 100, 105].map(x => `<rect x="${x}" y="40" width="1.4" height="68" fill="${F}"/>`).join("")}`;
    },
    memorial: () => Array.from({ length: 7 }, (_, i) => {
      const h = 46 + i * 11, half = 92 - i * 12;
      return `<path d="M${100 - half} 120L100 ${120 - h}L${100 + half} 120z" fill="${i % 2 ? S : F}"/>`;
    }).join("")
  };

  const SHAPE_OF = {
    "wari-bateshwar": c => `<g transform="translate(200 0) scale(-1 1)">${SHAPES.city(c)}</g>`,
    "sixty-dome-mosque": c => SHAPES.mosque(c, 7),
    "choto-sona-mosque": c => SHAPES.mosque(c, 5),
    "star-mosque": c => SHAPES.mosque(c, 3, true),
    "kantajew-temple": c => SHAPES.temple(c, false),
    "puthia-temples": c => SHAPES.temple(c, true)
  };
  const shapeFor = (site, c) => (SHAPE_OF[site.id] || SHAPES[site.type])(c);

  function cover(site) {
    const era = eraOf(site.era), top = mix(era.color.slice(1), "000000", .45), low = mix(era.color.slice(1), "ffffff", .25);
    const gid = "g-" + site.id + Math.random().toString(36).slice(2, 6);
    return `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(t("cover.aria", site.name))}">
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient></defs>
      <rect width="400" height="240" fill="url(#${gid})"/>
      <circle cx="318" cy="66" r="30" fill="#fff" opacity=".16"/>
      <g transform="translate(70 30) scale(1.3)">${shapeFor(site, top)}</g>
      <rect y="184" width="400" height="56" fill="${top}"/>
      <rect y="184" width="400" height="2" fill="#fff" opacity=".18"/>
    </svg>`;
  }
  const coverOrPhoto = s => s.photo ? `<img src="${esc(s.photo)}" alt="${esc(s.name)}" loading="lazy" onerror="this.remove()">${cover(s)}` : cover(s);
  const creditLine = s => s.credit ? `${t("photo.by")} <span lang="en">${esc(s.credit.author)}</span> · ${s.credit.licenseUrl ? `<a href="${esc(s.credit.licenseUrl)}" target="_blank" rel="noopener">${esc(s.credit.license)}</a>` : esc(s.credit.license)} · <a href="${esc(s.credit.source)}" target="_blank" rel="noopener">${t("photo.via")}</a>` : "";

  /* ---------- saved trail (one viewer's browser only) ---------- */
  const KEY = "heritage-trail-v1";
  let memory = [];
  const store = {
    get() { try { const v = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v.filter(siteOf) : memory; } catch { return memory; } },
    set(list) { memory = list; try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { } refreshSaved(); document.dispatchEvent(new Event("trail-changed")); },
    has(id) { return store.get().includes(id); },
    toggle(id) { const l = store.get(); store.set(l.includes(id) ? l.filter(x => x !== id) : [...l, id]); return store.has(id); }
  };
  function refreshSaved() {
    const n = store.get().length;
    $$(".trail-count").forEach(el => { el.textContent = num(n); el.hidden = !n; });
    $$("[data-save]").forEach(b => {
      const on = store.has(b.dataset.save);
      b.setAttribute("aria-pressed", on);
      b.textContent = t(b.dataset.big ? (on ? "save.bigOn" : "save.big") : (on ? "save.smallOn" : "save.small"));
    });
    if (document.body.dataset.page === "trail") renderTrail();
  }

  /* ---------- toast with optional undo ---------- */
  let toastTimer;
  function toast(msg, undo) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
    t.innerHTML = `<span>${esc(msg)}</span>${undo ? `<button type="button">${tr("undo")}</button>` : ""}`;
    if (undo) $("button", t).onclick = () => { undo(); t.classList.remove("show"); };
    t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 4000);
  }

  /* ---------- shared header + footer ---------- */
  const PAGES = [["index.html", "home"], ["explore.html", "explore"], ["timeline.html", "timeline"], ["map.html", "map"], ["trail.html", "trail"], ["about.html", "about"], ["contact.html", "contact"]].map(([h, id]) => [h, t("nav." + id), id]);
  const LOGO = `<svg viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="8" fill="#a6402a"/><g fill="#f6ece0"><rect x="5" y="25" width="24" height="4"/><rect x="8" y="20" width="18" height="5"/><rect x="11" y="15" width="12" height="5"/><rect x="14" y="9" width="6" height="6"/></g></svg>`;
  function chrome() {
    const page = document.body.dataset.page;
    const header = document.createElement("header");
    header.className = "top";
    header.innerHTML = `<div class="wrap">
      <a class="brand" href="index.html">${LOGO}<span>${t("brand.main")}<small>${t("brand.sub")}</small></span></a>
      <button class="lang-btn" type="button" lang="${LANG === "bn" ? "en" : "bn"}" aria-label="${t("lang.aria")}">${t("lang.button")}</button>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="${t("menu")}">☰</button>
      <nav class="nav" id="nav" aria-label="Main">${PAGES.map(([href, label, id]) =>
        `<a href="${href}"${id === page || (page === "site" && id === "explore") ? ' aria-current="page"' : ""}>${label}${id === "trail" ? '<span class="count trail-count" hidden></span>' : ""}</a>`).join("")}</nav>
    </div>`;
    document.body.prepend(header);
    const btn = $(".menu-btn", header), nav = $(".nav", header);
    btn.addEventListener("click", () => { const open = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", open); });
    $(".lang-btn", header).addEventListener("click", () => { try { localStorage.setItem(LANG_KEY, LANG === "bn" ? "en" : "bn"); } catch { } location.reload(); });

    const footer = document.createElement("footer");
    footer.innerHTML = `<div class="wrap"><div class="cols">
      <div><h4>${t("brand.main")}</h4><p>${t("footer.about")}</p></div>
      <div><h4>${t("footer.explore")}</h4>${PAGES.slice(1).map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}</div>
      <div><h4>${t("footer.eras")}</h4>${ERAS.map(e => `<a href="timeline.html#${e.id}">${esc(e.name)}</a>`).join("")}</div>
    </div><div class="fine">${t("footer.fine")}</div></div>`;
    document.body.append(footer);
  }

  /* ---------- cards ---------- */
  const eraTag = s => { const e = eraOf(s.era); return `<span class="tag era" style="background:${e.color}">${esc(e.name)}</span>`; };
  const unescoTag = s => s.unesco === "world" ? `<span class="tag unesco">${t("unesco.tag")}</span>` : "";
  const card = s => `<article class="card">
    <div class="cover">${coverOrPhoto(s)}${eraTag(s)}${unescoTag(s)}</div>
    <div class="card-body">
      <div class="meta">${esc(s.place)} · ${esc(s.built)}</div>
      <h3><a href="site.html#${s.id}">${esc(s.name)}</a></h3>
      <div class="bn muted">${esc(s.bn)}</div>
      <p>${esc(s.summary)}</p>
      <div class="card-foot"><span class="tag">${esc(TYPES[s.type])}</span><button class="btn small ghost" type="button" data-save="${s.id}" aria-pressed="false">${t("save.small")}</button></div>
    </div></article>`;

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-save]");
    if (!b) return;
    const id = b.dataset.save, on = store.toggle(id);
    toast(t(on ? "toast.added" : "toast.removed", short(siteOf(id))), () => store.toggle(id));
  });

  /* ---------- HOME ---------- */
  function initHome() {
    const order = ["mahasthangarh", "paharpur", "sixty-dome-mosque", "lalbagh-fort", "kantajew-temple", "star-mosque", "ahsan-manzil", "panam-nagar", "shaheed-minar", "national-martyrs-memorial"];
    const fr = $("#frieze");
    const gap = 160, x0 = 800 - (order.length * gap) / 2;
    fr.innerHTML = `<rect y="268" width="1600" height="40" fill="#7d2c1b"/><rect y="266" width="1600" height="3" fill="#f6ece0" opacity=".25"/>` +
      order.map((id, i) => `<a href="site.html#${id}" aria-label="${esc(siteOf(id).name)}"><g transform="translate(${x0 + i * gap + 2} 148)"><g opacity=".22" transform="translate(4 2)">${shapeFor(siteOf(id), "#000").replaceAll(F, "#000").replaceAll(S, "#000")}</g>${shapeFor(siteOf(id), "#a6402a")}</g></a>`).join("");

    $("#era-labels").innerHTML = ERAS.map(e => `<a href="timeline.html#${e.id}"><b>${esc(e.name)}</b>${esc(e.range)}</a>`).join("");
    const divs = new Set(SITES.map(s => s.division)).size;
    $("#stats").innerHTML = [[SITES.length, "stat.places"], [ERAS.length, "stat.eras"], [SITES.filter(s => s.unesco === "world").length, "stat.unesco"], [divs, "stat.divisions"]]
      .map(([n, l]) => `<div class="stat"><b>${num(n)}</b><span>${t(l)}</span></div>`).join("");
    $("#featured").innerHTML = SITES.filter(s => s.unesco === "world").map(card).join("");
    $("#eras").innerHTML = ERAS.map(e => {
      const list = byAge.filter(s => s.era === e.id);
      return `<a class="suggest" href="timeline.html#${e.id}" style="text-decoration:none;color:inherit;border-top:5px solid ${e.color}">
        <div class="muted" style="font-size:14px;font-weight:600">${esc(e.range)}</div><h3>${esc(e.name)}</h3>
        <p>${list.map(s => esc(short(s))).join(" · ")}</p></a>`;
    }).join("");
    $("#trails").innerHTML = TRAILS.map(trailCard).join("");
    bindTrailCards($("#trails"));
  }

  const trailCard = t => `<div class="suggest"><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p>
    <ol>${t.stops.map(id => `<li><a href="site.html#${id}">${esc(short(siteOf(id)))}</a></li>`).join("")}</ol>
    <button class="btn small" type="button" data-load-trail="${t.id}">${tr("trail.addAll", t.stops.length)}</button></div>`;
  function bindTrailCards(root) {
    root.addEventListener("click", e => {
      const b = e.target.closest("[data-load-trail]");
      if (!b) return;
      const t = TRAILS.find(x => x.id === b.dataset.loadTrail), before = store.get();
      const added = t.stops.filter(id => !before.includes(id));
      store.set([...before, ...added]);
      toast(added.length ? tr("toast.trailAdded", added.length, t.name) : tr("toast.trailAll"), added.length ? () => store.set(before) : null);
    });
  }

  /* ---------- EXPLORE ---------- */
  function initExplore() {
    const GROUPS = Object.fromEntries(["all", "ancient", "mosque", "temple", "royal", "town", "memorial"].map(k => [k, t("group." + k)]));
    const inGroup = (s, g) => g === "all" || (g === "ancient" && ["city", "vihara"].includes(s.type)) || (g === "royal" && ["fort", "palace"].includes(s.type)) ||
      (g === "memorial" && ["minar", "memorial"].includes(s.type)) || s.type === g;
    const state = { q: "", era: "all", group: "all", division: "all", unesco: false };

    $("#era-chips").innerHTML = [`<button class="chip" type="button" data-era="all" aria-pressed="true">${t("allEras")}</button>`]
      .concat(ERAS.map(e => `<button class="chip" type="button" data-era="${e.id}" aria-pressed="false"><span class="dot" style="background:${e.color}"></span>${esc(e.name)}</button>`)).join("");
    $("#type").innerHTML = Object.entries(GROUPS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");
    $("#division").innerHTML = `<option value="all">${t("allDivisions")}</option>` + [...new Set(SITES.map(s => s.division))].sort((a, b) => a.localeCompare(b)).map(d => `<option>${esc(d)}</option>`).join("");

    const render = () => {
      const q = state.q.trim().toLowerCase();
      const list = byAge.filter(s =>
        (state.era === "all" || s.era === state.era) && inGroup(s, state.group) &&
        (state.division === "all" || s.division === state.division) && (!state.unesco || s.unesco === "world") &&
        (!q || [s.name, s.short, s.bn, s.place, s.placeEn, s.district, s.division, s.builder, TYPES[s.type]].join(" ").toLowerCase().includes(q)));
      $("#count").textContent = t("explore.count", list.length, SITES.length);
      $("#results").innerHTML = list.length ? list.map(card).join("") :
        `<div class="empty" style="grid-column:1/-1"><h3>${t("explore.none")}</h3><p>${t("explore.noneP")}</p><button class="btn ghost" type="button" id="clear2">${t("explore.clear")}</button></div>`;
      $("#clear").hidden = !(q || state.era !== "all" || state.group !== "all" || state.division !== "all" || state.unesco);
      refreshSaved();
    };
    const reset = () => {
      Object.assign(state, { q: "", era: "all", group: "all", division: "all", unesco: false });
      $("#q").value = ""; $("#type").value = "all"; $("#division").value = "all"; $("#unesco").setAttribute("aria-pressed", "false");
      $$("#era-chips .chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.era === "all"));
      render();
    };
    $("#q").addEventListener("input", e => { state.q = e.target.value; render(); });
    $("#type").addEventListener("change", e => { state.group = e.target.value; render(); });
    $("#division").addEventListener("change", e => { state.division = e.target.value; render(); });
    $("#unesco").addEventListener("click", e => { state.unesco = !state.unesco; e.currentTarget.setAttribute("aria-pressed", state.unesco); render(); });
    $("#era-chips").addEventListener("click", e => {
      const c = e.target.closest("[data-era]"); if (!c) return;
      state.era = c.dataset.era; $$("#era-chips .chip").forEach(x => x.setAttribute("aria-pressed", x === c)); render();
    });
    $("#clear").addEventListener("click", reset);
    $("#results").addEventListener("click", e => { if (e.target.id === "clear2") reset(); });
    if (ERAS.some(e => e.id === location.hash.slice(1))) { state.era = location.hash.slice(1); $$("#era-chips .chip").forEach(x => x.setAttribute("aria-pressed", x.dataset.era === state.era)); }
    render();
  }

  /* ---------- SITE DETAIL ---------- */
  function initSite() {
    const show = () => {
      const s = siteOf(location.hash.slice(1));
      const main = $("#site");
      if (!s) {
        main.innerHTML = `<div class="wrap band"><div class="empty"><h2>${t("site.choose")}</h2><p>${t("site.chooseP")}</p><a class="btn" href="explore.html">${t("site.browse", SITES.length)}</a></div></div>`;
        document.title = t("title.site"); return;
      }
      const e = eraOf(s.era), i = byAge.indexOf(s), prev = byAge[i - 1], next = byAge[i + 1];
      const unescoLine = s.unesco === "world" ? s.unescoNote : s.unesco === "tentative" ? t("site.tentative") : t("site.notListed");
      const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${s.nameEn || s.name}, ${s.placeEn || s.place}, Bangladesh`);
      const commons = "https://commons.wikimedia.org/w/index.php?search=" + encodeURIComponent((s.nameEn || short(s)) + " Bangladesh") + "&title=Special:MediaSearch&type=image";
      document.title = `${short(s)} | ${t("title.suffix")}`;
      main.innerHTML = `<div class="band"><div class="wrap">
        <div class="crumbs"><a href="explore.html">${t("nav.explore")}</a> / <a href="explore.html#${e.id}">${esc(e.name)}</a> / ${esc(short(s))}</div>
        <div class="detail-hero">
          <div>
            <div class="detail-tags">${eraTag(s)}<span class="tag">${esc(TYPES[s.type])}</span>${unescoTag(s)}</div>
            <h1>${esc(s.name)}</h1>
            <div class="bn">${esc(s.bn)}</div>
            <p class="lead">${esc(s.summary)}</p>
            <div class="detail-actions">
              <button class="btn" type="button" data-save="${s.id}" data-big="1" aria-pressed="false">${t("save.big")}</button>
              <a class="btn ghost" href="${maps}" target="_blank" rel="noopener">${t("site.maps")}</a>
            </div>
          </div>
          <figure class="hero-fig"><div class="cover">${coverOrPhoto(s)}</div>${s.credit ? `<figcaption>${creditLine(s)}</figcaption>` : ""}</figure>
        </div>
        <dl class="facts" style="margin-top:32px">${s.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <div class="detail-body">
          <div class="story"><h2 style="margin-bottom:16px">${t("site.story")}</h2>${s.story.map(p => `<p>${esc(p)}</p>`).join("")}</div>
          <aside>
            <div class="panel"><h3>${t("site.glance")}</h3><dl class="kv">
              <dt>${t("site.where")}</dt><dd>${esc(s.place)}</dd><dt>${t("site.division")}</dt><dd>${esc(s.division)}</dd>
              <dt>${t("site.built")}</dt><dd>${esc(s.built)}</dd><dt>${t("site.by")}</dt><dd>${esc(s.builder)}</dd><dt>${t("site.unesco")}</dt><dd>${esc(unescoLine)}</dd></dl></div>
            ${hasMap ? `<div class="panel"><h3>${t("site.whereItIs")}</h3><div class="locator">${mapSVG({ show: [s], selected: s.id, compact: true, labels: false })}</div>
              <p class="muted" style="font-size:14px;margin:8px 0 0">${t("site.coords", s.lat.toFixed(4), s.lon.toFixed(4))} · <a href="map.html#${s.id}">${t("site.fullMap")}</a></p></div>` : ""}
            <div class="panel"><h3>${t("site.look")}</h3><ul>${s.look.map(l => `<li>${esc(l)}</li>`).join("")}</ul></div>
            <div class="panel"><h3>${t("site.sources")}</h3><ul>${s.sources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>
              <p style="font-size:14px;margin:10px 0 0"><a href="contact.html#correction-${s.id}">${t("site.correct")}</a></p>
              <p class="muted" style="font-size:14px;margin:6px 0 0">${t("site.photos")} <a href="${commons}" target="_blank" rel="noopener">${t("site.commons")}</a></p></div>
          </aside>
        </div>
        <nav class="pager" aria-label="${t("site.pager")}">
          ${prev ? `<a href="site.html#${prev.id}"><small>${t("site.older")}</small><b>${esc(short(prev))}</b></a>` : "<span></span>"}
          ${next ? `<a href="site.html#${next.id}" style="text-align:right"><small>${t("site.newer")}</small><b>${esc(short(next))}</b></a>` : "<span></span>"}
        </nav>
      </div></div>`;
      refreshSaved();
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", show);
    show();
  }

  /* ---------- TIMELINE ---------- */
  function initTimeline() {
    $("#jump").innerHTML = ERAS.map(e => `<a href="#${e.id}" style="background:${e.color}">${esc(e.name)}</a>`).join("");
    $("#eras").innerHTML = ERAS.map(e => `<section class="era-sec" id="${e.id}" style="--era:${e.color}">
      <div class="era-head"><div class="range" style="color:${e.color}">${esc(e.range)}</div><h2>${esc(e.name)}</h2><p>${esc(e.text)}</p></div>
      <ol class="era-list">${byAge.filter(s => s.era === e.id).map(s => `<li class="era-item">
        <a class="thumb" href="site.html#${s.id}" tabindex="-1" aria-hidden="true">${coverOrPhoto(s)}</a>
        <div><div class="when">${esc(s.built)}</div><h3><a href="site.html#${s.id}">${esc(s.name)}</a></h3>
        <div class="muted" style="font-size:14px">${esc(s.place)}</div><p>${esc(s.summary)}</p></div></li>`).join("")}</ol></section>`).join("");
  }

  /* ---------- MY TRAIL ---------- */
  function renderTrail() {
    const list = store.get().map(siteOf), box = $("#stops");
    if (!box) return;
    $("#trail-summary").innerHTML = list.length
      ? `${t("trail.summary", list.length, new Set(list.map(s => s.division)).size, new Set(list.map(s => s.era)).size)}
         <div class="trail-bar" aria-hidden="true">${list.map(s => `<span style="flex:1;background:${eraOf(s.era).color}" title="${esc(short(s))}"></span>`).join("")}</div>`
      : "";
    box.innerHTML = list.length ? list.map((s, i) => `<li class="stop">
        <a class="thumb" href="site.html#${s.id}" tabindex="-1" aria-hidden="true">${coverOrPhoto(s)}</a>
        <div><h3><a href="site.html#${s.id}">${esc(s.name)}</a></h3><div class="meta">${esc(s.place)} · ${esc(eraOf(s.era).name)}</div></div>
        <div class="stop-tools">
          <button class="icon-btn" type="button" data-move="${i}" data-dir="-1" aria-label="${esc(t("trail.up", short(s)))}" ${i === 0 ? "disabled" : ""}>↑</button>
          <button class="icon-btn" type="button" data-move="${i}" data-dir="1" aria-label="${esc(t("trail.down", short(s)))}" ${i === list.length - 1 ? "disabled" : ""}>↓</button>
          <button class="icon-btn" type="button" data-remove="${s.id}" aria-label="${esc(t("trail.remove", short(s)))}">✕</button>
        </div></li>`).join("")
      : `<li class="empty"><h3>${t("trail.empty")}</h3><p>${t("trail.emptyP")}</p><a class="btn" href="explore.html">${t("trail.explore")}</a></li>`;
    $("#trail-tools").hidden = !list.length;
    const rm = $("#trail-map");
    if (rm && hasMap) { rm.hidden = !list.length; rm.innerHTML = list.length ? `<h3 style="margin:0 0 10px">${t("trail.route")}</h3>${mapSVG({ route: list, labels: false })}<p class="muted" style="font-size:14px;margin:8px 0 0">${t("trail.routeNote")}</p>` : ""; }
  }
  function initTrail() {
    $("#suggested").innerHTML = TRAILS.map(trailCard).join("");
    bindTrailCards($("#suggested"));
    $("#stops").addEventListener("click", e => {
      const mv = e.target.closest("[data-move]"), rm = e.target.closest("[data-remove]");
      const list = store.get();
      if (mv) { const i = +mv.dataset.move, j = i + +mv.dataset.dir; [list[i], list[j]] = [list[j], list[i]]; store.set(list); $$(`[data-move="${j}"]`)[mv.dataset.dir === "-1" ? 0 : 1]?.focus(); }
      if (rm) { const before = [...list]; store.set(list.filter(x => x !== rm.dataset.remove)); toast(t("toast.removed", short(siteOf(rm.dataset.remove))), () => store.set(before)); }
    });
    $("#sort-age").addEventListener("click", () => { const before = store.get(); store.set([...before].sort((a, b) => siteOf(a).sortYear - siteOf(b).sortYear)); toast(t("toast.sorted"), () => store.set(before)); });
    $("#clear-trail").addEventListener("click", () => { const before = store.get(); store.set([]); toast(t("toast.cleared"), () => store.set(before)); });
    $("#copy-trail").addEventListener("click", async () => {
      const text = t("trail.copyTitle") + "\n" + store.get().map((id, i) => `${num(i + 1)}. ${siteOf(id).name} — ${siteOf(id).place}`).join("\n");
      try { await navigator.clipboard.writeText(text); toast(t("toast.copied")); }
      catch { const ta = $("#copy-fallback"); ta.hidden = false; ta.value = text; ta.select(); toast(t("toast.copyBlocked")); }
    });
    renderTrail();
  }


  /* ---------- MAP (outline: Natural Earth via js/map-data.js) ---------- */
  const hasMap = typeof BD_MAP !== "undefined";
  const proj = (lat, lon) => [(lon - BD_MAP.lon0) * BD_MAP.c * BD_MAP.k, (BD_MAP.lat0 - lat) * BD_MAP.k];
  const OLD_DHAKA = ["lalbagh-fort", "star-mosque", "ahsan-manzil", "shaheed-minar"];
  const LABEL_LEFT = new Set(["paharpur", "national-martyrs-memorial"]);
  const kmUnits = km => km / 111.32 * BD_MAP.k;           // 1° latitude ≈ 111.32 km

  function mapSVG({ show = SITES, selected = null, route = null, labels = true, compact = false } = {}) {
    const W = BD_MAP.w, H = BD_MAP.h, pad = 14;
    const visible = new Set(show.map(s => s.id));
    const solo = SITES.filter(s => !OLD_DHAKA.includes(s.id));
    const dhaka = SITES.filter(s => OLD_DHAKA.includes(s.id));
    const dVisible = dhaka.filter(s => visible.has(s.id));
    const [dx, dy] = proj(dhaka.reduce((a, s) => a + s.lat, 0) / dhaka.length, dhaka.reduce((a, s) => a + s.lon, 0) / dhaka.length);
    const r = compact ? 9 : 8, fs = compact ? 0 : 13;
    const pin = s => {
      const [x, y] = proj(s.lat, s.lon), on = visible.has(s.id), sel = selected === s.id, e = eraOf(s.era);
      const left = LABEL_LEFT.has(s.id);
      return `<g class="pin${on ? "" : " off"}${sel ? " sel" : ""}" data-id="${s.id}" ${on && !compact ? `tabindex="0" role="button" aria-label="${esc(s.name)}, ${esc(s.place)}"` : `aria-hidden="true"`}>
        ${sel ? `<circle class="ring" cx="${x}" cy="${y}" r="${r + 7}" stroke="${e.color}"/>` : ""}
        <circle cx="${x}" cy="${y}" r="${sel ? r + 2 : on ? r : 4}" fill="${on ? e.color : "currentColor"}"/>
        ${labels && on && (fs || sel) ? (s.id === "choto-sona-mosque" ? `<text x="${x - 6}" y="${y + r + 15}" font-size="${fs || 15}">${esc(short(s))}</text>` : `<text x="${left ? x - r - 5 : x + r + 5}" y="${y + 4.5}" text-anchor="${left ? "end" : "start"}" font-size="${fs || 15}">${esc(short(s))}</text>`) : ""}
      </g>`;
    };
    const cluster = dVisible.length && !compact && !(route) ? `<g class="pin cluster${dVisible.some(s => s.id === selected) ? " sel" : ""}" data-cluster="old-dhaka" tabindex="0" role="button" aria-label="${esc(t("map.clusterAria", dVisible.length))}">
        <circle cx="${dx}" cy="${dy}" r="12" fill="${dVisible.length === 1 ? eraOf(dVisible[0].era).color : "#1f1712"}"/>
        <text class="n" x="${dx}" y="${dy + 4.5}" text-anchor="middle" font-size="12">${num(dVisible.length)}</text>
        ${labels ? `<text x="${dx - 17}" y="${dy + 4.5}" text-anchor="end" font-size="${fs}">${t("map.oldDhaka")}</text>` : ""}</g>` : "";
    const dhakaPins = compact ? dhaka.map(pin).join("") : "";
    let routeSvg = "";
    if (route && route.length) {
      const pts = route.map(s => proj(s.lat, s.lon));
      routeSvg = `<polyline class="route" points="${pts.map(p => p.join(",")).join(" ")}"/>` +
        pts.map(([x, y], i) => `<g class="stop-no"><title>${num(i + 1)}. ${esc(short(route[i]))}</title><circle cx="${x}" cy="${y}" r="10"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11">${num(i + 1)}</text></g>`).join("");
    }
    const bar = kmUnits(100);
    return `<svg viewBox="${-pad} ${-pad} ${W + pad * 2} ${H + pad * 2}" class="bd-map" role="img" aria-label="${t("map.aria")}">
      <path class="land" d="${BD_MAP.path}"/>
      ${routeSvg}
      ${route ? "" : solo.map(pin).join("")}${dhakaPins}${cluster}
      ${compact ? "" : `<g class="scale" transform="translate(12 ${H - 18})"><rect width="${bar}" height="4"/><text y="-6" font-size="11">${t("km100")}</text></g>`}
    </svg>`;
  }

  function dhakaSVG({ show = SITES, selected = null } = {}) {
    const box = { lon0: 90.378, lon1: 90.418, lat0: 23.738, lat1: 23.700 }, k = 4200, c = BD_MAP.c;
    const P = (lat, lon) => [(lon - box.lon0) * c * k, (box.lat0 - lat) * k];
    const W = (box.lon1 - box.lon0) * c * k, H = (box.lat0 - box.lat1) * k, visible = new Set(show.map(s => s.id));
    const LEFT = new Set(["ahsan-manzil", "star-mosque"]);
    const pins = OLD_DHAKA.map(siteOf).map(s => {
      const [x, y] = P(s.lat, s.lon), on = visible.has(s.id), sel = selected === s.id, left = LEFT.has(s.id);
      return `<g class="pin${on ? "" : " off"}${sel ? " sel" : ""}" data-id="${s.id}" ${on ? `tabindex="0" role="button" aria-label="${esc(s.name)}"` : 'aria-hidden="true"'}>
        ${sel ? `<circle class="ring" cx="${x}" cy="${y}" r="9" stroke="${eraOf(s.era).color}"/>` : ""}
        <circle cx="${x}" cy="${y}" r="${sel ? 6 : 5}" fill="${on ? eraOf(s.era).color : "currentColor"}"/>
        <text x="${left ? x - 9 : x + 9}" y="${y + 3}" text-anchor="${left ? "end" : "start"}" font-size="8">${esc(short(s))}</text></g>`;
    }).join("");
    const km = k / 111.32;
    return `<svg viewBox="0 0 ${W} ${H}" class="bd-map dhaka" role="img" aria-label="${t("map.dhakaAria")}">
      <rect class="land" width="${W}" height="${H}" rx="8"/>${pins}
      <g class="scale" transform="translate(8 ${H - 8})"><rect width="${km}" height="2.5"/><text y="-4" font-size="7">${t("km1")}</text></g></svg>`;
  }

  function initMap() {
    const state = { era: "all", selected: null, route: false };
    $("#map-chips").innerHTML = [`<button class="chip" type="button" data-era="all" aria-pressed="true">${t("allEras")}</button>`]
      .concat(ERAS.map(e => `<button class="chip" type="button" data-era="${e.id}" aria-pressed="false"><span class="dot" style="background:${e.color}"></span>${esc(e.name)}</button>`)).join("");
    const shown = () => byAge.filter(s => state.era === "all" || s.era === state.era);
    const draw = () => {
      const list = shown(), trail = store.get().map(siteOf);
      const useRoute = state.route && trail.length > 0;
      $("#map").innerHTML = mapSVG({ show: list, selected: state.selected, route: useRoute ? trail : null });
      $("#dhaka").innerHTML = dhakaSVG({ show: list, selected: state.selected });
      $("#route-note").textContent = state.route ? (trail.length ? t("map.showing", trail.length) : t("map.emptyTrail")) : "";
      $("#map-list").innerHTML = list.map(s => `<li><button type="button" data-pick="${s.id}" aria-pressed="${state.selected === s.id}">
        <span class="dot" style="background:${eraOf(s.era).color}"></span><span><b>${esc(short(s))}</b><small>${esc(s.place)}</small></span></button></li>`).join("");
      const s = siteOf(state.selected);
      $("#map-card").innerHTML = s ? `<div class="cover">${coverOrPhoto(s)}${eraTag(s)}</div><div class="card-body">
          <div class="meta">${esc(s.place)} · ${esc(s.built)}</div><h3><a href="site.html#${s.id}">${esc(s.name)}</a></h3>
          <p>${esc(s.summary)}</p><div class="card-foot"><a class="btn small" href="site.html#${s.id}" style="position:relative;z-index:2">${t("map.read")}</a>
          <button class="btn small ghost" type="button" data-save="${s.id}" aria-pressed="false">${t("save.small")}</button></div></div>`
        : `<div class="card-body"><h3>${t("map.pick")}</h3><p class="muted">${t("map.pickP")}</p></div>`;
      refreshSaved();
    };
    const pick = id => { state.selected = state.selected === id ? null : id; draw(); if (state.selected && innerWidth < 860) $("#map-card").scrollIntoView({ behavior: "smooth", block: "nearest" }); };
    const onPin = e => {
      const p = e.target.closest(".pin"); if (!p) return;
      if (p.dataset.cluster) { $("#dhaka-wrap").scrollIntoView({ behavior: "smooth", block: "center" }); $("#dhaka-wrap").classList.add("flash"); setTimeout(() => $("#dhaka-wrap").classList.remove("flash"), 900); return; }
      if (!p.classList.contains("off")) pick(p.dataset.id);
    };
    ["#map", "#dhaka"].forEach(sel => {
      $(sel).addEventListener("click", onPin);
      $(sel).addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPin(e); } });
    });
    $("#map-list").addEventListener("click", e => { const b = e.target.closest("[data-pick]"); if (b) pick(b.dataset.pick); });
    $("#map-chips").addEventListener("click", e => {
      const c = e.target.closest("[data-era]"); if (!c) return;
      state.era = c.dataset.era; $$("#map-chips .chip").forEach(x => x.setAttribute("aria-pressed", x === c));
      if (state.selected && !shown().some(s => s.id === state.selected)) state.selected = null;
      draw();
    });
    $("#route-toggle").addEventListener("click", e => { state.route = !state.route; e.currentTarget.setAttribute("aria-pressed", state.route); draw(); });
    if (siteOf(location.hash.slice(1))) state.selected = location.hash.slice(1);
    document.addEventListener("trail-changed", draw);
    draw();
  }


  /* ---------- CONTACT (posts to php/contact.php) ---------- */
  function initContact() {
    const form = $("#contact-form"), sel = $("#site_id"), status = $("#form-status"), send = $("#send");
    sel.innerHTML = `<option value="">${t("contact.chooseSite")}</option>` + byAge.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("");
    const topic = () => form.elements.topic.value;
    const syncTopic = () => {
      const k = topic();
      $("#site-wrap").hidden = k === "suggestion";
      $("#site-label").textContent = tr(k === "correction" ? "contact.siteWhich" : "contact.siteOptional");
      $("#subject").placeholder = k === "general" ? "" : tr("contact.ph.subject." + k);
      $("#message").placeholder = k === "general" ? "" : tr("contact.ph.msg." + k);
    };
    const m = location.hash.match(/^#correction-([a-z0-9-]+)$/);
    if (m && siteOf(m[1])) { form.elements.topic.value = "correction"; sel.value = m[1]; }
    syncTopic();
    form.addEventListener("change", e => { if (e.target.name === "topic") { syncTopic(); clear("site_id"); } });
    const count = () => { $("#msg-count").textContent = t("contact.count", $("#message").value.length); };
    $("#message").addEventListener("input", count); count();

    const rules = {
      name: v => v.length >= 2 && v.length <= 80 || t("err.name"),
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || t("err.email"),
      subject: v => v.length >= 3 && v.length <= 150 || t("err.subject"),
      message: v => v.length >= 10 && v.length <= 3000 || t("err.message"),
      site_id: v => topic() !== "correction" || !!v || t("err.site")
    };
    const show = (f, msg) => { $("#err-" + f).textContent = msg; const el = form.elements[f]; el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", "err-" + f); };
    const clear = f => { $("#err-" + f).textContent = ""; form.elements[f].removeAttribute("aria-invalid"); };
    const check = f => { const r = rules[f](form.elements[f].value.trim()); r === true ? clear(f) : show(f, r); return r === true; };
    Object.keys(rules).forEach(f => form.elements[f].addEventListener("blur", () => { if (form.elements[f].value) check(f); }));

    const note = (kind, html) => { status.className = "form-note " + kind; status.innerHTML = html; };
    const NO_PHP = t("contact.noPhp");
    const langField = document.createElement("input"); langField.type = "hidden"; langField.name = "lang"; langField.value = LANG; form.append(langField);

    form.addEventListener("submit", async e => {
      e.preventDefault();
      const ok = Object.keys(rules).map(check).every(Boolean);
      if (!ok) { note("error", t("err.fix")); form.querySelector("[aria-invalid=true]")?.focus(); return; }
      if (location.protocol === "file:") { note("error", NO_PHP); return; }
      send.disabled = true; send.textContent = t("contact.sending"); note("", "");
      let res, data;
      try {
        res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        data = await res.json();
      } catch { data = null; }
      send.disabled = false; send.textContent = t("contact.send");
      if (!data) { note("error", NO_PHP); return; }
      if (data.ok) {
        form.innerHTML = `<div class="sent"><h2>${t("contact.sentH")}</h2><p>${t("contact.sentP", Number(data.id) || 0)}</p>
          <a class="btn ghost" href="contact.html">${t("contact.another")}</a></div>`;
        return;
      }
      if (data.errors) Object.entries(data.errors).forEach(([f, msg]) => form.elements[f] && show(f, msg));
      note("error", esc(data.error || t("err.generic")));
    });
  }

  /* ---------- ABOUT ---------- */
  function initAbout() {
    const all = new Map();
    SITES.forEach(s => s.sources.forEach(([t, u]) => all.set(u, t)));
    const pc = $("#photo-credits");
    if (pc) pc.innerHTML = byAge.filter(s => s.credit).map(s => `<li><a href="site.html#${s.id}">${esc(short(s))}</a> — ${creditLine(s)}</li>`).join("");
    $("#all-sources").innerHTML = [...all].sort((a, b) => a[1].localeCompare(b[1])).map(([u, t]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("");
  }

  /* ---------- boot ---------- */
  applyStaticText();
  chrome();
  ({ home: initHome, explore: initExplore, site: initSite, timeline: initTimeline, trail: initTrail, map: initMap, about: initAbout, contact: initContact }[document.body.dataset.page] || (() => { }))();
  refreshSaved();
}
