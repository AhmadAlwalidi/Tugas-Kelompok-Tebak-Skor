/* ============================================================
   TEBAK SKOR 26 — APP LOGIC
   Semua data tersimpan di localStorage (memory storage browser).
   Data jadwal & venue 16 Besar sesuai jadwal RESMI FIFA
   (dikonfirmasi dari fifa.com, Sky Sports, 101greatgoals.com,
   sim2026.com — per 23 Juni 2026).
   ============================================================ */

(function () {
  "use strict";

  /* ----------------------------------------------------------
     1. DATA RESMI: 48 NEGARA PESERTA + BENDERA
     ---------------------------------------------------------- */
  const COUNTRIES = [
    { name: "Amerika Serikat", flag: "🇺🇸" }, { name: "Kanada", flag: "🇨🇦" },
    { name: "Meksiko", flag: "🇲🇽" }, { name: "Argentina", flag: "🇦🇷" },
    { name: "Brasil", flag: "🇧🇷" }, { name: "Prancis", flag: "🇫🇷" },
    { name: "Inggris", flag: "🏴" }, { name: "Spanyol", flag: "🇪🇸" },
    { name: "Portugal", flag: "🇵🇹" }, { name: "Jerman", flag: "🇩🇪" },
    { name: "Belanda", flag: "🇳🇱" }, { name: "Belgia", flag: "🇧🇪" },
    { name: "Kroasia", flag: "🇭🇷" }, { name: "Uruguay", flag: "🇺🇾" },
    { name: "Kolombia", flag: "🇨🇴" }, { name: "Ekuador", flag: "🇪🇨" },
    { name: "Maroko", flag: "🇲🇦" }, { name: "Senegal", flag: "🇸🇳" },
    { name: "Jepang", flag: "🇯🇵" }, { name: "Korea Selatan", flag: "🇰🇷" },
    { name: "Iran", flag: "🇮🇷" }, { name: "Arab Saudi", flag: "🇸🇦" },
    { name: "Australia", flag: "🇦🇺" }, { name: "Swiss", flag: "🇨🇭" },
    { name: "Qatar", flag: "🇶🇦" },
    { name: "Mesir", flag: "🇪🇬" }, { name: "Ghana", flag: "🇬🇭" },
    { name: "Tunisia", flag: "🇹🇳" }, { name: "Aljazair", flag: "🇩🇿" },
    { name: "Pantai Gading", flag: "🇨🇮" }, { name: "Paraguay", flag: "🇵🇾" },
    { name: "Selandia Baru", flag: "🇳🇿" },
    { name: "Yordania", flag: "🇯🇴" }, { name: "Uzbekistan", flag: "🇺🇿" },
    { name: "Cabo Verde", flag: "🇨🇻" }, { name: "Skotlandia", flag: "🏴" },
    { name: "Ukraina", flag: "🇺🇦" }, { name: "Turki", flag: "🇹🇷" },
    { name: "Republik Demokratik Kongo", flag: "🇨🇩" }, { name: "Haiti", flag: "🇭🇹" },
    { name: "Irak", flag: "🇮🇶" }, { name: "Norwegia", flag: "🇳🇴" },
    { name: "Austria", flag: "🇦🇹" }, { name: "Bosnia dan Herzegovina", flag: "🇧🇦" },
    { name: "Curacao", flag: "🇨🇼" }, { name: "Republik Ceko", flag: "🇨🇿" },
    { name: "Afrika Selatan", flag: "🇿🇦" }, { name: "Panama", flag: "🇵🇦" }
  ];

  function flagFor(countryName) {
    const found = COUNTRIES.find(
      (c) => c.name.toLowerCase() === String(countryName).toLowerCase()
    );
    return found ? found.flag : "🏳️";
  }

  /* ----------------------------------------------------------
     2. DATA RESMI: JADWAL BABAK 16 BESAR FIFA WORLD CUP 2026
     ---------------------------------------------------------- */
  // Sumber: fifa.com/knockout-stage-match-schedule-bracket,
  //         Sky Sports, 101greatgoals.com, sim2026.com (konsisten).
  // Babak 16 Besar dimainkan 4-7 Juli 2026 (BUKAN 5-8 Juli seperti
  // pernah salah dikutip media). Nama tim memakai notasi resmi FIFA
  // "Pemenang Match #" karena Babak 32 Besar baru berakhir 3 Juli 2026.
  const DEFAULT_MATCHES = [
    {
      id: "M89",
      label: "Match 89",
      date: "2026-07-04",
      dateLabel: "Sabtu, 4 Juli 2026",
      time: "22:00 waktu setempat",
      venue: "Philadelphia Stadium (Lincoln Financial Field)",
      teamA: "Pemenang Match 74",
      teamB: "Pemenang Match 77",
      flagA: "🏳️", flagB: "🏳️"
    },
    {
      id: "M90",
      label: "Match 90",
      date: "2026-07-04",
      dateLabel: "Sabtu, 4 Juli 2026",
      time: "18:00 waktu setempat",
      venue: "Houston Stadium (NRG Stadium)",
      teamA: "Pemenang Match 73",
      teamB: "Pemenang Match 75",
      flagA: "🏳️", flagB: "🏳️"
    },
    {
      id: "M91",
      label: "Match 91",
      date: "2026-07-05",
      dateLabel: "Minggu, 5 Juli 2026",
      time: "21:00 waktu setempat",
      venue: "New York New Jersey Stadium (MetLife Stadium)",
      teamA: "Pemenang Match 76",
      teamB: "Pemenang Match 78",
      flagA: "🏳️", flagB: "🏳️"
    },
    {
      id: "M92",
      label: "Match 92",
      date: "2026-07-05",
      dateLabel: "Minggu, 5 Juli 2026",
      time: "01:00 dini hari waktu setempat",
      venue: "Mexico City Stadium (Estadio Azteca)",
      teamA: "Pemenang Match 79",
      teamB: "Pemenang Match 80",
      flagA: "🏳️", flagB: "🏳️"
    },
    {
      id: "M93",
      label: "Match 93",
      date: "2026-07-06",
      dateLabel: "Senin, 6 Juli 2026",
      time: "20:00 waktu setempat",
      venue: "Dallas Stadium (AT&T Stadium, Arlington)",
      teamA: "Pemenang Match 83",
      teamB: "Pemenang Match 84",
      flagA: "🏳️", flagB: "🏳️"
    },
    {
      id: "M94",
      label: "Match 94",
      date: "2026-07-06",
      dateLabel: "Senin, 6 Juli 2026",
      time: "01:00 dini hari waktu setempat",
      venue: "Seattle Stadium (Lumen Field)",
      teamA: "Pemenang Match 81",
      teamB: "Pemenang Match 82",
      flagA: "🏳️", flagB: "🏳️"
    },
    {
      id: "M95",
      label: "Match 95",
      date: "2026-07-07",
      dateLabel: "Selasa, 7 Juli 2026",
      time: "17:00 waktu setempat",
      venue: "Atlanta Stadium (Mercedes-Benz Stadium)",
      teamA: "Pemenang Match 86",
      teamB: "Pemenang Match 88",
      flagA: "🏳️", flagB: "🏳️"
    },
    {
      id: "M96",
      label: "Match 96",
      date: "2026-07-07",
      dateLabel: "Selasa, 7 Juli 2026",
      time: "21:00 waktu setempat",
      venue: "BC Place Vancouver",
      teamA: "Pemenang Match 85",
      teamB: "Pemenang Match 87",
      flagA: "🏳️", flagB: "🏳️"
    }
  ];

  // Tanggal-jam kick-off pertandingan pertama (M90, Houston, 4 Juli 2026
  // pukul 18:00 waktu lokal Houston = UTC-5 pada bulan Juli/CDT).
  // Dipakai untuk countdown di hero.
  const FIRST_KICKOFF_UTC = "2026-07-04T23:00:00Z"; // 18:00 CDT = 23:00 UTC

  /* ----------------------------------------------------------
     3. STORAGE LAYER
     ---------------------------------------------------------- */
  const KEYS = {
    me: "wc26_me",
    matches: "wc26_matches_v2",
    predictions: "wc26_predictions_v2",
    champions: "wc26_champion_votes_v2",
    results: "wc26_results_v2",
    officialChampion: "wc26_official_champion_v2",
    bracket: "wc26_bracket_picks_v2"
  };

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  }
  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  let me = load(KEYS.me, null); // string|null
  let matches = load(KEYS.matches, DEFAULT_MATCHES);
  let predictions = load(KEYS.predictions, []);
  let championVotes = load(KEYS.champions, []);
  let results = load(KEYS.results, {});
  let officialChampion = load(KEYS.officialChampion, null);
  let bracketPicks = load(KEYS.bracket, {});

  function persistAll() {
    save(KEYS.matches, matches);
    save(KEYS.predictions, predictions);
    save(KEYS.champions, championVotes);
    save(KEYS.results, results);
    save(KEYS.officialChampion, officialChampion);
    save(KEYS.bracket, bracketPicks);
  }

  /* ----------------------------------------------------------
     4. TOAST
     ---------------------------------------------------------- */
  let toastTimer = null;
  function showToast(text) {
    const toast = document.getElementById("toast");
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function showMsg(elId, text, type) {
    const el = document.getElementById(elId);
    el.textContent = text;
    el.className = "inline-msg show " + type;
    setTimeout(() => el.classList.remove("show"), 4200);
  }

  /* ----------------------------------------------------------
     5. CONFIRM MODAL
     ---------------------------------------------------------- */
  const confirmModal = document.getElementById("confirmModal");
  let confirmResolver = null;
  function askConfirm(title, body) {
    document.getElementById("confirmModalTitle").textContent = title;
    document.getElementById("confirmModalBody").textContent = body;
    confirmModal.classList.add("open");
    return new Promise((resolve) => { confirmResolver = resolve; });
  }
  document.getElementById("confirmModalOk").addEventListener("click", () => {
    confirmModal.classList.remove("open");
    if (confirmResolver) confirmResolver(true);
  });
  document.getElementById("confirmModalCancel").addEventListener("click", () => {
    confirmModal.classList.remove("open");
    if (confirmResolver) confirmResolver(false);
  });

  /* ----------------------------------------------------------
     6. GATE (onboarding nama) — sekali isi, dipakai semua form
     ---------------------------------------------------------- */
  const gate = document.getElementById("gate");
  function applyIdentity() {
    document.getElementById("whoamiName").textContent = me || "Tamu";
    document.getElementById("skorWhoami").textContent = me || "Tamu";
    document.getElementById("juaraWhoami").textContent = me || "Tamu";
  }
  function openGate() {
    gate.classList.remove("hidden");
    setTimeout(() => document.getElementById("gateNameInput").focus(), 100);
  }
  function closeGate() {
    gate.classList.add("hidden");
  }
  if (me) { closeGate(); applyIdentity(); } else { openGate(); }

  document.getElementById("gateForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("gateNameInput").value.trim();
    if (!val) return;
    me = val;
    save(KEYS.me, me);
    applyIdentity();
    closeGate();
    showToast(`Halo, ${me}! Yuk mulai tebak skornya 👋`);
  });

  document.getElementById("whoamiBtn").addEventListener("click", () => {
    document.getElementById("gateNameInput").value = me || "";
    openGate();
  });

  /* ----------------------------------------------------------
     7. MISSION TRACKER & SCROLL NAVIGATION
     ---------------------------------------------------------- */
  const screenIds = ["jadwal", "bracket", "skor", "juara", "peringkat"];
  const missionSteps = document.querySelectorAll(".mission-step");

  function gotoScreen(name) {
    const el = document.getElementById("screen-" + name);
    if (el) {
      const offset = 150;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }
  document.querySelectorAll("[data-goto]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      gotoScreen(el.dataset.goto);
    });
  });

  function updateMissionProgress() {
    const totalMatches = matches.length;
    const predictedCount = new Set(predictions.map((p) => p.matchId)).size;
    const bracketDone = !!bracketPicks["FINAL"];
    const championDone = me ? championVotes.some((v) => v.name === me) : false;
    const scoreDone = predictedCount > 0;

    missionSteps.forEach((step) => {
      const stepNum = step.dataset.step;
      let isDone = false;
      if (stepNum === "1") isDone = predictedCount > 0 || bracketDone; // sudah lihat & beraksi
      if (stepNum === "2") isDone = bracketDone;
      if (stepNum === "3") isDone = scoreDone;
      if (stepNum === "4") isDone = championDone;
      step.classList.toggle("completed", isDone && stepNum !== "5");
    });

    let doneCount = 0;
    if (bracketDone) doneCount++;
    if (scoreDone) doneCount++;
    if (championDone) doneCount++;
    const pct = Math.round((doneCount / 3) * 100);
    document.getElementById("missionProgressFill").style.width = pct + "%";
  }

  function highlightActiveStepOnScroll() {
    let current = "jadwal";
    for (const id of screenIds) {
      const el = document.getElementById("screen-" + id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= 180) current = id;
    }
    missionSteps.forEach((step) => {
      step.classList.toggle("active", step.dataset.goto === current);
    });
  }
  window.addEventListener("scroll", highlightActiveStepOnScroll, { passive: true });

  /* ----------------------------------------------------------
     8. COUNTDOWN HERO
     ---------------------------------------------------------- */
  function tickCountdown() {
    const target = new Date(FIRST_KICKOFF_UTC).getTime();
    const now = Date.now();
    let diff = Math.max(0, target - now);

    const d = Math.floor(diff / 86400000); diff -= d * 86400000;
    const h = Math.floor(diff / 3600000); diff -= h * 3600000;
    const m = Math.floor(diff / 60000); diff -= m * 60000;
    const s = Math.floor(diff / 1000);

    document.getElementById("cdDays").textContent = String(d).padStart(2, "0");
    document.getElementById("cdHours").textContent = String(h).padStart(2, "0");
    document.getElementById("cdMins").textContent = String(m).padStart(2, "0");
    document.getElementById("cdSecs").textContent = String(s).padStart(2, "0");
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  /* ----------------------------------------------------------
     9. DASHBOARD JADWAL
     ---------------------------------------------------------- */
  let dashboardFilter = "all";

  function matchHasPrediction(matchId) {
    return predictions.some((p) => p.matchId === matchId);
  }

  function renderMatchList() {
    const list = document.getElementById("matchList");
    list.innerHTML = "";
    let data = matches.slice();
    if (dashboardFilter === "upcoming") data = data.filter((m) => !matchHasPrediction(m.id));
    if (dashboardFilter === "done") data = data.filter((m) => matchHasPrediction(m.id));

    document.querySelector('.filter-chip[data-filter="all"]').textContent = `Semua (${matches.length})`;

    if (data.length === 0) {
      list.innerHTML = `<div class="feed-empty">Tidak ada pertandingan pada filter ini. Coba filter lain di atas.</div>`;
      return;
    }

    data.forEach((m) => {
      const hasPred = matchHasPrediction(m.id);
      const res = results[m.id];
      const row = document.createElement("div");
      row.className = "match-row";
      row.innerHTML = `
        <div class="match-row-meta">
          <span class="mr-matchnum">${m.label}</span>
          <span class="mr-date">${m.dateLabel}</span>
          <span class="mr-time">${m.time}</span>
        </div>
        <div class="match-row-teams">
          <div class="mr-team"><span class="flag">${m.flagA}</span><span class="name">${m.teamA}</span></div>
          <div class="mr-vs">${res ? res.scoreA + " – " + res.scoreB : "VS"}</div>
          <div class="mr-team"><span class="flag">${m.flagB}</span><span class="name">${m.teamB}</span></div>
        </div>
        <div class="match-row-venue">📍 ${m.venue}</div>
        <div class="match-row-action">
          <span class="mr-status ${hasPred ? "done" : "upcoming"}">${hasPred ? "Sudah Ditebak" : "Belum Ditebak"}</span>
          <button class="mr-go-btn ${hasPred ? "done" : ""}" data-match="${m.id}">${hasPred ? "Ubah Tebakan" : "Tebak Skor →"}</button>
        </div>
      `;
      list.appendChild(row);
    });
  }

  document.getElementById("filterBar").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    dashboardFilter = btn.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === btn));
    renderMatchList();
  });

  document.getElementById("matchList").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-match]");
    if (!btn) return;
    const matchId = btn.dataset.match;
    gotoScreen("skor");
    setTimeout(() => {
      document.getElementById("matchSelect").value = matchId;
      document.getElementById("matchSelect").dispatchEvent(new Event("change"));
    }, 350);
  });

  /* ----------------------------------------------------------
     10. BRACKET
     ---------------------------------------------------------- */
  const SAMPLE_TEAMS = [
    "Brasil", "Argentina", "Prancis", "Inggris", "Jerman", "Belanda",
    "Spanyol", "Portugal", "Belgia", "Kroasia", "Uruguay", "Kolombia",
    "Maroko", "Senegal", "Jepang", "Korea Selatan"
  ];

  document.getElementById("fillSampleTeamsBtn").addEventListener("click", () => {
    matches.forEach((m, i) => {
      m.teamA = SAMPLE_TEAMS[i * 2];
      m.flagA = flagFor(SAMPLE_TEAMS[i * 2]);
      m.teamB = SAMPLE_TEAMS[i * 2 + 1];
      m.flagB = flagFor(SAMPLE_TEAMS[i * 2 + 1]);
    });
    save(KEYS.matches, matches);
    renderMatchList();
    populateMatchSelects();
    renderBracket();
    showToast("Contoh tim terisi! Sekarang coba tap tim di bracket di bawah 👇");
    document.getElementById("bracketHint").style.display = "none";
  });

  function getR16Options() {
    return matches.map((m) => ({
      matchId: m.id,
      optA: { name: m.teamA, flag: m.flagA },
      optB: { name: m.teamB, flag: m.flagB }
    }));
  }

  function genericOpt(pickedName) {
    if (!pickedName) return { name: "Menunggu hasil", flag: "🏳️", placeholder: true };
    return { name: pickedName, flag: flagFor(pickedName) };
  }
  function teamOptFromPick(pickedName, matchOpt) {
    if (!pickedName) return { name: "Menunggu hasil", flag: "🏳️", placeholder: true };
    const flag = pickedName === matchOpt.optA.name ? matchOpt.optA.flag
      : pickedName === matchOpt.optB.name ? matchOpt.optB.flag
      : flagFor(pickedName);
    return { name: pickedName, flag };
  }

  function buildPickSlot(slotId, optA, optB) {
    const wrap = document.createElement("div");
    wrap.className = "bslot";
    const chosen = bracketPicks[slotId];
    [optA, optB].forEach((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "bslot-pick" + (chosen === opt.name ? " chosen" : "");
      b.disabled = !!opt.placeholder;
      b.innerHTML = `<span><span class="flag">${opt.flag}</span>${opt.name}</span>${chosen === opt.name ? "✓" : ""}`;
      b.addEventListener("click", () => {
        if (opt.placeholder) return;
        bracketPicks[slotId] = opt.name;
        clearDownstream(slotId);
        save(KEYS.bracket, bracketPicks);
        renderBracket();
        updateMissionProgress();
      });
      wrap.appendChild(b);
    });
    return wrap;
  }

  function clearDownstream(slotId) {
    if (slotId.startsWith("QF-")) {
      const r16 = getR16Options();
      const idx = r16.findIndex((m) => `QF-${m.matchId}` === slotId);
      const sf8 = Math.floor(idx / 2);
      delete bracketPicks[`SF8-${sf8}`];
      delete bracketPicks[`SF4-${Math.floor(sf8 / 2)}`];
      delete bracketPicks["FINAL"];
    } else if (slotId.startsWith("SF8-")) {
      const sf8 = parseInt(slotId.split("-")[1], 10);
      delete bracketPicks[`SF4-${Math.floor(sf8 / 2)}`];
      delete bracketPicks["FINAL"];
    } else if (slotId.startsWith("SF4-")) {
      delete bracketPicks["FINAL"];
    }
  }

  function renderBracket() {
    const grid = document.getElementById("bracketCols");
    grid.innerHTML = "";
    const r16 = getR16Options();

    const col1 = document.createElement("div");
    col1.className = "bcol";
    col1.innerHTML = `<div class="bcol-title">16 Besar</div>`;
    r16.forEach((m) => col1.appendChild(buildPickSlot(`QF-${m.matchId}`, m.optA, m.optB)));
    grid.appendChild(col1);

    const col2 = document.createElement("div");
    col2.className = "bcol";
    col2.innerHTML = `<div class="bcol-title">Perempat Final</div>`;
    for (let i = 0; i < 4; i++) {
      const leftKey = `QF-${r16[i * 2].matchId}`;
      const rightKey = `QF-${r16[i * 2 + 1].matchId}`;
      col2.appendChild(buildPickSlot(`SF8-${i}`,
        teamOptFromPick(bracketPicks[leftKey], r16[i * 2]),
        teamOptFromPick(bracketPicks[rightKey], r16[i * 2 + 1])
      ));
    }
    grid.appendChild(col2);

    const col3 = document.createElement("div");
    col3.className = "bcol";
    col3.innerHTML = `<div class="bcol-title">Semifinal</div>`;
    for (let i = 0; i < 2; i++) {
      col3.appendChild(buildPickSlot(`SF4-${i}`,
        genericOpt(bracketPicks[`SF8-${i * 2}`]),
        genericOpt(bracketPicks[`SF8-${i * 2 + 1}`])
      ));
    }
    grid.appendChild(col3);

    const col4 = document.createElement("div");
    col4.className = "bcol final";
    col4.innerHTML = `<div class="bcol-title">🏆 Final</div>`;
    col4.appendChild(buildPickSlot("FINAL",
      genericOpt(bracketPicks["SF4-0"]),
      genericOpt(bracketPicks["SF4-1"])
    ));
    grid.appendChild(col4);

    const champ = bracketPicks["FINAL"];
    document.getElementById("bracketChampionValue").textContent = champ ? `${flagFor(champ)} ${champ}` : "Belum lengkap";
  }

  document.getElementById("saveBracketBtn").addEventListener("click", () => {
    save(KEYS.bracket, bracketPicks);
    const champ = bracketPicks["FINAL"];
    showToast(champ ? `Bagan tersimpan! Juara pilihanmu: ${champ} 🏆` : "Bagan tersimpan. Lengkapi semua slot untuk melihat juara prediksimu.");
    updateMissionProgress();
  });

  document.getElementById("resetBracketBtn").addEventListener("click", async () => {
    const ok = await askConfirm("Reset Bagan Bracket?", "Semua pilihan bracket yang sudah kamu isi akan dihapus dan tidak bisa dikembalikan.");
    if (!ok) return;
    bracketPicks = {};
    save(KEYS.bracket, bracketPicks);
    renderBracket();
    updateMissionProgress();
  });

  /* ----------------------------------------------------------
     11. TEBAK SKOR
     ---------------------------------------------------------- */
  function populateMatchSelects() {
    const sel1 = document.getElementById("matchSelect");
    const sel2 = document.getElementById("resultMatchSelect");
    [sel1, sel2].forEach((sel) => {
      const prev = sel.value;
      sel.innerHTML = "";
      matches.forEach((m) => {
        const opt = document.createElement("option");
        opt.value = m.id;
        opt.textContent = `${m.label} — ${m.teamA} vs ${m.teamB} (${m.dateLabel})`;
        sel.appendChild(opt);
      });
      if (prev) sel.value = prev;
    });
    updateVersusDisplay();
    updateResultVersusDisplay();
  }

  function updateVersusDisplay() {
    const m = matches.find((x) => x.id === document.getElementById("matchSelect").value);
    if (!m) return;
    document.querySelector("#vdTeamA .vd-flag").textContent = m.flagA;
    document.querySelector("#vdTeamA .vd-name").textContent = m.teamA;
    document.querySelector("#vdTeamB .vd-flag").textContent = m.flagB;
    document.querySelector("#vdTeamB .vd-name").textContent = m.teamB;
  }
  function updateResultVersusDisplay() {
    const m = matches.find((x) => x.id === document.getElementById("resultMatchSelect").value);
    if (!m) return;
    document.querySelector("#rvTeamA .vd-flag").textContent = m.flagA;
    document.querySelector("#rvTeamA .vd-name").textContent = m.teamA;
    document.querySelector("#rvTeamB .vd-flag").textContent = m.flagB;
    document.querySelector("#rvTeamB .vd-name").textContent = m.teamB;
    const r = results[m.id];
    document.getElementById("resultScoreA").value = r ? r.scoreA : 0;
    document.getElementById("resultScoreB").value = r ? r.scoreB : 0;
  }

  document.getElementById("matchSelect").addEventListener("change", () => {
    updateVersusDisplay();
    const existing = predictions.find(
      (p) => p.matchId === document.getElementById("matchSelect").value && p.name === me
    );
    document.getElementById("scoreA").value = existing ? existing.scoreA : 0;
    document.getElementById("scoreB").value = existing ? existing.scoreB : 0;
  });
  document.getElementById("resultMatchSelect").addEventListener("change", updateResultVersusDisplay);

  document.getElementById("submitPredictBtn").addEventListener("click", () => {
    if (!me) { openGate(); return; }
    const matchId = document.getElementById("matchSelect").value;
    const scoreA = parseInt(document.getElementById("scoreA").value, 10);
    const scoreB = parseInt(document.getElementById("scoreB").value, 10);

    if (isNaN(scoreA) || isNaN(scoreB) || scoreA < 0 || scoreB < 0) {
      showMsg("predictMsg", "Skor harus berupa angka 0 atau lebih.", "err");
      return;
    }

    const idx = predictions.findIndex((p) => p.matchId === matchId && p.name === me);
    const entry = { id: uid(), matchId, name: me, scoreA, scoreB, ts: Date.now() };
    if (idx >= 0) {
      entry.id = predictions[idx].id;
      predictions[idx] = entry;
      showMsg("predictMsg", `Tebakan kamu untuk ${matchId} diperbarui ✓`, "ok");
      showToast("Tebakan diperbarui!");
    } else {
      predictions.push(entry);
      showMsg("predictMsg", "Tebakan tersimpan! Semoga jitu 🎯", "ok");
      showToast("Tebakan tersimpan!");
    }
    save(KEYS.predictions, predictions);
    renderFeed();
    renderMatchList();
    updateMissionProgress();
  });

  function renderFeed() {
    const feed = document.getElementById("predictFeed");
    document.getElementById("feedCount").textContent = `${predictions.length} tebakan`;
    if (predictions.length === 0) {
      feed.innerHTML = `<div class="feed-empty">Belum ada tebakan masuk.<br>Jadilah yang pertama menebak! ⚽</div>`;
      return;
    }
    const sorted = predictions.slice().sort((a, b) => b.ts - a.ts);
    feed.innerHTML = "";
    sorted.forEach((p) => {
      const m = matches.find((x) => x.id === p.matchId);
      const item = document.createElement("div");
      item.className = "feed-item";
      item.innerHTML = `
        <div style="min-width:0;">
          <span class="fi-name">${escapeHtml(p.name)}</span>
          <span class="fi-match">${m ? m.teamA + " vs " + m.teamB : p.matchId}</span>
        </div>
        <div class="fi-score">${p.scoreA} - ${p.scoreB}</div>
      `;
      feed.appendChild(item);
    });
  }

  function escapeHtml(str) {
    const d = document.createElement("div");
    d.textContent = str;
    return d.innerHTML;
  }

  /* ----------------------------------------------------------
     12. TEBAK JUARA + AUTOCOMPLETE NEGARA
     ---------------------------------------------------------- */
  function setupCountryAutocomplete(inputId, suggestionsId) {
    const input = document.getElementById(inputId);
    const box = document.getElementById(suggestionsId);
    let highlighted = -1;

    function render(list) {
      box.innerHTML = "";
      if (list.length === 0) { box.classList.remove("show"); return; }
      list.forEach((c, i) => {
        const item = document.createElement("div");
        item.className = "cs-item" + (i === highlighted ? " highlighted" : "");
        item.innerHTML = `<span>${c.flag}</span><span>${c.name}</span>`;
        item.addEventListener("click", () => {
          input.value = c.name;
          box.classList.remove("show");
        });
        box.appendChild(item);
      });
      box.classList.add("show");
    }

    input.addEventListener("input", () => {
      highlighted = -1;
      const q = input.value.trim().toLowerCase();
      if (!q) { box.classList.remove("show"); return; }
      const matched = COUNTRIES.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 8);
      render(matched);
    });
    input.addEventListener("focus", () => {
      if (input.value.trim()) input.dispatchEvent(new Event("input"));
    });
    input.addEventListener("keydown", (e) => {
      const items = box.querySelectorAll(".cs-item");
      if (e.key === "ArrowDown") { e.preventDefault(); highlighted = Math.min(highlighted + 1, items.length - 1); updateHighlight(items); }
      if (e.key === "ArrowUp") { e.preventDefault(); highlighted = Math.max(highlighted - 1, 0); updateHighlight(items); }
      if (e.key === "Enter" && highlighted >= 0 && items[highlighted]) {
        e.preventDefault();
        items[highlighted].click();
      }
    });
    function updateHighlight(items) {
      items.forEach((it, i) => it.classList.toggle("highlighted", i === highlighted));
    }
    document.addEventListener("click", (e) => {
      if (!box.contains(e.target) && e.target !== input) box.classList.remove("show");
    });
  }
  setupCountryAutocomplete("championCountryInput", "countrySuggestions");
  setupCountryAutocomplete("officialChampionInput", "officialCountrySuggestions");

  document.getElementById("submitChampionBtn").addEventListener("click", () => {
    if (!me) { openGate(); return; }
    const country = document.getElementById("championCountryInput").value.trim();
    if (!country) { showMsg("championMsg", "Pilih atau ketik nama negara dahulu.", "err"); return; }
    const validCountry = COUNTRIES.find((c) => c.name.toLowerCase() === country.toLowerCase());
    if (!validCountry) { showMsg("championMsg", "Negara tidak ditemukan di daftar 48 peserta. Coba ketik ulang.", "err"); return; }

    const idx = championVotes.findIndex((v) => v.name === me);
    const entry = { id: uid(), name: me, country: validCountry.name, ts: Date.now() };
    if (idx >= 0) {
      entry.id = championVotes[idx].id;
      championVotes[idx] = entry;
      showMsg("championMsg", `Prediksi juara diperbarui menjadi ${validCountry.name} ✓`, "ok");
    } else {
      championVotes.push(entry);
      showMsg("championMsg", `Tersimpan! Kamu jagokan ${validCountry.name} 🏆`, "ok");
    }
    save(KEYS.champions, championVotes);
    showToast(`Juara pilihanmu: ${validCountry.name}`);
    renderChampionBars();
    updateMissionProgress();
  });

  function renderChampionBars() {
    const wrap = document.getElementById("championBars");
    document.getElementById("championVoteCount").textContent = `${championVotes.length} suara`;
    if (championVotes.length === 0) {
      wrap.innerHTML = `<div class="feed-empty">Belum ada yang menebak juara dunia. Jadilah yang pertama!</div>`;
      return;
    }
    const tally = {};
    championVotes.forEach((v) => {
      if (!tally[v.country]) tally[v.country] = { country: v.country, voters: [], count: 0 };
      tally[v.country].count++;
      tally[v.country].voters.push(v.name);
    });
    const ranked = Object.values(tally).sort((a, b) => b.count - a.count);
    const max = ranked[0].count;
    wrap.innerHTML = "";
    ranked.forEach((row) => {
      const pct = Math.round((row.count / max) * 100);
      const r = document.createElement("div");
      r.className = "cb-row";
      r.innerHTML = `
        <div class="cb-flag">${flagFor(row.country)}</div>
        <div class="cb-info">
          <div class="cb-top"><span class="cb-country">${escapeHtml(row.country)}</span><span class="cb-count">${row.count}</span></div>
          <div class="cb-track"><div class="cb-fill" style="width:${pct}%"></div></div>
          <div class="cb-voters">${row.voters.slice(0, 5).map(escapeHtml).join(", ")}${row.voters.length > 5 ? ` +${row.voters.length - 5} lagi` : ""}</div>
        </div>
      `;
      wrap.appendChild(r);
    });
  }

  /* ----------------------------------------------------------
     13. HASIL RESMI + LEADERBOARD
     ---------------------------------------------------------- */
  document.getElementById("saveResultBtn").addEventListener("click", () => {
    const matchId = document.getElementById("resultMatchSelect").value;
    const scoreA = parseInt(document.getElementById("resultScoreA").value, 10);
    const scoreB = parseInt(document.getElementById("resultScoreB").value, 10);
    if (isNaN(scoreA) || isNaN(scoreB) || scoreA < 0 || scoreB < 0) {
      showMsg("resultMsg", "Skor harus angka 0 atau lebih.", "err");
      return;
    }
    results[matchId] = { scoreA, scoreB };
    save(KEYS.results, results);
    showMsg("resultMsg", `Hasil ${matchId} disimpan: ${scoreA}-${scoreB}. Poin dihitung ulang.`, "ok");
    renderMatchList();
    renderLeaderboard();
  });

  document.getElementById("saveOfficialChampionBtn").addEventListener("click", () => {
    const country = document.getElementById("officialChampionInput").value.trim();
    const validCountry = COUNTRIES.find((c) => c.name.toLowerCase() === country.toLowerCase());
    if (!validCountry) { showMsg("officialChampionMsg", "Masukkan nama negara yang valid.", "err"); return; }
    officialChampion = validCountry.name;
    save(KEYS.officialChampion, officialChampion);
    showMsg("officialChampionMsg", `Juara dunia resmi disimpan: ${validCountry.name}.`, "ok");
    renderLeaderboard();
  });

  function computeLeaderboard() {
    const totals = {};
    function ensure(name) {
      if (!totals[name]) totals[name] = { name, points: 0, correct: 0 };
      return totals[name];
    }
    predictions.forEach((p) => {
      const res = results[p.matchId];
      if (!res) return;
      const entry = ensure(p.name);
      const predDiff = p.scoreA - p.scoreB;
      const realDiff = res.scoreA - res.scoreB;
      const exact = p.scoreA === res.scoreA && p.scoreB === res.scoreB;
      const sameOutcome = Math.sign(predDiff) === Math.sign(realDiff);
      const sameDiff = predDiff === realDiff;
      if (exact) { entry.points += 50; entry.correct++; }
      else if (sameOutcome && sameDiff) { entry.points += 20; entry.correct++; }
      else if (sameOutcome) { entry.points += 10; entry.correct++; }
    });
    if (officialChampion) {
      championVotes.forEach((v) => {
        if (v.country.toLowerCase() === officialChampion.toLowerCase()) {
          const entry = ensure(v.name);
          entry.points += 100; entry.correct++;
        }
      });
    }
    return Object.values(totals).sort((a, b) => b.points - a.points);
  }

  function renderLeaderboard() {
    const body = document.getElementById("leaderboardBody");
    const ranked = computeLeaderboard();
    if (ranked.length === 0) {
      body.innerHTML = `<tr class="lb-empty-row"><td colspan="4">Belum ada poin. Poin muncul otomatis begitu hasil resmi pertandingan/juara dunia diisi di panel admin di atas.</td></tr>`;
      return;
    }
    const medal = ["gold", "silver", "bronze"];
    body.innerHTML = "";
    ranked.forEach((row, i) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="rank-cell ${medal[i] || ""}">#${i + 1}</td>
        <td class="lb-name">${escapeHtml(row.name)}</td>
        <td>${row.correct}</td>
        <td class="lb-points">${row.points}</td>
      `;
      body.appendChild(tr);
    });
  }

  /* ----------------------------------------------------------
     14. RESET SEMUA
     ---------------------------------------------------------- */
  document.getElementById("resetAllBtn").addEventListener("click", async () => {
    const ok = await askConfirm("Reset Semua Data?", "Semua tebakan, bracket, dan hasil resmi akan terhapus permanen dari perangkat ini. Nama kamu tidak akan dihapus.");
    if (!ok) return;
    matches = JSON.parse(JSON.stringify(DEFAULT_MATCHES));
    predictions = []; championVotes = []; results = {}; officialChampion = null; bracketPicks = {};
    persistAll();
    populateMatchSelects();
    renderMatchList();
    renderBracket();
    renderFeed();
    renderChampionBars();
    renderLeaderboard();
    updateMissionProgress();
    showToast("Semua data berhasil direset.");
  });

  /* ----------------------------------------------------------
     15. INIT
     ---------------------------------------------------------- */
  function init() {
    populateMatchSelects();
    renderMatchList();
    renderBracket();
    renderFeed();
    renderChampionBars();
    renderLeaderboard();
    updateMissionProgress();
    highlightActiveStepOnScroll();
  }

  document.addEventListener("DOMContentLoaded", init);
  if (document.readyState !== "loading") init();
})();
