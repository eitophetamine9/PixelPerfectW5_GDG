/*
 * GDG x Christmas — Interactive Controller
 * AI Tool Disclosure: Coded with assistance from Gemini & Google Antigravity (coding only).
 */

(() => {
  "use strict";

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
        lightsLabel.textContent = next === "on" ? "Lights: ON" : "Cozy Dim";
      });
    }

    const themeButtons = document.querySelectorAll("[data-theme-choice]");
    themeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const choice = btn.getAttribute("data-theme-choice");
        if (!choice) return;
        root.setAttribute("data-theme", choice);
        themeButtons.forEach((item) => {
          const active = item === btn;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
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
     3. Tree-Top Star Borderless 3D Hardcover Flip-Book + Real CC0 Paper SFX
     ======================================================================== */
  function initStarModal() {
    const modal = document.getElementById("star-modal");
    const openBook = document.getElementById("open-book");
    const starTrigger = document.getElementById("star-trigger");
    const closeBtn = document.getElementById("star-modal-close");
    const prevBtn = document.getElementById("book-prev-btn");
    const nextBtn = document.getElementById("book-next-btn");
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
      "./assets/audio/sfx/bookFlip1.ogg",
      "./assets/audio/sfx/bookFlip2.ogg",
      "./assets/audio/sfx/bookFlip3.ogg"
    ];
    const openSfxPath = "./assets/audio/sfx/bookOpen.ogg";
    const closeSfxPath = "./assets/audio/sfx/bookClose.ogg";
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
        if (prevBtn) prevBtn.disabled = mobilePage === 0;
        if (nextBtn) {
          const isLast = mobilePage === total - 1;
          nextBtn.disabled = isLast;
          const span = nextBtn.querySelector("span");
          if (span) span.textContent = isLast ? "Finis" : "Flip Page";
        }
      } else {
        const leftNum = desktopSpread * 2 + 1;
        const rightNum = leftNum + 1;
        if (indicator) indicator.textContent = `Pages ${leftNum}–${rightNum} / 6`;
        if (prevBtn) prevBtn.disabled = desktopSpread === 0;
        if (nextBtn) {
          const isLast = desktopSpread === sheets.length;
          nextBtn.disabled = isLast;
          const span = nextBtn.querySelector("span");
          if (span) span.textContent = isLast ? "Finis" : "Flip Page";
        }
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
      playSfxFile(openSfxPath, 0.68);

      requestAnimationFrame(() => {
        modal.classList.add("is-open");
        if (nextBtn && !nextBtn.disabled) {
          nextBtn.focus();
        } else if (closeBtn) {
          closeBtn.focus();
        }
      });
    };

    const closeModal = () => {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
      playSfxFile(closeSfxPath, 0.62);

      closeTimer = window.setTimeout(() => {
        modal.classList.add("hidden");
        if (lastFocused && typeof lastFocused.focus === "function") {
          lastFocused.focus();
        }
      }, prefersReducedMotion.matches ? 0 : 220);
    };

    if (starTrigger) {
      starTrigger.addEventListener("click", () => openModal(starTrigger));
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", flipBackward);
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", flipForward);
    }

    // Inline page corner buttons + clicking left/right halves of the physical book
    openBook.querySelectorAll("[data-book-action='next']").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        flipForward();
      });
    });

    openBook.querySelectorAll("[data-book-action='prev']").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        flipBackward();
      });
    });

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

    collapseBtn.addEventListener("click", () => {
      const collapsed = playerEl.getAttribute("data-collapsed") === "true";
      const nextCollapsed = !collapsed;
      playerEl.setAttribute("data-collapsed", String(nextCollapsed));
      collapseBtn.setAttribute("aria-expanded", String(!nextCollapsed));
      collapseBtn.setAttribute(
        "aria-label",
        nextCollapsed ? "Expand music miniplayer" : "Collapse music miniplayer"
      );
    });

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
     6. Interactive Holiday Wish Wall (Clean Empty Start + Working Persistence)
     ======================================================================== */
  function initWishWall() {
    const form = document.getElementById("wish-form");
    const authorInput = document.getElementById("wish-author");
    const messageInput = document.getElementById("wish-message");
    const feedback = document.getElementById("wish-feedback");
    const wishList = document.getElementById("wish-list");
    const wishCount = document.getElementById("wish-count");
    const presetButtons = document.querySelectorAll("[data-wish-preset]");

    if (!form || !authorInput || !messageInput || !wishList || !wishCount) return;

    const STORAGE_KEY = "gdg_christmas_wishes_v2";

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

    let wishes = loadWishes();

    const renderWishes = () => {
      wishList.innerHTML = "";

      if (wishes.length === 0) {
        const emptyLi = document.createElement("li");
        emptyLi.className = "wish-empty-state space-y-2";

        const emptyTitle = document.createElement("p");
        emptyTitle.className = "font-pixel text-sm text-cream-200";
        emptyTitle.textContent = "No pinned notes yet";

        const emptyHint = document.createElement("p");
        emptyHint.className = "text-xs text-cream-300";
        emptyHint.textContent = "Write a holiday wish on the left to light up the wall.";

        emptyLi.appendChild(emptyTitle);
        emptyLi.appendChild(emptyHint);
        wishList.appendChild(emptyLi);
        wishCount.textContent = "0 wishes lit";
        return;
      }

      wishes.forEach((wish) => {
        const li = document.createElement("li");
        li.className = "wish-card";

        const msgP = document.createElement("p");
        msgP.className = "text-sm text-cream-100 leading-relaxed break-words";
        msgP.textContent = `"${wish.message}"`;

        const metaRow = document.createElement("div");
        metaRow.className = "flex items-center justify-between gap-2 pt-2 border-t border-white/10 font-mono text-xs";

        const authorSpan = document.createElement("span");
        authorSpan.className = "text-parol-warm truncate";
        authorSpan.textContent = wish.author;

        const rightGroup = document.createElement("div");
        rightGroup.className = "flex items-center gap-2 shrink-0";

        const dateSpan = document.createElement("span");
        dateSpan.className = "text-cream-300";
        dateSpan.textContent = wish.date;

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "wish-delete-btn focus-ring";
        deleteBtn.textContent = "×";
        deleteBtn.setAttribute("aria-label", `Remove wish from ${wish.author}`);
        deleteBtn.addEventListener("click", () => {
          wishes = wishes.filter((item) => item.id !== wish.id);
          saveWishes(wishes);
          renderWishes();
          if (feedback) {
            feedback.textContent = "Note removed from the wall.";
          }
        });

        rightGroup.appendChild(dateSpan);
        rightGroup.appendChild(deleteBtn);
        metaRow.appendChild(authorSpan);
        metaRow.appendChild(rightGroup);
        li.appendChild(msgP);
        li.appendChild(metaRow);
        wishList.appendChild(li);
      });

      wishCount.textContent = `${wishes.length} ${wishes.length === 1 ? "wish" : "wishes"} lit`;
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
      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        author,
        message,
        date: today
      };

      wishes.unshift(entry);
      wishes = wishes.slice(0, 24);
      saveWishes(wishes);
      renderWishes();

      form.reset();
      if (feedback) {
        feedback.textContent = "Wish pinned to the lantern wall!";
      }
    });

    renderWishes();
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    initSpriteSlots();
    initControls();
    initStarModal();
    initScrollDynamics();
    initMusicPlayer();
    initWishWall();
  });
})();
