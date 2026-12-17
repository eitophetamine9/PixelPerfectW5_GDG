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
     3. Tree-Top Star Click Modal (Accessible Dialog + Focus Management)
     ======================================================================== */
  function initStarModal() {
    const modal = document.getElementById("star-modal");
    const starTrigger = document.getElementById("star-trigger");
    const heroStarBtn = document.getElementById("hero-star-btn");
    const closeBtn = document.getElementById("star-modal-close");
    const doneBtn = document.getElementById("star-modal-done");
    if (!modal) return;

    let lastFocused = null;
    let closeTimer = null;

    const getFocusable = () =>
      Array.from(
        modal.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );

    const openModal = (sourceEl) => {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      lastFocused = sourceEl || document.activeElement;
      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";

      requestAnimationFrame(() => {
        modal.classList.add("is-open");
        if (closeBtn) closeBtn.focus();
      });
    };

    const closeModal = () => {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";

      closeTimer = window.setTimeout(() => {
        modal.classList.add("hidden");
        if (lastFocused && typeof lastFocused.focus === "function") {
          lastFocused.focus();
        }
      }, prefersReducedMotion.matches ? 0 : 210);
    };

    if (starTrigger) {
      starTrigger.addEventListener("click", () => openModal(starTrigger));
    }
    if (heroStarBtn) {
      heroStarBtn.addEventListener("click", () => openModal(heroStarBtn));
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }
    if (doneBtn) {
      doneBtn.addEventListener("click", closeModal);
    }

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
     5. Background Music Player (Licensed Local MP3 + Original Synth Fallback)
     ======================================================================== */
  function initMusicPlayer() {
    const playBtn = document.getElementById("audio-play-btn");
    const trackSelect = document.getElementById("audio-track-select");
    const volumeSlider = document.getElementById("audio-volume");
    const muteBtn = document.getElementById("audio-mute-btn");
    const sourceBadge = document.getElementById("audio-source-badge");

    if (!playBtn || !trackSelect || !volumeSlider || !muteBtn || !sourceBadge) {
      return;
    }

    // 3 tracks mapped to local free-to-use / licensed audio slots + original chiptune mood fallbacks
    const tracks = [
      {
        title: "A Perfect Christmas",
        src: "./assets/audio/track-1-perfect-christmas.mp3",
        tempoMs: 420,
        wave: "triangle",
        // Original warm major-7th music-box arpeggio (C4, E4, G4, B4, D5, B4, G4, E4)
        notes: [261.63, 329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 329.63, 293.66, 349.23, 440.0, 523.25, 440.0, 349.23, 392.0, 329.63]
      },
      {
        title: "It's Beginning to Look a Lot Like Christmas",
        src: "./assets/audio/track-2-beginning-to-look.mp3",
        tempoMs: 320,
        wave: "sine",
        // Original bright festive chime pattern (G4, B4, D5, E5, D5, B4, A4, F#4)
        notes: [392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 369.99, 392.0, 440.0, 493.88, 587.33, 523.25, 440.0, 392.0, 293.66]
      },
      {
        title: "Merry Christmas, Please Don't Call",
        src: "./assets/audio/track-3-please-dont-call.mp3",
        tempoMs: 480,
        wave: "sine",
        // Original mellow late-night lo-fi bell pattern (A3, C4, E4, G4, F4, E4, D4, C4)
        notes: [220.0, 261.63, 329.63, 392.0, 349.23, 329.63, 293.66, 261.63, 196.0, 246.94, 293.66, 392.0, 329.63, 293.66, 261.63, 220.0]
      }
    ];

    const audioEl = new Audio();
    audioEl.loop = true;
    audioEl.preload = "none";

    let isPlaying = false;
    let isMuted = false;
    let activeEngine = "none"; // "mp3" | "synth" | "none"
    let audioCtx = null;
    let masterGain = null;
    let synthTimer = null;
    let noteIndex = 0;
    let fadeInterval = null;

    const getTargetVolume = () => (isMuted ? 0 : Number(volumeSlider.value) / 100);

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
        sourceBadge.textContent = "Audio unsupported";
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
      sourceBadge.textContent = "Original Chiptune Synth";

      const playNote = () => {
        if (!audioCtx || !masterGain || !isPlaying) return;
        const freq = track.notes[noteIndex % track.notes.length];
        noteIndex += 1;

        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const noteGain = audioCtx.createGain();

        osc.type = track.wave;
        osc.frequency.setValueAtTime(freq, now);

        noteGain.gain.setValueAtTime(0.001, now);
        noteGain.gain.linearRampToValueAtTime(0.45, now + 0.025);
        noteGain.gain.exponentialRampToValueAtTime(0.001, now + track.tempoMs / 1000 * 0.92);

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
      const idx = Number(trackSelect.value) || 0;
      const track = tracks[idx] || tracks[0];

      stopSynth();
      stopMp3();

      isPlaying = true;
      playBtn.textContent = "Pause";
      playBtn.setAttribute("aria-pressed", "true");
      playBtn.setAttribute("aria-label", "Pause background holiday music");
      sourceBadge.textContent = "Loading track...";

      try {
        audioEl.src = track.src;
        await audioEl.play();
        activeEngine = "mp3";
        sourceBadge.textContent = "Licensed Local Track";
        fadeInMp3();
      } catch (_err) {
        // Local MP3 not dropped in yet — smoothly switch to original Web Audio synth fallback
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
      playBtn.textContent = "Play";
      playBtn.setAttribute("aria-pressed", "false");
      playBtn.setAttribute("aria-label", "Play background holiday music");
      sourceBadge.textContent = "Paused";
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

    playBtn.addEventListener("click", () => {
      if (isPlaying) {
        pauseAll();
      } else {
        playCurrentTrack();
      }
    });

    trackSelect.addEventListener("change", () => {
      if (isPlaying) {
        playCurrentTrack();
      } else {
        sourceBadge.textContent = "Track selected · Press Play";
      }
    });

    volumeSlider.addEventListener("input", () => {
      if (isMuted && Number(volumeSlider.value) > 0) {
        isMuted = false;
        muteBtn.setAttribute("aria-pressed", "false");
        muteBtn.textContent = "Mute";
      }
      syncVolume();
    });

    muteBtn.addEventListener("click", () => {
      isMuted = !isMuted;
      muteBtn.setAttribute("aria-pressed", String(isMuted));
      muteBtn.textContent = isMuted ? "Unmute" : "Mute";
      syncVolume();
    });
  }

  /* ========================================================================
     6. Interactive Holiday Wish Wall (localStorage Persisted, XSS-Safe)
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

    const STORAGE_KEY = "gdg_christmas_wishes_v1";
    const seedWishes = [
      {
        author: "GDGoC-CITU Crew",
        message: "Warm lights and strong coffee to everyone wrapping up Week 5!",
        date: "Dec 17"
      },
      {
        author: "Cebu Night Owls",
        message: "May the parols stay bright and every sprite render pixel-sharp.",
        date: "Dec 17"
      },
      {
        author: "Noche Buena Club",
        message: "Saving a mug of tablea for everyone after the final deploy.",
        date: "Dec 17"
      }
    ];

    const loadWishes = () => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return seedWishes.slice();
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : seedWishes.slice();
      } catch (_err) {
        return seedWishes.slice();
      }
    };

    const saveWishes = (wishes) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes.slice(0, 12)));
      } catch (_err) {
        // Ignore storage quota / private-mode restrictions
      }
    };

    let wishes = loadWishes();

    const renderWishes = () => {
      wishList.innerHTML = "";
      wishes.forEach((wish) => {
        const li = document.createElement("li");
        li.className = "wish-card";

        const msgP = document.createElement("p");
        msgP.className = "text-sm text-cream-100 leading-relaxed";
        msgP.textContent = `"${wish.message}"`;

        const metaRow = document.createElement("div");
        metaRow.className = "flex items-center justify-between gap-2 pt-2 border-t border-white/10 font-mono text-xs";

        const authorSpan = document.createElement("span");
        authorSpan.className = "text-parol-warm truncate";
        authorSpan.textContent = wish.author;

        const dateSpan = document.createElement("span");
        dateSpan.className = "text-cream-300 shrink-0";
        dateSpan.textContent = wish.date;

        metaRow.appendChild(authorSpan);
        metaRow.appendChild(dateSpan);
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
      wishes.unshift({ author, message, date: today });
      wishes = wishes.slice(0, 12);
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
