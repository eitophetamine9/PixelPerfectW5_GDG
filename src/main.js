/*
 * Pasko sa Pixel — GDG x Christmas Interactive Controller
 * AI Tool Disclosure: Coded with assistance from Gemini & Google Antigravity (coding only).
 */

(() => {
  "use strict";

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ========================================================================
     Editable Civic Verdict Record (Tree Star Chronicle — Page 3)
     ======================================================================== */
  const VERDICT_RECORD = {
    outcome: "Convicted and removed from office",
    article: "Article II",
    voteTally: {
      guilty: 15,
      notGuilty: 4,
      abstain: 1,
      abstainNote: "(Sen. Alan Peter Cayetano voted for a mistrial, recorded as an abstention by Presiding Officer Francis Escudero)"
    },
    threshold: {
      required: 14,
      eligibleJudges: 20,
      totalSenators: 24,
      explanation: "14 votes required — two-thirds of the 20 senator-judges able to participate out of the 24-member Senate (4 senators did not participate)."
    },
    lastUpdated: "December 17, 2026, 8:50 PM PHT"
  };

  function hydrateVerdictRecord() {
    const asOfEl = document.getElementById("verdict-as-of");
    const outcomeEl = document.getElementById("verdict-outcome-text");
    const tallyEl = document.getElementById("verdict-tally-text");
    const abstainNoteEl = document.getElementById("verdict-abstain-note");
    const thresholdEl = document.getElementById("verdict-threshold-text");

    if (asOfEl) {
      asOfEl.textContent = `As of ${VERDICT_RECORD.lastUpdated}`;
    }
    if (outcomeEl) {
      outcomeEl.textContent = VERDICT_RECORD.outcome;
    }
    if (tallyEl) {
      const { guilty, notGuilty, abstain } = VERDICT_RECORD.voteTally;
      tallyEl.textContent = `${guilty} guilty, ${notGuilty} not guilty, ${abstain} abstention`;
    }
    if (abstainNoteEl) {
      abstainNoteEl.textContent = VERDICT_RECORD.voteTally.abstainNote;
    }
    if (thresholdEl) {
      thresholdEl.textContent = VERDICT_RECORD.threshold.explanation;
    }
  }

  /* ========================================================================
     1. Automatic Pixel Sprite Drop-In Detector
     ======================================================================== */
  function initSpriteSlots() {
    const slots = document.querySelectorAll("[data-sprite-slot]");

    slots.forEach((slot) => {
      const img = slot.querySelector(".sprite-img");
      if (!img) return;

      const markLoaded = () => {
        if (img.naturalWidth > 0) {
          slot.classList.add("is-loaded");
        }
      };

      const markMissing = () => {
        slot.classList.remove("is-loaded");
      };

      img.addEventListener("load", markLoaded);
      img.addEventListener("error", markMissing);

      if (img.complete) {
        if (img.naturalWidth > 0) {
          markLoaded();
        } else {
          markMissing();
        }
      }
    });
  }

  /* ========================================================================
     2. Lights Toggle, Room Mood Theme, Guides Toggle & Mobile Menu
     ======================================================================== */
  function initControls() {
    const lightsBtn = document.getElementById("lights-toggle");
    const lightsLabel = document.getElementById("lights-toggle-label");
    if (lightsBtn && lightsLabel) {
      lightsBtn.addEventListener("click", () => {
        const isOn = root.getAttribute("data-lights") !== "off";
        const next = isOn ? "off" : "on";
        root.setAttribute("data-lights", next);
        lightsBtn.setAttribute("aria-pressed", String(next === "on"));
        lightsLabel.textContent = next === "on" ? "Lights: ON" : "Lights: OFF";
      });
    }

    const parolSpriteMap = {
      gold: "./assets/sprites/parol-gold.gif",
      "simbang-gabi": "./assets/sprites/parol-simbang-gabi.gif",
      gdg: "./assets/sprites/parol-gdg.gif"
    };
    const parolImg = document.getElementById("parol-sprite-img");
    const parolSlot = parolImg ? parolImg.closest("[data-sprite-slot]") : null;

    const themeButtons = document.querySelectorAll("[data-theme-choice]");
    themeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const choice = btn.getAttribute("data-theme-choice");
        if (!choice) return;
        root.setAttribute("data-theme", choice);
        themeButtons.forEach((item) => {
          const active = item.getAttribute("data-theme-choice") === choice;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });

        // Swap optional mood-specific parol sprite if available
        if (parolImg && parolSpriteMap[choice]) {
          if (parolSlot) parolSlot.classList.remove("is-loaded");
          parolImg.src = parolSpriteMap[choice];
        }
      });
    });

    const guidesBtn = document.getElementById("guides-toggle");
    if (guidesBtn) {
      guidesBtn.addEventListener("click", () => {
        const isOn = root.getAttribute("data-guides") !== "off";
        const next = isOn ? "off" : "on";
        root.setAttribute("data-guides", next);
        guidesBtn.setAttribute("aria-pressed", String(next === "on"));
        guidesBtn.textContent = next === "on" ? "Asset Guides: ON" : "Asset Guides: OFF";
      });
    }

    const menuBtn = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (menuBtn && mobileNav) {
      const closeMenu = () => {
        mobileNav.classList.add("hidden");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "Menu";
      };

      menuBtn.addEventListener("click", () => {
        const isHidden = mobileNav.classList.contains("hidden");
        mobileNav.classList.toggle("hidden", !isHidden);
        menuBtn.setAttribute("aria-expanded", String(isHidden));
        menuBtn.textContent = isHidden ? "Close" : "Menu";
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });
    }
  }

  /* ========================================================================
     3A. Tree-Top Star Holiday Greeting Modal (Enlarged Star + Family GIF)
     ======================================================================== */
  function setMusicPlayerHidden(hidden) {
    const musicPlayer = document.getElementById("music-player");
    document.body.classList.toggle("book-open", hidden);
    if (!musicPlayer) return;
    if (hidden) {
      musicPlayer.setAttribute("aria-hidden", "true");
      musicPlayer.inert = true;
    } else {
      musicPlayer.removeAttribute("aria-hidden");
      musicPlayer.inert = false;
    }
  }

  function initStarGreetingModal() {
    const modal = document.getElementById("star-greeting-modal");
    const starTrigger = document.getElementById("star-trigger");
    const closeBtn = document.getElementById("star-greeting-close");
    if (!modal || !starTrigger) return;

    let closeTimer = null;

    const getFocusable = () =>
      Array.from(
        modal.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )
      );

    const openGreeting = () => {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      setMusicPlayerHidden(true);

      requestAnimationFrame(() => {
        modal.classList.add("is-open");
        if (closeBtn) closeBtn.focus();
      });
    };

    const closeGreeting = () => {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
      setMusicPlayerHidden(false);

      closeTimer = window.setTimeout(() => {
        modal.classList.add("hidden");
        starTrigger.focus();
      }, prefersReducedMotion.matches ? 0 : 220);
    };

    starTrigger.addEventListener("click", openGreeting);
    if (closeBtn) {
      closeBtn.addEventListener("click", closeGreeting);
    }

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeGreeting();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (modal.classList.contains("hidden")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeGreeting();
        return;
      }

      if (event.key === "Tab") {
        const focusables = getFocusable();
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ========================================================================
     3A-2. Noche Buena Dish Enlarged Pixel Art Pop-up Modal
     ======================================================================== */
  function initDishModal() {
    const modal = document.getElementById("dish-modal");
    const closeBtn = document.getElementById("dish-modal-close");
    const imgEl = document.getElementById("dish-modal-img");
    const titleEl = document.getElementById("dish-modal-title");
    const subtitleEl = document.getElementById("dish-modal-subtitle");
    const descEl = document.getElementById("dish-modal-desc");
    const dishButtons = document.querySelectorAll(".dish-item[data-dish-src]");

    if (!modal || !imgEl || !titleEl || !subtitleEl || !descEl || dishButtons.length === 0) {
      return;
    }

    let closeTimer = null;
    let lastTrigger = null;

    const getFocusable = () =>
      Array.from(
        modal.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )
      );

    const openDishModal = (btn) => {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }

      const name = btn.getAttribute("data-dish-name") || "Noche Buena Dish";
      const subtitle = btn.getAttribute("data-dish-subtitle") || "";
      const desc = btn.getAttribute("data-dish-desc") || "";
      const src = btn.getAttribute("data-dish-src") || "";

      lastTrigger = btn;
      imgEl.src = src;
      imgEl.alt = `Enlarged pixel art of ${name}`;
      titleEl.textContent = name;
      subtitleEl.textContent = subtitle;
      descEl.textContent = desc;

      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      setMusicPlayerHidden(true);

      requestAnimationFrame(() => {
        modal.classList.add("is-open");
        if (closeBtn) closeBtn.focus();
      });
    };

    const closeDishModal = () => {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
      setMusicPlayerHidden(false);

      closeTimer = window.setTimeout(() => {
        modal.classList.add("hidden");
        if (lastTrigger && typeof lastTrigger.focus === "function") {
          lastTrigger.focus();
        }
      }, prefersReducedMotion.matches ? 0 : 220);
    };

    dishButtons.forEach((btn) => {
      btn.addEventListener("click", () => openDishModal(btn));
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeDishModal);
    }

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeDishModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (modal.classList.contains("hidden")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeDishModal();
        return;
      }

      if (event.key === "Tab") {
        const focusables = getFocusable();
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ========================================================================
     3B. Hidden Pin Board Easter Egg: 3D Hardcover Flip-Book + CC0 Paper SFX
     ======================================================================== */
  function initEasterEggBookModal() {
    const modal = document.getElementById("easter-egg-modal");
    const openBook = document.getElementById("open-book");
    const pinTrigger = document.getElementById("easter-egg-pin");
    const closeBtn = document.getElementById("easter-egg-close");
    const indicator = document.getElementById("book-page-indicator");
    const sheets = [
      document.getElementById("book-sheet-1"),
      document.getElementById("book-sheet-2")
    ].filter(Boolean);
    const mobilePages = Array.from(document.querySelectorAll("[data-mobile-page]")).sort(
      (a, b) => Number(a.getAttribute("data-mobile-page")) - Number(b.getAttribute("data-mobile-page"))
    );

    if (!modal || !openBook || sheets.length === 0) return;

    const isMobileBook = () => window.innerWidth < 768;

    // Free-to-use recorded paper SFX from Kenney RPG Audio (CC0 1.0 Public Domain)
    const flipSfxPaths = [
      "./assets/easter_egg/sfx/bookFlip1.ogg",
      "./assets/easter_egg/sfx/bookFlip2.ogg",
      "./assets/easter_egg/sfx/bookFlip3.ogg"
    ];
    const openSfxPath = "./assets/easter_egg/sfx/bookOpen.ogg";
    const closeSfxPath = "./assets/easter_egg/sfx/bookClose.ogg";
    let flipCounter = 0;

    const playSfxFile = (src, volume = 0.65) => {
      try {
        const sfx = new Audio(src);
        sfx.volume = volume;
        sfx.play().catch(() => {});
      } catch (_err) {
        // Ignore playback restrictions
      }
    };

    const playPaperFlipSfx = () => {
      const path = flipSfxPaths[flipCounter % flipSfxPaths.length];
      flipCounter += 1;
      playSfxFile(path, 0.72);
    };

    let desktopSpread = 0; // 0 = Pages 1-2, 1 = Pages 3-4, 2 = Pages 5-6
    let mobilePage = 0; // 0..5
    let lastFocused = null;
    let closeTimer = null;

    const syncBookUI = (turningSheetIndex = -1) => {
      openBook.setAttribute("data-spread", String(desktopSpread));

      // Update desktop 3D sheets + clean Z-index layering so flipping sheet always glides on top
      sheets.forEach((sheet, idx) => {
        const flipped = idx < desktopSpread;
        sheet.classList.toggle("is-flipped", flipped);

        if (idx === turningSheetIndex) {
          sheet.style.zIndex = "35";
        } else if (flipped) {
          // Left stack: higher sheet index sits on top
          sheet.style.zIndex = String(12 + idx);
        } else {
          // Right stack: lower sheet index sits on top
          sheet.style.zIndex = String(24 - idx);
        }
      });

      // Update mobile single-page active view
      mobilePages.forEach((pageEl, idx) => {
        pageEl.classList.toggle("is-mobile-active", idx === mobilePage);
      });

      if (isMobileBook()) {
        const total = mobilePages.length;
        if (indicator) indicator.textContent = `Page ${mobilePage + 1} / ${total}`;
      } else {
        const leftNum = desktopSpread * 2 + 1;
        const rightNum = leftNum + 1;
        if (indicator) indicator.textContent = `Pages ${leftNum}–${rightNum} / 6`;
      }
    };

    const flipForward = () => {
      if (isMobileBook()) {
        if (mobilePage >= mobilePages.length - 1) return;
        mobilePage += 1;
        desktopSpread = Math.floor(mobilePage / 2);
        syncBookUI();
        playPaperFlipSfx();
        return;
      }

      if (desktopSpread >= sheets.length) return;
      const sheetTurning = desktopSpread;
      desktopSpread += 1;
      mobilePage = desktopSpread * 2;
      syncBookUI(sheetTurning);
      playPaperFlipSfx();
    };

    const flipBackward = () => {
      if (isMobileBook()) {
        if (mobilePage <= 0) return;
        mobilePage -= 1;
        desktopSpread = Math.floor(mobilePage / 2);
        syncBookUI();
        playPaperFlipSfx();
        return;
      }

      if (desktopSpread <= 0) return;
      desktopSpread -= 1;
      const sheetTurning = desktopSpread;
      mobilePage = desktopSpread * 2;
      syncBookUI(sheetTurning);
      playPaperFlipSfx();
    };

    const getFocusable = () =>
      Array.from(
        modal.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )
      );

    const openModal = (sourceEl) => {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      lastFocused = sourceEl || document.activeElement;
      desktopSpread = 0;
      mobilePage = 0;
      syncBookUI();

      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      setMusicPlayerHidden(true);
      playSfxFile(openSfxPath, 0.68);

      requestAnimationFrame(() => {
        modal.classList.add("is-open");
        if (closeBtn) {
          closeBtn.focus();
        }
      });
    };

    const closeModal = () => {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
      setMusicPlayerHidden(false);
      playSfxFile(closeSfxPath, 0.62);

      closeTimer = window.setTimeout(() => {
        modal.classList.add("hidden");
        const returnTarget = pinTrigger || lastFocused;
        if (returnTarget && typeof returnTarget.focus === "function") {
          returnTarget.focus();
        }
      }, prefersReducedMotion.matches ? 0 : 220);
    };

    if (pinTrigger) {
      pinTrigger.addEventListener("click", () => openModal(pinTrigger));
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    // Clicking right half flips forward, left half flips backward
    openBook.addEventListener("click", (event) => {
      if (event.target.closest("button, a")) return;
      const rect = openBook.getBoundingClientRect();
      const clickX = event.clientX - rect.left;
      if (clickX >= rect.width * 0.5) {
        flipForward();
      } else {
        flipBackward();
      }
    });

    window.addEventListener("resize", () => {
      if (!modal.classList.contains("hidden")) {
        syncBookUI();
      }
    });

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (modal.classList.contains("hidden")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        flipForward();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        flipBackward();
        return;
      }

      if (event.key === "Tab") {
        const focusables = getFocusable();
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    syncBookUI();
  }

  /* ========================================================================
     4. Smooth Dynamic Scroll & IntersectionObserver Reveals
     ======================================================================== */
  function initScrollDynamics() {
    const items = document.querySelectorAll(".reveal-item");

    if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
      root.classList.add("js-enhanced");

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
      );

      items.forEach((el) => observer.observe(el));
    }

    // Gentle GPU-composited night-sky depth on scroll
    let ticking = false;
    const updateScrollVar = () => {
      if (!prefersReducedMotion.matches) {
        root.style.setProperty("--scroll-y", `${window.scrollY}px`);
      }
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateScrollVar);
        }
      },
      { passive: true }
    );
  }

  /* ========================================================================
     5. Background Music Miniplayer (4 Free-to-Use CC BY 4.0 BGMs + Icons)
     ======================================================================== */
  function initMusicPlayer() {
    const playerEl = document.getElementById("music-player");
    const playBtn = document.getElementById("audio-play-btn");
    const prevBtn = document.getElementById("audio-prev-btn");
    const nextBtn = document.getElementById("audio-next-btn");
    const collapseBtn = document.getElementById("audio-collapse-btn");
    const drawerEl = document.getElementById("music-player-drawer");
    const volumeSlider = document.getElementById("audio-volume");
    const muteBtn = document.getElementById("audio-mute-btn");
    const trackTitle = document.getElementById("audio-track-title");
    const trackMeta = document.getElementById("audio-track-meta");
    const sourceBadge = document.getElementById("audio-source-badge");

    if (
      !playerEl ||
      !playBtn ||
      !prevBtn ||
      !nextBtn ||
      !collapseBtn ||
      !volumeSlider ||
      !muteBtn ||
      !trackTitle ||
      !trackMeta ||
      !sourceBadge
    ) {
      return;
    }

    // 4 Free-to-Use Christmas BGM tracks (Kevin MacLeod — incompetech.com, CC BY 4.0)
    const playlist = [
      {
        title: "Silent Night",
        artist: "Kevin MacLeod (CC BY 4.0)",
        src: "./assets/audio/silent-night.mp3",
        tempoMs: 440,
        notes: [261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63]
      },
      {
        title: "Jingle Bells (Calm)",
        artist: "Kevin MacLeod (CC BY 4.0)",
        src: "./assets/audio/jingle-bells-calm.mp3",
        tempoMs: 380,
        notes: [329.63, 392.0, 523.25, 440.0, 392.0, 349.23, 329.63, 293.66]
      },
      {
        title: "It Came Upon a Midnight Clear",
        artist: "Kevin MacLeod (CC BY 4.0)",
        src: "./assets/audio/it-came-upon-a-midnight-clear.ogg",
        tempoMs: 420,
        notes: [392.0, 440.0, 493.88, 587.33, 523.25, 493.88, 440.0, 392.0]
      },
      {
        title: "Jingle Bells (Festive)",
        artist: "Kevin MacLeod (CC BY 4.0)",
        src: "./assets/audio/jingle-bells-festive.ogg",
        tempoMs: 320,
        notes: [293.66, 392.0, 440.0, 493.88, 523.25, 440.0, 392.0, 329.63]
      }
    ];

    const audioEl = new Audio();
    audioEl.preload = "none";

    let currentIndex = 0;
    let isPlaying = false;
    let isMuted = false;
    let activeEngine = "none"; // "mp3" | "synth" | "none"
    let audioCtx = null;
    let masterGain = null;
    let synthTimer = null;
    let noteIndex = 0;
    let fadeInterval = null;

    const getTargetVolume = () => (isMuted ? 0 : Number(volumeSlider.value) / 100);

    const updateTrackUI = () => {
      const track = playlist[currentIndex];
      trackTitle.textContent = track.title;
      trackMeta.textContent = `${currentIndex + 1}/${playlist.length} · ${track.artist}`;
    };

    const setPlayIcon = (playing) => {
      playerEl.setAttribute("data-playing", String(playing));
      playBtn.setAttribute("aria-pressed", String(playing));
      playBtn.setAttribute("aria-label", playing ? "Pause Christmas background music" : "Play Christmas background music");
    };

    const setMuteIcon = (muted) => {
      playerEl.setAttribute("data-muted", String(muted));
      muteBtn.setAttribute("aria-pressed", String(muted));
      muteBtn.setAttribute("aria-label", muted ? "Unmute background music" : "Mute background music");
    };

    const SESSION_KEY = "gdg_player_collapsed_v1";

    const readSessionCollapsed = () => {
      try {
        const stored = window.sessionStorage.getItem(SESSION_KEY);
        if (stored === "true") return true;
        if (stored === "false") return false;
      } catch (_err) {
        // Storage unavailable — fall back to viewport default
      }
      return null;
    };

    const writeSessionCollapsed = (collapsed) => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, String(collapsed));
      } catch (_err) {
        // Ignore when sessionStorage is blocked or unavailable
      }
    };

    const syncPlayerHeight = () => {
      const rect = playerEl.getBoundingClientRect();
      if (rect.height > 0) {
        root.style.setProperty("--player-h", `${Math.ceil(rect.height)}px`);
      }
    };

    const applyCollapsedState = (collapsed, persist) => {
      playerEl.setAttribute("data-collapsed", String(collapsed));
      collapseBtn.setAttribute("aria-expanded", String(!collapsed));
      collapseBtn.setAttribute(
        "aria-label",
        collapsed ? "Expand music miniplayer" : "Collapse music miniplayer"
      );
      if (drawerEl) {
        drawerEl.setAttribute("aria-hidden", String(collapsed));
        drawerEl.inert = collapsed;
      }
      if (persist) {
        writeSessionCollapsed(collapsed);
      }
      requestAnimationFrame(syncPlayerHeight);
      window.setTimeout(syncPlayerHeight, 250);
    };

    // Start collapsed into compact pill under 768px unless user already toggled this session
    const savedState = readSessionCollapsed();
    const initialCollapsed = savedState !== null ? savedState : window.innerWidth < 768;
    applyCollapsedState(initialCollapsed, false);

    collapseBtn.addEventListener("click", () => {
      const currentlyCollapsed = playerEl.getAttribute("data-collapsed") === "true";
      applyCollapsedState(!currentlyCollapsed, true);
    });

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(syncPlayerHeight);
      ro.observe(playerEl);
    }
    window.addEventListener("resize", () => {
      if (readSessionCollapsed() === null) {
        applyCollapsedState(window.innerWidth < 768, false);
      } else {
        syncPlayerHeight();
      }
    });
    playerEl.addEventListener("transitionend", syncPlayerHeight);

    const stopSynth = () => {
      if (synthTimer) {
        clearInterval(synthTimer);
        synthTimer = null;
      }
      if (masterGain && audioCtx) {
        masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.08);
      }
    };

    const stopMp3 = () => {
      if (fadeInterval) {
        clearInterval(fadeInterval);
        fadeInterval = null;
      }
      audioEl.pause();
      audioEl.currentTime = 0;
    };

    const startSynthFallback = (track) => {
      stopMp3();
      stopSynth();

      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        sourceBadge.textContent = "Unsupported";
        return;
      }

      if (!audioCtx) {
        audioCtx = new AudioContextClass();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.0001;
        masterGain.connect(audioCtx.destination);
      }

      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      masterGain.gain.setTargetAtTime(Math.max(getTargetVolume() * 0.22, 0.0001), audioCtx.currentTime, 0.18);
      noteIndex = 0;
      activeEngine = "synth";
      sourceBadge.textContent = "Chiptune";

      const playNote = () => {
        if (!audioCtx || !masterGain || !isPlaying) return;
        const freq = track.notes[noteIndex % track.notes.length];
        noteIndex += 1;

        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const noteGain = audioCtx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);

        noteGain.gain.setValueAtTime(0.001, now);
        noteGain.gain.linearRampToValueAtTime(0.45, now + 0.025);
        noteGain.gain.exponentialRampToValueAtTime(0.001, now + (track.tempoMs / 1000) * 0.92);

        osc.connect(noteGain);
        noteGain.connect(masterGain);

        osc.start(now);
        osc.stop(now + track.tempoMs / 1000);
      };

      playNote();
      synthTimer = window.setInterval(playNote, track.tempoMs);
    };

    const fadeInMp3 = () => {
      if (fadeInterval) clearInterval(fadeInterval);
      const target = getTargetVolume();
      audioEl.volume = 0;
      let step = 0;
      fadeInterval = window.setInterval(() => {
        step += 1;
        audioEl.volume = Math.min(target, (target / 10) * step);
        if (step >= 10) {
          clearInterval(fadeInterval);
          fadeInterval = null;
        }
      }, 40);
    };

    const playCurrentTrack = async () => {
      const track = playlist[currentIndex];
      updateTrackUI();

      stopSynth();
      stopMp3();

      isPlaying = true;
      setPlayIcon(true);
      sourceBadge.textContent = "Loading...";

      try {
        audioEl.src = track.src;
        await audioEl.play();
        activeEngine = "mp3";
        sourceBadge.textContent = "Playing";
        fadeInMp3();
      } catch (_err) {
        if (isPlaying) {
          startSynthFallback(track);
        }
      }
    };

    const pauseAll = () => {
      isPlaying = false;
      activeEngine = "none";
      stopMp3();
      stopSynth();
      setPlayIcon(false);
      sourceBadge.textContent = "Paused";
    };

    const stepTrack = (delta) => {
      currentIndex = (currentIndex + delta + playlist.length) % playlist.length;
      updateTrackUI();
      if (isPlaying) {
        playCurrentTrack();
      } else {
        sourceBadge.textContent = "Ready";
      }
    };

    const syncVolume = () => {
      const vol = getTargetVolume();
      if (activeEngine === "mp3") {
        audioEl.volume = vol;
      }
      if (activeEngine === "synth" && masterGain && audioCtx) {
        masterGain.gain.setTargetAtTime(Math.max(vol * 0.22, 0.0001), audioCtx.currentTime, 0.06);
      }
    };

    // Auto-advance to the next Christmas BGM when a track ends
    audioEl.addEventListener("ended", () => {
      if (isPlaying) {
        stepTrack(1);
      }
    });

    playBtn.addEventListener("click", () => {
      if (isPlaying) {
        pauseAll();
      } else {
        playCurrentTrack();
      }
    });

    prevBtn.addEventListener("click", () => stepTrack(-1));
    nextBtn.addEventListener("click", () => stepTrack(1));

    volumeSlider.addEventListener("input", () => {
      if (isMuted && Number(volumeSlider.value) > 0) {
        isMuted = false;
        setMuteIcon(false);
      }
      syncVolume();
    });

    muteBtn.addEventListener("click", () => {
      isMuted = !isMuted;
      setMuteIcon(isMuted);
      syncVolume();
    });

    updateTrackUI();
  }

  /* ========================================================================
     6. Simbang Gabi 9-Night Candle Tracker (Dec 16 - Dec 24)
     ======================================================================== */
  function initSimbangGabi() {
    const grid = document.getElementById("simbang-gabi-grid");
    const statusEl = document.getElementById("simbang-gabi-status");
    if (!grid) return;

    const now = new Date();
    const isDecember = now.getMonth() === 11;
    const todayDay = now.getDate();

    let litCount = 0;
    if (isDecember && todayDay >= 16) {
      litCount = Math.min(9, todayDay - 15);
    } else if (now.getMonth() > 11) {
      litCount = 9;
    }

    grid.innerHTML = "";
    for (let i = 0; i < 9; i += 1) {
      const dayNum = 16 + i;
      const isLit = i < litCount;
      const isToday = isDecember && todayDay === dayNum;

      const li = document.createElement("li");
      li.className = `sg-candle-card${isLit ? " is-lit" : ""}${isToday ? " is-today" : ""}`;
      li.setAttribute(
        "aria-label",
        `Simbang Gabi Night ${i + 1}, December ${dayNum}: ${isLit ? "Lit" : "Unlit"}`
      );

      const slot = document.createElement("div");
      slot.className = "sprite-slot sprite-candle";
      slot.setAttribute("data-sprite-slot", `simbang-gabi-candle-${i + 1}`);

      const img = document.createElement("img");
      img.className = "pixel-art sprite-img";
      img.width = 24;
      img.height = 40;
      img.alt = "";
      img.src = isLit
        ? "./assets/sprites/simbang-gabi-candle-lit.gif"
        : "./assets/sprites/simbang-gabi-candle-unlit.png";

      img.addEventListener("load", () => {
        if (img.naturalWidth > 0) slot.classList.add("is-loaded");
      });
      img.addEventListener("error", () => {
        slot.classList.remove("is-loaded");
      });

      const placeholder = document.createElement("div");
      placeholder.className = "sprite-placeholder candle-placeholder";
      placeholder.setAttribute("aria-hidden", "true");

      const flame = document.createElement("span");
      flame.className = "css-candle-flame";
      const wick = document.createElement("span");
      wick.className = "css-candle-wick";
      const wax = document.createElement("span");
      wax.className = "css-candle-wax";

      placeholder.appendChild(flame);
      placeholder.appendChild(wick);
      placeholder.appendChild(wax);
      slot.appendChild(img);
      slot.appendChild(placeholder);

      const dateLabel = document.createElement("span");
      dateLabel.className = `font-mono text-[9px] leading-none ${isLit ? "text-parol-warm" : "text-cream-300"}`;
      dateLabel.textContent = `${dayNum}`;

      li.appendChild(slot);
      li.appendChild(dateLabel);
      grid.appendChild(li);
    }

    if (statusEl) {
      if (litCount === 0) {
        statusEl.textContent = "0 of 9 nights lit · Begins Dec 16";
      } else if (litCount === 9) {
        statusEl.textContent = "All 9 nights lit · Maligayang Pasko";
      } else {
        statusEl.textContent = `${litCount} of 9 nights lit · Dec 16–24`;
      }
    }
  }

  /* ========================================================================
     7. Interactive Holiday Wish Wall (Countdown Empty State + Lantern Tags)
     ======================================================================== */
  function initWishWall() {
    const form = document.getElementById("wish-form");
    const composerToggle = document.getElementById("wish-composer-toggle");
    const composerPanel = document.getElementById("wish-composer-panel");
    const authorInput = document.getElementById("wish-author");
    const messageInput = document.getElementById("wish-message");
    const feedback = document.getElementById("wish-feedback");
    const wishList = document.getElementById("wish-list");
    const wishCount = document.getElementById("wish-count");
    const presetButtons = document.querySelectorAll("[data-wish-preset]");

    if (!form || !authorInput || !messageInput || !wishList || !wishCount) return;

    const setComposerOpen = (open) => {
      if (!composerPanel || !composerToggle) return;
      composerPanel.classList.toggle("hidden", !open);
      composerToggle.setAttribute("aria-expanded", String(open));
      composerToggle.textContent = open ? "Close Form" : "+ Pin a Wish";
      if (open) {
        authorInput.focus();
      }
    };

    if (composerToggle && composerPanel) {
      composerToggle.addEventListener("click", () => {
        const isClosed = composerPanel.classList.contains("hidden");
        setComposerOpen(isClosed);
      });
    }

    const STORAGE_KEY = "gdg_christmas_wishes_v2";
    const TILT_STEPS = [-2.1, 1.5, -1.2, 2.0, -0.8, 1.3];
    const NOTE_COLORS = ["#fdf5d6", "#e8f4ea", "#fce9d6", "#e5eff9"];
    let countdownTimer = null;

    const loadWishes = () => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch (_err) {
        return [];
      }
    };

    const saveWishes = (wishes) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes.slice(0, 24)));
      } catch (_err) {
        // Ignore storage quota / private-mode restrictions
      }
    };

    const getChristmasCountdown = () => {
      const now = new Date();
      let targetYear = now.getFullYear();
      if (now.getMonth() === 11 && now.getDate() === 25) {
        return { isChristmasDay: true, days: 0, hours: 0, mins: 0, secs: 0 };
      }
      if (now.getMonth() === 11 && now.getDate() > 25) {
        targetYear += 1;
      }
      const target = new Date(targetYear, 11, 25, 0, 0, 0);
      const diff = Math.max(0, target.getTime() - now.getTime());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      return { isChristmasDay: false, days, hours, mins, secs };
    };

    let wishes = loadWishes();

    const clearCountdownTimer = () => {
      if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
      }
    };

    const renderWishes = () => {
      clearCountdownTimer();
      wishList.innerHTML = "";

      // Always keep the Countdown to December 25 card pinned on the corkboard
      const countdownLi = document.createElement("li");
      countdownLi.className = `wish-empty-state space-y-3${wishes.length === 0 ? " is-solo" : ""}`;

      const countdownPin = document.createElement("img");
      countdownPin.src = "./assets/pinboard/pushpin.svg";
      countdownPin.alt = "";
      countdownPin.width = 24;
      countdownPin.height = 24;
      countdownPin.className = "note-pin-icon";
      countdownPin.setAttribute("aria-hidden", "true");

      const label = document.createElement("p");
      label.className = "font-mono text-[11px] uppercase tracking-wider text-[#8c1d18]";
      label.textContent = "Countdown to December 25";

      const grid = document.createElement("div");
      grid.className = "countdown-grid";

      const units = [
        { key: "days", label: "Days" },
        { key: "hours", label: "Hours" },
        { key: "mins", label: "Mins" },
        { key: "secs", label: "Secs" }
      ];
      const valueNodes = {};

      units.forEach((u) => {
        const cell = document.createElement("div");
        cell.className = "countdown-cell";
        const valSpan = document.createElement("span");
        valSpan.className = "countdown-value";
        valSpan.textContent = "00";
        const lblSpan = document.createElement("span");
        lblSpan.className = "countdown-label";
        lblSpan.textContent = u.label;
        cell.appendChild(valSpan);
        cell.appendChild(lblSpan);
        grid.appendChild(cell);
        valueNodes[u.key] = valSpan;
      });

      const updateCountdownUI = () => {
        const c = getChristmasCountdown();
        if (c.isChristmasDay) {
          label.textContent = "December 25 · Merry Christmas";
        }
        valueNodes.days.textContent = String(c.days).padStart(2, "0");
        valueNodes.hours.textContent = String(c.hours).padStart(2, "0");
        valueNodes.mins.textContent = String(c.mins).padStart(2, "0");
        valueNodes.secs.textContent = String(c.secs).padStart(2, "0");
      };

      countdownLi.appendChild(countdownPin);
      countdownLi.appendChild(label);
      countdownLi.appendChild(grid);

      if (wishes.length === 0) {
        const emptyHint = document.createElement("p");
        emptyHint.className = "text-xs text-[#4a3b2a]";
        emptyHint.textContent = 'No holiday notes pinned yet. Click "+ Pin a Wish" above to tack one onto the board.';
        countdownLi.appendChild(emptyHint);
      }

      wishList.appendChild(countdownLi);
      updateCountdownUI();
      countdownTimer = window.setInterval(updateCountdownUI, 1000);

      wishes.forEach((wish, idx) => {
        const li = document.createElement("li");
        li.className = "wish-card";
        const tilt =
          typeof wish.tilt === "number" ? wish.tilt : TILT_STEPS[idx % TILT_STEPS.length];
        const noteBg = wish.color || NOTE_COLORS[idx % NOTE_COLORS.length];
        li.style.setProperty("--tag-tilt", `${tilt}deg`);
        li.style.setProperty("--note-bg", noteBg);

        const pinImg = document.createElement("img");
        pinImg.src = "./assets/pinboard/pushpin.svg";
        pinImg.alt = "";
        pinImg.width = 24;
        pinImg.height = 24;
        pinImg.className = "note-pin-icon";
        pinImg.setAttribute("aria-hidden", "true");

        const msgP = document.createElement("p");
        msgP.className = "text-sm text-[#1f1914] leading-relaxed break-words font-medium";
        msgP.textContent = `"${wish.message}"`;

        const metaRow = document.createElement("div");
        metaRow.className = "flex items-center justify-between gap-2 pt-2 border-t border-[#8c6d46]/30 font-mono text-xs";

        const authorSpan = document.createElement("span");
        authorSpan.className = "text-[#8c1d18] font-semibold truncate";
        authorSpan.textContent = wish.author;

        const rightGroup = document.createElement("div");
        rightGroup.className = "flex items-center gap-2 shrink-0";

        const dateSpan = document.createElement("span");
        dateSpan.className = "text-[#5c4934]";
        dateSpan.textContent = wish.date;

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "wish-delete-btn focus-ring";
        deleteBtn.textContent = "×";
        deleteBtn.setAttribute("aria-label", `Remove note from ${wish.author}`);
        deleteBtn.addEventListener("click", () => {
          wishes = wishes.filter((item) => item.id !== wish.id);
          saveWishes(wishes);
          renderWishes();
          if (feedback) {
            feedback.textContent = "Note unpinned from the board.";
          }
        });

        rightGroup.appendChild(dateSpan);
        rightGroup.appendChild(deleteBtn);
        metaRow.appendChild(authorSpan);
        metaRow.appendChild(rightGroup);
        li.appendChild(pinImg);
        li.appendChild(msgP);
        li.appendChild(metaRow);
        wishList.appendChild(li);
      });

      wishCount.textContent = `${wishes.length} ${wishes.length === 1 ? "note" : "notes"} pinned`;
    };

    presetButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = btn.getAttribute("data-wish-preset");
        if (preset) {
          messageInput.value = preset;
          messageInput.focus();
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const author = authorInput.value.trim();
      const message = messageInput.value.trim();

      if (!author || !message) {
        if (feedback) {
          feedback.textContent = "Please add both your name and a short holiday message.";
        }
        return;
      }

      const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
      const randomTilt = Number(((Math.random() * 4) - 2).toFixed(1));
      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        author,
        message,
        date: today,
        tilt: randomTilt,
        color: NOTE_COLORS[wishes.length % NOTE_COLORS.length]
      };

      wishes.unshift(entry);
      wishes = wishes.slice(0, 24);
      saveWishes(wishes);
      renderWishes();

      form.reset();
      if (feedback) {
        feedback.textContent = "Note pinned to the corkboard!";
      }
      window.setTimeout(() => setComposerOpen(false), 450);
    });

    renderWishes();
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateVerdictRecord();
    initSpriteSlots();
    initControls();
    initStarGreetingModal();
    initDishModal();
    initEasterEggBookModal();
    initScrollDynamics();
    initMusicPlayer();
    initSimbangGabi();
    initWishWall();
  });
})();
