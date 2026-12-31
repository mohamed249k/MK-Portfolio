/**
 * Mohamed Karam | MK Dev Portfolio
 * Centralized Cinematic Motion Foundation (window.MKMotion)
 * Phase 2: Restored Obsidian Black & Metallic Gold Identity
 * - GSAP 3 + ScrollTrigger with gsap.matchMedia() (desktop vs mobile)
 * - Full native IntersectionObserver fallback when GSAP is unavailable
 * - Offscreen pausing, reduced-motion compliance, and leak-free cleanup
 */
(function () {
  "use strict";

  const STAGE_META = [
    { num: "01", step: "01 / 04 · BLUEPRINT", p: 0.08, start: 0, end: 0.15 },
    { num: "02", step: "02 / 04 · MA3ARF", p: 0.27, start: 0.15, end: 0.40 },
    { num: "03", step: "03 / 04 · YAM SEAFOOD", p: 0.56, start: 0.40, end: 0.72 },
    { num: "04", step: "04 / 04 · SYSTEMS", p: 0.80, start: 0.72, end: 1.0 },
  ];

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };
  const finePointerQuery = window.matchMedia
    ? window.matchMedia("(hover: hover) and (pointer: fine)")
    : { matches: false };

  let abortCtrl = null;
  let gsapMM = null;
  let gsapCtx = null;
  let archTrigger = null;
  let archTl = null;
  let archTween = null;
  let archSyncLock = false;
  let activeStage = 0;
  let archHud = null;
  let archLastKey = { ratio: -1, stage: -1, timecode: "", pct: "", yamUrl: "", yamHud: "", cueOp: -1 };
  let archRefreshTimer = null;
  let rafDustId = null;
  let rafHeroParallaxId = null;
  let dustRunning = false;
  let heroInView = true;
  let heroObserver = null;
  let revealObserver = null;
  let scrollProgress = 0;
  let boundPointerEls = new WeakSet();
  let isInitialized = false;
  let archDecodeObserver = null;
  let decodedArchImgs = new WeakSet();
  let archGroupsPrepared = { ma3arf: false, yamWeb: false, yamMobile: false };
  let reducedListenerBound = false;
  let archLastOrientation = (window.innerWidth || 1) >= (window.innerHeight || 1) ? "land" : "port";
  let archLastStableProg = null;
  let archLastEngaged = false;
  let archOrientationRestore = false;
  let archOrientTimer = null;

  const isReduced = () => Boolean(reducedMotionQuery.matches);
  const hasGSAP = () => Boolean(window.gsap && window.ScrollTrigger);

  // --------------------------------------------------------------------------
  // 1. SPLIT-APERTURE OPENING (<= 650ms, first visit only, zero asset blocking)
  // --------------------------------------------------------------------------
  function runApertureIntro(onReveal) {
    const intro = document.getElementById("apertureIntro");
    const skip = !intro || isReduced() || document.documentElement.classList.contains("skip-intro");

    if (skip) {
      if (intro) intro.classList.add("is-done");
      onReveal(false);
      return;
    }

    let revealed = false;
    const triggerReveal = () => {
      if (revealed) return;
      revealed = true;
      try {
        sessionStorage.setItem("mk-aperture-seen", "1");
      } catch (e) {}
      intro.classList.add("is-opening");
      onReveal(true);
      window.setTimeout(() => {
        intro.classList.add("is-done");
      }, 680);
    };

    window.setTimeout(triggerReveal, 260);
    // Hard safety cap so content is never blocked
    window.setTimeout(triggerReveal, 620);
  }

  // --------------------------------------------------------------------------
  // 2. HERO ENTRANCE & SHIMMER CHOREOGRAPHY
  // --------------------------------------------------------------------------
  function playHeroEntrance(fromAperture) {
    if (isReduced() || !hasGSAP()) return;
    const gsap = window.gsap;

    const lines = document.querySelectorAll(".hero-title .line-inner");
    const reveals = document.querySelectorAll(".hero-reveal");
    const portrait = document.getElementById("heroPortraitRig");
    const eclipse = document.getElementById("heroEclipse");
    const watermark = document.getElementById("heroWatermark");
    const goldTitle = document.querySelector(".hero-gold-text");

    const baseDelay = fromAperture ? 0.08 : 0.02;
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    if (watermark) {
      tl.fromTo(
        watermark,
        { x: 24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.95, ease: "power3.out", clearProps: "transform" },
        baseDelay
      );
    }

    if (eclipse) {
      tl.fromTo(
        eclipse,
        { rotation: -14, scale: 0.92, opacity: 0 },
        { rotation: 0, scale: 1, opacity: 1, duration: 0.92, ease: "power3.out", clearProps: "rotation,scale,opacity" },
        baseDelay
      );
    }

    if (portrait) {
      tl.fromTo(
        portrait,
        { y: 34, scale: 1.04, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.85, ease: "power4.out", clearProps: "transform,opacity" },
        baseDelay + 0.04
      );
    }

    if (lines.length) {
      tl.fromTo(
        lines,
        { yPercent: 108, opacity: 0.02 },
        { yPercent: 0, opacity: 1, duration: 0.78, stagger: 0.08, clearProps: "transform,opacity" },
        baseDelay + 0.08
      );
    }

    if (goldTitle) {
      tl.fromTo(
        goldTitle,
        { backgroundPosition: "100% 50%" },
        { backgroundPosition: "0% 50%", duration: 1.2, ease: "power2.out" },
        baseDelay + 0.2
      );
    }

    if (reveals.length) {
      tl.fromTo(
        reveals,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.52, stagger: 0.035, ease: "power3.out", clearProps: "transform,opacity" },
        baseDelay + 0.12
      );
    }
  }

  // --------------------------------------------------------------------------
  // 3. HERO DESKTOP POINTER PARALLAX (OFFSCREEN-PAUSED, ZERO FACE DISTORTION)
  // --------------------------------------------------------------------------
  function initHeroPointerParallax(signal) {
    if (isReduced() || !finePointerQuery.matches) return;
    const hero = document.getElementById("home");
    const portraitWrap = document.querySelector(".portrait-mask-wrap");
    const eclipseSvg = document.querySelector(".eclipse-svg");
    const watermark = document.getElementById("heroWatermark");
    if (!hero || !portraitWrap) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let active = false;

    const reset = () => {
      tx = 0;
      ty = 0;
    };

    const tick = () => {
      if (!heroInView || window.innerWidth < 1024) {
        active = false;
        rafHeroParallaxId = null;
        return;
      }
      cx += (tx - cx) * 0.055;
      cy += (ty - cy) * 0.055;

      portraitWrap.style.transform = `translate3d(${(cx * -7).toFixed(2)}px, ${(cy * -5).toFixed(2)}px, 0)`;
      if (eclipseSvg) {
        eclipseSvg.style.transform = `translate3d(${(cx * 14).toFixed(2)}px, ${(cy * 10).toFixed(2)}px, 0)`;
      }
      if (watermark) {
        watermark.style.marginLeft = "";
        watermark.style.transform = `translate3d(${(cx * 22).toFixed(2)}px, calc(-52% + ${(cy * 12).toFixed(2)}px), 0)`;
      }

      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        rafHeroParallaxId = window.requestAnimationFrame(tick);
      } else {
        active = false;
        rafHeroParallaxId = null;
      }
    };

    const wake = () => {
      if (!active && heroInView && window.innerWidth >= 1024) {
        active = true;
        rafHeroParallaxId = window.requestAnimationFrame(tick);
      }
    };

    if ("IntersectionObserver" in window) {
      heroObserver = new IntersectionObserver(
        (entries) => {
          heroInView = entries[0]?.isIntersecting ?? true;
          if (!heroInView && rafHeroParallaxId) {
            window.cancelAnimationFrame(rafHeroParallaxId);
            rafHeroParallaxId = null;
            active = false;
          }
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(hero);
    }

    hero.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse" || window.innerWidth < 1024) return;
        const rect = hero.getBoundingClientRect();
        tx = (e.clientX - rect.left) / rect.width - 0.5;
        ty = (e.clientY - rect.top) / rect.height - 0.5;
        wake();
      },
      { passive: true, signal }
    );

    hero.addEventListener(
      "pointerleave",
      () => {
        reset();
        wake();
      },
      { passive: true, signal }
    );
  }

  // --------------------------------------------------------------------------
  // 4. FROM BLUEPRINT TO REALITY — UNIFIED STICKY 3D CINEMA ENGINE (ALL DEVICES)
  // --------------------------------------------------------------------------
  let nativeArchListener = null;

  function formatTimecode(progress) {
    const clamped = Math.max(0, Math.min(1, progress));
    const totalSec = Math.round(clamped * 360);
    const mm = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const ss = String(totalSec % 60).padStart(2, "0");
    return `${mm}:${ss} / 06:00`;
  }

  function stageIndexFromProgress(p) {
    if (p < 0.15) return 0;
    if (p < 0.40) return 1;
    if (p < 0.72) return 2;
    return 3;
  }

  function getArchHud() {
    if (archHud && archHud.stageEl?.isConnected) return archHud;
    archHud = {
      slides: Array.from(document.querySelectorAll(".arch-slide")),
      tabs: Array.from(document.querySelectorAll(".arch-tab")),
      readout: document.getElementById("archStepReadout"),
      ghostNum: document.getElementById("b2rGhostNum"),
      timecodeEl: document.getElementById("archTimecode"),
      pctEl: document.getElementById("archPctReadout"),
      prevBtn: document.getElementById("archPrevBtn"),
      nextBtn: document.getElementById("archNextBtn"),
      scrollCue: document.getElementById("b2rScrollCue"),
      stageEl: document.getElementById("b2rStage"),
      yamUrl: document.getElementById("yamUrlLabel"),
      yamHud: document.getElementById("yamHudText"),
      fills: STAGE_META.map((_, i) => document.getElementById(`chapterFill${i}`)),
    };
    return archHud;
  }

  function syncYamDynamicLabels(p, hud) {
    const urlText =
      p < 0.482
        ? "yamseafood.com"
        : p < 0.522
          ? "yamseafood.com/collections/all"
          : p < 0.594
            ? "yamseafood.com/products/gazzaz-shrimp"
            : p < 0.650
              ? "yamseafood.com · The Yam Difference"
              : "yamseafood.com";
    if (hud.yamUrl && urlText !== archLastKey.yamUrl) {
      archLastKey.yamUrl = urlText;
      hud.yamUrl.textContent = urlText;
    }
    const hudText =
      p < 0.572
        ? "450 | 500g · EGP 1,750 · SKU-0450"
        : "950 | 1000g · EGP 3,500 · SKU-0950";
    if (hud.yamHud && hudText !== archLastKey.yamHud) {
      archLastKey.yamHud = hudText;
      hud.yamHud.textContent = hudText;
    }
  }

  function setArchStage(index, progressOverride) {
    const clamped = Math.max(0, Math.min(STAGE_META.length - 1, index));
    const hud = getArchHud();
    const meta = STAGE_META[clamped];

    if (clamped !== archLastKey.stage) {
      activeStage = clamped;
      archLastKey.stage = clamped;
      hud.slides.forEach((slide, i) => {
        const active = i === clamped;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
      });
      hud.tabs.forEach((tab, i) => {
        const active = i === clamped;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (hud.readout) hud.readout.textContent = meta.step;
      if (hud.ghostNum) hud.ghostNum.textContent = meta.num;
      if (hud.prevBtn) hud.prevBtn.disabled = clamped === 0;
      if (hud.nextBtn) hud.nextBtn.disabled = clamped === STAGE_META.length - 1;
    }

    if (hud.stageEl) {
      if (!archTl) hud.stageEl.setAttribute("data-native-stage", String(clamped));
      else hud.stageEl.removeAttribute("data-native-stage");
    }

    const ratio =
      typeof progressOverride === "number"
        ? Math.max(0, Math.min(1, progressOverride))
        : STAGE_META[clamped].p;

    // Skip redundant per-frame style/text writes when playhead did not move
    if (Math.abs(ratio - archLastKey.ratio) < 0.0001) return;
    archLastKey.ratio = ratio;

    for (let i = 0; i < STAGE_META.length; i++) {
      const segEl = hud.fills[i];
      if (!segEl) continue;
      const { start, end } = STAGE_META[i];
      const segProg = Math.max(0, Math.min(1, (ratio - start) / Math.max(0.01, end - start)));
      segEl.style.transform = `scaleX(${segProg.toFixed(4)})`;
    }

    syncYamDynamicLabels(ratio, hud);

    if (hud.scrollCue) {
      const cueOpacity = ratio <= 0.03 ? 1 : Math.max(0, 1 - (ratio - 0.03) / 0.06);
      const qOp = Math.round(cueOpacity * 100) / 100;
      if (qOp !== archLastKey.cueOp) {
        archLastKey.cueOp = qOp;
        hud.scrollCue.style.opacity = qOp.toFixed(2);
        hud.scrollCue.style.transform = `translate3d(0, ${((1 - qOp) * -6).toFixed(1)}px, 0)`;
      }
    }

    const tc = formatTimecode(ratio);
    if (hud.timecodeEl && tc !== archLastKey.timecode) {
      archLastKey.timecode = tc;
      hud.timecodeEl.textContent = tc;
    }
    const pct = `${String(Math.round(ratio * 100)).padStart(2, "0")}%`;
    if (hud.pctEl && pct !== archLastKey.pct) {
      archLastKey.pct = pct;
      hud.pctEl.textContent = pct;
    }
  }

  function buildArchCinemaTimeline(gsap, isNarrow) {
    const cam = document.getElementById("b2rCamera");
    const spotKey = document.getElementById("b2rSpotKey");
    const origin = document.getElementById("b2rOrigin");
    const bpFloor = document.getElementById("b2rBlueprintFloor");
    const bpDraws = document.querySelectorAll(".b2r-blueprint-floor .bp-draw");
    const wireRig = document.getElementById("b2rWireRig");
    const wire1 = document.getElementById("b2rWire1");
    const wire2 = document.getElementById("b2rWire2");
    const wfDraws = document.querySelectorAll(".b2r-wire-rig .wf-draw");

    // Project 01 — Ma3arf elements
    const brRig = document.getElementById("b2rBrowserRig");
    const brHome = document.getElementById("brShotHome");
    const brQuiz = document.getElementById("brShotQuiz");
    const brSheen = document.getElementById("brGlassSheen");
    const brReflow = document.getElementById("brReflowLine");
    const brDimScrim = document.getElementById("brDimScrim");
    const cursor = document.getElementById("b2rCursor");
    const ripple = document.getElementById("cursorRipple");
    const bridgeSvg = document.getElementById("b2rBridgeSvg");
    const bridgeDraws = document.querySelectorAll(".b2r-bridge-svg .bridge-draw");
    const bridgeDot = document.getElementById("bridgeDot");
    const phRig = document.getElementById("b2rPhoneRig");
    const ph3d = document.getElementById("b2rPhone3d");
    const phHome = document.getElementById("phShotHome");
    const phQuiz = document.getElementById("phShotQuiz");
    const phTouch = document.getElementById("phTouchRing");
    const phGlint = document.getElementById("phGlassGlint");
    const phCaption = document.getElementById("phCaption");

    // Project 02 — YAM Seafood elements
    const yamBrRig = document.getElementById("yamBrowserRig");
    const yamShotHome = document.getElementById("yamShotHome");
    const yamShotScrolled = document.getElementById("yamShotScrolled");
    const yamShotCollection = document.getElementById("yamShotCollection");
    const yamShotW1 = document.getElementById("yamShotW1");
    const yamShotW2 = document.getElementById("yamShotW2");
    const yamCompareFrame = document.getElementById("yamCompareFrame");
    const yamCmpClip = document.getElementById("yamCmpClip");
    const yamCmpDivider = document.getElementById("yamCmpDivider");
    const yamGlassSheen = document.getElementById("yamGlassSheen");
    const yamDimScrim = document.getElementById("yamDimScrim");
    const yamCursor = document.getElementById("yamCursor");
    const yamCursorRipple = document.getElementById("yamCursorRipple");
    const yamVariantHud = document.getElementById("yamVariantHud");
    const yamPhRig = document.getElementById("yamPhoneRig");
    const yamPh3d = document.getElementById("yamPhone3d");
    const yamPhHome = document.getElementById("yamPhHome");
    const yamPhGrid = document.getElementById("yamPhGrid");
    const yamPhProduct = document.getElementById("yamPhProduct");
    const yamPhTouch = document.getElementById("yamPhTouch");
    const yamPhGlint = document.getElementById("yamPhGlint");
    const yamPhCaption = document.getElementById("yamPhCaption");

    // Systems Entry Bridge, Stack & Finale
    const entryBridge = document.getElementById("archEntryBridge");
    const entryBridgeDraw = document.querySelectorAll(".arch-entry-bridge .entry-bridge-draw");
    const entryBridgeNode = document.getElementById("entryBridgeNode");
    const stack = document.getElementById("b2rArchStack");
    const disclaimer = document.getElementById("archDisclaimer");
    const spine = document.getElementById("archSpineLine");
    const flowDown = document.getElementById("flowDown");
    const flowUp = document.getElementById("flowUp");
    const tiers = [
      document.getElementById("ecoTier1"),
      document.getElementById("ecoTier2"),
      document.getElementById("ecoTier3"),
      document.getElementById("ecoTier4"),
      document.getElementById("ecoTier5"),
    ];
    const finaleRing = document.getElementById("b2rFinaleRing");
    const finaleSeal = document.getElementById("b2rFinaleSeal");

    if (!cam || !brRig || !phRig || !yamBrRig || !yamPhRig) return null;

    // Preserve untransformed offsetWidth for accurate phone separation across all viewports
    const phW = ph3d ? ph3d.offsetWidth || (isNarrow ? 120 : 190) : (isNarrow ? 120 : 190);
    const finalePhoneX = isNarrow ? Math.round(phW * 0.44 + 14) : 256;
    const finaleEntryOffset = isNarrow ? 26 : 52;

    // ── Deterministic Initial Frame (0.00 — Ignition Point in Obsidian Darkness)
    gsap.set(cam, {
      rotateX: isNarrow ? 26 : 36,
      rotateY: isNarrow ? 0 : -6,
      rotateZ: isNarrow ? -5 : -13,
      scale: isNarrow ? 0.96 : 0.92,
      y: 0,
      transformOrigin: "50% 50%",
    });
    if (spotKey) gsap.set(spotKey, { xPercent: 0, yPercent: 0, opacity: 0.72 });

    gsap.set(origin, { opacity: 1, scale: 0.4 });
    gsap.set(bpFloor, { opacity: 0.1, scale: 0.92, z: -45 });
    gsap.set(bpDraws, { strokeDashoffset: 1 });
    gsap.set(wireRig, { opacity: 0, scale: 0.94 });
    gsap.set(wire1, { z: 16 });
    gsap.set(wire2, { z: isNarrow ? 32 : 50 });
    gsap.set(wfDraws, { strokeDashoffset: 1 });

    // Ma3arf defaults (solid opaque screen layers with clipped reveals)
    gsap.set(brRig, { opacity: 0, scale: 0.92, xPercent: 0, yPercent: 0, x: 0, y: 0, rotateY: 0, rotateX: 0 });
    gsap.set(brHome, { opacity: 1, scale: 1 });
    gsap.set(brQuiz, { opacity: 1, scale: 1, clipPath: "inset(0 0 100% 0)" });
    gsap.set(brSheen, { xPercent: -90, opacity: 0 });
    gsap.set(brReflow, { x: 0, opacity: 0 });
    if (brDimScrim) gsap.set(brDimScrim, { opacity: 0 });
    gsap.set(cursor, { x: isNarrow ? -85 : -160, y: isNarrow ? -95 : -170, opacity: 0, scale: 1 });
    gsap.set(ripple, { scale: 0.2, opacity: 0 });
    gsap.set(bridgeSvg, { opacity: 0 });
    gsap.set(bridgeDraws, { strokeDashoffset: 1 });
    gsap.set(phRig, { opacity: 0, x: isNarrow ? 0 : 210, y: 20, scale: 0.92 });
    gsap.set(ph3d, { rotateY: -78, rotateX: 6, rotateZ: 0 });
    gsap.set(phHome, { opacity: 1, scale: 1 });
    gsap.set(phQuiz, { opacity: 1, scale: 1, clipPath: "inset(0 0 100% 0)" });
    gsap.set(phTouch, { xPercent: -50, yPercent: -50, scale: 0.2, opacity: 0 });
    gsap.set(phGlint, { xPercent: -85, opacity: 0 });
    gsap.set(phCaption, { opacity: 0, y: 8 });

    // YAM Seafood defaults (solid opaque cream layers with clipped reveals)
    gsap.set(yamBrRig, { opacity: 0, scale: 0.92, xPercent: 0, yPercent: 4, x: 0, y: 0, rotateY: isNarrow ? 0 : 10, rotateX: 0 });
    gsap.set(yamShotHome, { opacity: 1, yPercent: 0, clipPath: "inset(0 0 0% 0)" });
    gsap.set([yamShotScrolled, yamShotCollection, yamShotW1, yamShotW2], { opacity: 1, clipPath: "inset(0 0 100% 0)" });
    gsap.set(yamCompareFrame, { opacity: 1, scale: 1, clipPath: "inset(0 0 100% 0)" });
    gsap.set(yamCmpClip, { clipPath: "inset(0 86% 0 0)" });
    gsap.set(yamCmpDivider, { left: "14%" });
    gsap.set(yamGlassSheen, { xPercent: -90, opacity: 0 });
    if (yamDimScrim) gsap.set(yamDimScrim, { opacity: 0 });
    gsap.set(yamCursor, { left: "10.8%", top: "68.8%", x: isNarrow ? 55 : 110, y: isNarrow ? -45 : -90, opacity: 0, scale: 1 });
    gsap.set(yamCursorRipple, { scale: 0.2, opacity: 0 });
    gsap.set(yamVariantHud, { opacity: 0, y: 6 });

    gsap.set(yamPhRig, { opacity: 0, x: isNarrow ? 0 : 230, y: 20, scale: 0.94 });
    gsap.set(yamPh3d, { rotateY: 78, rotateX: 6, rotateZ: 0 });
    gsap.set(yamPhHome, { opacity: 1 });
    gsap.set([yamPhGrid, yamPhProduct], { opacity: 1, clipPath: "inset(0 0 100% 0)" });
    gsap.set(yamPhTouch, { xPercent: -50, yPercent: -50, scale: 0.2, opacity: 0 });
    gsap.set(yamPhGlint, { xPercent: -85, opacity: 0 });
    gsap.set(yamPhCaption, { opacity: 0, y: 8 });

    // Systems Entry Bridge, Stack & Finale defaults
    if (entryBridge) gsap.set(entryBridge, { opacity: 0 });
    if (entryBridgeDraw.length) gsap.set(entryBridgeDraw, { strokeDashoffset: 1 });
    if (entryBridgeNode) gsap.set(entryBridgeNode, { opacity: 0, scale: 0.4 });
    gsap.set(stack, { opacity: 0, scale: 0.95, yPercent: 6, rotateX: isNarrow ? 3 : 8, rotateY: isNarrow ? 0 : -5 });
    gsap.set(disclaimer, { opacity: 0, y: -6 });
    gsap.set(spine, { opacity: 0, scaleY: 0, transformOrigin: "50% 0%" });
    gsap.set([flowDown, flowUp], { opacity: 0, y: 0 });
    gsap.set(tiers, { opacity: 0, y: 14 });
    gsap.set(finaleRing, { opacity: 0, scale: 0.84, rotation: -14 });
    gsap.set(finaleSeal, { opacity: 0, y: 12, scale: 0.94 });

    const tl = gsap.timeline({
      paused: true,
      defaults: { ease: "power2.inOut" },
      onUpdate: () => {
        if (archSyncLock || archOrientationRestore) return;
        const p = tl.progress();
        if (archLastEngaged && p >= 0 && p <= 1) archLastStableProg = p;
        prepareArchByProgress(p);
        setArchStage(stageIndexFromProgress(p), p);
      },
    });

    // ═══ 0.00 -> 0.15 : ACT 01 — ARCHITECTURAL BLUEPRINT ═══
    tl.to(origin, { scale: 1.08, opacity: 1, duration: 0.025, ease: "power2.out" }, 0.0)
      .to(bpFloor, { opacity: 1, scale: 1, duration: 0.05 }, 0.01)
      .to(bpDraws, { strokeDashoffset: 0, duration: 0.085, stagger: 0.004, ease: "power1.out" }, 0.012)
      .to(origin, { opacity: 0, scale: 1.4, duration: 0.035 }, 0.035)
      .to(wireRig, { opacity: 1, scale: 1, duration: 0.04 }, 0.03)
      .to(wfDraws, { strokeDashoffset: 0, duration: 0.09, stagger: 0.005, ease: "power1.out" }, 0.038)
      .to(
        cam,
        {
          rotateX: isNarrow ? 16 : 24,
          rotateY: isNarrow ? 0 : -7,
          rotateZ: isNarrow ? -1 : -6,
          scale: isNarrow ? 1 : 0.98,
          duration: 0.11,
        },
        0.025
      )
      .to(wire2, { z: isNarrow ? 20 : 30, duration: 0.055 }, 0.08)
      // Clean Blueprint clear before Ma3arf enters (no wireframe ghost over Ma3arf at 18%)
      .to(wireRig, { opacity: 0, scale: 1.03, duration: 0.026 }, 0.132)
      .to(bpFloor, { opacity: 0.05, scale: 1.05, duration: 0.035 }, 0.132);

    // ═══ 0.15 -> 0.40 : ACT 02 — MA3ARF (EDUCATIONAL PLATFORM: WEB + 3D ANDROID) ═══
    tl.to(
      cam,
      { rotateX: isNarrow ? 2 : 5, rotateY: isNarrow ? 0 : -6, rotateZ: 0, scale: isNarrow ? 1 : 1.01, duration: 0.06 },
      0.148
    )
      .to([wire1, wire2], { z: 0, duration: 0.03 }, 0.148)
      .to(brRig, { opacity: 1, scale: 1, duration: 0.03 }, 0.158)
      .to(brSheen, { opacity: 1, duration: 0.012 }, 0.185)
      .to(brSheen, { xPercent: 95, duration: 0.05, ease: "power1.inOut" }, 0.185)
      .to(brSheen, { opacity: 0, duration: 0.012 }, 0.232)
      .to(brReflow, { opacity: 0.9, duration: 0.01 }, 0.188)
      .to(brReflow, { x: isNarrow ? 300 : 520, duration: 0.048, ease: "power2.inOut" }, 0.188)
      .to(brReflow, { opacity: 0, duration: 0.01 }, 0.234)
      // Pointer hits exact emerald Ma3arf CTA -> opaque clipped Quiz wipe (solid by 26%!)
      .to(cursor, { opacity: 1, duration: 0.012 }, 0.205)
      .to(cursor, { x: 0, y: 0, duration: 0.028, ease: "power2.out" }, 0.205)
      .to(cursor, { scale: 0.84, duration: 0.009 }, 0.238)
      .to(ripple, { opacity: 0.95, scale: 1.45, duration: 0.02, ease: "power2.out" }, 0.238)
      .to(ripple, { opacity: 0, duration: 0.012 }, 0.252)
      .to(brQuiz, { clipPath: "inset(0 0 0% 0)", duration: 0.014, ease: "power2.out" }, 0.242)
      .to(cursor, { scale: 1, opacity: 0, duration: 0.012 }, 0.250);

    // Ma3arf Web -> 3D Android Phone (0.285 -> 0.39, opaque receding screen + scrim)
    tl.to(cam, { rotateX: isNarrow ? 2 : 4, rotateY: isNarrow ? 0 : 6, rotateZ: 0, scale: 0.98, duration: 0.05 }, 0.285)
      .to(bpFloor, { opacity: 0.02, duration: 0.04 }, 0.285)
      .to(
        brRig,
        isNarrow
          ? { opacity: 0, yPercent: -14, scale: 0.56, duration: 0.036 }
          : { opacity: 1, xPercent: -36, scale: 0.48, rotateY: 22, duration: 0.045 },
        0.285
      );
    if (brDimScrim && !isNarrow) {
      tl.to(brDimScrim, { opacity: 0.62, duration: 0.035 }, 0.29);
    }
    tl.to(phRig, { opacity: 1, x: isNarrow ? 0 : 132, y: 0, scale: 1, duration: 0.042, ease: "power3.out" }, 0.305)
      .to(ph3d, { rotateY: isNarrow ? -8 : -11, rotateX: 2, duration: 0.05, ease: "power3.out" }, 0.305)
      .to(phGlint, { opacity: 1, duration: 0.012 }, 0.32)
      .to(phGlint, { xPercent: 90, duration: 0.042, ease: "power1.inOut" }, 0.32)
      .to(phGlint, { opacity: 0, duration: 0.012 }, 0.358)
      .to(phCaption, { opacity: 1, y: 0, duration: 0.022 }, 0.325)
      .to(phTouch, { opacity: 0.95, scale: 1.25, duration: 0.018, ease: "power2.out" }, 0.343)
      .to(phTouch, { opacity: 0, scale: 1.7, duration: 0.018 }, 0.358)
      .to(phQuiz, { clipPath: "inset(0 0 0% 0)", duration: 0.012, ease: "power2.out" }, 0.348);

    if (!isNarrow) {
      tl.to(bridgeSvg, { opacity: 1, duration: 0.024 }, 0.308)
        .to(bridgeDraws, { strokeDashoffset: 0, duration: 0.042, ease: "power1.out" }, 0.308)
        .fromTo(bridgeDot, { attr: { cx: 210, cy: 225 } }, { attr: { cx: 382, cy: 190 }, duration: 0.052, ease: "none" }, 0.314);
    }

    // Clean Exit of Ma3arf before YAM Seafood enters (0.388 -> 0.410)
    tl.to([brRig, phRig, bridgeSvg, phCaption], { opacity: 0, duration: 0.022 }, 0.388)
      .to(phRig, { x: isNarrow ? -40 : 210, scale: 0.88, duration: 0.022 }, 0.388);

    // ═══ 0.40 -> 0.72 : ACT 03 — YAM SEAFOOD (E-COMMERCE DESKTOP, COMPARE & 3D MOBILE) ═══
    tl.to(cam, { rotateX: isNarrow ? 2 : 4, rotateY: isNarrow ? 0 : 7, rotateZ: 0, scale: isNarrow ? 1 : 1.02, duration: 0.05 }, 0.412)
      .to(yamBrRig, { opacity: 1, scale: 1, yPercent: 0, rotateY: isNarrow ? 0 : 4, duration: 0.036, ease: "power3.out" }, 0.414)
      .to(yamGlassSheen, { opacity: 1, duration: 0.01 }, 0.432)
      .to(yamGlassSheen, { xPercent: 95, duration: 0.048, ease: "power1.inOut" }, 0.432)
      .to(yamGlassSheen, { opacity: 0, duration: 0.01 }, 0.478);

    if (spotKey) {
      tl.to(spotKey, { xPercent: -6, yPercent: -2, opacity: 0.96, duration: 0.09 }, 0.415);
    }

    // Opaque clipped screen transitions — ZERO translucent ghosting (including 53%!)
    tl.to(yamShotScrolled, { clipPath: "inset(0 0 0% 0)", duration: 0.016, ease: "power2.out" }, 0.452)
      .to(yamShotCollection, { clipPath: "inset(0 0 0% 0)", duration: 0.016, ease: "power2.out" }, 0.484)
      .to(yamShotW1, { clipPath: "inset(0 0 0% 0)", duration: 0.014, ease: "power2.out" }, 0.512)
      .to(yamVariantHud, { opacity: 1, y: 0, duration: 0.016 }, 0.520)
      .to(yamCursor, { left: "75.6%", top: "62.0%", x: 0, y: 0, opacity: 1, duration: 0.024, ease: "power2.out" }, 0.532)
      .to(yamCursor, { scale: 0.84, duration: 0.009 }, 0.558)
      .to(yamCursorRipple, { opacity: 0.95, scale: 1.45, duration: 0.018, ease: "power2.out" }, 0.558)
      .to(yamCursorRipple, { opacity: 0, duration: 0.012 }, 0.574)
      // Preserves exact weight/price/SKU switch at 56-58% (HUD switches cleanly at 0.572!)
      .to(yamShotW2, { clipPath: "inset(0 0 0% 0)", duration: 0.008, ease: "power1.out" }, 0.568)
      .to(yamCursor, { scale: 1, opacity: 0, duration: 0.012 }, 0.578)
      .to(yamVariantHud, { opacity: 0, duration: 0.012 }, 0.583);

    // Beat D: Reversible Before YAM / After YAM Comparison (solid reveal through 64-65%!)
    tl.to(yamCompareFrame, { clipPath: "inset(0 0 0% 0)", duration: 0.012, ease: "power2.out" }, 0.588)
      .to(yamCmpClip, { clipPath: "inset(0 12% 0 0)", duration: 0.050, ease: "none" }, 0.600)
      .to(yamCmpDivider, { left: "88%", duration: 0.050, ease: "none" }, 0.600)
      // Pre-clear underlying layers while completely covered by solid compare frame (0.650)
      .to([yamShotScrolled, yamShotCollection, yamShotW1, yamShotW2], { clipPath: "inset(0 0 100% 0)", duration: 0.002 }, 0.650)
      // Crisp non-translucent wipe back to solid yamShotHome right before 66%!
      .to(yamCompareFrame, { clipPath: "inset(0 100% 0 0)", duration: 0.006, ease: "power2.in" }, 0.652);

    // Beat E: Dedicated 3D YAM Seafood Smartphone (opaque receding browser + solid non-overlapping entry!)
    tl.to(cam, { rotateX: isNarrow ? 2 : 4, rotateY: isNarrow ? 0 : -6, scale: 0.98, duration: 0.042 }, 0.656)
      .to(
        yamBrRig,
        isNarrow
          ? { opacity: 0, yPercent: -14, scale: 0.54, duration: 0.018 }
          : { opacity: 1, xPercent: -36, scale: 0.48, rotateY: 20, duration: 0.022 },
        0.656
      );
    if (yamDimScrim && !isNarrow) {
      tl.to(yamDimScrim, { opacity: 0.60, duration: 0.018 }, 0.658);
    }
    // Mobile phone enters SOLID from right lane (zero bleed-through at 66%!)
    tl.to(yamPhRig, { opacity: 1, duration: 0.006 }, 0.664)
      .to(yamPhRig, { x: isNarrow ? 0 : 132, y: 0, scale: 1, duration: 0.026, ease: "power3.out" }, 0.664)
      .to(yamPh3d, { rotateY: isNarrow ? 8 : 11, rotateX: 2, duration: 0.032, ease: "power3.out" }, 0.664)
      .to(yamPhGlint, { opacity: 1, duration: 0.01 }, 0.672)
      .to(yamPhGlint, { xPercent: 90, duration: 0.03, ease: "power1.inOut" }, 0.672)
      .to(yamPhGlint, { opacity: 0, duration: 0.01 }, 0.700)
      .to(yamPhCaption, { opacity: 1, y: 0, duration: 0.016 }, 0.670)
      // Solid opaque mobile scroll: Home -> Best Sellers Grid -> Open Product Detail Page
      .to(yamPhGrid, { clipPath: "inset(0 0 0% 0)", duration: 0.010, ease: "power2.out" }, 0.680)
      .to(yamPhTouch, { opacity: 0.95, scale: 1.25, duration: 0.012, ease: "power2.out" }, 0.692)
      .to(yamPhTouch, { opacity: 0, scale: 1.65, duration: 0.012 }, 0.703)
      .to(yamPhProduct, { clipPath: "inset(0 0 0% 0)", duration: 0.010, ease: "power2.out" }, 0.697);

    // ═══ 0.72 -> 0.90 : ACT 04 — SYSTEMS ENTRANCE BRIDGE + CONCEPTUAL 5-TIER STACK ═══
    tl.to([yamBrRig, yamPhRig, yamPhCaption], { opacity: 0, y: -20, duration: 0.018 }, 0.718)
      .to(cam, { rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1, duration: 0.038 }, 0.722);
    // Gold connector line carries from phone exit directly into first visible system layer (#ecoTier5)
    if (entryBridge && entryBridgeDraw.length) {
      tl.to(entryBridge, { opacity: 1, duration: 0.01 }, 0.720)
        .to(entryBridgeDraw, { strokeDashoffset: 0, duration: 0.024, ease: "power2.out" }, 0.722)
        .to(entryBridgeNode || entryBridge, { opacity: 1, scale: 1, duration: 0.012 }, 0.738)
        .to(entryBridge, { opacity: 0, duration: 0.018 }, 0.768);
    }
    tl.to(stack, { opacity: 1, scale: 1, yPercent: 0, rotateX: isNarrow ? 3 : 8, rotateY: isNarrow ? 0 : -5, duration: 0.022 }, 0.728)
      .to(disclaimer, { opacity: 1, y: 0, duration: 0.016 }, 0.730)
      .to(tiers[4], { opacity: 1, y: 0, duration: 0.018, ease: "power3.out" }, 0.732)
      .to(spine, { opacity: 1, scaleY: 1, duration: 0.030 }, 0.738)
      .to([tiers[3], tiers[2], tiers[1], tiers[0]], { opacity: 1, y: 0, duration: 0.026, stagger: 0.008, ease: "power3.out" }, 0.742)
      .to(flowDown, { opacity: 1, duration: 0.01 }, 0.79)
      .fromTo(flowDown, { y: 0 }, { y: isNarrow ? 150 : 210, duration: 0.045, ease: "none" }, 0.79)
      .to(flowDown, { opacity: 0, duration: 0.01 }, 0.832)
      .to(flowUp, { opacity: 1, duration: 0.01 }, 0.822)
      .fromTo(flowUp, { y: 0 }, { y: isNarrow ? -150 : -210, duration: 0.045, ease: "none" }, 0.822)
      .to(flowUp, { opacity: 0, duration: 0.01 }, 0.865);

    // ═══ 0.90 -> 1.00 : DUAL-PROJECT FINALE (ENTER LEFT/RIGHT, OPAQUE, ZERO CROSSING) ═══
    tl.to(stack, { opacity: 0, scale: 0.92, yPercent: 8, duration: 0.020 }, 0.870)
      // Pre-stage hidden devices near their final outer lanes while strictly opacity:0 (0.892 -> 0.896)
      .to(phHome, { opacity: 1, scale: 1, duration: 0.002 }, 0.892)
      .to(phQuiz, { clipPath: "inset(0 0 100% 0)", duration: 0.002 }, 0.892)
      .to([yamShotScrolled, yamShotCollection, yamShotW1, yamShotW2, yamCompareFrame], { clipPath: "inset(0 0 100% 0)", duration: 0.002 }, 0.892)
      .to(yamShotHome, { opacity: 1, yPercent: 0, duration: 0.002 }, 0.892)
      .to([yamPhGrid, yamPhProduct], { clipPath: "inset(0 0 100% 0)", duration: 0.002 }, 0.892)
      .to([yamVariantHud, phCaption, yamPhCaption], { opacity: 0, duration: 0.002 }, 0.892)
      .to(
        phRig,
        {
          x: -(finalePhoneX + finaleEntryOffset),
          y: isNarrow ? -4 : 6,
          scale: isNarrow ? 0.82 : 0.72,
          duration: 0.004,
        },
        0.892
      )
      .to(ph3d, { rotateY: 14, rotateX: 2, duration: 0.004 }, 0.892)
      .to(
        yamBrRig,
        { x: 0, y: -12, xPercent: 0, yPercent: 0, scale: isNarrow ? 0.45 : 0.48, rotateY: 0, duration: 0.004 },
        0.892
      )
      .to(
        yamPhRig,
        {
          x: finalePhoneX + finaleEntryOffset,
          y: isNarrow ? -4 : 6,
          scale: isNarrow ? 0.82 : 0.72,
          duration: 0.004,
        },
        0.892
      )
      .to(yamPh3d, { rotateY: -14, rotateX: 2, duration: 0.004 }, 0.892);
    if (yamDimScrim) tl.to(yamDimScrim, { opacity: 0, duration: 0.002 }, 0.892);
    if (brDimScrim) tl.to(brDimScrim, { opacity: 0, duration: 0.002 }, 0.892);

    // Bring Ma3arf from LEFT, YAM Desktop CENTER (desktop), YAM Phone from RIGHT — solid & opaque!
    tl.to(finaleRing, { opacity: 1, scale: 1, rotation: 0, duration: 0.052, ease: "power3.out" }, 0.900)
      .to([phRig, yamPhRig], { opacity: 1, duration: 0.008 }, 0.900)
      .to(phRig, { x: -finalePhoneX, duration: 0.044, ease: "power3.out" }, 0.900)
      .to(yamPhRig, { x: finalePhoneX, duration: 0.044, ease: "power3.out" }, 0.900)
      .to(finaleSeal, { opacity: 1, y: 0, scale: 1, duration: 0.036, ease: "back.out(1.4)" }, 0.935);

    if (!isNarrow) {
      tl.to(yamBrRig, { opacity: 1, duration: 0.010 }, 0.900)
        .to(yamBrRig, { scale: 0.52, duration: 0.044, ease: "power3.out" }, 0.900);
    }

    if (spotKey) {
      tl.to(spotKey, { xPercent: 0, yPercent: 0, opacity: 1, duration: 0.06 }, 0.900);
    }

    tl.set({}, {}, 1.0);
    return tl;
  }

  function prepareArchGroup(group) {
    if (archGroupsPrepared[group]) return;
    const selectors = {
      ma3arf: "#brShotHome img, #brShotQuiz img, #phShotHome img, #phShotQuiz img",
      yamWeb: "#yamShotHome img, #yamShotScrolled img, #yamShotCollection img, #yamShotW1 img, #yamShotW2 img, #yamCompareFrame img",
      yamMobile: "#yamPhHome img, #yamPhGrid img, #yamPhProduct img",
    };
    const sel = selectors[group];
    if (!sel) return;
    archGroupsPrepared[group] = true;
    document.querySelectorAll(sel).forEach((img) => {
      if (decodedArchImgs.has(img)) return;
      decodedArchImgs.add(img);
      if (img.loading === "lazy") img.loading = "eager";
      if (typeof img.decode === "function") img.decode().catch(() => {});
    });
  }

  function prepareArchByProgress(p) {
    if (p >= 0.04) prepareArchGroup("ma3arf");
    if (p >= 0.20) prepareArchGroup("yamWeb");
    if (p >= 0.42) prepareArchGroup("yamMobile");
  }

  function jumpToArchStage(idx) {
    const clamped = Math.max(0, Math.min(STAGE_META.length - 1, idx));
    prepareArchGroup("ma3arf");
    if (clamped >= 1) prepareArchGroup("yamWeb");
    if (clamped >= 2) prepareArchGroup("yamMobile");
    const targetP = STAGE_META[clamped].p;
    const runway = document.getElementById("archRunway");

    if (runway && !isReduced() && archTrigger) {
      const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
      const scrollSpan = Math.max(1, runway.offsetHeight - window.innerHeight);
      window.scrollTo({ top: runwayTop + scrollSpan * targetP, behavior: "smooth" });
      return;
    }

    if (archTl) {
      if (archTween) archTween.kill();
      if (isReduced() || !window.gsap) {
        archTl.progress(targetP);
        setArchStage(clamped, targetP);
      } else {
        archTween = window.gsap.to(archTl, { progress: targetP, duration: 0.65, ease: "power3.inOut" });
      }
      return;
    }

    setArchStage(clamped, targetP);
  }

  function bindArchTabs(signal) {
    const tabList = document.querySelector(".arch-tabs");
    const tabs = Array.from(document.querySelectorAll(".arch-tab"));
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => jumpToArchStage(Number(tab.dataset.stageBtn || 0)), { signal });
    });

    if (tabList && tabs.length) {
      tabList.addEventListener(
        "keydown",
        (e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          const idx = tabs.indexOf(document.activeElement);
          if (idx === -1) return;
          e.preventDefault();
          const next = (idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
          tabs[next].focus();
          jumpToArchStage(next);
        },
        { signal }
      );
    }

    const prevBtn = document.getElementById("archPrevBtn");
    const nextBtn = document.getElementById("archNextBtn");
    if (prevBtn) prevBtn.addEventListener("click", () => jumpToArchStage(activeStage - 1), { signal });
    if (nextBtn) nextBtn.addEventListener("click", () => jumpToArchStage(activeStage + 1), { signal });
  }

  // --------------------------------------------------------------------------
  // 5. GSAP + SCROLLTRIGGER FOUNDATION (HERO SCRUB + DOWNSTREAM REVEALS)
  // --------------------------------------------------------------------------
  function animateCounters() {
    document.querySelectorAll(".count-num").forEach((el) => {
      if (el.dataset.counted === "1") return;
      const target = Number(el.dataset.target || el.textContent);
      if (!Number.isFinite(target) || isReduced() || !hasGSAP()) {
        el.textContent = String(target);
        return;
      }
      const gsap = window.gsap;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.15,
        ease: "power3.out",
        scrollTrigger: { trigger: el.closest(".highlight-card") || el, start: "top 88%", once: true },
        onStart: () => {
          el.dataset.counted = "1";
        },
        onUpdate: () => {
          el.textContent = String(Math.round(obj.val));
        },
        onComplete: () => {
          el.textContent = String(target);
        },
      });
    });
  }

  function initGSAPMotion() {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    gsapCtx = gsap.context(() => {
      document.querySelectorAll(".draw-rule").forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, ease: "power3.out", scrollTrigger: { trigger: rule, start: "top 90%", once: true } }
        );
      });

      document.querySelectorAll(".reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 89%", once: true },
          }
        );
      });

      document.querySelectorAll(".stagger-group").forEach((group) => {
        const items = group.querySelectorAll(":scope > .stagger-item");
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: group, start: "top 87%", once: true },
          }
        );
      });

      animateCounters();
    });

    gsapMM = gsap.matchMedia();

    // Desktop (>= 960px): Continuous Scroll-Driven Hero Camera Depth & Eclipse Exit + #architecture pin
    gsapMM.add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
      const hero = document.getElementById("home");
      const heroCopy = document.getElementById("heroCopy");
      const portrait = document.getElementById("heroPortraitRig");
      const eclipse = document.getElementById("heroEclipse");
      const watermark = document.getElementById("heroWatermark");

      if (hero) {
        const heroExitTl = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
          },
        });

        if (portrait) {
          heroExitTl.to(portrait, { y: 54, scale: 1.07, opacity: 0.5, ease: "none" }, 0);
        }
        if (eclipse) {
          heroExitTl.to(eclipse, { rotation: 34, scale: 1.18, opacity: 0.25, ease: "none" }, 0);
        }
        if (watermark) {
          heroExitTl.to(watermark, { xPercent: -7, scale: 1.08, ease: "none" }, 0);
        }
        if (heroCopy) {
          heroExitTl.to(heroCopy, { y: -48, opacity: 0.35, ease: "none" }, 0);
        }
      }

      const aboutSection = document.getElementById("about");
      const aboutArc = document.querySelector(".about-eclipse-arc");
      if (aboutSection && aboutArc) {
        gsap.to(aboutArc, {
          rotation: 36,
          ease: "none",
          scrollTrigger: {
            trigger: aboutSection,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      }

      const runway = document.getElementById("archRunway");
      archTl = buildArchCinemaTimeline(gsap, false);
      if (runway && archTl) {
        const getRunwayProgress = () => {
          const rect = runway.getBoundingClientRect();
          const span = Math.max(1, runway.offsetHeight - window.innerHeight);
          return Math.max(0, Math.min(1, -rect.top / span));
        };
        // Single rendered playhead writer: tl.onUpdate drives HUD; ScrollTrigger only syncs on refresh
        const syncFromPlayhead = () => {
          if (archOrientationRestore) return;
          const p = Math.max(0, Math.min(1, archTl ? archTl.progress() : getRunwayProgress()));
          setArchStage(stageIndexFromProgress(p), p);
        };
        const initP = getRunwayProgress();
        archSyncLock = true;
        archTrigger = ScrollTrigger.create({
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
          invalidateOnRefresh: true,
          animation: archTl,
          onRefresh: syncFromPlayhead,
        });
        archTl.progress(initP);
        archSyncLock = false;
        setArchStage(stageIndexFromProgress(initP), initP);
      }

      return () => {
        if (archTween) { archTween.kill(); archTween = null; }
        if (archTrigger) { archTrigger.kill(); archTrigger = null; }
        if (archTl) { archTl.kill(); archTl = null; }
      };
    });

    // Mobile / Tablet (< 960px): Gentle scroll-depth on Hero + Interactive non-pinned Cinema Stage
    gsapMM.add("(max-width: 959px) and (prefers-reduced-motion: no-preference)", () => {
      const hero = document.getElementById("home");
      const eclipse = document.getElementById("heroEclipse");
      if (hero && eclipse) {
        gsap.to(eclipse, {
          rotation: 20,
          scale: 1.1,
          opacity: 0.4,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.5 },
        });
      }
      const runway = document.getElementById("archRunway");
      archTl = buildArchCinemaTimeline(gsap, true);
      if (runway && archTl) {
        const getRunwayProgress = () => {
          const rect = runway.getBoundingClientRect();
          const span = Math.max(1, runway.offsetHeight - window.innerHeight);
          return Math.max(0, Math.min(1, -rect.top / span));
        };
        const syncFromPlayhead = () => {
          if (archOrientationRestore) return;
          const p = Math.max(0, Math.min(1, archTl ? archTl.progress() : getRunwayProgress()));
          setArchStage(stageIndexFromProgress(p), p);
        };
        const initP = getRunwayProgress();
        archSyncLock = true;
        archTrigger = ScrollTrigger.create({
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.22,
          invalidateOnRefresh: true,
          animation: archTl,
          onRefresh: syncFromPlayhead,
        });
        archTl.progress(initP);
        archSyncLock = false;
        setArchStage(stageIndexFromProgress(initP), initP);
      }

      return () => {
        if (archTween) { archTween.kill(); archTween = null; }
        if (archTrigger) { archTrigger.kill(); archTrigger = null; }
        if (archTl) { archTl.kill(); archTl = null; }
      };
    });
  }

  function animateDynamicCards(container) {
    if (!container || isReduced() || !hasGSAP()) return;
    const cards = container.querySelectorAll(".project-card");
    if (!cards.length) return;
    window.gsap.fromTo(
      cards,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.48, stagger: { each: 0.05 }, ease: "power3.out", clearProps: "transform,opacity", overwrite: "auto" }
    );
  }

  // --------------------------------------------------------------------------
  // 6. NATIVE FALLBACK (if GSAP is offline or unavailable)
  // --------------------------------------------------------------------------
  function initNativeFallback() {
    document.documentElement.classList.add("native-motion");
    setArchStage(0, 0.08);
    const runway = document.getElementById("archRunway");
    if (runway) {
      nativeArchListener = () => {
        const rect = runway.getBoundingClientRect();
        const span = Math.max(1, runway.offsetHeight - window.innerHeight);
        const prog = Math.max(0, Math.min(1, -rect.top / span));
        setArchStage(stageIndexFromProgress(prog), prog);
      };
      window.addEventListener("scroll", nativeArchListener, { passive: true });
      nativeArchListener();
    }

    const targets = document.querySelectorAll(".reveal, .stagger-item, .draw-rule");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => revealObserver.observe(el));
  }

  // --------------------------------------------------------------------------
  // 7. SCROLL PROGRESS, ACCURATE SCROLLSPY & SLIDING GOLD NAV INDICATOR
  // --------------------------------------------------------------------------
  function updateNavIndicator() {
    const nav = document.getElementById("primaryNav");
    const indicator = document.getElementById("navIndicator");
    if (!nav || !indicator || window.innerWidth <= 960) return;

    const activeLink = nav.querySelector(".nav-link.active");
    if (!activeLink) {
      indicator.classList.remove("is-ready");
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    indicator.style.width = `${Math.max(24, linkRect.width - 18)}px`;
    indicator.style.transform = `translate3d(${linkRect.left - navRect.left + 9}px, 0, 0)`;
    indicator.classList.add("is-ready");
  }

  function initScrollTracking(signal) {
    const header = document.getElementById("header");
    const progressBar = document.getElementById("scrollProgress");
    const scrubberFill = document.getElementById("scrubberFill");
    const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
    const scrubberNodes = Array.from(document.querySelectorAll(".scrubber-node[data-chapter]"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    let currentId = "home";
    let ticking = false;

    const setActive = (id) => {
      if (id === currentId) return;
      currentId = id;
      const navId = id === "cyber-lab" ? "skills" : id;
      navLinks.forEach((link) => {
        const active = link.dataset.section === navId;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      scrubberNodes.forEach((node) => {
        const active = node.dataset.chapter === navId;
        node.classList.toggle("active", active);
        if (active) node.setAttribute("aria-current", "true");
        else node.removeAttribute("aria-current");
      });
      updateNavIndicator();
    };

    const compute = () => {
      ticking = false;
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = docHeight > 0 ? Math.max(0, Math.min(1, scrollY / docHeight)) : 0;

      if (progressBar) progressBar.style.transform = `scaleX(${scrollProgress.toFixed(4)})`;
      if (scrubberFill) scrubberFill.style.transform = `scaleY(${scrollProgress.toFixed(4)})`;
      if (header) header.classList.toggle("scrolled", scrollY > 28);

      // Track Process runway engagement and stable progress for jitter-free rotation recovery
      const archRunwayEl = document.getElementById("archRunway");
      if (archRunwayEl && !archOrientationRestore) {
        const ar = archRunwayEl.getBoundingClientRect();
        const engaged = ar.top <= 8 && ar.bottom >= window.innerHeight - 8;
        archLastEngaged = engaged;
        if (engaged) {
          const span = Math.max(1, archRunwayEl.offsetHeight - window.innerHeight);
          archLastStableProg = Math.max(0, Math.min(1, -ar.top / span));
        }
      }

      if (docHeight > 0 && scrollY >= docHeight - 24 && sections.length) {
        setActive(sections[sections.length - 1].id);
        return;
      }

      const refY = window.innerHeight * 0.36;
      let matched = sections[0]?.id || "home";
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= refY) matched = sections[i].id;
      }
      setActive(matched);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(compute);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true, signal });
    window.addEventListener(
      "resize",
      () => {
        onScroll();
        updateNavIndicator();
      },
      { passive: true, signal }
    );

    document.addEventListener(
      "click",
      (e) => {
        const anchor = e.target.closest('a[href^="#"]');
        if (!anchor || anchor.id === "backToTopLink") return;
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const headerH = header ? header.offsetHeight : 76;
        const top =
          href === "#home"
            ? 0
            : Math.max(0, target.getBoundingClientRect().top + window.scrollY - (href === "#architecture" && window.innerWidth >= 960 ? 0 : headerH + 6));
        window.scrollTo({ top, behavior: isReduced() ? "auto" : "smooth" });
      },
      { signal }
    );

    compute();
    window.requestAnimationFrame(updateNavIndicator);
  }

  // --------------------------------------------------------------------------
  // 8. MAGNETIC CTAs & SPOTLIGHT HOVER (DESKTOP FINE POINTER ONLY)
  // --------------------------------------------------------------------------
  function bindInteractiveSurfaces(root = document) {
    if (isReduced() || !finePointerQuery.matches) return;
    const signal = abortCtrl?.signal;

    root.querySelectorAll(".spotlight-card").forEach((card) => {
      if (boundPointerEls.has(card)) return;
      boundPointerEls.add(card);
      card.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType !== "mouse" || window.innerWidth < 1024) return;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
          card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
        },
        { passive: true, signal }
      );
    });

    root.querySelectorAll(".magnetic").forEach((btn) => {
      if (btn.dataset.magBound === "1") return;
      btn.dataset.magBound = "1";
      const strength = 6;

      btn.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType !== "mouse" || window.innerWidth < 1024) return;
          const rect = btn.getBoundingClientRect();
          const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2 * strength;
          const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2 * strength;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        },
        { passive: true, signal }
      );

      btn.addEventListener(
        "pointerleave",
        () => {
          btn.style.transform = "";
        },
        { passive: true, signal }
      );
    });
  }

  // --------------------------------------------------------------------------
  // 9. SPARSE WARM GOLD STUDIO DUST CANVAS (SUBTLE, FILM-GRADE, LOW CPU)
  // --------------------------------------------------------------------------
  function initGoldDustCanvas(signal) {
    const canvas = document.getElementById("bgCanvas");
    if (!canvas || isReduced()) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rgbBase = "214, 181, 109";
    let alphaScale = 1;

    const updatePalette = () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      rgbBase = isLight ? "138, 100, 27" : "214, 181, 109";
      alphaScale = isLight ? 0.5 : 1;
    };
    updatePalette();
    window.addEventListener("mk:themechange", updatePalette, { signal });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let resizeTimer;
    window.addEventListener(
      "resize",
      () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resize, 180);
      },
      { passive: true, signal }
    );

    const count = window.innerWidth < 768 ? 10 : 24;
    const motes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.45 + 0.45,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -(Math.random() * 0.18 + 0.05),
      phase: Math.random() * Math.PI * 2,
      baseAlpha: Math.random() * 0.36 + 0.1,
    }));

    dustRunning = true;
    const frame = (time) => {
      if (!dustRunning) return;
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx;
        m.y += m.vy;

        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        const twinkle = 0.65 + 0.35 * Math.sin(t * 0.9 + m.phase);
        const alpha = m.baseAlpha * twinkle * alphaScale;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgbBase}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      rafDustId = window.requestAnimationFrame(frame);
    };

    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.hidden) {
          dustRunning = false;
          if (rafDustId) window.cancelAnimationFrame(rafDustId);
        } else if (!dustRunning) {
          dustRunning = true;
          rafDustId = window.requestAnimationFrame(frame);
        }
      },
      { signal }
    );

    rafDustId = window.requestAnimationFrame(frame);
  }

  // --------------------------------------------------------------------------
  // 10. PUBLIC API
  // --------------------------------------------------------------------------
  function cleanup() {
    if (abortCtrl) abortCtrl.abort();
    abortCtrl = null;
    if (archTween) archTween.kill();
    archTween = null;
    if (archTl) archTl.kill();
    archTl = null;
    if (gsapMM) gsapMM.revert();
    gsapMM = null;
    if (gsapCtx) gsapCtx.revert();
    gsapCtx = null;
    archTrigger = null;
    if (heroObserver) heroObserver.disconnect();
    heroObserver = null;
    if (nativeArchListener) { window.removeEventListener("scroll", nativeArchListener); nativeArchListener = null; }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = null;
    if (archDecodeObserver) archDecodeObserver.disconnect();
    archDecodeObserver = null;
    dustRunning = false;
    if (rafDustId) window.cancelAnimationFrame(rafDustId);
    if (rafHeroParallaxId) window.cancelAnimationFrame(rafHeroParallaxId);
    rafDustId = null;
    rafHeroParallaxId = null;
    if (archRefreshTimer) { window.clearTimeout(archRefreshTimer); archRefreshTimer = null; }
    if (archOrientTimer) { window.clearTimeout(archOrientTimer); archOrientTimer = null; }
    archOrientationRestore = false;
    archHud = null;
    archLastKey = { ratio: -1, stage: -1, timecode: "", pct: "", yamUrl: "", yamHud: "", cueOp: -1 };
    boundPointerEls = new WeakSet();
    isInitialized = false;
  }

  function refresh(options = {}) {
    if (options.container) {
      bindInteractiveSurfaces(options.container);
      animateDynamicCards(options.container);
    } else {
      bindInteractiveSurfaces(document);
    }
    updateNavIndicator();
    if (hasGSAP() && !isReduced()) {
      window.requestAnimationFrame(() => window.ScrollTrigger.refresh());
    }
  }

  function init(options = {}) {
    const skipIntro = Boolean(options.skipIntro);
    window.__mkMotionReady = true;
    const hadArchFallback = document.documentElement.classList.contains("arch-fallback");
    document.documentElement.classList.remove("arch-fallback");
    if (isInitialized) cleanup();
    isInitialized = true;
    archLastOrientation = (window.innerWidth || 1) >= (window.innerHeight || 1) ? "land" : "port";
    abortCtrl = new AbortController();
    const { signal } = abortCtrl;

    bindArchTabs(signal);
    initScrollTracking(signal);

    // Clear stale native-motion class when rebuilding under GSAP
    document.documentElement.classList.remove("native-motion");

    if (isReduced()) {
      if (hasGSAP()) {
        archTl = buildArchCinemaTimeline(window.gsap, window.innerWidth < 960);
        if (archTl) archTl.progress(STAGE_META[0].p);
      }
      setArchStage(0, STAGE_META[0].p);
    } else if (hasGSAP()) {
      initGSAPMotion();
    } else {
      initNativeFallback();
    }

    bindInteractiveSurfaces(document);
    initHeroPointerParallax(signal);
    initGoldDustCanvas(signal);

    // Staged Process image preparation: zero cold-start downloads during initial Hero load!
    const archSection = document.getElementById("architecture");
    const archRunway = document.getElementById("archRunway");
    if (archSection && "IntersectionObserver" in window) {
      archDecodeObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((en) => en.isIntersecting)) {
            prepareArchGroup("ma3arf");
            archDecodeObserver?.disconnect();
            archDecodeObserver = null;
          }
        },
        { rootMargin: "25% 0px" }
      );
      archDecodeObserver.observe(archSection);
    }
    if (window.location.hash === "#architecture" && archRunway) {
      prepareArchGroup("ma3arf");
    }

    // Bind live prefers-reduced-motion switch once across lifecycles (fixes reduced -> normal freeze!)
    if (!reducedListenerBound && reducedMotionQuery) {
      reducedListenerBound = true;
      const onMotionToggle = () => {
        const savedY = window.scrollY;
        cleanup();
        init({ skipIntro: true });
        if (hasGSAP() && !isReduced()) {
          window.ScrollTrigger.refresh();
          window.requestAnimationFrame(() => {
            if (archRunway && archTl) {
              const rect = archRunway.getBoundingClientRect();
              const span = Math.max(1, archRunway.offsetHeight - window.innerHeight);
              const prog = Math.max(0, Math.min(1, -rect.top / span));
              archSyncLock = true;
              archTl.progress(prog);
              archSyncLock = false;
              setArchStage(stageIndexFromProgress(prog), prog);
            }
            if (Math.abs(window.scrollY - savedY) > 2) window.scrollTo({ top: savedY, behavior: "auto" });
          });
        }
      };
      if (typeof reducedMotionQuery.addEventListener === "function") {
        reducedMotionQuery.addEventListener("change", onMotionToggle);
      } else if (typeof reducedMotionQuery.addListener === "function") {
        reducedMotionQuery.addListener(onMotionToggle);
      }
    }

    window.addEventListener("mk:projectsrendered", (e) => refresh({ container: e.detail?.container }), { signal });
    window.addEventListener(
      "mk:layoutchange",
      () => {
        if (hasGSAP() && !isReduced()) {
          if (archRefreshTimer) window.clearTimeout(archRefreshTimer);
          archRefreshTimer = window.setTimeout(() => {
            archRefreshTimer = null;
            window.ScrollTrigger.refresh();
          }, 180);
        }
      },
      { signal }
    );
    const restoreArchForOrientation = () => {
      const curOrient = (window.innerWidth || 1) >= (window.innerHeight || 1) ? "land" : "port";
      if (curOrient === archLastOrientation) return;
      archLastOrientation = curOrient;
      if (!hasGSAP() || isReduced()) return;

      const runway = document.getElementById("archRunway");
      const shouldRestore = archLastEngaged && archLastStableProg !== null && runway;
      const restoreP = shouldRestore ? archLastStableProg : null;

      if (shouldRestore) {
        archOrientationRestore = true;
        archSyncLock = true;
        if (archTween) { archTween.kill(); archTween = null; }
        const applyTarget = () => {
          const span = Math.max(1, runway.offsetHeight - window.innerHeight);
          const topY = Math.max(0, Math.round(runway.getBoundingClientRect().top + window.scrollY + span * restoreP));
          window.scrollTo({ top: topY, behavior: "auto" });
          if (archTl) archTl.progress(restoreP);
          setArchStage(stageIndexFromProgress(restoreP), restoreP);
        };
        applyTarget();
        window.ScrollTrigger.refresh();
        applyTarget();
        if (archOrientTimer) window.clearTimeout(archOrientTimer);
        archOrientTimer = window.setTimeout(() => {
          archOrientTimer = null;
          applyTarget();
          archLastEngaged = true;
          archLastStableProg = restoreP;
          archSyncLock = false;
          archOrientationRestore = false;
        }, 160);
      } else {
        if (archRefreshTimer) window.clearTimeout(archRefreshTimer);
        archRefreshTimer = window.setTimeout(() => {
          archRefreshTimer = null;
          window.ScrollTrigger.refresh();
        }, 180);
      }
    };

    window.addEventListener("resize", restoreArchForOrientation, { passive: true, signal });
    window.addEventListener("orientationchange", restoreArchForOrientation, { passive: true, signal });

    if (hadArchFallback && hasGSAP() && !isReduced()) {
      window.requestAnimationFrame(() => window.ScrollTrigger.refresh());
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        updateNavIndicator();
        if (hasGSAP() && !isReduced()) window.ScrollTrigger.refresh();
      });
    }

    if (skipIntro) {
      const intro = document.getElementById("apertureIntro");
      if (intro) intro.classList.add("is-done");
      // Make hero immediately legible without replaying entrance animation
      if (window.gsap) {
        window.gsap.set(".hero-title .line-inner, .hero-reveal, #heroPortraitRig, #heroEclipse, #heroWatermark", { clearProps: "opacity,transform" });
      }
    } else {
      runApertureIntro((fromAperture) => playHeroEntrance(fromAperture));
    }
  }

  window.MKMotion = { init, refresh, cleanup, setArchStage };
})();
