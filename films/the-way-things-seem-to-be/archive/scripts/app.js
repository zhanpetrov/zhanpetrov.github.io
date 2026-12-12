// Interactive Application Logic for THE WAY THINGS SEEM TO BE (Directed by Zhan Petrov)
// Universal Accessible & Useful Archival Platform Edition
(function () {
  const DATA = window.TWTSTB_DATA;
  if (!DATA) return;

  const PEOPLE = DATA.peopleDossiers || window.PEOPLE_DOSSIERS || [];
  const FILMS = DATA.filmDossiers || window.FILM_DOSSIERS || [];
  const YT_SYNC = DATA.youtubeDriveSync || window.YOUTUBE_DRIVE_SYNC || [];
  const HARVARD_DATA = DATA.harvardCurriculum || window.HARVARD_CURRICULUM_DATA || { modules: [] };

  const SCENE_MAP = {};
  (DATA.scenes || []).forEach((s) => {
    SCENE_MAP[s.id] = s;
  });

  // Curated Guided Pathways for first-time visitors, festival programmers, students & scholars
  const GUIDED_PATHWAYS = [
    {
      id: "essential",
      badge: "PATHWAY 01 · ESSENTIAL TOUR",
      title: "14-Scene Master Highlights Tour",
      desc: "New to the 224-minute archive? Experience the essential arc from Zhan Petrov’s opening frame through Cannes, Sundance, Tenderloin, Skywalker Sound, and the 2026 Credo.",
      duration: "~28 min curated",
      sceneIds: [
        "V1-01",
        "V1-08",
        "V1-15",
        "V1-23",
        "V1-28",
        "V1-33",
        "V1-42",
        "V1-49",
        "V1-50",
        "V1-51",
        "V2-01",
        "V2-13",
        "V2-54",
        "V2-74"
      ]
    },
    {
      id: "cannes-sundance",
      badge: "PATHWAY 02 · FESTIVAL HISTORY",
      title: "Cannes Caméra d’Or & Sundance Grand Prize",
      desc: "How Northern Lights (1978) won the inaugural Caméra d’Or at Cannes and Heat and Sunlight (1987) won the Sundance Grand Jury Prize.",
      duration: "9 scene units",
      sceneIds: ["V1-08", "V1-10", "V1-15", "V1-16", "V1-17", "V1-18", "V1-23", "V1-51", "V2-19"]
    },
    {
      id: "ukraine-petrov",
      badge: "PATHWAY 03 · THE DIALOGUE",
      title: "Zhan Petrov, Ukraine & Direct Action Cinema",
      desc: "The intergenerational conversation between Ukrainian filmmaker Zhan Petrov and Rob Nilsson on war, resilience, art vs. propaganda, and filming on the edge.",
      duration: "10 scene units",
      sceneIds: ["V1-01", "V1-50", "V2-12", "V2-13", "V2-14", "V2-43", "V2-44", "V2-45", "V2-69", "V2-74"]
    },
    {
      id: "skywalker-music",
      badge: "PATHWAY 04 · SOUND & SCORE",
      title: "Al Nelson (Skywalker Sound), John Cale & Brian Eno",
      desc: "Explore the sonic architecture of Nilsson’s cinema: Academy Award-nominated sound designer Al Nelson, John Cale, Brian Eno, and the 27 uncompressed AIFF stems.",
      duration: "8 scene units",
      sceneIds: ["V1-49", "V1-50", "V2-36", "V2-37", "V2-38", "V2-54", "V2-71", "V2-72"]
    },
    {
      id: "tenderloin-9atnight",
      badge: "PATHWAY 05 · STREET ENSEMBLE",
      title: "Studio of the Streets: Tenderloin & 9@Night",
      desc: "Inside the Tenderloin Acting Workshop and the epic 9-film 9@Night cycle forged with homeless citizens, non-actors, and San Francisco street poets.",
      duration: "11 scene units",
      sceneIds: ["V1-14", "V1-28", "V1-30", "V1-33", "V1-34", "V1-35", "V1-36", "V1-37", "V1-38", "V1-39", "V1-47"]
    },
    {
      id: "paintings-poetry-credo",
      badge: "PATHWAY 06 · POETICS & PAINTINGS",
      title: "Paintings, Poetry & The 2026 Direct Action Credo",
      desc: "Rob Nilsson’s visual canvases, Beat poetry heritage, kerouacian rhythm, and the closing manifesto on why imperfections carry the truth.",
      duration: "9 scene units",
      sceneIds: ["V1-01", "V1-03", "V1-05", "V1-42", "V2-01", "V2-52", "V2-68", "V2-69", "V2-74"]
    }
  ];

  // Press Kit / EPK Copyable Texts
  const EPK_TEXTS = {
    logline:
      "THE WAY THINGS SEEM TO BE (2026, 224 min, 4K) — Directed by Ukrainian filmmaker Zhan Petrov, an intimate, monumental two-volume portrait of maverick American director, poet, and painter Rob Nilsson (Cannes Caméra d’Or winner for Northern Lights; Sundance Grand Jury Prize winner for Heat and Sunlight), tracing fifty years of Direct Action Cinema.",
    shortSynopsis:
      "Filmed in close conversation between Ukrainian director Zhan Petrov and American independent cinema pioneer Rob Nilsson, THE WAY THINGS SEEM TO BE (224 min) excavates half a century of radical filmmaking, painting, and poetry. Spanning Volume I (101 min) and Volume II (122 min), the documentary connects Nilsson’s North Dakota populist roots, Cannes Caméra d’Or triumph (Northern Lights), Sundance Grand Jury Prize (Heat and Sunlight), and San Francisco Tenderloin 9@Night workshop with urgent contemporary reflections on war, mortality, and artistic truth.",
    directorStatement:
      "“When I began filming Rob Nilsson, I did not want to make a conventional biographical monument. Coming from Ukraine at a moment when existence itself is tested every day, I saw in Rob’s fifty years of Direct Action Cinema a vital survival manual for the human spirit—how to create without permission, how to honor the unvarnished grace of ordinary people on the margins, and why our flaws and improvisations are where the truth actually lives. This platform and archive open every scene, collaborator, and master stem so viewers, filmmakers, and scholars can enter the work directly.” — Zhan Petrov, Director",
    techSpecs:
      "Title: THE WAY THINGS SEEM TO BE | Studio: 220 Studio / Citizen Cinema | Director: Zhan Petrov | Producer & Subject: Rob Nilsson | TMDB: movie/1652188 | IMDb: tt15499944 | Total Runtime: 03:44:22 (224 min / 13,462 sec) | Volume I: 01:41:26 (51 Scenes) | Volume II: 02:02:56 (74 Scenes) | Official Trailer: 00:04:42 (18 Beats) | Mastering: 4K UHD (3996x2160 @ 30fps) & Apple ProRes 422 HQ (65.91 GB) | Audio Architecture: Skywalker Sound 5.1 & 2.0 Printmasters by Al Nelson + 27 Uncompressed Studio AIFF Stems (64.97 GiB).",
    citationBibtex: `@misc{petrov2026waythingsseem,
  title        = {The Way Things Seem To Be},
  author       = {Petrov, Zhan and Nilsson, Rob},
  year         = {2026},
  howpublished = {4K Documentary Feature \\& Interactive Archival Platform (224 min, 125 Scene Units)},
  note         = {TMDB: 1652188. IMDb: tt15499944. URL: https://zhanpetrov.github.io/The-way-things-seem-to-be/}
}`
  };

  // Load persisted Saved Reel & Accessibility preferences
  let savedItems = [];
  try {
    const rawSaved = localStorage.getItem("twtstb_saved_reel_v1");
    if (rawSaved) savedItems = JSON.parse(rawSaved) || [];
  } catch (e) {
    savedItems = [];
  }

  const AGE_RESTRICTED_YT_IDS = new Set(["y7BMH_AeiNA", "jQ6oLQT_aUs", "6_uN-RlkpYU"]);

  const state = {
    activeVideoId: "izrzYdDsYCs",
    activeStreamKey: "trailer",
    activeSceneId: "V1-01",
    activePathwayId: null,
    volFilter: "ALL",
    triadFilter: "ALL",
    emotionFilter: "ALL",
    collabFilter: "ALL",
    filmFilter: "ALL",
    searchQuery: "",
    edlFormat: "yaml",
    selectedTrailerBeats: new Set((DATA.trailerBeats || []).map((b) => b.id)),
    formatTierFilter: "ALL",
    // Encyclopedia state
    encyclopediaTab: "people",
    personCategoryFilter: "ALL",
    personSearchQuery: "",
    // Harvard Citation Studio state
    citationStyle: "harvard",
    activeCitationText: "",
    // YouTube <-> Drive sync state
    ytSyncCategoryFilter: "ALL",
    // Accessibility & Continuous Audio state
    theme: document.documentElement.getAttribute("data-theme") || localStorage.getItem("twtstb_theme") || "dark",
    fontScale: localStorage.getItem("twtstb_font_scale") || "100",
    dyslexiaSpacing: localStorage.getItem("twtstb_dyslexia") === "1",
    continuousAudioActive: false
  };

  function escapeAttr(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Toast Notification Helper
  let toastTimer = null;
  window.showToast = function (message) {
    const el = document.getElementById("toast-notification");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 3200);
  };

  // Copy arbitrary text helper (for emails, handles, citations)
  window.copyTextToClipboard = function (text, label) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => window.showToast(`📋 Copied ${label || text}`),
        () => window.showToast(`📋 ${label || text}: ${text}`)
      );
    } else {
      window.showToast(`📋 ${label || text}: ${text}`);
    }
  };

  // Check if person has any direct email or social link
  function personHasDirectContactOrSocial(p) {
    if (!p) return false;
    if (p.email) return true;
    const s = p.socials || {};
    return Boolean(s.website || s.instagram || s.facebook || s.x || s.linkedin || s.youtube || s.substack || s.vimeo || s.github);
  }

  // Render TMDB Badges for a Person or Film Dossier
  function renderTmdbBadgesHtml(item, detailed) {
    if (!item) return "";
    if (detailed && Array.isArray(item.tmdbLinks) && item.tmdbLinks.length > 1) {
      return item.tmdbLinks
        .map(
          (t) =>
            `<a class="tmdb-badge" href="${escapeAttr(t.url)}" target="_blank" rel="noopener" title="${escapeAttr(t.label)}">TMDB · ${escapeAttr(t.label.replace(/^TMDB\s*·\s*/i, ""))} ↗</a>`
        )
        .join("");
    }
    if (item.tmdbUrl) {
      const label = detailed ? `TMDB · ${item.tmdbId || "Profile"} ↗` : "TMDB ↗";
      return `<a class="tmdb-badge" href="${escapeAttr(item.tmdbUrl)}" target="_blank" rel="noopener" title="Verified TMDB Profile (${escapeAttr(item.tmdbId || "TMDB")})">${label}</a>`;
    }
    return "";
  }

  // Render Social Media & Direct Email Pills for a Person Dossier
  function renderSocialPillsHtml(p, includeCopyBtn) {
    if (!p) return "";
    const s = p.socials || {};
    const pills = [];

    if (p.email) {
      pills.push(
        `<a class="social-pill email" href="mailto:${escapeAttr(p.email)}?subject=${encodeURIComponent("THE WAY THINGS SEEM TO BE — Archival & Press Inquiry")}" title="Send Direct Email to ${escapeAttr(p.name)} (${escapeAttr(p.email)})">✉️ ${escapeAttr(p.email)}</a>`
      );
      if (includeCopyBtn) {
        pills.push(
          `<button type="button" class="social-pill" onclick="event.stopPropagation(); window.copyTextToClipboard('${escapeAttr(p.email)}', 'email for ${escapeAttr(p.name)}')" title="Copy Email Address">📋 Copy Email</button>`
        );
      }
    }
    if (Array.isArray(p.secondaryEmails)) {
      p.secondaryEmails.forEach((em) => {
        if (em && em !== p.email) {
          pills.push(
            `<a class="social-pill email" href="mailto:${escapeAttr(em)}" title="Secondary Direct Email: ${escapeAttr(em)}">✉️ ${escapeAttr(em)}</a>`
          );
        }
      });
    }
    if (s.website) {
      pills.push(
        `<a class="social-pill web" href="${escapeAttr(s.website)}" target="_blank" rel="noopener" title="Official Website">🌐 Website ↗</a>`
      );
    }
    if (s.instagram) {
      const igHandle = s.instagram.replace(/\/+$/, "").split("/").pop();
      pills.push(
        `<a class="social-pill ig" href="${escapeAttr(s.instagram)}" target="_blank" rel="noopener" title="Instagram (@${escapeAttr(igHandle)})">📸 @${escapeAttr(igHandle)} ↗</a>`
      );
    }
    if (s.facebook) {
      pills.push(
        `<a class="social-pill fb" href="${escapeAttr(s.facebook)}" target="_blank" rel="noopener" title="Facebook Profile / Page">📘 Facebook ↗</a>`
      );
    }
    if (s.x) {
      const xHandle = s.x.replace(/\/+$/, "").split("/").pop();
      pills.push(
        `<a class="social-pill x" href="${escapeAttr(s.x)}" target="_blank" rel="noopener" title="X / Twitter (@${escapeAttr(xHandle)})">𝕏 @${escapeAttr(xHandle)} ↗</a>`
      );
    }
    if (s.linkedin) {
      pills.push(
        `<a class="social-pill li" href="${escapeAttr(s.linkedin)}" target="_blank" rel="noopener" title="LinkedIn Profile">💼 LinkedIn ↗</a>`
      );
    }
    if (s.youtube) {
      pills.push(
        `<a class="social-pill yt" href="${escapeAttr(s.youtube)}" target="_blank" rel="noopener" title="YouTube Channel">▶ YouTube ↗</a>`
      );
    }
    if (s.substack) {
      pills.push(
        `<a class="social-pill sub" href="${escapeAttr(s.substack)}" target="_blank" rel="noopener" title="Substack Publication">✍️ Substack ↗</a>`
      );
    }
    if (s.vimeo) {
      pills.push(
        `<a class="social-pill" href="${escapeAttr(s.vimeo)}" target="_blank" rel="noopener" title="Vimeo Portfolio">🎞️ Vimeo ↗</a>`
      );
    }
    if (s.github) {
      pills.push(
        `<a class="social-pill" href="${escapeAttr(s.github)}" target="_blank" rel="noopener" title="GitHub Repository">💻 GitHub ↗</a>`
      );
    }
    if (!p.email && p.contactDesk) {
      pills.push(
        `<a class="social-pill" href="mailto:${escapeAttr(p.contactDesk)}?subject=${encodeURIComponent("Inquiry regarding " + p.name + " — THE WAY THINGS SEEM TO BE")}" title="${escapeAttr(p.contactRole || "Production & Archival Desk")}">📨 Desk: ${escapeAttr(p.contactDesk)}</a>`
      );
    }

    if (pills.length === 0) return "";
    return `<div class="person-social-strip">${pills.join("")}</div>`;
  }

  // Deep-Link Copy Helper
  window.copyDeepLink = function (hashFragment, label) {
    const cleanHash = hashFragment.startsWith("#") ? hashFragment : "#" + hashFragment;
    const url = `${window.location.origin}${window.location.pathname}${cleanHash}`;
    if (history.replaceState) {
      history.replaceState(null, "", cleanHash);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        () => window.showToast(`🔗 Link copied for ${label || cleanHash}`),
        () => window.showToast(`🔗 URL updated: ${cleanHash}`)
      );
    } else {
      window.showToast(`🔗 URL updated: ${cleanHash}`);
    }
  };

  // Saved Study Reel Helpers
  function persistSavedItems() {
    try {
      localStorage.setItem("twtstb_saved_reel_v1", JSON.stringify(savedItems));
    } catch (e) {}
    updateSavedBadge();
  }

  function updateSavedBadge() {
    const badge = document.getElementById("saved-count-badge");
    if (badge) badge.textContent = String(savedItems.length);
  }

  window.isItemSaved = function (type, id) {
    return savedItems.some((item) => item.type === type && item.id === id);
  };

  window.toggleSaveItem = function (type, id, label) {
    const idx = savedItems.findIndex((item) => item.type === type && item.id === id);
    if (idx >= 0) {
      savedItems.splice(idx, 1);
      window.showToast(`Removed “${label || id}” from your Saved Study Reel`);
    } else {
      savedItems.push({
        type,
        id,
        label: label || id,
        savedAt: new Date().toISOString()
      });
      window.showToast(`⭐ Saved “${label || id}” to your Personal Study Reel`);
    }
    persistSavedItems();
    const activeSc = SCENE_MAP[state.activeSceneId];
    if (activeSc) updateLiveInspector(activeSc);
    renderScenesGrid();
    renderEncyclopedia();
    const savedModal = document.getElementById("saved-reel-modal");
    if (savedModal && savedModal.classList.contains("open")) {
      renderSavedReelList();
    }
  };

  // Universal Accessibility & Reading Studio Controls
  function applyAccessibilityPreferences() {
    const root = document.documentElement;
    root.setAttribute("data-theme", state.theme);
    root.setAttribute("data-font-scale", state.fontScale);
    root.classList.toggle("dyslexia-spacing", !!state.dyslexiaSpacing);

    ["dark", "light", "contrast"].forEach((t) => {
      const btn = document.getElementById(`theme-btn-${t}`);
      if (btn) btn.classList.toggle("active", state.theme === t);
    });
    ["100", "115", "130"].forEach((s) => {
      const btn = document.getElementById(`font-btn-${s}`);
      if (btn) btn.classList.toggle("active", String(state.fontScale) === s);
    });
    const dysBtn = document.getElementById("dyslexia-toggle-btn");
    if (dysBtn) {
      dysBtn.classList.toggle("active", !!state.dyslexiaSpacing);
      dysBtn.setAttribute("aria-pressed", state.dyslexiaSpacing ? "true" : "false");
    }
  }

  window.toggleA11yBar = function () {
    const bar = document.getElementById("a11y-bar");
    const btn = document.getElementById("a11y-toggle-btn");
    if (!bar) return;
    const isOpen = bar.classList.toggle("open");
    if (btn) {
      btn.classList.toggle("active", isOpen);
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }
  };

  window.setPlatformTheme = function (theme) {
    state.theme = theme;
    try {
      localStorage.setItem("twtstb_theme", theme);
    } catch (e) {}
    applyAccessibilityPreferences();
    const names = {
      dark: "Cinema Dark Mode",
      light: "Archival Daylight Paper Mode",
      contrast: "WCAG AAA High-Contrast Mode"
    };
    window.showToast(`🎨 Display switched to ${names[theme] || theme}`);
  };

  window.setFontScale = function (scale) {
    state.fontScale = String(scale);
    try {
      localStorage.setItem("twtstb_font_scale", String(scale));
    } catch (e) {}
    applyAccessibilityPreferences();
    window.showToast(`🔤 Typography scaled to ${scale}%`);
  };

  window.toggleDyslexiaSpacing = function () {
    state.dyslexiaSpacing = !state.dyslexiaSpacing;
    try {
      localStorage.setItem("twtstb_dyslexia", state.dyslexiaSpacing ? "1" : "0");
    } catch (e) {}
    applyAccessibilityPreferences();
    window.showToast(
      state.dyslexiaSpacing
        ? "📖 Dyslexia-Friendly Wide Reading Spacing Enabled"
        : "📖 Standard Reading Spacing Restored"
    );
  };

  // Speech Synthesis & Continuous Audio Narrator
  window.speakText = function (text, title) {
    if (!("speechSynthesis" in window)) {
      window.showToast("Speech synthesis is not supported in this browser.");
      return;
    }
    state.continuousAudioActive = false;
    updateContinuousAudioBtn();
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(`${title}. ${text}`);
    utter.rate = 0.96;
    utter.pitch = 0.95;
    window.speechSynthesis.speak(utter);
    window.showToast(`🔊 Reading aloud: ${title}`);
  };

  function updateContinuousAudioBtn() {
    const btn = document.getElementById("continuous-audio-btn");
    if (!btn) return;
    btn.classList.toggle("active", state.continuousAudioActive);
    btn.textContent = state.continuousAudioActive
      ? "🔊 Narrating Scenes (Click to Pause)"
      : "🔊 Narrate All Scenes";
  }

  function speakSceneContinuous(sceneId) {
    if (!state.continuousAudioActive || !("speechSynthesis" in window)) return;
    const sc = SCENE_MAP[sceneId];
    if (!sc) return;
    state.activeSceneId = sc.id;
    updateLiveInspector(sc);
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(
      `Scene ${sc.id}, timecode ${sc.timecode}. ${sc.title}. ${sc.transcript || ""}`
    );
    utter.rate = 0.97;
    utter.pitch = 0.96;
    utter.onend = function () {
      if (!state.continuousAudioActive) return;
      const list = getFilteredScenesList();
      const idx = list.findIndex((s) => s.id === sc.id);
      if (idx >= 0 && idx + 1 < list.length) {
        speakSceneContinuous(list[idx + 1].id);
      } else {
        state.continuousAudioActive = false;
        updateContinuousAudioBtn();
        window.showToast("🔊 Completed continuous scene narration.");
      }
    };
    window.speechSynthesis.speak(utter);
  }

  window.toggleContinuousAudio = function () {
    if (!("speechSynthesis" in window)) {
      window.showToast("Speech synthesis is not supported in this browser.");
      return;
    }
    state.continuousAudioActive = !state.continuousAudioActive;
    updateContinuousAudioBtn();
    if (state.continuousAudioActive) {
      window.showToast(`🔊 Continuous Audio Narration started from ${state.activeSceneId}`);
      speakSceneContinuous(state.activeSceneId || "V1-01");
    } else {
      window.speechSynthesis.cancel();
      window.showToast("⏹ Audio Narration paused.");
    }
  };

  window.stopAllSpeech = function () {
    state.continuousAudioActive = false;
    updateContinuousAudioBtn();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    window.showToast("⏹ Stopped speech synthesis.");
  };

  // Helper: Find a Person Dossier by id or fuzzy name match
  function findPersonDossier(idOrName) {
    if (!idOrName) return null;
    const q = String(idOrName).trim().toLowerCase();
    let exact = PEOPLE.find((p) => p.id.toLowerCase() === q || p.name.toLowerCase() === q);
    if (exact) return exact;
    return PEOPLE.find(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        q.includes(p.name.toLowerCase()) ||
        p.name
          .toLowerCase()
          .split(/[\s&,/()]+/)
          .filter((w) => w.length > 3)
          .some((w) => q.includes(w))
    );
  }

  // Helper: Find a Film Dossier by id or fuzzy title match
  function findFilmDossier(idOrTitle) {
    if (!idOrTitle) return null;
    const q = String(idOrTitle).trim().toLowerCase();
    let exact = FILMS.find((f) => f.id.toLowerCase() === q || f.title.toLowerCase() === q);
    if (exact) return exact;
    return FILMS.find(
      (f) => f.title.toLowerCase().includes(q) || q.includes(f.title.toLowerCase())
    );
  }

  // Step Previous / Next Scene in Live Screening Room
  window.stepActiveScene = function (delta) {
    const list = getFilteredScenesList();
    const pool = list.length > 0 ? list : DATA.scenes;
    const curIdx = pool.findIndex((s) => s.id === state.activeSceneId);
    const nextIdx = curIdx >= 0 ? (curIdx + delta + pool.length) % pool.length : 0;
    const target = pool[nextIdx];
    if (target) {
      window.seekScreeningRoom("y7BMH_AeiNA", target.startSeconds, target.id, false);
      window.showToast(`🎬 Scene ${target.id} (${target.timecode}) — ${target.title}`);
    }
  };

  window.closeSceneStageOverlay = function () {
    const overlay = document.getElementById("scene-stage-overlay");
    if (overlay) overlay.classList.remove("active");
  };

  // Helper: Load YouTube Video at Specific Second (with smart Volume II routing & Scene Stage for age-restricted masters)
  window.seekScreeningRoom = function (videoId, seconds, sceneId, scrollToPlayer = true) {
    const sc = sceneId && SCENE_MAP[sceneId] ? SCENE_MAP[sceneId] : null;
    if (sc) {
      state.activeSceneId = sc.id;
      updateLiveInspector(sc);
      if (history.replaceState) {
        history.replaceState(null, "", `#scene=${sc.id}`);
      }
    }

    // If user clicked a Volume II scene via y7BMH_AeiNA, route directly to embeddable Volume II (jK8zvI0yxd0) at sc.volSeconds!
    let effectiveVideoId = videoId || "izrzYdDsYCs";
    let effectiveSeconds = Math.max(0, Math.floor(seconds || 0));
    if (effectiveVideoId === "y7BMH_AeiNA" && sc && sc.volume === 2) {
      effectiveVideoId = "jK8zvI0yxd0";
      effectiveSeconds = Math.max(0, Math.floor(sc.volSeconds || 0));
    }

    state.activeVideoId = effectiveVideoId;
    const matchedStream = (DATA.playlistVideos || []).find((v) => v.id === effectiveVideoId);
    if (matchedStream) {
      state.activeStreamKey = matchedStream.key;
    }
    renderStreamTabs();

    const iframe = document.getElementById("yt-iframe");
    const overlay = document.getElementById("scene-stage-overlay");
    const hudStatus = document.getElementById("player-hud-status");

    const hh = String(Math.floor(effectiveSeconds / 3600)).padStart(2, "0");
    const mm = String(Math.floor((effectiveSeconds % 3600) / 60)).padStart(2, "0");
    const ss = String(Math.floor(effectiveSeconds % 60)).padStart(2, "0");
    const tcFormatted = `${hh}:${mm}:${ss}`;

    if (AGE_RESTRICTED_YT_IDS.has(effectiveVideoId)) {
      // Instead of showing YouTube's black "Sign in to confirm your age" error in an iframe,
      // render an Apple TV+ Interactive Scene & 4K Master Stage with 1-click direct launch!
      const activeSc = sc || SCENE_MAP[state.activeSceneId] || DATA.scenes[0];
      const bgImg = activeSc ? activeSc.primaryImage : "assets/poster/poster-main.jpg";
      const ytDirectUrl = `https://www.youtube.com/watch?v=${effectiveVideoId}&t=${effectiveSeconds}s`;
      const driveMasterUrl = "";
      const trailerMatch = activeSc
        ? (DATA.trailerBeats || []).find((b) => b.sourceSceneId === activeSc.id)
        : null;

      if (overlay) {
        overlay.innerHTML = `
          <img class="scene-stage-bg" src="${escapeAttr(bgImg)}" alt="${escapeAttr(activeSc ? activeSc.title : "4K Master")}" />
          <div style="max-width:740px;display:flex;flex-direction:column;gap:0.65rem;">
            <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <span class="imdb-badge" style="background:var(--accent-blue);color:#fff;">4K UHD MASTER · ${effectiveVideoId === "jQ6oLQT_aUs" ? "VOLUME I" : "FULL FEATURE"}</span>
              <span class="badge" style="background:rgba(0,0,0,0.65);color:#fff;">⏱ Timecode ${activeSc ? activeSc.timecode : tcFormatted}</span>
              ${activeSc ? `<span class="badge" style="background:rgba(0,0,0,0.65);color:var(--accent-gold);">Scene ${activeSc.id}</span>` : ""}
            </div>
            <h3 style="font-size:clamp(1.25rem, 2.2vw, 1.75rem);font-weight:800;letter-spacing:-0.02em;color:#fff;line-height:1.15;">
              ${activeSc ? activeSc.title : "The Way Things Seem To Be — 4K Feature Master"}
            </h3>
            <p style="font-size:0.88rem;color:rgba(255,255,255,0.88);line-height:1.5;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">
              ${activeSc && activeSc.transcript ? activeSc.transcript : "Uncompromising Direct Action Cinema requires full disclosure. Because YouTube marks Volume I with an age-verification gate on third-party embeds, launch this exact timestamp directly in YouTube 4K or stream the uncompressed master from Google Drive."}
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:0.55rem;margin-top:0.25rem;">
              <a class="btn btn-primary" href="${escapeAttr(ytDirectUrl)}" target="_blank" rel="noopener">
                ▶ Open at ${activeSc ? activeSc.timecode : tcFormatted} on YouTube 4K ↗
              </a>
              ${
                trailerMatch
                  ? `<button class="btn btn-gold" onclick="window.seekScreeningRoom('izrzYdDsYCs', ${trailerMatch.startSeconds}, '${activeSc.id}', false)">▶ Play Scene in Embedded 4K Trailer</button>`
                  : `<button class="btn" style="background:rgba(255,255,255,0.14);color:#fff;" onclick="window.seekScreeningRoom('izrzYdDsYCs', 0, '${activeSc ? activeSc.id : "V1-01"}', false)">▶ Return to Embedded 4K Trailer</button>`
              }
              <button class="btn" style="background:rgba(255,255,255,0.14);color:#fff;" onclick="window.seekScreeningRoom('jK8zvI0yxd0', 0, 'V2-01', false)">
                ▶ Play Volume II Full Film Here
              </button>
            </div>
          </div>
        `;
        overlay.classList.add("active");
      }
      if (hudStatus) {
        hudStatus.textContent = `Scene ${activeSc ? activeSc.id : ""} (${activeSc ? activeSc.timecode : tcFormatted}) · Ready for 4K Launch or Embedded Playback`;
      }
    } else {
      if (overlay) overlay.classList.remove("active");
      if (iframe) {
        iframe.src = `https://www.youtube.com/embed/${effectiveVideoId}?autoplay=1&start=${effectiveSeconds}&rel=0&modestbranding=1&playsinline=1`;
      }
      if (hudStatus) {
        const streamTitle = matchedStream ? matchedStream.title : `YouTube Stream (${effectiveVideoId})`;
        hudStatus.textContent = `Now Playing: ${streamTitle} · Timecode ${tcFormatted}`;
      }
    }

    if (scrollToPlayer) {
      const el = document.getElementById("screening-room");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Jump from Trailer Beat or Dossier to Source Feature Scene Card
  window.jumpToFeatureScene = function (sceneId, featureSeconds) {
    const sc = SCENE_MAP[sceneId];
    if (sc) {
      window.closeDossierModal();
      window.closeCommandPalette();
      window.closeSavedReelModal();
      state.activeSceneId = sc.id;
      updateLiveInspector(sc);
      window.seekScreeningRoom("y7BMH_AeiNA", featureSeconds != null ? featureSeconds : sc.startSeconds, sc.id, true);
      document.querySelectorAll(".scene-card").forEach((c) => c.classList.remove("highlighted"));
      const card = document.getElementById(`scene-card-${sceneId}`);
      if (card) card.classList.add("highlighted");
    }
  };

  // Curated Guided Pathways
  function renderGuidedPathways() {
    const grid = document.getElementById("pathways-grid");
    const banner = document.getElementById("active-pathway-banner");
    if (!grid) return;

    grid.innerHTML = GUIDED_PATHWAYS.map((pw) => {
      const isActive = state.activePathwayId === pw.id;
      return `
        <article class="pathway-card ${isActive ? "active" : ""}" onclick="window.selectGuidedPathway('${pw.id}')" tabindex="0" role="button" aria-pressed="${isActive ? "true" : "false"}" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();window.selectGuidedPathway('${pw.id}');}">
          <div class="pathway-badge">
            <span>${pw.badge}</span>
            <span>${pw.duration}</span>
          </div>
          <h3 class="pathway-title">${pw.title}</h3>
          <p class="pathway-desc">${pw.desc}</p>
          <div class="pathway-meta">
            <span>🎬 ${pw.sceneIds.length} Curated Scenes</span>
            <span style="color:var(--accent-gold);font-weight:700;">${isActive ? "✓ Active Pathway" : "Launch Tour →"}</span>
          </div>
        </article>
      `;
    }).join("");

    if (banner) {
      const activePw = GUIDED_PATHWAYS.find((p) => p.id === state.activePathwayId);
      if (activePw) {
        banner.style.display = "flex";
        const scenePills = activePw.sceneIds
          .map((sid, idx) => {
            const sc = SCENE_MAP[sid];
            const isCurrent = state.activeSceneId === sid;
            return `<button class="btn-sm ${isCurrent ? "primary" : ""}" onclick="window.seekScreeningRoom('y7BMH_AeiNA', ${sc ? sc.startSeconds : 0}, '${sid}', true)">#${idx + 1} · ${sid} (${sc ? sc.timecode : ""})</button>`;
          })
          .join("");
        banner.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:0.45rem;flex:1;">
            <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-gold);font-weight:700;">
              🧭 ACTIVE GUIDED PATHWAY: ${activePw.title.toUpperCase()} (${activePw.sceneIds.length} SCENES)
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">${scenePills}</div>
          </div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button class="btn-sm" onclick="window.copyDeepLink('pathway=${activePw.id}', '${escapeAttr(activePw.title)}')">🔗 Share Pathway</button>
            <button class="btn-sm" onclick="window.clearGuidedPathway()">✕ Show All 125 Scenes</button>
          </div>
        `;
      } else {
        banner.style.display = "none";
        banner.innerHTML = "";
      }
    }
  }

  window.selectGuidedPathway = function (pathwayId) {
    if (state.activePathwayId === pathwayId) {
      window.clearGuidedPathway();
      return;
    }
    const pw = GUIDED_PATHWAYS.find((p) => p.id === pathwayId);
    if (!pw) return;
    state.activePathwayId = pw.id;
    state.volFilter = "ALL";
    state.triadFilter = "ALL";
    state.emotionFilter = "ALL";
    state.collabFilter = "ALL";
    state.filmFilter = "ALL";
    state.searchQuery = "";
    const firstScene = SCENE_MAP[pw.sceneIds[0]];
    if (firstScene) {
      window.seekScreeningRoom("y7BMH_AeiNA", firstScene.startSeconds, firstScene.id, false);
    }
    renderGuidedPathways();
    renderScenesGrid();
    window.showToast(`🧭 Activated Guided Pathway: ${pw.title} (${pw.sceneIds.length} scenes)`);
  };

  window.clearGuidedPathway = function () {
    state.activePathwayId = null;
    renderGuidedPathways();
    renderScenesGrid();
    window.showToast("Showing all 125 scenes across Volumes I & II");
  };

  // Mobile Menu & Mini-Player Controls
  window.toggleMobileMenu = function () {
    const nav = document.getElementById("nav-links");
    const icon = document.getElementById("mobile-menu-icon");
    if (nav) {
      const isOpen = nav.classList.toggle("mobile-open");
      if (icon) icon.textContent = isOpen ? "✕" : "☰";
    }
  };

  window.closeMobileMenu = function () {
    const nav = document.getElementById("nav-links");
    const icon = document.getElementById("mobile-menu-icon");
    if (nav) nav.classList.remove("mobile-open");
    if (icon) icon.textContent = "☰";
  };

  window.toggleMiniPlayer = function () {
    const wrapper = document.getElementById("player-wrapper");
    const btn = document.getElementById("mini-player-toggle-btn");
    if (!wrapper) return;
    const isDocked = wrapper.classList.toggle("docked-mini-player");
    if (btn) {
      btn.textContent = isDocked ? "✕ Undock Player" : "📌 Dock Mini-Player";
      btn.classList.toggle("primary", isDocked);
    }
  };

  // Check if any modal is open before restoring body scroll
  function syncBodyScrollLock() {
    const modalIds = [
      "lightbox-modal",
      "dossier-modal",
      "command-palette-modal",
      "saved-reel-modal",
      "epk-modal"
    ];
    const anyOpen = modalIds.some((id) => {
      const el = document.getElementById(id);
      return el && el.classList.contains("open");
    });
    document.body.style.overflow = anyOpen ? "hidden" : "";
  }

  // Lightbox Modal
  window.openLightbox = function (src, caption) {
    const modal = document.getElementById("lightbox-modal");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    if (modal && img && cap) {
      img.src = src;
      cap.textContent = caption || "";
      modal.classList.add("open");
      syncBodyScrollLock();
    }
  };

  window.closeLightbox = function () {
    const modal = document.getElementById("lightbox-modal");
    if (modal) modal.classList.remove("open");
    syncBodyScrollLock();
  };

  // Person / Film Dossier Modal
  window.closeDossierModal = function () {
    const modal = document.getElementById("dossier-modal");
    if (modal) modal.classList.remove("open");
    syncBodyScrollLock();
  };

  window.switchDossierPortrait = function (imgSrc, isPortrait) {
    const img = document.getElementById("dossier-main-portrait");
    const box = document.getElementById("dossier-main-portrait-box");
    if (!img) return;
    img.src = imgSrc;
    img.style.objectFit = isPortrait ? "cover" : "contain";
    img.style.objectPosition = isPortrait ? "center 15%" : "center center";
    if (box) {
      box.style.aspectRatio = isPortrait ? "4 / 5" : "16 / 10";
    }
  };

  window.openPersonDossier = function (idOrName) {
    const p = findPersonDossier(idOrName);
    if (!p) return;
    window.closeCommandPalette();
    window.closeSavedReelModal();
    const modal = document.getElementById("dossier-modal");
    const card = document.getElementById("dossier-modal-card");
    if (!modal || !card) return;

    if (history.replaceState) {
      history.replaceState(null, "", `#person=${p.id}`);
    }

    const isSaved = window.isItemSaved("person", p.id);

    const scenesHtml = (p.sceneIds || [])
      .map((sid) => {
        const sc = SCENE_MAP[sid];
        if (!sc) return "";
        return `
          <button class="btn-sm" onclick="window.jumpToFeatureScene('${sc.id}', ${sc.startSeconds})" title="${escapeAttr(sc.title)}">
            ▶ ${sc.id} (${sc.timecode}) · ${sc.title.slice(0, 38)}${sc.title.length > 38 ? "…" : ""}
          </button>
        `;
      })
      .join("");

    const galleryList = Array.from(new Set([p.portrait, ...(p.gallery || [])].filter(Boolean)));
    const galleryHtml =
      galleryList.length > 1
        ? `<div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.5rem;">` +
          galleryList
            .map(
              (imgSrc, idx) =>
                `<button class="btn-sm ${idx === 0 ? "primary" : ""}" onclick="window.switchDossierPortrait('${escapeAttr(imgSrc)}', ${idx === 0})">${idx === 0 ? "Portrait" : "Plate #" + idx}</button>`
            )
            .join("") +
          `</div>`
        : "";

    const ytHtml = (p.youtubeLinks || [])
      .map(
        (y) =>
          `<a class="btn-sm primary" href="${escapeAttr(y.url)}" target="_blank" rel="noopener">▶ ${y.label} ↗</a>`
      )
      .join("");

    const driveHtml = (p.driveLinks || [])
      .map(
        (d) =>
          `<a class="btn-sm" href="${escapeAttr(d.url)}" target="_blank" rel="noopener">📁 ${d.label} ↗</a>`
      )
      .join("");

    const socialAndEmailHtml = renderSocialPillsHtml(p, true);
    const tmdbDetailedHtml = renderTmdbBadgesHtml(p, true);

    card.innerHTML = `
      <div>
        <div id="dossier-main-portrait-box" class="person-portrait-box" style="width:100%;height:auto;aspect-ratio:4/5;border-radius:18px;overflow:hidden;border:1px solid var(--border-strong);background:#000;cursor:zoom-in;" onclick="window.openLightbox(document.getElementById('dossier-main-portrait').src, '${escapeAttr(p.name)}')">
          <img id="dossier-main-portrait" src="${escapeAttr(p.portrait)}" alt="${escapeAttr(p.name)}" style="width:100%;height:100%;object-fit:cover;object-position:center 15%;" />
        </div>
        ${galleryHtml}
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.85rem;">
          ${tmdbDetailedHtml}
          ${
            p.imdbUrl
              ? `<a class="imdb-badge" href="${escapeAttr(p.imdbUrl)}" target="_blank" rel="noopener">IMDb · ${p.imdbId || "Profile"} ↗</a>`
              : ""
          }
          ${
            p.wikiUrl
              ? `<a class="wiki-badge" href="${escapeAttr(p.wikiUrl)}" target="_blank" rel="noopener">W · ${p.wikiLabel || "Wikipedia"} ↗</a>`
              : ""
          }
          <button class="btn-sm ${isSaved ? "primary" : ""}" onclick="window.toggleSaveItem('person', '${p.id}', '${escapeAttr(p.name)}'); window.openPersonDossier('${p.id}');">
            ${isSaved ? "★ Saved" : "☆ Save Dossier"}
          </button>
          <button class="btn-sm" onclick="window.copyDeepLink('person=${p.id}', '${escapeAttr(p.name)}')">
            🔗 Share Link
          </button>
          <button class="btn-sm" onclick="window.speakText(${escapeAttr(JSON.stringify(p.bio + " " + (p.quote || "")))}, ${escapeAttr(JSON.stringify(p.name))})">
            🔊 Read Bio
          </button>
        </div>
        <div style="margin-top:0.9rem;padding:0.75rem;border-radius:12px;background:var(--bg-panel);border:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:0.4rem;">
          <div style="font-size:0.7rem;font-weight:700;color:var(--accent-emerald);text-transform:uppercase;letter-spacing:0.04em;">
            🔗 Links &amp; social media
          </div>
          ${socialAndEmailHtml}
        </div>
        ${
          ytHtml || driveHtml
            ? `<div style="margin-top:0.9rem;display:flex;flex-direction:column;gap:0.4rem;">
                 <div style="font-size:0.72rem;font-weight:700;color:var(--accent-blue);text-transform:uppercase;">Direct Streams &amp; Vault Files</div>
                 <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">${ytHtml}${driveHtml}</div>
               </div>`
            : ""
        }
      </div>
      <div style="display:flex;flex-direction:column;gap:0.75rem;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
          <div>
            <div style="font-size:0.74rem;font-weight:700;color:var(--accent-blue);text-transform:uppercase;letter-spacing:0.04em;">${p.category}</div>
            <h2 style="font-size:1.85rem;font-weight:800;letter-spacing:-0.025em;line-height:1.15;color:var(--text-primary);margin-top:0.15rem;display:flex;align-items:center;gap:0.4rem;">
              <span>${p.name}</span>
              <span class="verified-check" title="Verified Portrait & TMDB/IMDb Archival Profile">✓</span>
            </h2>
            <div style="font-size:0.86rem;font-weight:600;color:var(--text-secondary);margin-top:0.2rem;">${p.roleInDoc}</div>
          </div>
          <button class="btn-sm" onclick="window.closeDossierModal()">✕ Close</button>
        </div>

        <p style="font-size:0.92rem;color:var(--text-secondary);line-height:1.62;">${p.bio}</p>

        ${
          p.quote
            ? `<blockquote class="person-quote" style="font-size:0.95rem;">“${p.quote}”</blockquote>`
            : ""
        }

        <div class="person-credits-list" style="max-height:none;">
          <strong>COMPLETE CREDITS &amp; COLLABORATIONS IN THE ARCHIVE:</strong>
          <ul style="margin:0.35rem 0 0 1.1rem;padding:0;display:grid;gap:0.25rem;">
            ${(p.rolesInNilssonFilms || []).map((r) => `<li>${r}</li>`).join("")}
          </ul>
        </div>

        <div>
          <div style="font-size:0.74rem;font-weight:700;color:var(--accent-blue);text-transform:uppercase;letter-spacing:0.04em;margin-bottom:0.4rem;">
            JUMP TO SCENES IN 4K DOCUMENTARY (${(p.sceneIds || []).length} SCENE UNITS):
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;max-height:170px;overflow-y:auto;">
            ${scenesHtml || `<span style="font-size:0.78rem;color:var(--text-muted);">Credited in master archival roll</span>`}
          </div>
        </div>
      </div>
    `;
    modal.classList.add("open");
    syncBodyScrollLock();
  };

  window.openFilmDossier = function (idOrTitle) {
    const f = findFilmDossier(idOrTitle);
    if (!f) return;
    window.closeCommandPalette();
    window.closeSavedReelModal();
    const modal = document.getElementById("dossier-modal");
    const card = document.getElementById("dossier-modal-card");
    if (!modal || !card) return;

    if (history.replaceState) {
      history.replaceState(null, "", `#film=${f.id}`);
    }

    const isSaved = window.isItemSaved("film", f.id);

    const scenesHtml = (f.sceneIds || [])
      .map((sid) => {
        const sc = SCENE_MAP[sid];
        if (!sc) return "";
        return `
          <button class="btn-sm" onclick="window.jumpToFeatureScene('${sc.id}', ${sc.startSeconds})" title="${escapeAttr(sc.title)}">
            ▶ ${sc.id} (${sc.timecode}) · ${sc.title.slice(0, 38)}${sc.title.length > 38 ? "…" : ""}
          </button>
        `;
      })
      .join("");

    const posterSwitchHtml =
      f.sceneStill && f.sceneStill !== f.image
        ? `<div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.5rem;">
             <button class="btn-sm primary" onclick="document.getElementById('dossier-film-img').src='${escapeAttr(f.image)}'">🖼️ Official Poster</button>
             <button class="btn-sm" onclick="document.getElementById('dossier-film-img').src='${escapeAttr(f.sceneStill)}'">🎞️ Documentary Still</button>
           </div>`
        : "";

    const tmdbFilmHtml = renderTmdbBadgesHtml(f, true);

    card.innerHTML = `
      <div>
        <div class="person-portrait-box" style="width:100%;height:auto;aspect-ratio:2/3;border-radius:16px;overflow:hidden;border:1px solid var(--border-strong);cursor:zoom-in;" onclick="window.openLightbox(document.getElementById('dossier-film-img').src, '${escapeAttr(f.title)} (${f.year})')">
          <img id="dossier-film-img" src="${escapeAttr(f.image)}" alt="${escapeAttr(f.title)}" style="width:100%;height:100%;object-fit:cover;object-position:center center;" />
        </div>
        ${posterSwitchHtml}
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.85rem;">
          ${tmdbFilmHtml}
          ${
            f.imdbUrl
              ? `<a class="imdb-badge" href="${escapeAttr(f.imdbUrl)}" target="_blank" rel="noopener">IMDb · ${f.imdbId || "Film Page"} ↗</a>`
              : ""
          }
          ${
            f.wikiUrl
              ? `<a class="wiki-badge" href="${escapeAttr(f.wikiUrl)}" target="_blank" rel="noopener">W · Wikipedia ↗</a>`
              : ""
          }
          <button class="btn-sm ${isSaved ? "primary" : ""}" onclick="window.toggleSaveItem('film', '${f.id}', '${escapeAttr(f.title)} (${f.year})'); window.openFilmDossier('${f.id}');">
            ${isSaved ? "★ Saved" : "☆ Save Film"}
          </button>
          <button class="btn-sm" onclick="window.copyDeepLink('film=${f.id}', '${escapeAttr(f.title)}')">
            🔗 Share Link
          </button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.65rem;">
          ${
            f.youtubeUrl
              ? `<a class="btn-sm primary" href="${escapeAttr(f.youtubeUrl)}" target="_blank" rel="noopener">▶ Watch on YouTube ↗</a>`
              : ""
          }
          ${
            f.driveUrl
              ? `<a class="btn-sm" href="${escapeAttr(f.driveUrl)}" target="_blank" rel="noopener">📁 Google Drive Master ↗</a>`
              : ""
          }
          ${
            f.rnafUrl
              ? `<a class="btn-sm" href="${escapeAttr(f.rnafUrl)}" target="_blank" rel="noopener">🎞️ Rob Nilsson Art Forms ↗</a>`
              : ""
          }
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.75rem;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
          <div>
            <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent-gold);text-transform:uppercase;letter-spacing:0.08em;">${f.era} · ${f.year}</div>
            <h2 style="font-family:var(--font-serif);font-size:2rem;line-height:1.1;color:var(--text-primary);margin-top:0.15rem;"><em>${f.title}</em> (${f.year})</h2>
            <div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--accent-cyan);margin-top:0.2rem;">Directed by ${f.director}</div>
          </div>
          <button class="btn-sm" onclick="window.closeDossierModal()">✕ Close</button>
        </div>

        <div style="font-family:var(--font-mono);font-size:0.76rem;color:var(--accent-emerald);background:rgba(46,204,113,0.08);border:1px solid rgba(46,204,113,0.3);padding:0.5rem 0.7rem;border-radius:6px;">
          🏆 ${f.awards}
        </div>

        <div class="person-credits-list" style="max-height:none;">
          <strong>VERIFIED CAST &amp; CREW CREDITS (FROM PART 1 &amp; PART 2 ARCHIVES):</strong>
          <div style="margin-top:0.35rem;line-height:1.6;">${f.credits}</div>
        </div>

        <div>
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--accent-gold);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:0.4rem;">
            DOCUMENTARY SCENES FEATURING OR DISCUSSING THIS FILM (${(f.sceneIds || []).length}):
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
            ${scenesHtml}
          </div>
        </div>
      </div>
    `;
    modal.classList.add("open");
    syncBodyScrollLock();
  };

  // Global Omni-Search & Command Palette (⌘K / Ctrl+K)
  window.openCommandPalette = function () {
    const modal = document.getElementById("command-palette-modal");
    const input = document.getElementById("omni-search-input");
    if (!modal) return;
    modal.classList.add("open");
    syncBodyScrollLock();
    renderOmniSearchResults(input ? input.value : "");
    if (input) {
      setTimeout(() => input.focus(), 40);
    }
  };

  window.closeCommandPalette = function () {
    const modal = document.getElementById("command-palette-modal");
    if (modal) modal.classList.remove("open");
    syncBodyScrollLock();
  };

  function renderOmniSearchResults(rawQuery) {
    const container = document.getElementById("omni-search-results");
    if (!container) return;
    const q = String(rawQuery || "").trim().toLowerCase();

    const results = [];

    // 1. Match People Dossiers (including TMDB, IMDb, emails & social handles)
    PEOPLE.forEach((p) => {
      const s = p.socials || {};
      const socialHay = `${p.email || ""} ${(p.secondaryEmails || []).join(" ")} ${s.website || ""} ${s.instagram || ""} ${s.facebook || ""} ${s.x || ""} ${s.linkedin || ""} ${s.youtube || ""} ${s.substack || ""}`;
      const hay = `${p.name} ${p.tmdbId || ""} ${p.tmdbUrl || ""} ${p.imdbId || ""} ${p.category} ${p.roleInDoc} ${(p.rolesInNilssonFilms || []).join(" ")} ${p.bio} ${socialHay}`.toLowerCase();
      if (!q || hay.includes(q)) {
        const contactTag = p.email ? ` · ✉️ ${p.email}` : "";
        const tmdbTag = p.tmdbId ? `TMDB ${p.tmdbId} · ` : "";
        results.push({
          type: "PERSON · TMDB / IMDb",
          title: p.name,
          sub: `${p.roleInDoc} · ${tmdbTag}${p.imdbId || "Archival Profile"}${contactTag} · ${(p.sceneIds || []).length} scenes`,
          action: () => window.openPersonDossier(p.id)
        });
      }
    });

    // 1B. Match Harvard Seminar Modules
    ((HARVARD_DATA && HARVARD_DATA.modules) || []).forEach((m) => {
      const hay = `${m.code} ${m.title} ${m.subtitle} ${m.instructorNote} ${m.seminarQuestion}`.toLowerCase();
      if (q && (hay.includes(q) || "harvard afvs syllabus curriculum".includes(q))) {
        results.push({
          type: "HARVARD AFVS MODULE",
          title: `${m.code} — ${m.title}`,
          sub: m.subtitle,
          action: () => {
            window.closeCommandPalette();
            const el = document.getElementById(`harvard-mod-${m.id}`) || document.getElementById("harvard-curriculum");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      }
    });

    // 2. Match Film Dossiers
    FILMS.forEach((f) => {
      const hay = `${f.title} ${f.year} ${f.tmdbId || ""} ${f.tmdbUrl || ""} ${f.imdbId || ""} ${f.director} ${f.awards} ${f.credits}`.toLowerCase();
      if (!q || hay.includes(q)) {
        const tmdbTag = f.tmdbId ? `TMDB ${f.tmdbId} · ` : "";
        results.push({
          type: "FILM · TMDB / IMDb",
          title: `${f.title} (${f.year})`,
          sub: `${f.awards} · ${tmdbTag}${f.imdbId || ""}`,
          action: () => window.openFilmDossier(f.id)
        });
      }
    });

    // 3. Match 125 Scenes
    DATA.scenes.forEach((sc) => {
      const hay = `${sc.id} ${sc.timecode} ${sc.title} ${sc.transcript} ${sc.collaborators.join(" ")} ${sc.films.join(" ")}`.toLowerCase();
      if (!q || hay.includes(q)) {
        results.push({
          type: `SCENE · VOL ${sc.volume === 1 ? "I" : "II"}`,
          title: `${sc.id} (${sc.timecode}) — ${sc.title}`,
          sub: (sc.transcript || "").slice(0, 120) + "…",
          action: () => window.jumpToFeatureScene(sc.id, sc.startSeconds)
        });
      }
    });

    // 4. Match Trailer Beats
    (DATA.trailerBeats || []).forEach((b) => {
      const hay = `${b.id} ${b.timecode} ${b.title} ${b.superText} ${b.quote}`.toLowerCase();
      if (q && hay.includes(q)) {
        results.push({
          type: "TRAILER BEAT",
          title: `${b.id} (${b.timecode}) — ${b.title}`,
          sub: `SUPER: ${b.superText}`,
          action: () => {
            window.closeCommandPalette();
            window.seekScreeningRoom("izrzYdDsYCs", b.startSeconds, b.sourceSceneId, true);
          }
        });
      }
    });

    // 5. Match YouTube <-> Drive Streams
    YT_SYNC.forEach((yt) => {
      const hay = `${yt.id} ${yt.title} ${yt.category} ${yt.description}`.toLowerCase();
      if (q && hay.includes(q)) {
        results.push({
          type: "YOUTUBE ↔ DRIVE",
          title: yt.title,
          sub: `${yt.category} · ${yt.duration} · YT ID: ${yt.id}`,
          action: () => {
            window.closeCommandPalette();
            window.seekScreeningRoom(yt.id, 0, (yt.matchedSceneIds || [])[0] || "V1-01", true);
          }
        });
      }
    });

    const capped = results.slice(0, 36);
    if (capped.length === 0) {
      container.innerHTML = `<div style="padding:1.2rem;text-align:center;color:var(--text-secondary);font-family:var(--font-mono);font-size:0.8rem;">No matching scenes, collaborators, films, or masters found for “${escapeAttr(rawQuery)}”.</div>`;
      return;
    }

    container.innerHTML = capped
      .map(
        (item, idx) => `
        <div class="omni-result-item" tabindex="0" role="option" data-omni-idx="${idx}">
          <span class="omni-result-type">${item.type}</span>
          <div style="flex:1;min-width:0;">
            <div class="omni-result-title">${item.title}</div>
            <div class="omni-result-sub">${item.sub}</div>
          </div>
          <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--accent-gold);align-self:center;">Enter ↵</span>
        </div>
      `
      )
      .join("");

    container.querySelectorAll(".omni-result-item").forEach((el) => {
      const idx = Number(el.getAttribute("data-omni-idx"));
      const item = capped[idx];
      if (!item) return;
      el.addEventListener("click", () => item.action());
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          item.action();
        }
      });
    });
  }

  // Personal Saved Study Reel Modal
  window.openSavedReelModal = function () {
    const modal = document.getElementById("saved-reel-modal");
    if (!modal) return;
    renderSavedReelList();
    modal.classList.add("open");
    syncBodyScrollLock();
  };

  window.closeSavedReelModal = function () {
    const modal = document.getElementById("saved-reel-modal");
    if (modal) modal.classList.remove("open");
    syncBodyScrollLock();
  };

  function renderSavedReelList() {
    const container = document.getElementById("saved-reel-list");
    if (!container) return;
    if (savedItems.length === 0) {
      container.innerHTML = `
        <div style="padding:1.5rem;text-align:center;border:1px dashed var(--border-subtle);border-radius:8px;color:var(--text-secondary);font-size:0.86rem;">
          Your Personal Study Reel is currently empty.<br/>
          Click <strong>☆ Save</strong> on any Scene, Cast/Crew Dossier, or Film across the platform to build your custom screening &amp; research list.
        </div>
      `;
      return;
    }

    container.innerHTML = savedItems
      .map((item) => {
        let openAction = "";
        let typeBadge = item.type.toUpperCase();
        if (item.type === "scene") {
          const sc = SCENE_MAP[item.id];
          typeBadge = `SCENE · ${sc ? sc.timecode : item.id}`;
          openAction = `window.jumpToFeatureScene('${item.id}', ${sc ? sc.startSeconds : 0})`;
        } else if (item.type === "person") {
          typeBadge = "PERSON DOSSIER";
          openAction = `window.openPersonDossier('${item.id}')`;
        } else if (item.type === "film") {
          typeBadge = "FILM DOSSIER";
          openAction = `window.openFilmDossier('${item.id}')`;
        }
        return `
          <div class="omni-result-item" style="align-items:center;">
            <span class="omni-result-type">${typeBadge}</span>
            <div style="flex:1;">
              <div class="omni-result-title">${item.label}</div>
            </div>
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
              <button class="btn-sm primary" onclick="${openAction}">▶ Open</button>
              <button class="btn-sm" onclick="window.toggleSaveItem('${item.type}', '${item.id}', '${escapeAttr(item.label)}')">✕ Remove</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  window.exportSavedReel = function (fmt) {
    if (savedItems.length === 0) {
      window.showToast("Your Saved Study Reel is empty.");
      return;
    }
    let content = "";
    let ext = "md";
    if (fmt === "json") {
      ext = "json";
      content = JSON.stringify(
        {
          project: "THE WAY THINGS SEEM TO BE (Directed by Zhan Petrov)",
          exportedAt: new Date().toISOString(),
          count: savedItems.length,
          items: savedItems
        },
        null,
        2
      );
    } else {
      const lines = [
        "# THE WAY THINGS SEEM TO BE — Personal Study & Screening Reel",
        `Exported: ${new Date().toISOString()}`,
        ""
      ];
      savedItems.forEach((item, i) => {
        if (item.type === "scene" && SCENE_MAP[item.id]) {
          const sc = SCENE_MAP[item.id];
          lines.push(
            `## ${i + 1}. Scene ${sc.id} (${sc.timecode}) — ${sc.title}`,
            `- **Volume**: Vol. ${sc.volume} (${sc.volTimecode}) | **Triad**: ${sc.triad} | **Vector**: ${sc.emotion}`,
            `- **Transcript**: ${sc.transcript}`,
            `- **Direct Link**: https://youtu.be/y7BMH_AeiNA?t=${sc.startSeconds}`,
            ""
          );
        } else {
          lines.push(`## ${i + 1}. [${item.type.toUpperCase()}] ${item.label} (${item.id})`, "");
        }
      });
      content = lines.join("\n");
    }
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `twtstb-study-reel.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
    window.showToast(`⬇ Downloaded Saved Study Reel (${ext.toUpperCase()})`);
  };

  window.clearSavedReel = function () {
    savedItems = [];
    persistSavedItems();
    renderSavedReelList();
    renderScenesGrid();
    renderEncyclopedia();
    window.showToast("Cleared Saved Study Reel.");
  };

  // Festival Programmer, Educator & Press Kit Console (EPK Modal)
  window.openEpkModal = function () {
    const modal = document.getElementById("epk-modal");
    const box = document.getElementById("epk-modal-content");
    if (!modal || !box) return;

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;flex-wrap:wrap;margin-bottom:1rem;">
        <div>
          <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-gold);text-transform:uppercase;letter-spacing:0.08em;">
            OFFICIAL ELECTRONIC PRESS KIT (EPK) · FESTIVAL PROGRAMMER &amp; SCHOLAR UTILITY
          </div>
          <h2 style="font-family:var(--font-serif);font-size:1.85rem;color:var(--text-primary);margin-top:0.15rem;">
            Press Notes, Citations &amp; Open Data Exports
          </h2>
        </div>
        <button class="btn-sm" onclick="window.closeEpkModal()">✕ Close</button>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:0.9rem;margin-bottom:1.1rem;">
        <div class="stat-card" style="display:flex;flex-direction:column;gap:0.5rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--accent-gold);font-weight:700;">1-SENTENCE LOGLINE (FESTIVAL CATALOG)</span>
            <button class="btn-sm primary" onclick="window.copyEpkText('logline')">📋 Copy</button>
          </div>
          <p style="font-size:0.82rem;color:var(--text-secondary);line-height:1.55;">${EPK_TEXTS.logline}</p>
        </div>

        <div class="stat-card" style="display:flex;flex-direction:column;gap:0.5rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--accent-gold);font-weight:700;">SHORT SYNOPSIS (PROGRAMMER SHEET)</span>
            <button class="btn-sm primary" onclick="window.copyEpkText('shortSynopsis')">📋 Copy</button>
          </div>
          <p style="font-size:0.82rem;color:var(--text-secondary);line-height:1.55;">${EPK_TEXTS.shortSynopsis}</p>
        </div>
      </div>

      <div class="stat-card" style="display:flex;flex-direction:column;gap:0.5rem;margin-bottom:1.1rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--accent-gold);font-weight:700;">DIRECTOR’S STATEMENT — ZHAN PETROV</span>
          <button class="btn-sm primary" onclick="window.copyEpkText('directorStatement')">📋 Copy</button>
        </div>
        <p style="font-size:0.85rem;color:var(--text-secondary);line-height:1.6;">${EPK_TEXTS.directorStatement}</p>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:0.9rem;margin-bottom:1.1rem;">
        <div class="stat-card" style="display:flex;flex-direction:column;gap:0.5rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--accent-gold);font-weight:700;">TECHNICAL DCP &amp; MASTER DELIVERABLE SHEET</span>
            <button class="btn-sm primary" onclick="window.copyEpkText('techSpecs')">📋 Copy</button>
          </div>
          <p style="font-family:var(--font-mono);font-size:0.73rem;color:var(--text-secondary);line-height:1.55;">${EPK_TEXTS.techSpecs}</p>
        </div>

        <div class="stat-card" style="display:flex;flex-direction:column;gap:0.5rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--accent-gold);font-weight:700;">ACADEMIC CITATION (BIBTEX)</span>
            <button class="btn-sm primary" onclick="window.copyEpkText('citationBibtex')">📋 Copy BibTeX</button>
          </div>
          <pre style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-secondary);white-space:pre-wrap;margin:0;">${EPK_TEXTS.citationBibtex}</pre>
        </div>
      </div>

      <div class="stat-card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;">
        <div>
          <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent-emerald);font-weight:700;">
            OPEN ARCHIVAL DATA EXPORTS (125 SCENES · 70 PEOPLE · 29 FILMS · 19 FORMAT TIERS)
          </div>
          <div style="font-size:0.8rem;color:var(--text-secondary);">
            Download the complete structured dataset for offline research, festival cataloging, or NLE import.
          </div>
        </div>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          <button class="btn-sm primary" onclick="window.exportArchiveDataset('json')">⬇ Full Archive (.JSON)</button>
          <button class="btn-sm" onclick="window.exportArchiveDataset('csv')">⬇ 125-Scene Index (.CSV)</button>
        </div>
      </div>
    `;

    modal.classList.add("open");
    syncBodyScrollLock();
  };

  window.closeEpkModal = function () {
    const modal = document.getElementById("epk-modal");
    if (modal) modal.classList.remove("open");
    syncBodyScrollLock();
  };

  window.copyEpkText = function (key) {
    const txt = EPK_TEXTS[key];
    if (!txt) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => {
        window.showToast(`📋 Copied ${key} to clipboard`);
      });
    }
  };

  window.exportArchiveDataset = function (fmt) {
    if (fmt === "csv") {
      const headers = [
        "SceneID",
        "Volume",
        "Master4KTimecode",
        "StartSeconds",
        "VolumeTimecode",
        "Triad",
        "EmotionVector",
        "Title",
        "Collaborators",
        "ReferencedFilms",
        "Transcript"
      ];
      const rows = DATA.scenes.map((s) =>
        [
          s.id,
          s.volume,
          s.timecode,
          s.startSeconds,
          s.volTimecode,
          s.triad,
          s.emotion,
          s.title,
          (s.collaborators || []).join("; "),
          (s.films || []).join("; "),
          (s.transcript || "").replace(/\r?\n/g, " ")
        ]
          .map((cell) => `"${String(cell || "").replace(/"/g, '""')}"`)
          .join(",")
      );
      const csv = [headers.join(","), ...rows].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "the-way-things-seem-to-be-125-scenes.csv";
      a.click();
      URL.revokeObjectURL(url);
      window.showToast("⬇ Downloaded 125-Scene CSV Spreadsheet");
    } else {
      const json = JSON.stringify(DATA, null, 2);
      const blob = new Blob([json], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "the-way-things-seem-to-be-full-archive.json";
      a.click();
      URL.revokeObjectURL(url);
      window.showToast("⬇ Downloaded Full Archive JSON Dataset");
    }
  };

  // Render Official YouTube Stream Tabs (Prioritizing Instant In-Page Playable 4K Streams)
  function renderStreamTabs() {
    const container = document.getElementById("stream-switcher");
    if (!container) return;
    const curatedTabs = [
      {
        id: "izrzYdDsYCs",
        badge: "▶ PLAYS IN PAGE · 4K UHD",
        duration: "04:42",
        title: "Official 4K Trailer",
        subtitle: "Directed by Zhan Petrov · 18-Beat Archival Cut"
      },
      {
        id: "jK8zvI0yxd0",
        badge: "▶ PLAYS IN PAGE · 4K UHD",
        duration: "01:59:35",
        title: "Volume II Full Film (2 Hours)",
        subtitle: "Complete Part 2 Feature · Plays Directly Below"
      },
      {
        id: "DIdbH8rB2eM",
        badge: "▶ PLAYS IN PAGE · FEATURETTE",
        duration: "09:45",
        title: "Director’s Statement — Zhan Petrov",
        subtitle: "On Filming Rob Nilsson & Direct Action Cinema"
      },
      {
        id: "y7BMH_AeiNA",
        badge: "4K MASTER · YOUTUBE / DRIVE",
        duration: "03:44:08",
        title: "Full 224-Min 4K Feature (Vol. I & II)",
        subtitle: "Interactive Scene Stage + Direct YouTube 4K & Drive"
      }
    ];
    container.innerHTML = curatedTabs
      .map((v) => {
        const isActive = v.id === state.activeVideoId;
        return `
          <button class="stream-tab ${isActive ? "active" : ""}" onclick="window.seekScreeningRoom('${v.id}', 0, null, false)">
            <div class="stream-tab-top">
              <span>${v.badge}</span>
              <span>${v.duration}</span>
            </div>
            <div class="stream-tab-title">${v.title}</div>
            <div class="stream-tab-sub">${v.subtitle}</div>
          </button>
        `;
      })
      .join("");
  }

  // Render 224-Minute Interactive Timeline Ribbon
  function renderTimelineRibbon() {
    const track = document.getElementById("timeline-track");
    if (!track) return;
    const totalSec = 13462;
    const intermissionPct = ((6086 / totalSec) * 100).toFixed(2);
    let html = `<div class="timeline-intermission-marker" style="left:${intermissionPct}%" title="INTERMISSION · 01:41:26"></div>`;

    DATA.scenes.forEach((sc) => {
      const pct = Math.min(99.4, Math.max(0.2, (sc.startSeconds / totalSec) * 100)).toFixed(2);
      html += `<div class="timeline-scene-tick triad-${sc.triad}" style="left:${pct}%" title="${sc.id} (${sc.timecode}) — ${escapeAttr(sc.title)}" onclick="window.seekScreeningRoom('y7BMH_AeiNA', ${sc.startSeconds}, '${sc.id}', false)"></div>`;
    });
    track.innerHTML = html;
  }

  // Update Live Scene Inspector beside the Video Player
  function updateLiveInspector(sc) {
    const box = document.getElementById("live-inspector");
    if (!box || !sc) return;
    const isSaved = window.isItemSaved("scene", sc.id);

    const collabs = sc.collaborators
      .map(
        (c) =>
          `<button class="badge" style="cursor:pointer;" onclick="window.openPersonDossier('${escapeAttr(c)}')" title="Open Profile for ${escapeAttr(c)}">👤 ${c}</button>`
      )
      .join("");
    const films = sc.films
      .map(
        (f) =>
          `<button class="badge" style="color:var(--accent-gold);cursor:pointer;" onclick="window.openFilmDossier('${escapeAttr(f)}')" title="Open Film Credits for ${escapeAttr(f)}">🎬 ${f}</button>`
      )
      .join("");
    const platesHtml =
      sc.images.length > 1
        ? `<div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-top:0.3rem;">` +
          sc.images
            .map(
              (im) =>
                `<button class="btn-sm" onclick="document.getElementById('inspector-main-img').src='${im.src}'">Frame #${im.num}</button>`
            )
            .join("") +
          `</div>`
        : "";

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <span style="font-size:0.76rem;color:var(--accent-blue);font-weight:700;">
          Scene ${sc.id} · Volume ${sc.volume === 1 ? "I" : "II"} (${sc.timecode})
        </span>
        <div style="display:flex;align-items:center;gap:0.35rem;">
          <button class="btn-sm" onclick="window.stepActiveScene(-1)" title="Previous Scene (←)">⏮ Prev</button>
          <button class="btn-sm" onclick="window.stepActiveScene(1)" title="Next Scene (→)">Next ⏭</button>
        </div>
      </div>
      <div class="inspector-img-box" onclick="window.openLightbox('${sc.primaryImage}', '${sc.id} · ${sc.timecode}')" style="cursor:zoom-in;">
        <img id="inspector-main-img" src="${sc.primaryImage}" alt="${sc.id}" loading="lazy" />
      </div>
      ${platesHtml}
      <div class="inspector-badges">
        <span class="badge badge-${sc.triad}">${sc.triad}</span>
        <span class="badge">${sc.emotion}</span>
        ${collabs}
        ${films}
      </div>
      <h3 class="inspector-title">${sc.title}</h3>
      <div class="inspector-transcript">${sc.transcript || "Visual archival sequence."}</div>
      <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:auto;">
        <button class="btn-sm primary" onclick="window.seekScreeningRoom('y7BMH_AeiNA', ${sc.startSeconds}, '${sc.id}', false)">
          ▶ Watch Scene (${sc.timecode})
        </button>
        <button class="btn-sm" onclick="window.speakText(${escapeAttr(JSON.stringify(sc.transcript))}, ${escapeAttr(JSON.stringify(sc.title))})">
          🔊 Listen
        </button>
        <button class="btn-sm ${isSaved ? "primary" : ""}" onclick="window.toggleSaveItem('scene', '${sc.id}', '${sc.id} (${sc.timecode}) — ${escapeAttr(sc.title)}')">
          ${isSaved ? "★ Saved" : "☆ Save"}
        </button>
        <button class="btn-sm" onclick="window.copyDeepLink('scene=${sc.id}', '${sc.id}')">
          🔗 Share
        </button>
      </div>
    `;
  }

  // Render Facebook / Instagram-style Quick-Jump Collaborator Stories Reel
  function renderPeopleStoriesStrip(list) {
    const strip = document.getElementById("people-stories-strip");
    const stat = document.getElementById("stories-strip-stat");
    if (!strip) return;
    const pool = Array.isArray(list) && list.length > 0 ? list : PEOPLE;
    if (stat) {
      const emailCount = pool.filter((p) => Boolean(p.email)).length;
      const socialCount = pool.filter((p) => personHasDirectContactOrSocial(p)).length;
      stat.textContent = `${pool.length} Verified Profiles · ${socialCount} Social & Web Links`;
    }
    strip.innerHTML = pool
      .map((p) => {
        const shortName = p.name.length > 15 ? p.name.slice(0, 14) + "…" : p.name;
        const hasEmail = Boolean(p.email);
        const s = p.socials || {};
        const subBadge = hasEmail
          ? "✉️ Email"
          : s.instagram
          ? "📸 IG"
          : s.website
          ? "🌐 Web"
          : s.facebook
          ? "📘 FB"
          : p.imdbId || "Profile";
        return `
          <button type="button" class="story-avatar-item" role="listitem" onclick="window.openPersonDossier('${p.id}')" title="Open Profile for ${escapeAttr(p.name)} (${escapeAttr(p.roleInDoc)})">
            <span class="story-ring">
              <img src="${escapeAttr(p.portrait)}" alt="${escapeAttr(p.name)}" loading="lazy" />
            </span>
            <span class="story-name">${escapeAttr(shortName)}</span>
            <span class="story-role">${escapeAttr(subBadge)}</span>
          </button>
        `;
      })
      .join("");
  }

  // Export Complete 70-Person Contacts, Social Media & TMDB/IMDb/Wiki Directory as CSV
  window.__unusedContactsCsv = function () {
    const headers = [
      "ID",
      "Name",
      "Category",
      "RoleInDocumentary",
      "DirectEmail",
      "SecondaryEmails",
      "ContactDesk",
      "ContactRole",
      "Website",
      "Instagram",
      "Facebook",
      "X_Twitter",
      "LinkedIn",
      "YouTube",
      "Substack",
      "Vimeo",
      "TMDB_ID",
      "TMDB_URL",
      "IMDb_ID",
      "IMDb_URL",
      "Wikipedia_URL",
      "PortraitAsset",
      "SceneIDs"
    ];
    const rows = PEOPLE.map((p) => {
      const s = p.socials || {};
      return [
        p.id,
        p.name,
        p.category,
        p.roleInDoc,
        p.email || "",
        (p.secondaryEmails || []).join("; "),
        "",
        p.contactRole || "",
        s.website || "",
        s.instagram || "",
        s.facebook || "",
        s.x || "",
        s.linkedin || "",
        s.youtube || "",
        s.substack || "",
        s.vimeo || "",
        p.tmdbId || "",
        p.tmdbUrl || "",
        p.imdbId || "",
        p.imdbUrl || "",
        p.wikiUrl || "",
        p.portrait || "",
        (p.sceneIds || []).join("; ")
      ]
        .map((c) => `"${String(c || "").replace(/"/g, '""')}"`)
        .join(",");
    });
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "the-way-things-seem-to-be-70-people-contacts-socials-tmdb-imdb.csv";
    a.click();
    URL.revokeObjectURL(url);
    window.showToast("⬇ Downloaded 70-Person Contacts, Emails, Socials & TMDB/IMDb CSV");
  };

  // Render Section 02: Cast, Crew, Collaborators & Filmography Encyclopedia (70 People + 29 Films)
  window.setEncyclopediaTab = function (tab) {
    state.encyclopediaTab = tab;
    const btnPeople = document.getElementById("enc-tab-people");
    const btnFilms = document.getElementById("enc-tab-films");
    const catChips = document.getElementById("people-cat-chips");
    const storiesWrap = document.getElementById("people-stories-wrap");
    if (btnPeople && btnFilms) {
      if (tab === "people") {
        btnPeople.className = "btn btn-gold";
        btnFilms.className = "btn";
        if (catChips) catChips.style.display = "flex";
        if (storiesWrap) storiesWrap.style.display = "block";
      } else {
        btnPeople.className = "btn";
        btnFilms.className = "btn btn-gold";
        if (catChips) catChips.style.display = "none";
        if (storiesWrap) storiesWrap.style.display = "none";
      }
    }
    renderEncyclopedia();
  };

  function renderEncyclopedia() {
    const grid = document.getElementById("encyclopedia-grid");
    const countLabel = document.getElementById("people-count-label");
    if (!grid) return;

    const q = state.personSearchQuery.trim().toLowerCase();

    if (state.encyclopediaTab === "people") {
      const filtered = PEOPLE.filter((p) => {
        if (state.personCategoryFilter === "HAS_CONTACT") {
          if (!personHasDirectContactOrSocial(p)) return false;
        } else if (
          state.personCategoryFilter !== "ALL" &&
          p.category !== state.personCategoryFilter
        ) {
          return false;
        }
        if (q) {
          const s = p.socials || {};
          const socialHay = `${p.email || ""} ${(p.secondaryEmails || []).join(" ")} ${s.website || ""} ${s.instagram || ""} ${s.facebook || ""} ${s.x || ""} ${s.linkedin || ""} ${s.youtube || ""} ${s.substack || ""} ${s.vimeo || ""}`;
          const hay = `${p.name} ${p.category} ${p.roleInDoc} ${(p.rolesInNilssonFilms || []).join(" ")} ${p.bio} ${p.quote} ${p.tmdbId || ""} ${p.tmdbUrl || ""} ${p.imdbId} ${socialHay}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      renderPeopleStoriesStrip(filtered);

      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${PEOPLE.length} Verified Cast & Crew Profiles (TMDB · IMDb · Wikipedia)`;
      }

      grid.innerHTML = filtered
        .map((p) => {
          const isSaved = window.isItemSaved("person", p.id);
          const creditsPreview = (p.rolesInNilssonFilms || []).slice(0, 3);
          const firstSceneId = (p.sceneIds || [])[0];
          const firstSc = firstSceneId ? SCENE_MAP[firstSceneId] : null;
          const socialPillsHtml = renderSocialPillsHtml(p, false);
          const tmdbBadgeHtml = renderTmdbBadgesHtml(p, false);

          return `
            <article class="person-card" id="person-card-${p.id}">
              <div class="person-card-top">
                <div class="person-portrait-box" onclick="window.openPersonDossier('${p.id}')" style="cursor:pointer;" title="Tap to open full profile & high-res photo">
                  <img src="${escapeAttr(p.portrait)}" alt="${escapeAttr(p.name)}" loading="lazy" />
                </div>
                <div class="person-header-info">
                  <div class="person-tier-tag">${p.category}</div>
                  <h3 class="person-name" style="cursor:pointer;" onclick="window.openPersonDossier('${p.id}')">
                    <span>${p.name}</span>
                    <span class="verified-check" title="Verified Portrait & TMDB/IMDb Archival Profile">✓</span>
                  </h3>
                  <div class="person-doc-role">${p.roleInDoc}</div>
                  <div class="person-ext-links">
                    ${tmdbBadgeHtml}
                    ${
                      p.imdbUrl
                        ? `<a class="imdb-badge" href="${escapeAttr(p.imdbUrl)}" target="_blank" rel="noopener" title="Verified IMDb Profile">IMDb ↗</a>`
                        : ""
                    }
                    ${
                      p.wikiUrl
                        ? `<a class="wiki-badge" href="${escapeAttr(p.wikiUrl)}" target="_blank" rel="noopener" title="${escapeAttr(p.wikiLabel || "Wikipedia")}">Wikipedia ↗</a>`
                        : ""
                    }
                  </div>
                </div>
              </div>
              <div class="person-body">
                <div class="person-bio">${p.bio}</div>
                ${p.quote ? `<blockquote class="person-quote">“${p.quote}”</blockquote>` : ""}
                ${socialPillsHtml}
                <div class="person-credits-list">
                  <strong>KEY CREDITS (${(p.rolesInNilssonFilms || []).length}):</strong>
                  <div style="margin-top:0.2rem;">
                    ${creditsPreview.map((c) => `<div>• ${c}</div>`).join("")}
                    ${
                      (p.rolesInNilssonFilms || []).length > 3
                        ? `<div style="color:var(--accent-blue);font-weight:600;margin-top:0.15rem;">+ ${(p.rolesInNilssonFilms || []).length - 3} more credits…</div>`
                        : ""
                    }
                  </div>
                </div>
                <div class="person-scenes-row" style="margin-top:auto;">
                  <button class="btn-sm primary" onclick="window.openPersonDossier('${p.id}')">
                    👤 Full Profile &amp; Contact
                  </button>
                  ${
                    firstSc
                      ? `<button class="btn-sm" onclick="window.seekScreeningRoom('y7BMH_AeiNA', ${firstSc.startSeconds}, '${firstSc.id}', true)" title="Watch ${escapeAttr(p.name)} in Scene ${firstSc.id}">▶ Watch (${firstSc.timecode})</button>`
                      : ""
                  }
                  <button class="btn-sm ${isSaved ? "primary" : ""}" onclick="window.toggleSaveItem('person', '${p.id}', '${escapeAttr(p.name)}')" title="Save Profile">
                    ${isSaved ? "★" : "☆"}
                  </button>
                  <button class="btn-sm" onclick="window.copyDeepLink('person=${p.id}', '${escapeAttr(p.name)}')" title="Share Profile Link">
                    🔗
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    } else {
      // Films tab (29 Referenced Films with Official Theatrical Posters)
      const filteredFilms = FILMS.filter((f) => {
        if (!q) return true;
        const hay = `${f.title} ${f.year} ${f.director} ${f.era} ${f.awards} ${f.credits} ${f.tmdbId || ""} ${f.tmdbUrl || ""} ${f.imdbId}`.toLowerCase();
        return hay.includes(q);
      });

      if (countLabel) {
        countLabel.textContent = `Showing ${filteredFilms.length} of ${FILMS.length} Films with Official Posters & TMDB/IMDb Credits`;
      }

      grid.innerHTML = filteredFilms
        .map((f) => {
          const isSaved = window.isItemSaved("film", f.id);
          const firstSceneId = (f.sceneIds || [])[0];
          const firstSc = firstSceneId ? SCENE_MAP[firstSceneId] : null;
          const tmdbFilmBadge = renderTmdbBadgesHtml(f, false);

          return `
            <article class="person-card film-card-item" id="film-card-${f.id}">
              <div class="person-card-top">
                <div class="person-portrait-box" onclick="window.openFilmDossier('${f.id}')" style="cursor:pointer;">
                  <img src="${escapeAttr(f.image)}" alt="${escapeAttr(f.title)}" loading="lazy" />
                </div>
                <div class="person-header-info">
                  <div class="person-tier-tag">${f.year} · ${f.era}</div>
                  <h3 class="person-name" style="cursor:pointer;" onclick="window.openFilmDossier('${f.id}')"><em>${f.title}</em> (${f.year})</h3>
                  <div class="person-doc-role">Directed by ${f.director}</div>
                  <div class="person-ext-links">
                    ${tmdbFilmBadge}
                    ${
                      f.imdbUrl
                        ? `<a class="imdb-badge" href="${escapeAttr(f.imdbUrl)}" target="_blank" rel="noopener">IMDb ↗</a>`
                        : ""
                    }
                    ${
                      f.wikiUrl
                        ? `<a class="wiki-badge" href="${escapeAttr(f.wikiUrl)}" target="_blank" rel="noopener">Wikipedia ↗</a>`
                        : ""
                    }
                    ${
                      f.rnafUrl
                        ? `<a class="social-pill web" href="${escapeAttr(f.rnafUrl)}" target="_blank" rel="noopener">🎞️ RNAF ↗</a>`
                        : ""
                    }
                  </div>
                </div>
              </div>
              <div class="person-body">
                <div style="font-size:0.78rem;font-weight:600;color:var(--accent-emerald);">🏆 ${f.awards}</div>
                <div class="person-credits-list" style="max-height:115px;overflow-y:auto;">
                  <strong>CAST &amp; CREW CREDITS:</strong><br/>
                  ${f.credits}
                </div>
                <div class="person-scenes-row" style="margin-top:auto;">
                  <button class="btn-sm primary" onclick="window.openFilmDossier('${f.id}')">🎬 Film Details</button>
                  ${
                    f.youtubeUrl
                      ? `<a class="btn-sm" href="${escapeAttr(f.youtubeUrl)}" target="_blank" rel="noopener">▶ YouTube ↗</a>`
                      : ""
                  }
                  ${
                    f.driveUrl
                      ? `<a class="btn-sm" href="${escapeAttr(f.driveUrl)}" target="_blank" rel="noopener">📁 Drive ↗</a>`
                      : ""
                  }
                  ${
                    firstSc
                      ? `<button class="btn-sm" onclick="window.seekScreeningRoom('y7BMH_AeiNA', ${firstSc.startSeconds}, '${firstSc.id}', true)">▶ In Doc (${firstSc.timecode})</button>`
                      : ""
                  }
                  <button class="btn-sm ${isSaved ? "primary" : ""}" onclick="window.toggleSaveItem('film', '${f.id}', '${escapeAttr(f.title)} (${f.year})')">
                    ${isSaved ? "★" : "☆"}
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }
  }

  // Render Section 02B: Harvard University Educational & Academic Study Hub (AFVS / HFA)
  function renderHarvardCurriculum() {
    const grid = document.getElementById("harvard-modules-grid");
    if (!grid) return;
    const modules = (HARVARD_DATA && HARVARD_DATA.modules) || [];

    grid.innerHTML = modules
      .map((m) => {
        const scenePills = (m.sceneIds || [])
          .map((sid) => {
            const sc = SCENE_MAP[sid];
            const tc = sc ? sc.timecode : sid;
            const sec = sc ? sc.startSeconds : 0;
            return `<button class="btn-sm primary" onclick="window.seekScreeningRoom('y7BMH_AeiNA', ${sec}, '${sid}', true)" title="${sc ? escapeAttr(sc.title) : sid}">▶ ${sid} (${tc})</button>`;
          })
          .join("");

        const peoplePills = (m.peopleIds || [])
          .map((pid) => {
            const p = findPersonDossier(pid);
            if (!p) return "";
            return `<button class="btn-sm" onclick="window.openPersonDossier('${p.id}')">👤 ${p.name}</button>`;
          })
          .join("");

        const filmPills = (m.filmIds || [])
          .map((fid) => {
            const f = findFilmDossier(fid);
            if (!f) return "";
            return `<button class="btn-sm" onclick="window.openFilmDossier('${f.id}')">🎬 ${f.title} (${f.year})</button>`;
          })
          .join("");

        const readingsHtml = (m.readings || []).map((r) => `<li>${r}</li>`).join("");

        return `
          <article class="harvard-module-card" id="harvard-mod-${m.id}">
            <div class="harvard-module-meta">
              <span>${m.code}</span>
              <span>PILLAR: ${m.triad}</span>
            </div>
            <h3 class="harvard-module-title">${m.title}</h3>
            <div class="harvard-module-sub">${m.subtitle}</div>
            <p class="harvard-module-note">${m.instructorNote}</p>

            <div>
              <div style="font-family:var(--font-mono);font-size:0.65rem;color:var(--accent-gold);text-transform:uppercase;margin-bottom:0.35rem;">
                PRIMARY-SOURCE SCREENING ASSIGNMENTS (${(m.sceneIds || []).length} SCENE TIMECODES):
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
                ${scenePills}
              </div>
            </div>

            <div>
              <div style="font-family:var(--font-mono);font-size:0.65rem;color:var(--accent-cyan);text-transform:uppercase;margin-bottom:0.35rem;">
                SEMINAR COLLABORATOR &amp; FILM DOSSIERS:
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
                ${peoplePills}
                ${filmPills}
              </div>
            </div>

            <div class="harvard-readings-box">
              <strong>REQUIRED SEMINAR READINGS &amp; ARCHIVAL DOSSIERS:</strong>
              <ul>${readingsHtml}</ul>
            </div>

            <div class="harvard-question-box">
              <strong>SEMINAR DISCUSSION &amp; PAPER PROMPT:</strong><br/>
              “${m.seminarQuestion}”
            </div>
          </article>
        `;
      })
      .join("");

    window.onCitationSourceTypeChange();
  }

  window.setCitationStyle = function (style) {
    state.citationStyle = style || "harvard";
    document.querySelectorAll("[data-cite-style]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-cite-style") === state.citationStyle);
    });
    window.renderCitationOutput();
  };

  window.onCitationSourceTypeChange = function () {
    const typeSelect = document.getElementById("cite-source-type");
    const itemSelect = document.getElementById("cite-source-item");
    if (!typeSelect || !itemSelect) return;

    const type = typeSelect.value;
    if (type === "scene") {
      itemSelect.innerHTML = DATA.scenes
        .map(
          (sc) =>
            `<option value="${sc.id}">${sc.id} (${sc.timecode}) — ${escapeAttr(sc.title.slice(0, 68))}</option>`
        )
        .join("");
    } else if (type === "person") {
      itemSelect.innerHTML = PEOPLE.map(
        (p) => `<option value="${p.id}">${escapeAttr(p.name)} — ${escapeAttr(p.roleInDoc)}</option>`
      ).join("");
    } else if (type === "film") {
      itemSelect.innerHTML = FILMS.map(
        (f) => `<option value="${f.id}">${escapeAttr(f.title)} (${f.year}) — dir. ${escapeAttr(f.director)}</option>`
      ).join("");
    } else {
      itemSelect.innerHTML = `<option value="master">THE WAY THINGS SEEM TO BE (2025/2026) — Full 224-Min 4K Master (TMDB 1652188 · IMDb tt15499944)</option>`;
    }
    window.renderCitationOutput();
  };

  window.renderCitationOutput = function () {
    const typeSelect = document.getElementById("cite-source-type");
    const itemSelect = document.getElementById("cite-source-item");
    const outBox = document.getElementById("citation-output-box");
    if (!typeSelect || !itemSelect || !outBox) return;

    const type = typeSelect.value;
    const itemId = itemSelect.value;
    const style = state.citationStyle || "harvard";
    const baseUrl = "https://zhanpetrov.github.io/The-way-things-seem-to-be/";
    let text = "";

    if (type === "scene") {
      const sc = SCENE_MAP[itemId] || DATA.scenes[0];
      const volRoman = sc.volume === 1 ? "I" : "II";
      const url = `${baseUrl}#scene=${sc.id}`;
      if (style === "harvard") {
        text = `Petrov, Z. and Nilsson, R. (2025) The Way Things Seem to Be, Volume ${volRoman}, Scene ${sc.id}: '${sc.title}' [4K Documentary Feature, Timecode ${sc.timecode}]. Citizen Cinema / 220 Studio / Skywalker Sound. Available at: ${url} (Accessed: 20 October 2026).`;
      } else if (style === "mla") {
        text = `Petrov, Zhan, director. "${sc.title}." The Way Things Seem to Be, Volume ${volRoman}, Scene ${sc.id}, featuring ${(sc.collaborators || ["Rob Nilsson"]).join(", ")}, Citizen Cinema / Skywalker Sound, 2025, timecode ${sc.timecode}, ${url}.`;
      } else if (style === "chicago") {
        text = `Petrov, Zhan, dir. The Way Things Seem to Be. Volume ${volRoman}, scene ${sc.id}, "${sc.title}" (timecode ${sc.timecode}). featuring Rob Nilsson. Berkeley, CA: Citizen Cinema / Skywalker Sound, 2025. 4K UHD Digital Archive, ${url}.`;
      } else if (style === "apa") {
        text = `Petrov, Z. (Director), & Nilsson, R. (Producer). (2025). ${sc.title} [Scene ${sc.id}, timecode ${sc.timecode}]. In The Way Things Seem to Be (Vol. ${volRoman}). Citizen Cinema; Skywalker Sound. ${url}`;
      } else {
        text = `@misc{petrov2025_${sc.id.toLowerCase().replace("-", "_")},\n  author       = {Petrov, Zhan and Nilsson, Rob},\n  title        = {The Way Things Seem to Be — Scene ${sc.id}: ${sc.title} (Timecode ${sc.timecode})},\n  year         = {2025},\n  howpublished = {4K Documentary Archive, Volume ${volRoman}},\n  url          = {${url}},\n  note         = {SMPTE Timecode ${sc.timecode}; Triad: ${sc.triad}}\n}`;
      }
    } else if (type === "person") {
      const p = findPersonDossier(itemId) || PEOPLE[0];
      const url = `${baseUrl}#person=${p.id}`;
      const firstSc = SCENE_MAP[(p.sceneIds || [])[0]];
      const tcStr = firstSc ? `, primary timecode ${firstSc.timecode}` : "";
      if (style === "harvard") {
        text = `${p.name} (2025) Oral history and archival dossier (${p.roleInDoc}) in Petrov, Z. (dir.) The Way Things Seem to Be${tcStr}. Citizen Cinema. Available at: ${url}.`;
      } else if (style === "mla") {
        text = `${p.name}. Interview and Archival Dossier (${p.roleInDoc}). The Way Things Seem to Be, directed by Zhan Petrov, Citizen Cinema, 2025${tcStr}, ${url}.`;
      } else if (style === "chicago") {
        text = `${p.name}, in The Way Things Seem to Be, directed by Zhan Petrov (Berkeley, CA: Citizen Cinema / Skywalker Sound, 2025)${tcStr}, ${url}.`;
      } else if (style === "apa") {
        text = `${p.name}. (2025). ${p.roleInDoc} dossier${tcStr}. In Z. Petrov (Director), The Way Things Seem to Be. Citizen Cinema. ${url}`;
      } else {
        text = `@misc{petrov2025_person_${p.id.replace(/-/g, "_")},\n  author       = {${p.name} and Petrov, Zhan and Nilsson, Rob},\n  title        = {Archival Dossier: ${p.name} (${p.roleInDoc}) in The Way Things Seem to Be},\n  year         = {2025},\n  url          = {${url}},\n  note         = {TMDB: ${p.tmdbId || "Archival"}; IMDb: ${p.imdbId || "Archival"}${tcStr}}\n}`;
      }
    } else if (type === "film") {
      const f = findFilmDossier(itemId) || FILMS[0];
      const url = `${baseUrl}#film=${f.id}`;
      if (style === "harvard") {
        text = `${f.director} (dir.) (${f.year}) ${f.title} [Motion Picture; ${f.era}]. Referenced in Petrov, Z. (2025) The Way Things Seem to Be, Scenes ${(f.sceneIds || []).join(", ")}. Available at: ${url}.`;
      } else if (style === "mla") {
        text = `${f.title}. Directed by ${f.director}, ${f.year}. Archival Dossier in The Way Things Seem to Be, directed by Zhan Petrov, 2025, ${url}.`;
      } else if (style === "chicago") {
        text = `${f.director}, dir. ${f.title} (${f.year}; ${f.era}). Archival citation in Zhan Petrov, dir., The Way Things Seem to Be (2025), ${url}.`;
      } else if (style === "apa") {
        text = `${f.director} (Director). (${f.year}). ${f.title} [Film; ${f.awards}]. Archival Dossier in The Way Things Seem to Be. ${url}`;
      } else {
        text = `@misc{nilsson_${f.id.replace(/-/g, "_")},\n  author       = {${f.director}},\n  title        = {${f.title}},\n  year         = {${f.year}},\n  note         = {${f.awards}; TMDB: ${f.tmdbId || "N/A"}; IMDb: ${f.imdbId || "N/A"}; Referenced in The Way Things Seem to Be (${(f.sceneIds || []).join(", ")})},\n  url          = {${url}}\n}`;
      }
    } else {
      if (style === "harvard") {
        text = `Petrov, Z. (dir.) and Nilsson, R. (prod.) (2025) The Way Things Seem to Be [4K Documentary Feature, 224 min., 125 Scene Units, 27 Skywalker Sound Stems]. Berkeley, CA: Citizen Cinema / 220 Studio / Skywalker Sound. TMDB: 1652188; IMDb: tt15499944. Available at: ${baseUrl}.`;
      } else if (style === "mla") {
        text = `The Way Things Seem to Be. Directed by Zhan Petrov, produced by Rob Nilsson, sound mix by Al Nelson (Skywalker Sound), Citizen Cinema / 220 Studio, 2025. 4K Archival Hub, ${baseUrl}.`;
      } else if (style === "chicago") {
        text = `Petrov, Zhan, dir. The Way Things Seem to Be. Produced by Rob Nilsson. Re-recording mix by Al Nelson at Skywalker Sound. 2025; Berkeley, CA: Citizen Cinema / 220 Studio. 224 min., 4K UHD & Interactive Archive, ${baseUrl}.`;
      } else if (style === "apa") {
        text = `Petrov, Z. (Director), & Nilsson, R. (Producer). (2025). The Way Things Seem to Be [Documentary film; 224 min.]. Citizen Cinema; 220 Studio; Skywalker Sound. ${baseUrl}`;
      } else {
        text = EPK_TEXTS.citationBibtex;
      }
    }

    state.activeCitationText = text;
    outBox.textContent = text;
  };

  window.copyActiveCitation = function () {
    if (!state.activeCitationText) window.renderCitationOutput();
    window.copyTextToClipboard(
      state.activeCitationText,
      `${state.citationStyle.toUpperCase()} academic citation`
    );
  };

  window.jumpToCitedSource = function () {
    const typeSelect = document.getElementById("cite-source-type");
    const itemSelect = document.getElementById("cite-source-item");
    if (!typeSelect || !itemSelect) return;
    const type = typeSelect.value;
    const id = itemSelect.value;
    if (type === "scene" && SCENE_MAP[id]) {
      window.jumpToFeatureScene(id, SCENE_MAP[id].startSeconds);
    } else if (type === "person") {
      window.openPersonDossier(id);
    } else if (type === "film") {
      window.openFilmDossier(id);
    } else {
      window.seekScreeningRoom("y7BMH_AeiNA", 0, "V1-01", true);
    }
  };

  window.downloadHarvardSyllabusMarkdown = function () {
    const modules = (HARVARD_DATA && HARVARD_DATA.modules) || [];
    const lines = [
      `# ${HARVARD_DATA.institution || "Harvard University AFVS / Harvard Film Archive"}`,
      `## ${HARVARD_DATA.courseCode || "AFVS 189R"}: ${HARVARD_DATA.courseTitle || "Direct Action Cinema"}`,
      "",
      `- **Primary Feature Text**: ${HARVARD_DATA.primaryText || "The Way Things Seem to Be (dir. Zhan Petrov, 2025, 224 min)"}`,
      `- **Interactive Digital Archive**: https://zhanpetrov.github.io/The-way-things-seem-to-be/`,
      `- **TMDB Title ID**: https://www.themoviedb.org/movie/1652188-the-way-things-seem-to-be`,
      `- **IMDb Title ID**: https://www.imdb.com/title/tt15499944/`,
      "",
      "---",
      ""
    ];
    modules.forEach((m) => {
      lines.push(
        `### ${m.code} — ${m.title}`,
        `**${m.subtitle}**`,
        "",
        `- **Curatorial Pillar**: \`${m.triad}\``,
        `- **Instructor Overview**: ${m.instructorNote}`,
        `- **Assigned Scene Units (4K Timecodes)**: ${(m.sceneIds || [])
          .map((sid) => {
            const sc = SCENE_MAP[sid];
            return sc ? `${sid} (${sc.timecode})` : sid;
          })
          .join(", ")}`,
        `- **Key Collaborator Dossiers**: ${(m.peopleIds || [])
          .map((pid) => {
            const p = findPersonDossier(pid);
            return p ? p.name : pid;
          })
          .join(", ")}`,
        `- **Required Readings**:`,
        ...(m.readings || []).map((r) => `  - ${r}`),
        `- **Seminar Discussion & Paper Prompt**: *“${m.seminarQuestion}”*`,
        "",
        "---",
        ""
      );
    });
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "harvard-afvs-hfa-syllabus-the-way-things-seem-to-be.md";
    a.click();
    URL.revokeObjectURL(url);
    window.showToast("⬇ Downloaded Harvard AFVS / HFA Seminar Syllabus (.MD)");
  };

  // Render Section 03: YouTube <-> Google Drive Master Sync Hub (27 Videos)
  function renderYoutubeDriveSync() {
    const grid = document.getElementById("yt-sync-grid");
    const countEl = document.getElementById("yt-sync-count-label");
    if (!grid) return;

    const filtered = YT_SYNC.filter(
      (item) => state.ytSyncCategoryFilter === "ALL" || item.category === state.ytSyncCategoryFilter
    );

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${YT_SYNC.length} Synced YouTube ↔ Google Drive Streams`;
    }

    grid.innerHTML = filtered
      .map((item) => {
        const driveFilesHtml = (item.matchedDriveFiles || [])
          .map(
            (df) => `
            <div class="drive-match-item">
              <div>
                <div style="color:var(--text-primary);font-weight:600;">${df.label}</div>
                <div style="color:var(--text-muted);font-size:0.65rem;">${df.format}</div>
              </div>
              <div style="display:flex;align-items:center;gap:0.4rem;">
                <span style="color:var(--accent-emerald);font-weight:700;">${df.size}</span>
                <span style="color:var(--text-secondary);font-size:0.72rem;">On request</span>
              </div>
            </div>
          `
          )
          .join("");

        const matchedScenesHtml = (item.matchedSceneIds || [])
          .map((sid) => {
            const sc = SCENE_MAP[sid];
            const sec = sc ? sc.startSeconds : item.featureSeconds || 0;
            return `<button class="btn-sm" onclick="window.seekScreeningRoom('y7BMH_AeiNA', ${sec}, '${sid}', true)">↳ Scene ${sid} (${sc ? sc.timecode : item.featureTimecode})</button>`;
          })
          .join("");

        return `
          <article class="yt-sync-card">
            <div class="scene-thumb-wrap" onclick="window.seekScreeningRoom('${item.id}', 0, '${(item.matchedSceneIds || [])[0] || "V1-01"}', true)" style="cursor:pointer;">
              <img src="${escapeAttr(item.thumbnail)}" alt="${escapeAttr(item.title)}" loading="lazy" />
              <div class="scene-tc-overlay">
                <span class="vol-pill">${item.category}</span>
                <span class="tc-pill">⏱ ${item.duration} · ${item.resolution}</span>
              </div>
            </div>
            <div class="yt-sync-body">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--accent-gold);">YT ID: ${item.id}</span>
                <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-secondary);">Feature Ref: ${item.featureTimecode}</span>
              </div>
              <h3 class="scene-title" style="font-size:1.18rem;">${item.title}</h3>
              <p style="font-size:0.81rem;color:var(--text-secondary);line-height:1.5;">${item.description}</p>

              <div class="drive-matches-box">
                <div style="font-family:var(--font-mono);font-size:0.66rem;color:var(--accent-emerald);text-transform:uppercase;letter-spacing:0.06em;">
                  🔗 Aligned Google Drive Master Files (${(item.matchedDriveFiles || []).length}):
                </div>
                ${driveFilesHtml}
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-top:auto;padding-top:0.35rem;">
                <button class="btn-sm primary" onclick="window.seekScreeningRoom('${item.id}', 0, '${(item.matchedSceneIds || [])[0] || "V1-01"}', true)">
                  ▶ Load Video in Screening Room
                </button>
                <a class="btn-sm" href="${escapeAttr(item.youtubeUrl)}" target="_blank" rel="noopener">
                  YouTube ↗
                </a>
                ${matchedScenesHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Populate Filter Dropdowns (Collaborators & Films)
  function populateFilterDropdowns() {
    const collabSelect = document.getElementById("collab-select");
    const filmSelect = document.getElementById("film-select");
    if (collabSelect) {
      const counts = {};
      DATA.scenes.forEach((s) => {
        s.collaborators.forEach((c) => {
          counts[c] = (counts[c] || 0) + 1;
        });
      });
      const sorted = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
      collabSelect.innerHTML =
        `<option value="ALL">All Collaborators & Voices (${sorted.length})</option>` +
        sorted.map((c) => `<option value="${c}">${c} (${counts[c]} scenes)</option>`).join("");
      collabSelect.addEventListener("change", (e) => {
        state.collabFilter = e.target.value;
        renderScenesGrid();
      });
    }

    if (filmSelect) {
      const fCounts = {};
      DATA.scenes.forEach((s) => {
        s.films.forEach((f) => {
          fCounts[f] = (fCounts[f] || 0) + 1;
        });
      });
      const fSorted = Object.keys(fCounts).sort((a, b) => fCounts[b] - fCounts[a]);
      filmSelect.innerHTML =
        `<option value="ALL">All Featured Films & Works (${fSorted.length})</option>` +
        fSorted.map((f) => `<option value="${f}">${f} (${fCounts[f]} scenes)</option>`).join("");
      filmSelect.addEventListener("change", (e) => {
        state.filmFilter = e.target.value;
        renderScenesGrid();
      });
    }
  }

  // Switch image plate on a scene card
  window.switchCardPlate = function (sceneId, imgSrc, dotEl) {
    const imgEl = document.getElementById(`card-img-${sceneId}`);
    if (imgEl) imgEl.src = imgSrc;
    if (dotEl && dotEl.parentElement) {
      dotEl.parentElement.querySelectorAll(".plate-dot").forEach((d) => d.classList.remove("active"));
      dotEl.classList.add("active");
    }
  };

  window.toggleCardExpand = function (sceneId) {
    const card = document.getElementById(`scene-card-${sceneId}`);
    if (card) card.classList.toggle("expanded");
  };

  // Get currently filtered scenes list (respecting active Guided Pathway & filters)
  function getFilteredScenesList() {
    const q = state.searchQuery.trim().toLowerCase();
    const activePw = GUIDED_PATHWAYS.find((p) => p.id === state.activePathwayId);
    const allowedSet = activePw ? new Set(activePw.sceneIds) : null;

    return DATA.scenes.filter((sc) => {
      if (allowedSet && !allowedSet.has(sc.id)) return false;
      if (state.volFilter !== "ALL" && String(sc.volume) !== String(state.volFilter)) return false;
      if (state.triadFilter !== "ALL" && sc.triad !== state.triadFilter) return false;
      if (state.emotionFilter !== "ALL" && sc.emotion !== state.emotionFilter) return false;
      if (state.collabFilter !== "ALL" && !sc.collaborators.includes(state.collabFilter)) return false;
      if (state.filmFilter !== "ALL" && !sc.films.includes(state.filmFilter)) return false;
      if (q) {
        const hay = `${sc.id} ${sc.title} ${sc.transcript} ${sc.timecode} ${sc.collaborators.join(" ")} ${sc.films.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  // Render Filtered 125-Scene Grid
  function renderScenesGrid() {
    const grid = document.getElementById("scenes-grid");
    const countEl = document.getElementById("scenes-count-label");
    if (!grid) return;

    const filtered = getFilteredScenesList();

    if (countEl) {
      const totalPlates = filtered.reduce((acc, s) => acc + s.images.length, 0);
      const pwNote = state.activePathwayId ? ` · Guided Pathway Filter Active` : "";
      countEl.textContent = `Showing ${filtered.length} of ${DATA.scenes.length} Scene Units (${totalPlates} Visual Plates)${pwNote}`;
    }

    grid.innerHTML = filtered
      .map((sc) => {
        const isSaved = window.isItemSaved("scene", sc.id);
        const multiPlates =
          sc.images.length > 1
            ? `<div class="multi-plate-strip">` +
              sc.images
                .map(
                  (im, i) =>
                    `<button class="plate-dot ${i === 0 ? "active" : ""}" onclick="event.stopPropagation(); window.switchCardPlate('${sc.id}', '${im.src}', this)">#${im.num}</button>`
                )
                .join("") +
              `</div>`
            : "";

        const collabs = sc.collaborators
          .slice(0, 3)
          .map(
            (c) =>
              `<button class="badge" style="cursor:pointer;" onclick="window.openPersonDossier('${escapeAttr(c)}')" title="Open IMDb &amp; Wikipedia Dossier for ${escapeAttr(c)}">👤 ${c}</button>`
          )
          .join("");
        const films = sc.films
          .slice(0, 2)
          .map(
            (f) =>
              `<button class="badge" style="color:var(--accent-gold);cursor:pointer;" onclick="window.openFilmDossier('${escapeAttr(f)}')" title="Open Film Credits &amp; IMDb Dossier for ${escapeAttr(f)}">🎬 ${f}</button>`
          )
          .join("");

        return `
          <article class="scene-card" id="scene-card-${sc.id}">
            <div class="scene-thumb-wrap" onclick="window.seekScreeningRoom('y7BMH_AeiNA', ${sc.startSeconds}, '${sc.id}', true)" style="cursor:pointer;">
              <img id="card-img-${sc.id}" src="${sc.primaryImage}" alt="${sc.id}" loading="lazy" />
              <div class="scene-tc-overlay">
                <span class="vol-pill">VOL. ${sc.volume === 1 ? "I" : "II"} · ${sc.id}</span>
                <span class="tc-pill">⏱ ${sc.timecode}</span>
              </div>
              ${multiPlates}
            </div>
            <div class="scene-body">
              <div style="display:flex;gap:0.35rem;flex-wrap:wrap;align-items:center;">
                <span class="badge badge-${sc.triad}">${sc.triad}</span>
                <span class="badge">${sc.emotion}</span>
                <span style="margin-left:auto;font-family:var(--font-mono);font-size:0.66rem;color:var(--text-muted);">
                  ${sc.images.length} plate${sc.images.length > 1 ? "s" : ""}
                </span>
              </div>
              <h3 class="scene-title">${sc.title}</h3>
              <div class="scene-text">${sc.transcript || "Visual archival sequence."}</div>
              <div class="scene-meta-row">
                ${collabs}
                ${films}
              </div>
              <div class="scene-actions">
                <button class="btn-sm primary" onclick="window.seekScreeningRoom('y7BMH_AeiNA', ${sc.startSeconds}, '${sc.id}', true)">
                  ▶ 4K (${sc.timecode})
                </button>
                <button class="btn-sm" onclick="window.seekScreeningRoom('${sc.volume === 1 ? "jQ6oLQT_aUs" : "jK8zvI0yxd0"}', ${sc.volSeconds}, '${sc.id}', true)">
                  ▶ Vol. ${sc.volume === 1 ? "I" : "II"}
                </button>
                <button class="btn-sm" onclick="window.toggleCardExpand('${sc.id}')">
                  ↕ Text
                </button>
                <button class="btn-sm ${isSaved ? "primary" : ""}" onclick="window.toggleSaveItem('scene', '${sc.id}', '${sc.id} (${sc.timecode}) — ${escapeAttr(sc.title)}')" title="Save to Personal Study Reel">
                  ${isSaved ? "★" : "☆"}
                </button>
                <button class="btn-sm" onclick="window.copyDeepLink('scene=${sc.id}', '${sc.id}')" title="Copy Direct Scene URL">
                  🔗
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Render 18-Beat Trailer Index & Film-as-Code EDL Studio
  window.toggleTrailerBeat = function (beatId) {
    if (state.selectedTrailerBeats.has(beatId)) {
      state.selectedTrailerBeats.delete(beatId);
    } else {
      state.selectedTrailerBeats.add(beatId);
    }
    renderTrailerSection();
  };

  window.setEdlFormat = function (fmt) {
    state.edlFormat = fmt;
    renderEdlOutput();
  };

  window.downloadEdlFile = function () {
    const content = generateEdlString(state.edlFormat);
    const ext = state.edlFormat === "yaml" ? "yaml" : "edl";
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `twtstb-trailer-index.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  function generateEdlString(fmt) {
    const activeBeats = DATA.trailerBeats.filter((b) => state.selectedTrailerBeats.has(b.id));
    const totalDur = activeBeats.reduce((acc, b) => acc + b.duration, 0);
    if (fmt === "yaml") {
      const lines = [
        "# THE WAY THINGS SEEM TO BE — Interactive Film-as-Code Trailer Specification",
        `# Selected Beats: ${activeBeats.length} / ${DATA.trailerBeats.length} | Total Duration: ${totalDur}s (${Math.floor(totalDur / 60)}m ${totalDur % 60}s)`,
        "project:",
        '  title: "THE WAY THINGS SEEM TO BE — Official Trailer"',
        '  director: "Zhan Petrov"',
        '  producer: "Rob Nilsson"',
        '  youtube_id: "izrzYdDsYCs"',
        '  prores_drive_id: "1QtVpIYIYIIorUel0c-UuioJCfvSjwmmX"',
        `  compiled_duration_seconds: ${totalDur}`,
        "beats:"
      ];
      activeBeats.forEach((b) => {
        lines.push(
          `  - id: "${b.id}"`,
          `    trailer_tc: "${b.timecode}"`,
          `    duration_s: ${b.duration}`,
          `    title: ${JSON.stringify(b.title)}`,
          `    super_text: ${JSON.stringify(b.superText)}`,
          `    source_scene: "${b.sourceSceneId}"`,
          `    source_feature_tc: "${b.sourceTimecode}"`,
          `    triad: "${b.triad}"`
        );
      });
      return lines.join("\n");
    } else {
      const lines = ["TITLE: THE_WAY_THINGS_SEEM_TO_BE_TRAILER", "FCM: NON-DROP FRAME", ""];
      let recCursor = 0;
      activeBeats.forEach((b, idx) => {
        const evt = String(idx + 1).padStart(3, "0");
        const sIn = b.sourceFeatureSeconds;
        const sOut = sIn + b.duration;
        const rIn = recCursor;
        const rOut = recCursor + b.duration;
        recCursor = rOut;
        const fmtTc = (s, hBase = 0) =>
          `${String(hBase + Math.floor(s / 3600)).padStart(2, "0")}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}:00`;
        lines.push(
          `${evt}  TWTSTB4K V     C        ${fmtTc(sIn)} ${fmtTc(sOut)} ${fmtTc(rIn, 1)} ${fmtTc(rOut, 1)}`,
          `* FROM CLIP NAME: ${b.id} - ${b.title}`,
          `* SOURCE SCENE: ${b.sourceSceneId} (${b.sourceTimecode}) | SUPER: ${b.superText}`,
          ""
        );
      });
      return lines.join("\n");
    }
  }

  function renderEdlOutput() {
    const pre = document.getElementById("edl-code-pre");
    const summary = document.getElementById("edl-summary-stat");
    const activeBeats = DATA.trailerBeats.filter((b) => state.selectedTrailerBeats.has(b.id));
    const totalDur = activeBeats.reduce((acc, b) => acc + b.duration, 0);
    if (summary) {
      summary.textContent = `${activeBeats.length} OF 18 BEATS ACTIVE · COMPILED RUNTIME: ${String(Math.floor(totalDur / 60)).padStart(2, "0")}:${String(totalDur % 60).padStart(2, "0")} (${totalDur}s / ${totalDur * 30} frames @ 30fps)`;
    }
    if (pre) {
      pre.textContent = generateEdlString(state.edlFormat);
    }
  }

  function renderTrailerSection() {
    const grid = document.getElementById("trailer-beats-grid");
    if (!grid) return;

    grid.innerHTML = DATA.trailerBeats
      .map((b) => {
        const checked = state.selectedTrailerBeats.has(b.id);
        return `
          <article class="scene-card" style="${checked ? "" : "opacity:0.52;"}">
            <div class="scene-thumb-wrap" onclick="window.seekScreeningRoom('izrzYdDsYCs', ${b.startSeconds}, null, true)" style="cursor:pointer;">
              <img src="${b.image}" alt="${b.id}" loading="lazy" />
              <div class="scene-tc-overlay">
                <span class="vol-pill">${b.id}</span>
                <span class="tc-pill">⏱ ${b.timecode} (${b.duration}s)</span>
              </div>
            </div>
            <div class="scene-body">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                <span class="badge badge-${b.triad}">${b.triad}</span>
                <label style="font-family:var(--font-mono);font-size:0.68rem;color:var(--text-secondary);display:flex;align-items:center;gap:0.35rem;cursor:pointer;">
                  <input type="checkbox" ${checked ? "checked" : ""} onchange="window.toggleTrailerBeat('${b.id}')" />
                  Include in EDL Cut
                </label>
              </div>
              <h3 class="scene-title">${b.title}</h3>
              <div style="font-family:var(--font-mono);font-size:0.71rem;color:var(--accent-gold);background:var(--bg-panel);padding:0.45rem 0.6rem;border-radius:6px;border:1px solid var(--border-subtle);">
                SUPER: ${b.superText}
              </div>
              <div class="scene-text" style="-webkit-line-clamp:3;">${b.quote}</div>
              <div class="scene-actions">
                <button class="btn-sm primary" onclick="window.seekScreeningRoom('izrzYdDsYCs', ${b.startSeconds}, null, true)">
                  ▶ Play in Trailer (${b.timecode.split("–")[0].trim()})
                </button>
                <button class="btn-sm" onclick="window.jumpToFeatureScene('${b.sourceSceneId}', ${b.sourceFeatureSeconds})">
                  ↳ Source ${b.sourceSceneId} (${b.sourceTimecode})
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    renderEdlOutput();
  }

  // Render Distribution Formats Alignment Table & 27 Stems
  function renderDistributionSection() {
    const tbody = document.getElementById("format-table-body");
    if (tbody) {
      const rows = DATA.distributionFormats.filter(
        (df) => state.formatTierFilter === "ALL" || df.tier.includes(state.formatTierFilter)
      );
      tbody.innerHTML = rows
        .map(
          (df) => `
          <tr>
            <td data-label="Distribution Tier" style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-gold);font-weight:600;">${df.tier}</td>
            <td data-label="Deliverable & Path">
              <div style="font-weight:600;color:var(--text-primary);">${df.name}</div>
              <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-muted);margin-top:0.15rem;word-break:break-word;">${df.path}</div>
            </td>
            <td data-label="Container & Codec" style="font-family:var(--font-mono);font-size:0.75rem;">${df.container}<br><span style="color:var(--text-secondary)">${df.codec}</span></td>
            <td data-label="Resolution · FPS" style="font-family:var(--font-mono);font-size:0.75rem;">${df.resolution}<br><span style="color:var(--text-secondary)">${df.fps} · ${df.duration}</span></td>
            <td data-label="Audio Architecture" style="font-family:var(--font-mono);font-size:0.75rem;">${df.audio}</td>
            <td data-label="Exact Size" style="font-family:var(--font-mono);font-size:0.78rem;font-weight:700;color:var(--accent-emerald);white-space:nowrap;">${df.sizeHuman}</td>
            <td data-label="Vault Master">
              <span style="color:var(--text-secondary);font-size:0.72rem;">On request</span>
            </td>
          </tr>
        `
        )
        .join("");
    }

    const stemsGrid = document.getElementById("stems-27-grid");
    if (stemsGrid) {
      stemsGrid.innerHTML = DATA.stems27
        .map(
          (st) => `
          <a class="stem-pill" href="${st.url}" target="_blank" rel="noopener" title="Skywalker Sound Uncompressed AIFF Stem Track #${st.track} (${st.sizeMB} MB)">
            <span>🎛️ STEM #${String(st.track).padStart(2, "0")} (${st.name})</span>
            <span style="color:var(--text-muted);font-size:0.66rem;">2.46 GB</span>
          </a>
        `
        )
        .join("");
    }

    const nanGrid = document.getElementById("nine-at-night-grid");
    if (nanGrid) {
      nanGrid.innerHTML = DATA.nineAtNightLinks
        .map(
          (n) => `
          <div class="stat-card" style="display:flex;flex-direction:column;gap:0.5rem;">
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--accent-gold);">9@NIGHT CYCLE · FILM #${n.num}</div>
            <div style="font-family:var(--font-serif);font-size:1.2rem;color:var(--text-primary);">${n.title}</div>
            <div style="display:flex;gap:0.4rem;margin-top:auto;flex-wrap:wrap;">
              <a class="btn-sm primary" href="${n.yt}" target="_blank" rel="noopener">▶ YouTube</a>
              <a class="btn-sm" href="${n.drive}" target="_blank" rel="noopener">Google Drive ↗</a>
              <button class="btn-sm" onclick="window.openFilmDossier('${escapeAttr(n.title.split('(')[0].trim())}')">IMDb &amp; Credits</button>
            </div>
          </div>
        `
        )
        .join("");
    }
  }

  // Render Testimonials & Archival Letters
  function renderTestimonials() {
    const grid = document.getElementById("testimonials-grid");
    if (!grid) return;
    grid.innerHTML = DATA.testimonials
      .map(
        (t) => `
        <article class="letter-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
            <div>
              <h3 style="font-family:var(--font-serif);font-size:1.35rem;color:var(--accent-gold);cursor:pointer;" onclick="window.openPersonDossier('${escapeAttr(t.author)}')">${t.author}</h3>
              <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-secondary);">${t.role}</div>
            </div>
            <span class="badge">${t.date}</span>
          </div>
          <blockquote class="letter-quote">“${t.quote}”</blockquote>
          <div style="margin-top:auto;padding-top:0.5rem;display:flex;gap:0.45rem;flex-wrap:wrap;">
            <button class="btn-sm primary" onclick="window.seekScreeningRoom('y7BMH_AeiNA', ${t.sceneSeconds}, null, true)">
              ▶ Watch ${t.author} in Film (${t.sceneTimecode})
            </button>
            <button class="btn-sm" onclick="window.openPersonDossier('${escapeAttr(t.author)}')">
              👤 IMDb &amp; Dossier
            </button>
          </div>
        </article>
      `
      )
      .join("");
  }

  // Handle Deep-Link URL Hash (#scene=V1-49, #person=al-nelson, #film=northern-lights-1978, #pathway=essential)
  function handleHashRouting() {
    const raw = (window.location.hash || "").replace(/^#/, "");
    if (!raw || !raw.includes("=")) return;
    const [key, val] = raw.split("=");
    const decoded = decodeURIComponent(val || "");
    if (!decoded) return;

    if (key === "scene" && SCENE_MAP[decoded]) {
      const sc = SCENE_MAP[decoded];
      window.seekScreeningRoom("y7BMH_AeiNA", sc.startSeconds, sc.id, true);
    } else if (key === "person") {
      window.openPersonDossier(decoded);
    } else if (key === "film") {
      window.openFilmDossier(decoded);
    } else if (key === "pathway") {
      window.selectGuidedPathway(decoded);
    }
  }

  // Wire up filter buttons & global keyboard shortcuts
  function bindFilterControls() {
    document.querySelectorAll("[data-vol-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-vol-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.volFilter = btn.getAttribute("data-vol-filter");
        renderScenesGrid();
      });
    });

    document.querySelectorAll("[data-triad-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-triad-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.triadFilter = btn.getAttribute("data-triad-filter");
        renderScenesGrid();
      });
    });

    document.querySelectorAll("[data-emotion-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-emotion-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.emotionFilter = btn.getAttribute("data-emotion-filter");
        renderScenesGrid();
      });
    });

    const searchInput = document.getElementById("scene-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderScenesGrid();
      });
    }

    // Encyclopedia role-tier chips & search
    document.querySelectorAll("[data-person-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-person-cat]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.personCategoryFilter = btn.getAttribute("data-person-cat");
        if (state.encyclopediaTab !== "people") {
          window.setEncyclopediaTab("people");
        } else {
          renderEncyclopedia();
        }
      });
    });

    const personSearch = document.getElementById("person-search-input");
    if (personSearch) {
      personSearch.addEventListener("input", (e) => {
        state.personSearchQuery = e.target.value;
        renderEncyclopedia();
      });
    }

    // YouTube <-> Drive sync category chips
    document.querySelectorAll("[data-ytsync-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-ytsync-cat]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.ytSyncCategoryFilter = btn.getAttribute("data-ytsync-cat");
        renderYoutubeDriveSync();
      });
    });

    // Omni-search input inside Command Palette
    const omniInput = document.getElementById("omni-search-input");
    if (omniInput) {
      omniInput.addEventListener("input", (e) => {
        renderOmniSearchResults(e.target.value);
      });
    }

    // Global Keyboard Shortcuts (⌘K / Ctrl+K, Escape, Left/Right Scene Stepping)
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      const isInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        window.openCommandPalette();
        return;
      }

      if (!isInput && e.key === "/") {
        e.preventDefault();
        window.openCommandPalette();
        return;
      }

      if (e.key === "Escape") {
        window.closeLightbox();
        window.closeDossierModal();
        window.closeCommandPalette();
        window.closeSavedReelModal();
        window.closeEpkModal();
        window.closeMobileMenu();
        return;
      }

      if (!isInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.key === "ArrowRight") {
          window.stepActiveScene(1);
        } else if (e.key === "ArrowLeft") {
          window.stepActiveScene(-1);
        }
      }
    });

    window.addEventListener("hashchange", handleHashRouting);
  }

  // Active Section Scroll-Spy for Desktop Header & Mobile Bottom Dock
  function initScrollSpy() {
    if (!("IntersectionObserver" in window)) return;
    const sectionIds = [
      "screening-room",
      "imdb-wiki-encyclopedia",
      "harvard-curriculum",
      "yt-drive-sync",
      "scene-index",
      "trailer-index",
      "format-matrix",
      "nine-at-night",
      "press-letters"
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            document.querySelectorAll(".top-nav .nav-link").forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === id);
            });
            document.querySelectorAll(".mobile-bottom-dock .dock-item").forEach((item) => {
              item.classList.toggle("active", item.getAttribute("data-dock-link") === id);
            });
          }
        });
      },
      { rootMargin: "-22% 0px -65% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyAccessibilityPreferences();
    const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)");
    if (prefersLight && prefersLight.addEventListener) {
      prefersLight.addEventListener("change", (e) => {
        if (!localStorage.getItem("twtstb_theme")) {
          state.theme = e.matches ? "light" : "dark";
          applyAccessibilityPreferences();
        }
      });
    }
    updateSavedBadge();
    renderGuidedPathways();
    renderStreamTabs();
    renderTimelineRibbon();
    updateLiveInspector(DATA.scenes[0]);
    populateFilterDropdowns();
    bindFilterControls();
    renderEncyclopedia();
    renderHarvardCurriculum();
    renderYoutubeDriveSync();
    renderScenesGrid();
    renderTrailerSection();
    renderDistributionSection();
    renderTestimonials();
    initScrollSpy();
    handleHashRouting();
  });
})();
