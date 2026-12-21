(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = matchMedia("(min-width: 900px)").matches;

  /* ---------- testi (it / en) ---------- */
  const T = {
    it: {
      "nav.features": "Cosa c'è dentro", "nav.tour": "Tour", "nav.pace": "Bot umani", "nav.download": "Scarica",
      "hero.tag": "Gratis. Offline. Nessuna pubblicità.", "hero.h1": "Scacchi che restano tuoi.",
      "hero.lead": "Un'app per giocare, studiare e allenarti senza account, senza abbonamenti e senza che i contenuti importanti stiano dietro un paywall. Funziona anche senza rete.",
      "hero.cta": "Scarica", "hero.cta2": "Guarda l'app",
      "f.kick": "Cosa c'è dentro", "f.h2": "Tutto quello che di solito si paga, già qui.",
      "f.bots.t": "Bot con una personalità", "f.bots.p": "Tredici avversari da 400 a 2600 Elo, ognuno con il suo stile. Filtri per pacchetto, stile e livello. I pacchetti di altri si importano con un file.",
      "f.why.t": "Capisci perché hai sbagliato", "f.why.p": "Non solo un voto alla mossa: l'analisi dice cosa hai lasciato in presa, quale matto hai perso, quale forchetta non hai visto.",
      "f.off.t": "Nessun account, nessun tracciamento", "f.off.p": "Partite, statistiche e impostazioni stanno sul tuo dispositivo. Le basi di dati si scaricano a richiesta, una volta sola.",
      "f.acad.t": "Trentatré lezioni e scacchiere in 3D", "f.acad.p": "Dalle regole al matto in due, con esercizi verificati da Stockfish. I puzzle arrivano dal database aperto di Lichess. Scacchiere e pezzi sono temi: si cambiano, si importano, si creano.",
      "f.lang.t": "Tredici lingue", "f.lang.p": "Interfaccia completa, scelta al primo avvio.",
      "t.kick": "Tour", "t.h2": "Quattro schermate, nessun trucco.",
      "t.1.t": "Gioca", "t.1.p": "Scegli il bot, la cadenza, il colore.",
      "t.2.t": "Accademia", "t.2.p": "Lezioni a passi con esercizi sulla scacchiera.",
      "t.3.t": "Bot", "t.3.p": "Libreria con filtri per pacchetto, stile ed Elo.",
      "t.4.t": "Temi", "t.4.p": "Scacchiere e pezzi indipendenti, anche in 3D.",
      "p.kick": "Bot umani", "p.h2": "Il bot pensa quanto servirebbe a una persona.",
      "p.p1": "Le mosse ovvie arrivano subito, le posizioni complicate richiedono calma. Il tempo dipende dalla difficoltà della posizione e dall'orologio, non dalla velocità del tuo telefono.",
      "p.p2": "In blitz non aspetti dodici secondi. In una partita lunga non ti risponde in un lampo. E nessun pacchetto bot può cambiare questo ritmo.",
      "p.long": "classica", "p.blitz": "blitz", "p.easy": "facile", "p.hard": "difficile",
      "d.kick": "Scarica", "d.h2": "Un installer per sistema.", "d.sub": "Nessuna registrazione. Ogni file ha il suo codice SHA256 per verificarlo.",
      "l.kick": "Trasparenza", "l.h2": "Cosa c'è sotto il cofano.", "l.note": "Il codice sorgente è disponibile su richiesta aprendo una issue nel repository.",
      "foot": "Gratis, offline, senza pubblicità.", "ai": "Questo sito è realizzato con l'aiuto dell'IA, sotto la direzione di una persona.", "aria.nav": "Principale", "aria.chart": "Tempo di pensiero in base alla difficoltà", "d.issue": "Problema noto: le aperture extra scaricate dall'app non compaiono ancora. La correzione arriva a gennaio.", "d.issue2": "Problema noto: su alcuni PC Windows il motore può fermarsi nelle partite motore contro motore, con l'errore \"engine process exited\". La correzione arriva a gennaio.", "l.pieces": "Pezzi cburnett", "l.puz": "Puzzle e aperture Lichess", "l.av": "Avatar dei bot",
      soon: "In arrivo", get: "Scarica", copy: "Copia SHA256", copied: "Copiato", err: "Non riesco a leggere l'elenco dei file. Riprova più tardi.", ver: "Versione",
      plat: { windows: "Windows 10/11 (64 bit)", "linux-appimage": "Linux, AppImage", "linux-deb": "Linux, Debian/Ubuntu (.deb)", android: "Android (APK)" },
      cmd: ["Dxf7 lascia il pezzo in presa: l'alfiere non lo difende più.", "Hai perso un matto in due: Dh5+ e poi Dxf7.", "Il cavallo in e5 attaccava re e torre insieme.", "Il pedone in a7 poteva promuovere subito."],
      state: ["analisi", "ragiono", "controllo"], badge: ["Nessun account", "Nessun tracciamento", "Funziona offline", "Nessuna pubblicità"]
    },
    en: {
      "nav.features": "What's inside", "nav.tour": "Tour", "nav.pace": "Human bots", "nav.download": "Download",
      "hero.tag": "Free. Offline. No ads.", "hero.h1": "Chess that stays yours.",
      "hero.lead": "An app to play, study and train with no account, no subscription and nothing important locked behind a paywall. It works without a connection.",
      "hero.cta": "Download", "hero.cta2": "See the app",
      "f.kick": "What's inside", "f.h2": "Everything that is usually paid, already here.",
      "f.bots.t": "Bots with a personality", "f.bots.p": "Thirteen opponents from 400 to 2600 Elo, each with their own style. Filter by pack, style and level. Other people's packs import from a single file.",
      "f.why.t": "Understand why you blundered", "f.why.p": "Not just a grade on the move: the analysis says what you left hanging, which mate you missed, which fork you did not see.",
      "f.off.t": "No account, no tracking", "f.off.p": "Games, stats and settings stay on your device. Data sets download on request, once.",
      "f.acad.t": "Thirty-three lessons and 3D boards", "f.acad.p": "From the rules to mate in two, with exercises checked by Stockfish. Puzzles come from the open Lichess database. Boards and pieces are themes: swap them, import them, make your own.",
      "f.lang.t": "Thirteen languages", "f.lang.p": "Full interface, chosen on first launch.",
      "t.kick": "Tour", "t.h2": "Four screens, no tricks.",
      "t.1.t": "Play", "t.1.p": "Pick the bot, the time control, the colour.",
      "t.2.t": "Academy", "t.2.p": "Step-by-step lessons with exercises on the board.",
      "t.3.t": "Bots", "t.3.p": "A library with filters for pack, style and Elo.",
      "t.4.t": "Themes", "t.4.p": "Independent boards and piece sets, 3D included.",
      "p.kick": "Human bots", "p.h2": "The bot thinks as long as a person would.",
      "p.p1": "Obvious moves come fast, tricky positions take time. Thinking time depends on how hard the position is and on the clock, not on how fast your phone is.",
      "p.p2": "In blitz you don't wait twelve seconds. In a long game it doesn't answer in a flash. And no bot pack can change that rhythm.",
      "p.long": "classical", "p.blitz": "blitz", "p.easy": "easy", "p.hard": "hard",
      "d.kick": "Download", "d.h2": "One installer per system.", "d.sub": "No sign-up. Every file comes with its SHA256 so you can verify it.",
      "l.kick": "Transparency", "l.h2": "What's under the hood.", "l.note": "Source code is available on request: open an issue in the repository.",
      "foot": "Free, offline, no ads.", "ai": "This website is AI-assisted, human-directed.", "aria.nav": "Main", "aria.chart": "Thinking time by position difficulty", "d.issue": "Known issue: extra openings downloaded in the app do not show up yet. The fix arrives in January.", "d.issue2": "Known issue: on some Windows PCs the engine can stop in engine vs engine games, with the error \"engine process exited\". The fix arrives in January.", "l.pieces": "cburnett pieces", "l.puz": "Lichess puzzles and openings", "l.av": "Bot avatars",
      soon: "Coming soon", get: "Download", copy: "Copy SHA256", copied: "Copied", err: "Could not read the file list. Try again later.", ver: "Version",
      plat: { windows: "Windows 10/11 (64-bit)", "linux-appimage": "Linux, AppImage", "linux-deb": "Linux, Debian/Ubuntu (.deb)", android: "Android (APK)" },
      cmd: ["Qxf7 leaves the piece hanging: the bishop no longer protects it.", "You missed mate in two: Qh5+ then Qxf7.", "The knight on e5 forked king and rook.", "The a7 pawn could have promoted right away."],
      state: ["analysing", "thinking", "checking"], badge: ["No account", "No tracking", "Works offline", "No ads"]
    }
  };
  let lang = (navigator.language || "it").toLowerCase().startsWith("it") ? "it" : "en";
  try { const saved = localStorage.getItem("cc-lang"); if (saved === "it" || saved === "en") lang = saved; } catch { /* ok */ }
  const tr = (k) => T[lang][k];
  function applyLang() {
    document.documentElement.dataset.lang = lang; document.documentElement.lang = lang;
    $$("[data-i]").forEach((el) => { const v = T[lang][el.dataset.i]; if (v) el.textContent = v; });
    $("#island").setAttribute("aria-label", T[lang]["aria.nav"]); $("svg[role=img]").setAttribute("aria-label", T[lang]["aria.chart"]);
    renderDownloads(); startCmd(); startBadge(); renderMarquee(); renderRail();
  }
  $("#lang").addEventListener("click", () => { lang = lang === "it" ? "en" : "it"; try { localStorage.setItem("cc-lang", lang); } catch { /* ok */ } applyLang(); });

  /* ---------- marquee ---------- */
  const WORDS = {
    it: ["Stockfish 19", "400 a 2600 Elo", "13 bot", "33 lezioni", "Scacchiera 3D", "Puzzle Lichess", "13 lingue", "Windows", "Linux", "Android", "Offline", "Nessuna pubblicità"],
    en: ["Stockfish 19", "400 to 2600 Elo", "13 bots", "33 lessons", "3D board", "Lichess puzzles", "13 languages", "Windows", "Linux", "Android", "Offline", "No ads"]
  };
  const track = $("#track");
  function renderMarquee() { const seg = WORDS[lang].map((w) => `<span>${w}</span>`).join(""); track.innerHTML = seg + seg + seg + seg; }
  /* ---------- bento: lista bot che si riordina da sola ---------- */
  const bots = [["Leo", 400, "leo"], ["Walter", 500, "walter"], ["Priya", 600, "priya"], ["Ruth", 700, "ruth"], ["Tomek", 800, "tomek"], ["Ines", 1200, "ines"], ["Lukas", 1400, "lukas"], ["Yuki", 1650, "yuki"], ["Omar", 1800, "omar"], ["Camila", 2000, "camila"], ["Viktor", 2200, "viktor"], ["Amara", 2400, "amara"], ["Sven", 2600, "sven"]];
  const list = $("#botList"); let order = bots.slice(0, 4).map((_, i) => i * 3 % bots.length);
  const rows = bots.map(([n, e, f]) => { const li = document.createElement("li"); li.className = "bot-row"; li.innerHTML = `<img src="assets/avatars/${f}.webp" alt="" width="28" height="28"><b>${n}</b><span>${e}</span>`; list.append(li); return li; });
  function layout() { rows.forEach((r, i) => { const p = order.indexOf(i); r.style.opacity = p < 0 ? 0 : 1; r.style.transform = `translateY(${(p < 0 ? 4 : p) * 49}px)`; }); }
  layout();
  if (!reduce) setInterval(() => { const out = order.pop(); let nxt; do { nxt = Math.floor(Math.random() * bots.length); } while (order.includes(nxt) || nxt === out); order.unshift(nxt); order.sort((a, b) => bots[a][1] - bots[b][1]); layout(); }, 2200);

  /* ---------- bento: riga di comando con macchina da scrivere ---------- */
  let cmdTimer = 0, cmdI = 0;
  function startCmd() {
    clearTimeout(cmdTimer); const el = $("#cmdLine"), st = $("#cmdState"); const lines = tr("cmd"), states = tr("state");
    if (reduce) { el.textContent = lines[0]; st.textContent = states[0]; return; }
    const run = () => {
      const line = lines[cmdI++ % lines.length]; let n = 0; st.textContent = states[1]; el.textContent = "";
      const type = () => { el.textContent = line.slice(0, ++n); if (n < line.length) cmdTimer = setTimeout(type, 28); else { st.textContent = states[2]; cmdTimer = setTimeout(run, 2600); } };
      cmdTimer = setTimeout(type, 500);
    };
    run();
  }
  /* ---------- bento: badge con effetto "overshoot" ---------- */
  let badgeTimer = 0, bi = 0;
  function startBadge() {
    clearTimeout(badgeTimer); const b = $("#badge"); const items = tr("badge");
    const next = () => { b.classList.remove("show"); void b.offsetWidth; b.textContent = items[bi++ % items.length]; b.classList.add("show"); badgeTimer = setTimeout(next, 3400); };
    next();
  }
  /* ---------- lezioni e lingue ---------- */
  const LESSONS = {
    it: ["Scacco matto", "Forchette", "Principi d'apertura", "Pedoni", "Torre e alfiere", "Il cavallo", "La donna", "Arrocco", "En passant", "Inchiodature", "Attacchi di scoperta", "Matto in uno", "Stallo", "Infilata", "Doppio attacco", "Matto in due"],
    en: ["Checkmate", "Forks", "Opening principles", "Pawns", "Rook and bishop", "The knight", "The queen", "Castling", "En passant", "Pins", "Discovered attacks", "Mate in one", "Stalemate", "Skewers", "Double attack", "Mate in two"]
  };
  function renderRail() { $("#rail").innerHTML = [...LESSONS[lang], ...LESSONS[lang]].map((l) => `<span>${l}</span>`).join(""); }
  const names = ["Italiano", "English", "Fran\u00e7ais", "Espa\u00f1ol", "Deutsch", "Portugu\u00eas", "\u0420\u0443\u0441\u0441\u043a\u0438\u0439", "Polski", "\u4e2d\u6587", "\u65e5\u672c\u8a9e", "\ud55c\uad6d\uc5b4", "T\u00fcrk\u00e7e", "Nederlands"];
  const lg = $("#langs"); lg.innerHTML = names.map((n) => `<span>${n}</span>`).join(""); const lspans = $$("span", lg); let li = 0;
  if (!reduce) setInterval(() => { lspans[li % lspans.length].classList.remove("on"); li++; lspans[li % lspans.length].classList.add("on"); }, 900); else lspans[0].classList.add("on");

  /* ---------- scarica: legge downloads.json (i pulsanti si attivano da soli quando c'è un url) ---------- */
  let dl = null, dlErr = false;
  const fmt = (b) => (b ? (b / 1048576).toFixed(0) + " MB" : "");
  function renderDownloads() {
    const ul = $("#dlList"), note = $("#dlNote");
    if (!dl) { note.textContent = dlErr ? tr("err") : ""; note.classList.toggle("err", dlErr); if (!dlErr) return; ul.innerHTML = ""; return; }
    note.textContent = `${tr("ver")} ${dl.version}`; note.classList.remove("err");
    ul.innerHTML = dl.items.map((it) => {
      const ready = typeof it.url === "string" && /^https:\/\//.test(it.url);
      const btn = ready ? `<a class="btn primary magnetic" href="${it.url}" rel="noopener"><span>${tr("get")}</span><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"/></svg></a>` : `<span class="btn soon">${tr("soon")}</span>`;
      const sha = it.sha256 ? `<div class="sha">SHA256 ${it.sha256}</div>` : "";
      return `<li class="dl-row"><div><div class="dl-name">${tr("plat")[it.id] || it.label}</div><div class="dl-meta">${it.file}${it.size ? " \u00b7 " + fmt(it.size) : ""}</div></div>${btn}${sha}</li>`;
    }).join("");
    magnetize();
  }
  fetch("downloads.json", { cache: "no-cache" }).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((j) => { dl = j; renderDownloads(); }).catch(() => { dlErr = true; renderDownloads(); });

  /* ---------- pulsanti magnetici ---------- */
  function magnetize() {
    if (reduce || !matchMedia("(hover: hover)").matches) return;
    $$(".magnetic").forEach((el) => {
      if (el.dataset.mg) return; el.dataset.mg = 1;
      const qx = gsap.quickTo(el, "x", { duration: .5, ease: "power3.out" }), qy = gsap.quickTo(el, "y", { duration: .5, ease: "power3.out" });
      el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); qx((e.clientX - (r.left + r.width / 2)) * .28); qy((e.clientY - (r.top + r.height / 2)) * .35); });
      el.addEventListener("pointerleave", () => { qx(0); qy(0); });
    });
  }

  /* ---------- luce del cursore, tilt del hero, spotlight sulle schede ---------- */
  if (matchMedia("(hover: hover)").matches && !reduce) {
    const spot = $(".spot");
    addEventListener("pointermove", (e) => { spot.style.setProperty("--mx", e.clientX + "px"); spot.style.setProperty("--my", e.clientY + "px"); }, { passive: true });
    $$(".tile").forEach((t) => t.addEventListener("pointermove", (e) => { const r = t.getBoundingClientRect(); t.style.setProperty("--x", e.clientX - r.left + "px"); t.style.setProperty("--y", e.clientY - r.top + "px"); }));
  }

  /* ---------- GSAP ---------- */
  applyLang();
  if (!window.gsap || !window.ScrollTrigger) { $$(".rv").forEach((e) => (e.style.opacity = 1)); return; }
  gsap.registerPlugin(ScrollTrigger); magnetize();

  // isola: si restringe scorrendo, barra di avanzamento
  const island = $("#island");
  ScrollTrigger.create({ start: 80, end: "max", onUpdate: (s) => { island.classList.toggle("min", s.scroll() > 80 && wide); gsap.set("#progress", { scaleX: s.progress }); } });

  if (!reduce) {
    // ingresso hero
    gsap.from([".hero .tag", ".hero h1", ".hero .lead", ".hero .cta", ".hero .plat"], { y: 26, opacity: 0, duration: 1, ease: "expo.out", stagger: .09, delay: .1 });
    gsap.from(".shot", { y: 60, opacity: 0, rotateX: 12, duration: 1.4, ease: "expo.out", stagger: .14, delay: .2 });
    gsap.from(".av", { scale: 0, duration: 1, ease: "back.out(2)", stagger: .1, delay: .9 });
    // tilt 3D con il mouse
    const art = $("#art");
    if (matchMedia("(hover: hover)").matches) {
      const rx = gsap.quickTo(art, "rotationY", { duration: 1.2, ease: "power3.out" }), ry = gsap.quickTo(art, "rotationX", { duration: 1.2, ease: "power3.out" });
      gsap.set(art, { transformPerspective: 1400, transformStyle: "preserve-3d" });
      $(".hero").addEventListener("pointermove", (e) => { rx((e.clientX / innerWidth - .5) * 9); ry(-(e.clientY / innerHeight - .5) * 6); });
    }
    // parallasse hero allo scroll
    gsap.to(".s2", { yPercent: -14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".s3", { yPercent: -28, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    // marquee: velocità e verso seguono lo scroll
    const total = () => track.scrollWidth / 4; let x = 0, dir = -1, boost = 0;
    gsap.ticker.add(() => { x += dir * (.5 + boost); boost *= .94; if (x <= -total()) x += total(); if (x > 0) x -= total(); gsap.set(track, { x }); });
    ScrollTrigger.create({ onUpdate: (s) => { dir = s.direction === 1 ? -1 : 1; boost = Math.min(Math.abs(s.getVelocity()) / 350, 9); } });

    // rivelazioni
    ["#features .sec-head > *", ".tile", ".pace-copy > *", ".chart", "#download .sec-head > *", ".lic .sec-head > *", ".lic-grid div", ".lic .note"].forEach((sel) => {
      $$(sel).forEach((el) => el.classList.add("rv"));
    });
    ScrollTrigger.batch(".rv", { start: "top 88%", once: true, onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1, ease: "expo.out", stagger: .08 }) });
    ScrollTrigger.batch(".dl-row:not(.skeleton)", { start: "top 92%", once: true });

    // tour orizzontale agganciato (solo desktop)
    if (wide) {
      const tt = $("#tourTrack"), pin = $("#tourPin");
      gsap.to(tt, { x: () => -(tt.scrollWidth - innerWidth + 48), ease: "none", scrollTrigger: { trigger: pin, start: "top top", end: () => "+=" + (tt.scrollWidth - innerWidth), pin: true, scrub: .6, invalidateOnRefresh: true } });
    }

    // curve del tempo di pensiero che si disegnano
    ["#curveL", "#curveB"].forEach((s, i) => {
      const p = $(s), len = p.getTotalLength(); gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(p, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut", delay: i * .35, scrollTrigger: { trigger: ".chart", start: "top 75%", once: true } });
    });
    gsap.from([".slowL", ".fastL"], { opacity: 0, duration: 1, delay: 1.6, scrollTrigger: { trigger: ".chart", start: "top 75%", once: true } });
  }
})();
