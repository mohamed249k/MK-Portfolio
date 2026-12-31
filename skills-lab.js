/**
 * Mohamed Karam | MK Dev Portfolio — v5.4
 * Deterministic, bidirectional, zero-dependency choreography for:
 *  1) #skills     — 3-plane portrait tablet assembly fading grid+labels away -> ONE bilingual lesson ("Responsive layouts" / "تخطيطات متجاوبة")
 *  2) #cyber-lab  — Unchanged inline laptop -> Router -> Server + NEW bounded sticky Attacker privacy scene (~300vh travel, observerFrame())
 *  3) #projects   — Dynamic N-chapter atomic showcase (7 featured: 01..06 preserved + 07 Digital Footprint Leak Simulator)
 */
(function () {
  "use strict";

  const DISCIPLINES = [
    {
      id: "web",
      code: "01",
      title: "Web Development",
      skills: [
        { id: "html5", label: "HTML5 (Semantic Markup)", icon: "fab fa-html5", projectId: "kemet-digital", note: "Structures landmarks, hero narrative, and navigation across the ancient Egypt explorer." },
        { id: "css3", label: "CSS3 (Flexbox & CSS Grid)", icon: "fab fa-css3-alt", projectId: "shaban-fish-project", note: "Builds responsive menu cards, seafood gallery layout, and clean multi-device alignment." },
        { id: "js-es6", label: "JavaScript (ES6+ & DOM APIs)", icon: "fab fa-js", projectId: "mk-caf-app", note: "Drives live menu search, cart totals, wishlist toggles, and checkout validation." },
        { id: "responsive-web", label: "Responsive Web Design", icon: "fas fa-mobile", projectId: "shaban-fish-project", note: "Fluid typography and media scaling across mobile, tablet, and desktop viewports." },
        { id: "react", label: "React (Component Architecture)", icon: "fab fa-react", projectId: null, note: "Documented front-end foundation focused on reusable UI components and clean state boundaries." },
        { id: "localstorage", label: "LocalStorage & Client State", icon: "fas fa-database", projectId: "smart-file-manager", note: "Persists folder hierarchy, virtual files, tags, and workspace settings in the browser." },
        { id: "perf-a11y", label: "Performance & Web Accessibility", icon: "fas fa-bolt", projectId: "tadabbur", note: "Prioritizes legible Arabic RTL typography, keyboard access, and lightweight offline reading." },
        { id: "fetch-api", label: "Fetch & REST API Integration", icon: "fas fa-network-wired", projectId: "recipe-finder-app", note: "Retrieves, formats, and displays structured recipe data in a responsive interface." },
      ],
    },
    {
      id: "mobile",
      code: "02",
      title: "Mobile App Development",
      skills: [
        { id: "flutter", label: "Flutter Framework", icon: "fas fa-cubes", projectId: "yam-seafood-mobile", previewNote: "Web storefront preview", note: "Cross-platform Flutter storefront architecture (Android APK & responsive web) for YAM Seafood." },
        { id: "dart", label: "Dart Programming Language", icon: "fas fa-terminal", projectId: "yam-seafood-mobile", previewNote: "Web storefront preview", note: "Screen models, async catalog calls, and UI widgets documented for YAM Seafood Mobile." },
        { id: "mobile-ui", label: "Cross-Platform Mobile UI", icon: "fas fa-layer-group", projectId: "yam-seafood-mobile", previewNote: "Web storefront preview", note: "Adapts product browsing, categories, and cart controls to thumb-friendly layouts." },
        { id: "android-apk", label: "Android APK Build & Testing", icon: "fas fa-box-open", projectId: "yam-seafood-mobile", previewNote: "Web storefront preview", note: "Standalone Android release APK build (53.5 MB) paired with the live web storefront." },
        { id: "provider", label: "Provider State Management", icon: "fas fa-diagram-project", projectId: "yam-seafood-mobile", previewNote: "Web storefront preview", note: "MultiProvider state architecture managing cart and locale updates across screens." },
        { id: "local-caching", label: "Shared Preferences & Local Caching", icon: "fas fa-hard-drive", projectId: "ma3arf", note: "Stores quiz preferences, progress, and daily facts offline inside Ma3arf." },
        { id: "localization", label: "Multi-Language Localization (AR/EN)", icon: "fas fa-language", projectId: "yam-seafood-mobile", previewNote: "Web storefront preview", note: "Bilingual English and Arabic (RTL) localization documented in YAM Seafood Mobile." },
        { id: "mobile-nav", label: "Mobile App Navigation & Routing", icon: "fas fa-route", projectId: "ma3arf", note: "Connects daily facts, quiet learning mode, and quiz customization on web and Android." },
      ],
    },
    {
      id: "foundations",
      code: "03",
      title: "Technical Foundations",
      labLink: true,
      skills: [
        { id: "c-cpp", label: "C & C++ Fundamentals", icon: "fas fa-code", projectId: null, note: "Systems programming coursework covering memory logic, control flow, and structured problem solving." },
        { id: "python", label: "Python", icon: "fab fa-python", projectId: null, note: "General-purpose scripting, quick data checks, and algorithmic practice." },
        { id: "php", label: "PHP & Backend Basics", icon: "fab fa-php", projectId: null, note: "Server-side fundamentals and HTTP request/response handling studied with relational databases." },
        { id: "mysql", label: "MySQL & Relational DB Design", icon: "fas fa-database", projectId: "visual-database-designer", note: "Interactive schema workspace modeling relational tables, keys, and 1:N links." },
        { id: "linux", label: "Linux Essentials & Red Hat SysAdmin", icon: "fab fa-linux", projectId: null, note: "ITI Mahara-Tech certification covering users, permissions, shell, systemd, and storage." },
        { id: "ccna", label: "CCNA Networking Concepts", icon: "fas fa-network-wired", projectId: "man-in-the-middle-attack", isSecurity: true, note: "Explores packet interception risks and HTTPS defense in a local simulation." },
        { id: "security", label: "Ethical Hacking & Security Basics", icon: "fas fa-shield-halved", projectId: "full-attack-chain-simulator", isSecurity: true, note: "Breaks down attack-chain stages and defensive checkpoints locally." },
        { id: "dsa", label: "Data Structures & Algorithms", icon: "fas fa-sitemap", projectId: null, note: "Core foundations supporting clean state modeling, searching, and sorting." },
      ],
    },
    {
      id: "ai",
      code: "04",
      title: "AI-Assisted Workflows",
      skills: [
        { id: "chatgpt", label: "ChatGPT (Code Debugging & Synthesis)", icon: "fas fa-robot", projectId: null, note: "Code review discussions, edge-case debugging, and documentation drafting." },
        { id: "gemini", label: "Google Gemini (Research & Modeling)", icon: "fas fa-brain", projectId: null, note: "Technical research, requirement synthesis, and architectural exploration." },
        { id: "antigravity", label: "Google Antigravity (Agentic Coding)", icon: "fas fa-rocket", projectId: null, note: "Iterative prototyping, codebase auditing, and structured verification." },
        { id: "cursor", label: "Cursor (AI-Driven Refactoring)", icon: "fas fa-code-branch", projectId: null, note: "Targeted refactoring, multi-file edits, and rapid UI iteration." },
        { id: "windsurf", label: "Windsurf (Cascade Architecture)", icon: "fas fa-wind", projectId: null, note: "Context-aware feature planning and structured code changes." },
        { id: "deepseek", label: "DeepSeek (Algorithmic Logic)", icon: "fas fa-microchip", projectId: null, note: "Reasoning aid for algorithmic checks and implementation comparisons." },
      ],
    },
    {
      id: "tooling",
      code: "05",
      title: "Workflow & Tooling",
      skills: [
        { id: "vscode", label: "Visual Studio Code", icon: "fas fa-code", projectId: null, note: "Primary editor for HTML, CSS, JavaScript, and Dart/Flutter workflows." },
        { id: "git", label: "Git Version Control", icon: "fab fa-git-alt", projectId: null, note: "Tracks incremental checkpoints, branches, and rollbacks." },
        { id: "github", label: "GitHub & GitHub Pages", icon: "fab fa-github", projectId: "ma3arf", note: "Hosts static web deployments including the public Ma3arf web app." },
        { id: "devtools", label: "Chrome & Edge DevTools", icon: "fab fa-chrome", projectId: null, note: "DOM layout, responsive breakpoints, network checks, and accessibility diagnostics." },
        { id: "figma", label: "Figma (UI Prototyping)", icon: "fab fa-figma", projectId: null, note: "Layout planning, spacing hierarchy, and interface prototyping." },
        { id: "netbeans", label: "NetBeans & Java GUI", icon: "fas fa-desktop", projectId: null, note: "Academic desktop IDE experience building structured Java GUI tools." },
        { id: "shells", label: "PowerShell & Bash Shell", icon: "fas fa-terminal", projectId: null, note: "Command-line scripting for local servers, validation, Git, and Linux labs." },
      ],
    },
  ];

  const NETWORK_NODES = {
    device: {
      title: "Client Laptop",
      meta: "Sample endpoint · 192.0.2.10 (RFC 5737) — left in the diagram above",
      concept: "Keep the OS and browser patched, use unique credentials with MFA, and limit untrusted extensions before data leaves your device.",
    },
    router: {
      title: "Edge Router / Gateway",
      meta: "Conceptual boundary · 198.51.100.1 (RFC 5737) — center in the diagram above",
      concept: "Segmentation and policy checks filter unexpected inbound traffic, separate admin paths from public routes, and enforce TLS.",
    },
    service: {
      title: "Application Service",
      meta: "Example service · shop.example.org (RFC 2606) — right in the diagram above",
      concept: "Services validate inputs server-side, apply least-privilege database access, avoid leaking verbose errors, and retain clear logs.",
    },
  };

  const URL_EXAMPLES = [
    {
      id: "url-a",
      scheme: "https://",
      prefix: "",
      hostname: "shop.example.org",
      suffix: "/orders",
      checks: [
        "Read the hostname immediately before /orders: shop.example.org.",
        "The base registered domain is example.org, and shop is its subdomain.",
        "Confirm the path /orders matches the page you intentionally opened.",
      ],
    },
    {
      id: "url-b",
      scheme: "https://",
      prefix: "login.example.com.account-check.",
      hostname: "example.net",
      suffix: "/verify",
      checks: [
        "login.example.com sits inside a subdomain prefix — the actual registered domain is example.net.",
        "Always read right-to-left starting immediately before /verify.",
        "Avoid entering credentials when a familiar name appears before a different domain.",
      ],
    },
    {
      id: "url-c",
      scheme: "https://",
      prefix: "support.billing.",
      hostname: "example.com",
      suffix: "/status",
      checks: [
        "Nested subdomains (support.billing) still belong to the rightmost registered domain: example.com.",
        "Check the exact spelling of example.com before trusting the page.",
        "Open billing notices from a saved bookmark rather than an inbound message.",
      ],
    },
  ];

  // Dynamic N-chapter frame selector (clamps progress === 1 cleanly to final chapter at local 1)
  function projectFrame(progress, count) {
    const n = Math.max(1, Number(count) || 1);
    const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
    const position = p * n;
    const index = Math.min(n - 1, Math.floor(position));
    return { index, local: Math.max(0, Math.min(1, position - index)), progress: p };
  }

  // Exact v5.2 pure observer helper (zero timers, zero accumulated state)
  function observerFrame(value) {
    const p = Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
    const sealed = p >= 0.48;
    const start = sealed ? 0.56 : 0.08;
    const end = sealed ? 0.76 : 0.28;
    const midpoint = sealed ? 0.66 : 0.18;
    const inFlight = p >= start && p < end;
    const seen = p >= midpoint;
    const delivered = p >= end;
    const message = "Meet at 6";
    return {
      mode: sealed ? "Encrypted" : "Plain text",
      phase: delivered ? "hold" : inFlight ? "send" : sealed ? "seal" : "intro",
      packet: inFlight ? (p - start) / (end - start) : null,
      sealProgress: sealed ? Math.min(1, (p - 0.48) / (0.56 - 0.48)) : 0,
      attacker: seen ? (sealed ? "Content hidden" : message) : "",
      lock: sealed && seen,
      receiver: delivered ? message : "",
      compare: sealed && delivered,
    };
  }

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const seg = (v, a, b) => clamp01((v - a) / Math.max(0.0001, b - a));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const isReduced = () => Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const getApi = () => window.MKPortfolio || null;

  // Walk offsetParent chain to measure an element's center in a transformed ancestor's local 2D space.
  function measureCenterIn(el, ancestor) {
    if (!el || !ancestor) return null;
    let x = el.offsetWidth / 2;
    let y = el.offsetHeight / 2;
    let cur = el;
    let guard = 0;
    while (cur && cur !== ancestor && guard++ < 16) {
      x += cur.offsetLeft;
      y += cur.offsetTop;
      cur = cur.offsetParent;
    }
    if (cur !== ancestor) {
      const er = el.getBoundingClientRect();
      const ar = ancestor.getBoundingClientRect();
      return { x: er.left - ar.left + er.width / 2, y: er.top - ar.top + er.height / 2 };
    }
    return { x, y };
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function drivePointer(pointerEl, ringEl, t, waypoints, taps) {
    if (!pointerEl || !ringEl) return;
    const lastWp = waypoints[waypoints.length - 1];
    if (t < waypoints[0].t || t > lastWp.t + 0.04) {
      pointerEl.style.opacity = "0";
      ringEl.style.opacity = "0";
      return;
    }
    // Clamp to final waypoint during the exit fade so pointer never teleports back to waypoints[0]
    let cur = t >= lastWp.t ? lastWp : waypoints[0];
    for (let i = 0; i < waypoints.length - 1; i++) {
      const a = waypoints[i];
      const b = waypoints[i + 1];
      if (t >= a.t && t <= b.t) {
        const k = easeInOut(seg(t, a.t, b.t));
        cur = { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) };
        break;
      }
    }
    pointerEl.style.left = `${cur.x.toFixed(2)}%`;
    pointerEl.style.top = `${cur.y.toFixed(2)}%`;
    pointerEl.style.opacity = (t > lastWp.t ? lerp(1, 0, seg(t, lastWp.t, lastWp.t + 0.04)) : 0.96).toFixed(3);

    let ringOp = 0;
    let ringSc = 0.55;
    let rx = cur.x;
    let ry = cur.y;
    for (const tap of taps) {
      if (t >= tap.a && t <= tap.b) {
        const k = seg(t, tap.a, tap.b);
        ringOp = Math.sin(k * Math.PI);
        ringSc = lerp(0.55, 1.35, easeOut(k));
        rx = tap.x;
        ry = tap.y;
        break;
      }
    }
    ringEl.style.left = `${rx.toFixed(2)}%`;
    ringEl.style.top = `${ry.toFixed(2)}%`;
    ringEl.style.opacity = ringOp.toFixed(3);
    ringEl.style.transform = `translate(-50%, -50%) scale(${ringSc.toFixed(3)})`;
  }

  function samplePath(pts, frac) {
    const lens = [];
    let total = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      lens.push(d);
      total += d;
    }
    let rem = clamp01(frac) * total;
    for (let i = 0; i < lens.length; i++) {
      if (rem <= lens[i] || i === lens.length - 1) {
        const k = lens[i] > 0 ? rem / lens[i] : 0;
        return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)];
      }
      rem -= lens[i];
    }
    return pts[pts.length - 1];
  }

  // --------------------------------------------------------------------------
  // 1. SKILLS — 3-PLANE PORTRAIT TABLET ASSEMBLY -> ONE BILINGUAL LESSON
  // --------------------------------------------------------------------------
  function initSkillsAssembly() {
    const runway = document.getElementById("skillsAssemblyRunway");
    const rig = document.getElementById("skillsPhoneRig");
    if (!runway || !rig) return;

    const pChassis = document.getElementById("spChassis");
    const pGrid = document.getElementById("spPlaneGrid");
    const pMid = document.getElementById("spPlaneMid");
    const pFront = document.getElementById("spPlaneFront");
    const planeTags = Array.from(rig.querySelectorAll(".sp-plane-tag"));
    const dirToggle = document.getElementById("spDirToggle");
    const titleText = document.getElementById("spHeaderTitle");
    const lessonTitle = document.getElementById("spLessonTitle");
    const lessonSub = document.getElementById("spLessonSub");
    const rowTitle = document.getElementById("spRowTitle");
    const rowSub = document.getElementById("spRowSub");
    const rowBadge = document.getElementById("spRowBadge");
    const flyingPin = document.getElementById("spFlyingBookmark");
    const savedTab = document.getElementById("spNavSaved");
    const savedIconWrap = savedTab ? savedTab.querySelector(".sp-nav-ico-wrap") : null;
    const savedCount = document.getElementById("spSavedCount");
    const homeLabel = document.getElementById("spNavHomeLabel");
    const savedLabel = document.getElementById("spNavSavedLabel");
    const libLabel = document.getElementById("spNavLibLabel");
    const stageTags = Array.from(document.querySelectorAll(".skills-beat-tag[data-sbeat]"));
    const skillChips = Array.from(document.querySelectorAll(".skills-live-chip[data-sbeat]"));

    let lastRtl = null;
    let lastSaved = null;
    let lastBeat = null;
    let lastKey = "";
    let cachedEpoch = -1;
    let anchorCache = null;

    function readAnchors() {
      if (!pFront || !rowBadge || !savedIconWrap || !flyingPin) return null;
      const start = measureCenterIn(rowBadge, pFront);
      const end = measureCenterIn(savedIconWrap, pFront);
      const halfW = (flyingPin.offsetWidth || 30) / 2;
      const halfH = (flyingPin.offsetHeight || 30) / 2;
      if (!start || !end) return null;
      return { start, end, halfW, halfH };
    }

    function apply(rawP, epoch = 0) {
      const reduced = isReduced();
      const p = reduced ? 1 : clamp01(rawP);
      const pKey = Math.round(p * 10000);
      const stateKey = `${reduced ? 1 : 0}|${pKey}|${epoch}`;
      if (stateKey === lastKey) return;
      lastKey = stateKey;

      const epochChanged = epoch !== cachedEpoch;
      if (epochChanged) {
        cachedEpoch = epoch;
        anchorCache = null;
      }

      // Phase 1 (0.00 -> 0.44): 3 separated layers converge; grid & plane labels fade completely away when assembled!
      const assemble = easeOut(seg(p, 0.0, 0.44));
      const shortPhone = window.innerWidth <= 640 || window.innerHeight <= 560;
      const rotY = lerp(shortPhone ? -16 : -28, 0, assemble);
      const rotX = lerp(shortPhone ? 8 : 12, 0, assemble);
      const gap = lerp(shortPhone ? 36 : 82, 0, assemble);
      const fitScale = lerp(shortPhone ? 0.88 : 0.9, 1, assemble);

      rig.style.transform = reduced
        ? "none"
        : `perspective(1200px) scale(${fitScale.toFixed(3)}) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
      if (pGrid) {
        pGrid.style.transform = reduced ? "none" : `translate3d(${(-gap * 0.48).toFixed(1)}px, 0, ${(-gap).toFixed(1)}px)`;
        pGrid.style.opacity = reduced ? "0" : lerp(1, 0, easeInOut(seg(p, 0.30, 0.46))).toFixed(3);
      }
      if (pMid) pMid.style.transform = reduced ? "none" : "translate3d(0, 0, 0px)";
      if (pFront) pFront.style.transform = reduced ? "none" : `translate3d(${(gap * 0.48).toFixed(1)}px, 0, ${gap.toFixed(1)}px)`;
      if (pChassis) pChassis.style.opacity = reduced ? "1" : lerp(0.18, 1, easeInOut(seg(p, 0.24, 0.46))).toFixed(3);

      const tagOp = reduced ? "0" : lerp(1, 0, seg(p, 0.24, 0.40)).toFixed(3);
      planeTags.forEach((tag) => {
        if (tag.style.opacity !== tagOp) tag.style.opacity = tagOp;
      });

      // Phase 2 (0.44 -> 0.66): True dir="ltr" -> dir="rtl" mirroring (zero glyph flipping!)
      const isRtl = p >= 0.5;
      rig.style.setProperty("--rtl-t", easeInOut(seg(p, 0.44, 0.64)).toFixed(3));
      const rtlChanged = isRtl !== lastRtl;
      if (rtlChanged) {
        lastRtl = isRtl;
        anchorCache = null;
        rig.classList.toggle("is-rtl", isRtl);
        if (pFront) pFront.setAttribute("dir", isRtl ? "rtl" : "ltr");
        if (dirToggle) dirToggle.textContent = isRtl ? "AR · RTL" : "EN · LTR";
        if (titleText) titleText.textContent = isRtl ? "مساحة التعلّم" : "Study Space";
        if (lessonTitle) lessonTitle.textContent = isRtl ? "تخطيطات متجاوبة" : "Responsive layouts";
        if (lessonSub) lessonSub.textContent = isRtl ? "من الكمبيوتر للموبايل" : "Desktop to mobile";
        if (rowTitle) rowTitle.textContent = isRtl ? "الدرس ١" : "Lesson 1";
        if (rowSub) rowSub.textContent = isRtl ? "احفظ للمراجعة" : "Save to review";
        if (homeLabel) homeLabel.textContent = isRtl ? "الرئيسية" : "Home";
        if (libLabel) libLabel.textContent = isRtl ? "المكتبة" : "Library";
        if (savedLabel) savedLabel.textContent = isRtl ? "المحفوظات" : "Saved";
      }

      // Phase 3 (0.65 -> 0.87): Bookmark travels along measured anchor path from #spRowBadge -> #spNavSaved .sp-nav-ico-wrap
      const flyT = easeInOut(seg(p, 0.65, 0.87));
      const isSaved = p >= 0.87;
      const savedChanged = isSaved !== lastSaved;
      if (savedChanged || rtlChanged) {
        if (rowBadge) {
          rowBadge.classList.toggle("is-saved", isSaved);
          const nextText = isSaved ? (isRtl ? "تم الحفظ" : "Saved") : (isRtl ? "حفظ" : "Save");
          if (rowBadge.textContent !== nextText) rowBadge.textContent = nextText;
        }
      }
      if (savedChanged) {
        lastSaved = isSaved;
        anchorCache = null;
        savedTab?.classList.toggle("is-saved", isSaved);
        if (savedCount) savedCount.textContent = isSaved ? "1" : "0";
      }

      if (flyingPin) {
        const activeFly = !reduced && p >= 0.65 && !isSaved;
        if (activeFly) {
          if (!anchorCache) anchorCache = readAnchors();
          if (anchorCache) {
            const { start, end, halfW, halfH } = anchorCache;
            const arcLift = Math.sin(flyT * Math.PI) * 18;
            const cx = lerp(start.x, end.x, flyT);
            const cy = lerp(start.y, end.y, flyT) - arcLift;
            const sc = lerp(1, 0.72, flyT);
            flyingPin.style.transform = `translate3d(${(cx - halfW).toFixed(2)}px, ${(cy - halfH).toFixed(2)}px, 0px) scale(${sc.toFixed(3)})`;
          }
          if (flyingPin.style.opacity !== "1") flyingPin.style.opacity = "1";
        } else if (flyingPin.style.opacity !== "0") {
          flyingPin.style.opacity = "0";
        }
      }

      const activeBeat = p < 0.44 ? 0 : p < 0.68 ? 1 : 2;
      if (activeBeat !== lastBeat) {
        lastBeat = activeBeat;
        stageTags.forEach((el) => el.classList.toggle("is-active", Number(el.dataset.sbeat) === activeBeat));
        skillChips.forEach((el) => el.classList.toggle("is-active", Number(el.dataset.sbeat) === activeBeat));
      }
    }

    function update(epoch = 0) {
      const r = runway.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const travel = Math.max(1, r.height - vh);
      apply((-r.top + vh * 0.08) / travel, epoch);
    }

    return {
      update,
      applyResolved: (epoch = 0) => apply(1, epoch),
      invalidate: () => { lastKey = ""; anchorCache = null; cachedEpoch = -1; },
      measureFlyingAnchors: () => readAnchors(),
    };
  }

  // --------------------------------------------------------------------------
  // 1B. SKILLS EXPLORER (5 disciplines, 37 entries — untouched)
  // --------------------------------------------------------------------------
  function initSkillsExplorer() {
    const toggleBtn = document.getElementById("toggleSkillsExplorer");
    const panel = document.getElementById("skillsExplorerDrawer");
    const app = document.getElementById("skillsExplorerApp");
    if (!app) return;

    const discBar = document.getElementById("explorerDiscTabs");
    const skillList = document.getElementById("explorerSkillList");
    const detail = document.getElementById("explorerDetail");
    const countMeta = document.getElementById("explorerTotalMeta");

    const total = DISCIPLINES.reduce((acc, d) => acc + d.skills.length, 0);
    if (countMeta) countMeta.textContent = `${DISCIPLINES.length} disciplines · ${total} documented skills`;
    if (toggleBtn) {
      const cnt = toggleBtn.querySelector(".toggle-count");
      if (cnt) cnt.textContent = `${DISCIPLINES.length} disciplines · ${total} entries`;
    }

    toggleBtn?.addEventListener("click", () => {
      const open = Boolean(panel?.hidden);
      if (panel) panel.hidden = !open;
      toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
      const label = toggleBtn.querySelector(".toggle-label");
      const chev = toggleBtn.querySelector(".toggle-chevron");
      if (label) label.textContent = open ? "Hide all skills" : "Explore all skills";
      if (chev) chev.className = open ? "fas fa-chevron-up toggle-chevron" : "fas fa-chevron-down toggle-chevron";
      window.dispatchEvent(new CustomEvent("mk:layoutchange"));
    });

    let activeDiscId = "mobile";
    let activeSkillId = "flutter";
    const getDisc = (id) => DISCIPLINES.find((d) => d.id === id) || DISCIPLINES[0];

    function renderDetail(disc, skill) {
      if (!detail) return;
      const api = getApi();
      const project = skill.projectId && api ? api.getProjectById(skill.projectId) : null;
      if (project) {
        const isYam = project.id === "yam-seafood-mobile";
        const src = isYam ? "imag/arch-showcase/yam-mobile-product.png" : project.image;
        const webp = isYam
          ? "imag/optimized/arch-showcase__yam-mobile-product.webp"
          : api?.getOptimizedImage ? api.getOptimizedImage(project.image) : "";
        const liveLabel = isYam ? "Live Storefront (Web)" : project.playStoreUrl ? "Explore Web App" : "Live Demo";
        detail.classList.remove("is-text-only");
        detail.innerHTML = `
          <div class="exp-detail-media${isYam ? " is-portrait" : ""}">
            <picture>
              ${webp ? `<source srcset="${esc(webp)}" type="image/webp" />` : ""}
              <img src="${esc(src)}" alt="${esc(project.title)}" width="${isYam ? "456" : "640"}" height="${isYam ? "1024" : "400"}" loading="lazy" decoding="async" />
            </picture>
            ${isYam ? '<span class="exp-media-tag">Web storefront preview</span>' : ""}
          </div>
          <div class="exp-detail-body">
            <p class="exp-detail-kicker">${esc(disc.code)} · ${esc(skill.label)}</p>
            <h4>${esc(project.title)}</h4>
            <p class="exp-detail-note">${esc(skill.note)}</p>
            <div class="skills-detail-actions">
              <button type="button" class="btn btn-primary skills-action-btn project-open-trigger" data-project-id="${esc(project.id)}">
                <span>View details</span>
                <i class="fas fa-arrow-right" aria-hidden="true"></i>
              </button>
              ${project.liveUrl ? `<a href="${esc(project.liveUrl)}" class="btn btn-gold-outline skills-action-btn" target="_blank" rel="noopener noreferrer"><span>${liveLabel}</span><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>` : ""}
              ${project.playStoreUrl ? `<a href="${esc(project.playStoreUrl)}" class="btn btn-outline skills-action-btn" target="_blank" rel="noopener noreferrer"><i class="fab fa-google-play" aria-hidden="true"></i><span>Google Play</span></a>` : ""}
            </div>
            ${skill.isSecurity ? `<a href="#cyber-lab" class="skills-inline-lab-link"><i class="fas fa-shield-halved" aria-hidden="true"></i><span>Open local Cyber Lab</span><i class="fas fa-arrow-down" aria-hidden="true"></i></a>` : ""}
          </div>
        `;
      } else {
        detail.classList.add("is-text-only");
        detail.innerHTML = `
          <div class="exp-detail-body is-compact">
            <div class="exp-tool-head">
              <span class="exp-tool-icon" aria-hidden="true"><i class="${esc(skill.icon)}"></i></span>
              <div>
                <p class="exp-detail-kicker">${esc(disc.title)}</p>
                <h4>${esc(skill.label)}</h4>
              </div>
            </div>
            <p class="exp-detail-note">${esc(skill.note)}</p>
            ${disc.labLink ? `<a href="#cyber-lab" class="skills-inline-lab-link"><i class="fas fa-shield-halved" aria-hidden="true"></i><span>Open local Cyber Lab</span><i class="fas fa-arrow-down" aria-hidden="true"></i></a>` : ""}
          </div>
        `;
      }
    }

    function renderDiscs() {
      if (!discBar) return;
      discBar.innerHTML = DISCIPLINES.map((d) => {
        const active = d.id === activeDiscId;
        return `<button type="button" class="exp-disc-btn${active ? " is-active" : ""}" data-disc-id="${esc(d.id)}" aria-pressed="${active ? "true" : "false"}"><span class="exp-disc-code">${esc(d.code)}</span><span class="exp-disc-name">${esc(d.title)}</span><span class="exp-disc-count">${d.skills.length}</span></button>`;
      }).join("");
    }

    function renderSkills(disc, pref) {
      if (!skillList) return;
      const chosen = disc.skills.find((s) => s.id === pref) || disc.skills[0];
      activeSkillId = chosen.id;
      skillList.innerHTML = disc.skills.map((s) => {
        const active = s.id === chosen.id;
        return `<button type="button" class="exp-skill-btn${active ? " is-selected" : ""}${s.projectId ? " has-work" : ""}" data-skill-id="${esc(s.id)}" aria-pressed="${active ? "true" : "false"}"><i class="${esc(s.icon)}" aria-hidden="true"></i><span class="exp-skill-label">${esc(s.label)}</span>${s.projectId ? '<span class="exp-skill-dot" aria-hidden="true"></span>' : ""}</button>`;
      }).join("");
      renderDetail(disc, chosen);
    }

    discBar?.addEventListener("click", (e) => {
      const btn = e.target.closest(".exp-disc-btn");
      if (!btn) return;
      activeDiscId = btn.dataset.discId;
      renderDiscs();
      renderSkills(getDisc(activeDiscId));
    });

    skillList?.addEventListener("click", (e) => {
      const btn = e.target.closest(".exp-skill-btn");
      if (!btn) return;
      const disc = getDisc(activeDiscId);
      const skill = disc.skills.find((s) => s.id === btn.dataset.skillId);
      if (!skill) return;
      activeSkillId = skill.id;
      skillList.querySelectorAll(".exp-skill-btn").forEach((el) => {
        const isSel = el === btn;
        el.classList.toggle("is-selected", isSel);
        el.setAttribute("aria-pressed", isSel ? "true" : "false");
      });
      renderDetail(disc, skill);
    });

    renderDiscs();
    renderSkills(getDisc(activeDiscId), activeSkillId);
  }

  // --------------------------------------------------------------------------
  // 2A. CYBER LAB — FIRST NETWORK SCENE (UNCHANGED FROM v5.1.2)
  // --------------------------------------------------------------------------
  function initCyberLabIsometric() {
    const scene = document.getElementById("labIsoStage");
    if (!scene) return;

    const caption = document.getElementById("labIsoCaption");
    const statusPill = document.getElementById("labIsoStatusText");
    const stepDots = Array.from(document.querySelectorAll(".lab-step-pill[data-lstep]"));
    const hostSpan = document.getElementById("labAddrHost");
    const addrMuted = Array.from(document.querySelectorAll(".lab-addr-fade"));

    const dReq = document.getElementById("isoReqPacket");
    const dRep = document.getElementById("isoRepPacket");
    const dLaptopScreen = document.getElementById("isoLaptopScreenText");
    const dRouterLeds = [0, 1, 2].map((i) => document.getElementById(`isoRouterLed${i}`));
    const dRackLeds = [0, 1, 2].map((i) => document.getElementById(`isoRackLed${i}`));

    const MOB_REQ_1 = [[230.9, 116.7], [264, 116.7], [264, 180], [146, 180], [146, 222]];
    const MOB_REP_2 = [[174, 222], [174, 192], [280, 192], [280, 135.9], [245.2, 135.9]];
    const mReq = document.getElementById("isoMReqPacket");
    const mRep = document.getElementById("isoMRepPacket");
    const mLaptopScreen = document.getElementById("isoMLaptopScreenText");
    const mRouterLeds = [0, 1, 2].map((i) => document.getElementById(`isoMRouterLed${i}`));
    const mRackLeds = [0, 1, 2].map((i) => document.getElementById(`isoMRackLed${i}`));

    // Dirty-checking cache prevents offscreen DOM mutations (0 records while Process is scrolled!)
    let lastKey = "";
    let lastScreenLabel = "";
    let lastCaptionText = "";
    let lastStepIdx = -1;
    let lastRouterSeq = -1;
    let lastRackSeq = -1;

    function apply(rawP, epoch = 0) {
      const reduced = isReduced();
      const p = reduced ? 0.96 : clamp01(rawP);
      const pKey = `${reduced ? 1 : 0}|${Math.round(p * 1000)}|${epoch}`;
      if (pKey === lastKey) return;
      lastKey = pKey;

      const addrT = seg(p, 0.0, 0.18);
      if (hostSpan) hostSpan.style.transform = `scale(${lerp(1, 1.045, addrT).toFixed(3)})`;
      const fadeOp = lerp(0.85, 0.42, addrT).toFixed(3);
      addrMuted.forEach((el) => { if (el.style.opacity !== fadeOp) el.style.opacity = fadeOp; });

      const req1 = easeInOut(seg(p, 0.14, 0.34));
      const routerHit = p >= 0.335;
      const req2 = easeInOut(seg(p, 0.42, 0.62));
      const serverHit = p >= 0.615;
      const rep1 = easeInOut(seg(p, 0.69, 0.8));
      const rep2 = easeInOut(seg(p, 0.8, 0.91));
      const laptopGotReply = p >= 0.905;

      const dReqOp = p >= 0.12 && p < 0.64 ? "1" : "0";
      if (dReq) {
        if (dReqOp === "1") {
          const x = (p < 0.36 ? lerp(205.5, 378, req1) : lerp(462, 642, req2)).toFixed(1);
          if (dReq.getAttribute("cx") !== x) dReq.setAttribute("cx", x);
          if (dReq.getAttribute("cy") !== "160.3") dReq.setAttribute("cy", "160.3");
        }
        if (dReq.style.opacity !== dReqOp) dReq.style.opacity = dReqOp;
      }
      const dRepOp = p >= 0.68 && p < 0.935 ? "1" : "0";
      if (dRep) {
        if (dRepOp === "1") {
          const x = (p < 0.8 ? lerp(642, 462, rep1) : lerp(378, 222.1, rep2)).toFixed(1);
          if (dRep.getAttribute("cx") !== x) dRep.setAttribute("cx", x);
          if (dRep.getAttribute("cy") !== "182.6") dRep.setAttribute("cy", "182.6");
        }
        if (dRep.style.opacity !== dRepOp) dRep.style.opacity = dRepOp;
      }

      if (mReq) {
        if (dReqOp === "1") {
          const pt = p < 0.36 ? samplePath(MOB_REQ_1, req1) : [146, lerp(290, 362, req2)];
          const mx = pt[0].toFixed(1);
          const my = pt[1].toFixed(1);
          if (mReq.getAttribute("cx") !== mx) mReq.setAttribute("cx", mx);
          if (mReq.getAttribute("cy") !== my) mReq.setAttribute("cy", my);
        }
        if (mReq.style.opacity !== dReqOp) mReq.style.opacity = dReqOp;
      }
      if (mRep) {
        if (dRepOp === "1") {
          const pt = p < 0.8 ? [174, lerp(362, 290, rep1)] : samplePath(MOB_REP_2, rep2);
          const mx = pt[0].toFixed(1);
          const my = pt[1].toFixed(1);
          if (mRep.getAttribute("cx") !== mx) mRep.setAttribute("cx", mx);
          if (mRep.getAttribute("cy") !== my) mRep.setAttribute("cy", my);
        }
        if (mRep.style.opacity !== dRepOp) mRep.style.opacity = dRepOp;
      }

      const routerSeq = routerHit ? Math.min(3, Math.floor(seg(p, 0.335, 0.43) * 3.2) + 1) : 0;
      if (routerSeq !== lastRouterSeq) {
        lastRouterSeq = routerSeq;
        dRouterLeds.forEach((led, i) => led?.classList.toggle("is-lit", i < routerSeq));
        mRouterLeds.forEach((led, i) => led?.classList.toggle("is-lit", i < routerSeq));
      }
      const rackSeq = serverHit ? Math.min(3, Math.floor(seg(p, 0.615, 0.7) * 3.2) + 1) : 0;
      if (rackSeq !== lastRackSeq) {
        lastRackSeq = rackSeq;
        dRackLeds.forEach((led, i) => led?.classList.toggle("is-lit", i < rackSeq));
        mRackLeds.forEach((led, i) => led?.classList.toggle("is-lit", i < rackSeq));
      }

      const screenLabel = laptopGotReply ? "200 · Ready" : p >= 0.14 ? "Sending…" : "Ready";
      if (screenLabel !== lastScreenLabel) {
        lastScreenLabel = screenLabel;
        if (dLaptopScreen) dLaptopScreen.textContent = screenLabel;
        if (mLaptopScreen) mLaptopScreen.textContent = screenLabel;
        if (statusPill) statusPill.textContent = `Client: shop.example.org · ${screenLabel}`;
      }

      let stepIdx = 0;
      let text = "Start with the address: shop.example.org identifies the destination service.";
      if (p >= 0.14 && p < 0.34) {
        stepIdx = 1;
        text = "Your client laptop sends the request out through its network port.";
      } else if (p >= 0.34 && p < 0.62) {
        stepIdx = 1;
        text = "The router lights up on contact and forwards the request toward shop.example.org.";
      } else if (p >= 0.62 && p < 0.71) {
        stepIdx = 2;
        text = "The server rack receives the request and prepares a reply.";
      } else if (p >= 0.71 && p < 0.905) {
        stepIdx = 2;
        text = "The reply travels back along the return path through the router.";
      } else if (p >= 0.905) {
        stepIdx = 3;
        text = "Reply received — the laptop updates its screen to 200 · Ready.";
      }
      if (caption && text !== lastCaptionText) {
        lastCaptionText = text;
        caption.textContent = text;
      }
      if (stepIdx !== lastStepIdx) {
        lastStepIdx = stepIdx;
        stepDots.forEach((d) => d.classList.toggle("is-active", Number(d.dataset.lstep) === stepIdx));
      }
    }

    function update(epoch = 0) {
      const r = scene.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Skip redundant offscreen work while completely outside the viewport
      if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) return;
      const headerH = document.getElementById("header")?.offsetHeight || 64;
      const startY = vh * 0.88;
      // Complete 200 · Ready while the entire SVG top still sits clearly BELOW the fixed header!
      const endY = headerH + 22;
      apply(clamp01((startY - r.top) / Math.max(180, startY - endY)), epoch);
    }

    return {
      update,
      applyResolved: (epoch = 0) => apply(0.96, epoch),
      invalidate: () => { lastKey = ""; },
    };
  }

  // --------------------------------------------------------------------------
  // 2B. CYBER LAB — BOUNDED STICKY ATTACKER PRIVACY SCENE (~300vh travel!)
  // --------------------------------------------------------------------------
  function initCyberLabObserver() {
    const runway = document.getElementById("labAttackerRunway");
    const sticky = document.getElementById("labAttackerSticky");
    if (!runway || !sticky) return;

    const senderEl = document.getElementById("atkSenderScreen");
    const recipEl = document.getElementById("atkRecipientScreen");
    const modeTag = document.getElementById("atkModeTag");
    const traveller = document.getElementById("atkTraveller");
    const packetLock = document.getElementById("atkPacketLock");
    const packetText = document.getElementById("atkPacketText");
    const atkSvg = document.getElementById("atkFigureSvg");
    const bubble = document.getElementById("atkBubble");
    const bubbleLock = document.getElementById("atkBubbleLock");
    const bubbleText = document.getElementById("atkBubbleText");
    const caption = document.getElementById("atkCaption");
    const liveAnnounce = document.getElementById("atkLiveAnnounce");
    const compareBar = document.getElementById("atkFinalCompare");
    const jumpBtns = Array.from(runway.querySelectorAll(".lab-obs-pill[data-obs-jump]"));

    let lastOutcomeKey = "";
    let lastLiveText = "";
    let lastKey = "";
    let lastCompare = null;
    let lastModeIdx = -1;
    let lastSenderText = "";
    let lastRecipText = "";
    let lastModeText = "";
    let lastBubbleText = "";
    let lastBubbleLock = null;
    let lastBubblePlain = null;
    let lastBubbleEnc = null;
    let lastPacketVisible = null;
    let lastPacketEnc = null;
    let lastPacketText = "";

    function getHeaderH() {
      const hdr = document.getElementById("header");
      return hdr ? hdr.offsetHeight || 76 : 76;
    }

    function getMetrics() {
      const r = runway.getBoundingClientRect();
      const headerH = getHeaderH();
      const stickyH = sticky.getBoundingClientRect().height || Math.max(300, (window.innerHeight || 800) - headerH);
      const travel = Math.max(1, r.height - stickyH);
      return { r, headerH, travel };
    }

    function apply(rawP, epoch = 0) {
      const clampedP = clamp01(rawP);
      const pKey = Math.round(clampedP * 10000);
      const stateKey = `${pKey}|${epoch}`;
      if (stateKey === lastKey) return;
      lastKey = stateKey;

      const state = observerFrame(clampedP);
      const sealed = state.mode === "Encrypted";

      const nextSender = sealed ? (state.sealProgress > 0.45 ? "Sealed envelope" : "Meet at 6") : "Meet at 6";
      if (senderEl && nextSender !== lastSenderText) {
        lastSenderText = nextSender;
        senderEl.textContent = nextSender;
      }
      const nextRecip = state.receiver || "Waiting";
      if (recipEl && nextRecip !== lastRecipText) {
        lastRecipText = nextRecip;
        recipEl.textContent = nextRecip;
      }
      if (modeTag && state.mode !== lastModeText) {
        lastModeText = state.mode;
        modeTag.textContent = state.mode;
        modeTag.classList.toggle("is-enc", sealed);
      }

      if (traveller) {
        if (state.packet === null) {
          if (lastPacketVisible !== false) {
            lastPacketVisible = false;
            traveller.style.opacity = "0";
          }
        } else {
          if (lastPacketVisible !== true) {
            lastPacketVisible = true;
            traveller.style.opacity = "1";
          }
          traveller.style.left = `${(state.packet * 100).toFixed(2)}%`;
          if (lastPacketEnc !== sealed) {
            lastPacketEnc = sealed;
            traveller.classList.toggle("is-plain", !sealed);
            traveller.classList.toggle("is-enc", sealed);
            if (packetLock) packetLock.hidden = !sealed;
          }
          const nextPktTxt = sealed ? "Sealed" : "Meet at 6";
          if (packetText && nextPktTxt !== lastPacketText) {
            lastPacketText = nextPktTxt;
            packetText.textContent = nextPktTxt;
          }
        }
      }

      const activeBtnIdx = sealed ? 1 : 0;
      if (activeBtnIdx !== lastModeIdx) {
        lastModeIdx = activeBtnIdx;
        if (atkSvg) atkSvg.classList.toggle("is-enc", sealed);
        jumpBtns.forEach((b, i) => b.classList.toggle("is-active", i === activeBtnIdx));
      }

      const nextPlain = !sealed && Boolean(state.attacker);
      const nextEnc = sealed && Boolean(state.attacker);
      if (bubble) {
        if (nextPlain !== lastBubblePlain) {
          lastBubblePlain = nextPlain;
          bubble.classList.toggle("is-plain", nextPlain);
        }
        if (nextEnc !== lastBubbleEnc) {
          lastBubbleEnc = nextEnc;
          bubble.classList.toggle("is-enc", nextEnc);
        }
      }
      if (bubbleLock && state.lock !== lastBubbleLock) {
        lastBubbleLock = state.lock;
        bubbleLock.hidden = !state.lock;
      }
      const nextBubbleTxt = state.attacker || "Waiting…";
      if (bubbleText && nextBubbleTxt !== lastBubbleText) {
        lastBubbleText = nextBubbleTxt;
        bubbleText.textContent = nextBubbleTxt;
      }

      let capText = "“Meet at 6” starts on the sender. Both screens wait.";
      if (!sealed && state.phase === "send") {
        capText = "Sending “Meet at 6” without encryption.";
      } else if (!sealed && state.phase === "hold") {
        capText = "Without encryption, the attacker can read the message.";
      } else if (sealed && state.phase === "seal") {
        capText = "Switching to encryption — sealing the message.";
      } else if (sealed && state.phase === "send") {
        capText = "Sending the sealed message to the recipient.";
      } else if (sealed && state.phase === "hold") {
        capText = "With encryption, the attacker sees traffic but can’t read this message.";
      }
      if (caption && caption.textContent !== capText) caption.textContent = capText;

      // Reserved layout slot: toggle visibility + aria-hidden without altering normal flow height (zero jump!)
      if (compareBar && state.compare !== lastCompare) {
        lastCompare = state.compare;
        compareBar.classList.toggle("is-shown", state.compare);
        compareBar.setAttribute("aria-hidden", state.compare ? "false" : "true");
      }

      // Clear previous outcome during intro/reset window; announce ONLY meaningful settled outcome changes
      const outcomeKey = `${state.mode}|${state.attacker}|${state.receiver}`;
      if (outcomeKey !== lastOutcomeKey) {
        lastOutcomeKey = outcomeKey;
        const nextLive =
          state.attacker || state.receiver
            ? `${state.mode}: Attacker sees ${state.attacker || "nothing"}. Recipient sees ${state.receiver || "nothing"}.`
            : "";
        if (liveAnnounce && nextLive !== lastLiveText) {
          lastLiveText = nextLive;
          liveAnnounce.textContent = nextLive;
        }
      }
    }

    jumpBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetP = Number(btn.dataset.obsJump || "0.38");
        const { r, headerH, travel } = getMetrics();
        const targetDocY = window.scrollY + r.top - headerH + travel * targetP;
        window.scrollTo({ top: Math.max(0, targetDocY), behavior: isReduced() ? "auto" : "smooth" });
      });
    });

    function update(epoch = 0) {
      const { r, headerH, travel } = getMetrics();
      // Begin progress strictly when scene fits below the measured fixed header
      apply((headerH - r.top) / travel, epoch);
    }

    // Expose read-only progress inspection for QA measurement
    window.MKAttacker = { observerFrame, getMetrics };

    return {
      update,
      applyResolved: (epoch = 0) => apply(0.88, epoch),
      invalidate: () => { lastKey = ""; },
    };
  }

  function initCyberLabTabs() {
    const section = document.getElementById("cyber-lab");
    if (!section) return;

    const api = getApi();
    const secProjects = api ? api.getSecurityProjects() : [];
    const studyCount = secProjects.length;
    const exploreBtn = document.getElementById("exploreAllStudiesBtn");
    if (exploreBtn) {
      const sp = exploreBtn.querySelector("span");
      if (sp) sp.textContent = `Explore all ${studyCount} studies`;
    }
    const consoleCount = document.getElementById("labSecurityCount");
    if (consoleCount) consoleCount.textContent = `${studyCount} verified studies`;

    const tabs = Array.from(section.querySelectorAll(".lab-tab[role='tab']"));
    const panels = Array.from(section.querySelectorAll(".lab-panel[role='tabpanel']"));

    function switchTab(targetId) {
      tabs.forEach((tab) => {
        const active = tab.id === targetId;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach((panel) => {
        const active = panel.getAttribute("aria-labelledby") === targetId;
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
      });
      window.dispatchEvent(new CustomEvent("mk:layoutchange"));
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => switchTab(tab.id));
      tab.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        const next = tabs[(idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
        next.focus();
        switchTab(next.id);
      });
    });

    exploreBtn?.addEventListener("click", () => {
      switchTab("tab-console");
      const tabEl = document.getElementById("tab-console");
      tabEl?.scrollIntoView({ behavior: isReduced() ? "auto" : "smooth", block: "start" });
      tabEl?.focus({ preventScroll: true });
    });

    const netNodes = Array.from(section.querySelectorAll(".net-node-btn[data-net-node]"));
    const netTitle = document.getElementById("netConceptTitle");
    const netMeta = document.getElementById("netConceptMeta");
    const netBody = document.getElementById("netConceptBody");
    function selectNetNode(key) {
      const info = NETWORK_NODES[key] || NETWORK_NODES.router;
      netNodes.forEach((b) => {
        const act = b.dataset.netNode === key;
        b.classList.toggle("is-active", act);
        b.setAttribute("aria-pressed", act ? "true" : "false");
      });
      if (netTitle) netTitle.textContent = info.title;
      if (netMeta) netMeta.textContent = info.meta;
      if (netBody) netBody.textContent = info.concept;
    }
    netNodes.forEach((b) => b.addEventListener("click", () => selectNetNode(b.dataset.netNode)));
    selectNetNode("router");

    const urlBtns = Array.from(section.querySelectorAll(".url-sample-btn[data-url-id]"));
    const urlDisplay = document.getElementById("urlSampleDisplay");
    const urlChecks = document.getElementById("urlSampleChecks");
    function selectUrl(id) {
      const item = URL_EXAMPLES.find((u) => u.id === id) || URL_EXAMPLES[0];
      urlBtns.forEach((b) => {
        const act = b.dataset.urlId === item.id;
        b.classList.toggle("is-active", act);
        b.setAttribute("aria-pressed", act ? "true" : "false");
      });
      if (urlDisplay) {
        urlDisplay.innerHTML = `<span class="url-part-muted">${esc(item.scheme)}${esc(item.prefix)}</span><mark class="url-part-host">${esc(item.hostname)}</mark><span class="url-part-muted">${esc(item.suffix)}</span>`;
      }
      if (urlChecks) urlChecks.innerHTML = item.checks.map((c) => `<li>${esc(c)}</li>`).join("");
    }
    urlBtns.forEach((b) => b.addEventListener("click", () => selectUrl(b.dataset.urlId)));
    selectUrl("url-a");

    const consoleOutput = document.getElementById("labConsoleOutput");
    let securityProjects = secProjects.slice();
    let selectedSecId = securityProjects[0]?.id || null;
    function refreshSec() {
      const a = getApi();
      securityProjects = a ? a.getSecurityProjects() : [];
      if (consoleCount) consoleCount.textContent = `${securityProjects.length} verified studies`;
      if (!selectedSecId && securityProjects.length) selectedSecId = securityProjects[0].id;
    }
    function renderList() {
      refreshSec();
      if (!consoleOutput) return;
      consoleOutput.innerHTML = `
        <p class="console-prompt">$ catalog --category "Cybersecurity &amp; Systems" <span class="console-dim">(${securityProjects.length} studies)</span></p>
        <ul class="console-project-list">
          ${securityProjects.map((p, i) => `
            <li>
              <button type="button" class="console-row-btn${p.id === selectedSecId ? " is-selected" : ""}" data-console-id="${esc(p.id)}" aria-pressed="${p.id === selectedSecId ? "true" : "false"}">
                <span class="row-idx">${String(i + 1).padStart(2, "0")}</span>
                <span class="row-title">${esc(p.title)}</span>
                <span class="row-tech">${esc((p.technologies || []).slice(0, 2).join(" · "))}</span>
              </button>
            </li>
          `).join("")}
        </ul>
      `;
    }
    function renderDetails(id) {
      refreshSec();
      if (!consoleOutput) return;
      const p = securityProjects.find((x) => x.id === (id || selectedSecId)) || securityProjects[0];
      if (!p) return;
      selectedSecId = p.id;
      consoleOutput.innerHTML = `
        <p class="console-prompt">$ show --project "${esc(p.id)}"</p>
        <div class="console-detail-card">
          <h4>${esc(p.title)}</h4>
          <p>${esc(p.summary)}</p>
          <p class="console-tech-line"><strong>Stack:</strong> ${esc((p.technologies || []).join(", "))}</p>
          <div class="skills-detail-actions">
            <button type="button" class="btn btn-primary skills-action-btn project-open-trigger" data-project-id="${esc(p.id)}"><span>View details</span><i class="fas fa-arrow-right" aria-hidden="true"></i></button>
            ${p.liveUrl ? `<a href="${esc(p.liveUrl)}" class="btn btn-gold-outline skills-action-btn" target="_blank" rel="noopener noreferrer"><span>Open Live Demo</span><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>` : ""}
          </div>
        </div>
      `;
    }
    function renderReset() {
      refreshSec();
      if (!consoleOutput) return;
      consoleOutput.innerHTML = `<p class="console-prompt">$ ready <span class="console-dim">— read-only local catalog (${securityProjects.length} studies)</span></p><p class="console-note">Select <strong>List projects</strong> to inspect all ${securityProjects.length} verified studies, or <strong>Show details</strong> for the active record.</p>`;
    }
    consoleOutput?.addEventListener("click", (e) => {
      const row = e.target.closest(".console-row-btn");
      if (!row) return;
      selectedSecId = row.dataset.consoleId;
      renderDetails(selectedSecId);
    });
    document.getElementById("consoleListBtn")?.addEventListener("click", renderList);
    document.getElementById("consoleDetailsBtn")?.addEventListener("click", () => renderDetails(selectedSecId));
    document.getElementById("consoleResetBtn")?.addEventListener("click", renderReset);
    renderList();
  }

  // --------------------------------------------------------------------------
  // 3. PROJECTS — DYNAMIC N-CHAPTER ATOMIC SHOWCASE (7 FEATURED: 01..06 + 07 FOOTPRINT)
  // --------------------------------------------------------------------------
  function initProjectsCinema() {
    const runway = document.getElementById("projectsCinemaRunway");
    const sticky = document.getElementById("projectsCinemaSticky");
    if (!runway || !sticky) return;

    const chapters = Array.from(runway.querySelectorAll(".pc-chapter"));
    const tabBtns = Array.from(runway.querySelectorAll(".pc-chap-btn"));
    const chapterCount = chapters.length;
    const progressBar = document.getElementById("pcProgressFill");
    const edgeSweep = document.getElementById("pcEdgeSweep");
    const counterEl = document.getElementById("pcCounter");
    const prevBtn = document.getElementById("pcPrevBtn");
    const nextBtn = document.getElementById("pcNextBtn");
    const skipBtn = document.getElementById("pcSkipToBanner");

    let cinemaNear = false;

    function predecodeAround(idx) {
      if (!cinemaNear) return;
      [idx - 1, idx, idx + 1].forEach((i) => {
        const ch = chapters[i];
        if (!ch) return;
        ch.querySelectorAll("img").forEach((img) => {
          if (img.loading === "lazy") img.loading = "eager";
          if (typeof img.decode === "function") img.decode().catch(() => {});
        });
      });
    }

    if ("IntersectionObserver" in window) {
      const nearIO = new IntersectionObserver(
        (entries) => {
          if (entries.some((en) => en.isIntersecting)) {
            cinemaNear = true;
            predecodeAround(Math.max(0, currentIdx));
            nearIO.disconnect();
          }
        },
        { rootMargin: "55% 0px" }
      );
      nearIO.observe(runway);
    } else {
      cinemaNear = true;
    }

    function driveChapter(idx, t) {
      // 01 KEMET DIGITAL (preserved)
      if (idx === 0) {
        const l1 = document.getElementById("pcKemetLanding");
        const l2 = document.getElementById("pcKemetOverview");
        const l3 = document.getElementById("pcKemetKarnak");
        const ovFade = easeInOut(seg(t, 0.2, 0.3));
        const krFade = easeInOut(seg(t, 0.56, 0.67));
        const mapPush = easeInOut(seg(t, 0.3, 0.55));
        if (l1) l1.style.opacity = (1 - ovFade).toFixed(3);
        if (l2) {
          l2.style.opacity = (ovFade * (1 - krFade)).toFixed(3);
          l2.style.transformOrigin = "39.3% 57.9%";
          l2.style.transform = `scale(${lerp(1, 1.12, mapPush).toFixed(3)})`;
        }
        if (l3) l3.style.opacity = krFade.toFixed(3);
        drivePointer(
          document.getElementById("pcKemetPointer"),
          document.getElementById("pcKemetTapRing"),
          t,
          [
            { t: 0.05, x: 48, y: 66 },
            { t: 0.16, x: 60.4, y: 74.5 },
            { t: 0.33, x: 52, y: 64 },
            { t: 0.49, x: 39.3, y: 57.9 },
            { t: 0.57, x: 39.3, y: 57.9 },
          ],
          [
            { a: 0.16, b: 0.24, x: 60.4, y: 74.5 },
            { a: 0.49, b: 0.58, x: 39.3, y: 57.9 },
          ]
        );
      }

      // 02 MK-CAF (preserved)
      if (idx === 1) {
        const l1 = document.getElementById("pcCafeLanding");
        const l2 = document.getElementById("pcCafeMenu");
        const l3 = document.getElementById("pcCafeAdded");
        const l4 = document.getElementById("pcCafeCart");
        const toMenu = easeInOut(seg(t, 0.18, 0.26));
        const toAdded = easeInOut(seg(t, 0.42, 0.49));
        const toCart = easeInOut(seg(t, 0.64, 0.72));
        if (l1) l1.style.opacity = (1 - toMenu).toFixed(3);
        if (l2) l2.style.opacity = (toMenu * (1 - toAdded)).toFixed(3);
        if (l3) l3.style.opacity = (toAdded * (1 - toCart)).toFixed(3);
        if (l4) l4.style.opacity = toCart.toFixed(3);
        drivePointer(
          document.getElementById("pcCafePointer"),
          document.getElementById("pcCafeTapRing"),
          t,
          [
            { t: 0.04, x: 62, y: 20 },
            { t: 0.13, x: 76.1, y: 4.8 },
            { t: 0.28, x: 78, y: 44 },
            { t: 0.37, x: 76.9, y: 93.9 },
            { t: 0.51, x: 36, y: 36 },
            { t: 0.59, x: 4.1, y: 4.8 },
            { t: 0.65, x: 4.1, y: 4.8 },
          ],
          [
            { a: 0.13, b: 0.21, x: 76.1, y: 4.8 },
            { a: 0.37, b: 0.45, x: 76.9, y: 93.9 },
            { a: 0.59, b: 0.67, x: 4.1, y: 4.8 },
          ]
        );
      }

      // 03 MA3ARF (A2: single coherent sequence — authentic original web screen -> controls cover completely -> switch to learning/15 -> home app settles)
      if (idx === 2) {
        const shotEl = document.getElementById("pcMa3arfShot");
        const ctrlEl = document.getElementById("pcMa3arfControls");
        const modeLearn = t >= 0.36;
        const count15 = t >= 0.52;
        const noteEl = document.getElementById("pcMa3arfNote");
        const ind = document.getElementById("pcMa3arfModeInd");
        const opt10 = document.getElementById("pcMa3arfQ10");
        const opt15 = document.getElementById("pcMa3arfQ15");
        const modeChal = document.getElementById("pcMa3arfChal");
        const modeLrn = document.getElementById("pcMa3arfLearn");
        const phoneWrap = document.getElementById("pcMa3arfPhone");
        const phoneHidden = !phoneWrap || getComputedStyle(phoneWrap).display === "none";

        // Cover & hide original screenshot completely (0.24 -> 0.33) BEFORE switching selection state at 0.36!
        const cover = easeInOut(seg(t, 0.24, 0.33));
        if (shotEl) {
          shotEl.style.opacity = (1 - cover).toFixed(3);
          shotEl.style.visibility = cover >= 0.99 ? "hidden" : "visible";
        }
        if (ctrlEl) {
          ctrlEl.style.opacity = cover.toFixed(3);
          ctrlEl.style.transform = `translate3d(0, ${lerp(18, 0, cover).toFixed(1)}px, 0)`;
          ctrlEl.style.visibility = cover <= 0.01 ? "hidden" : "visible";
        }

        if (ind) ind.style.transform = `translateX(${modeLearn ? "-100%" : "0%"})`;
        modeChal?.classList.toggle("is-sel", !modeLearn);
        modeLrn?.classList.toggle("is-sel", modeLearn);
        opt10?.classList.toggle("is-sel", !count15);
        opt15?.classList.toggle("is-sel", count15);
        if (noteEl) {
          const nextNote = modeLearn
            ? (count15 ? "وضع التعلّم · 15 سؤالاً" : "وضع التعلّم · 10 أسئلة")
            : (count15 ? "وضع التحدّي · 15 سؤالاً" : "وضع التحدّي · 10 أسئلة");
          if (noteEl.textContent !== nextNote) noteEl.textContent = nextNote;
        }
        if (phoneWrap && !phoneHidden) {
          const settlePhone = easeInOut(seg(t, 0.62, 0.88));
          phoneWrap.style.transform = `translate3d(${lerp(28, 0, settlePhone).toFixed(1)}px, ${lerp(18, 0, settlePhone).toFixed(1)}px, 0) scale(${lerp(0.92, 1, settlePhone).toFixed(3)})`;
          phoneWrap.style.opacity = lerp(0.55, 1, settlePhone).toFixed(3);
        }
      }

      // 04 YAM SEAFOOD (single moving copy + exact geometry handoff inside phone frame; zero dual opaque tiles!)
      if (idx === 3) {
        const thumb2 = document.getElementById("pcYamThumb2");
        const mainSwap = document.getElementById("pcYamMainSwap");
        const weightChip = document.getElementById("pcYamWeightHighlight");
        const inFlight = t >= 0.14 && t < 0.56;
        const holdSwap = t >= 0.56 && t < 0.72;
        const settleBack = easeInOut(seg(t, 0.72, 0.92));

        if (thumb2 && mainSwap) {
          if (inFlight) {
            const k = easeInOut(seg(t, 0.14, 0.56));
            const sx0 = thumb2.offsetLeft;
            const sy0 = thumb2.offsetTop;
            const sw0 = thumb2.offsetWidth || 1;
            const sh0 = thumb2.offsetHeight || 1;
            const dx = mainSwap.offsetLeft - sx0;
            const dy = mainSwap.offsetTop - sy0;
            const scX = lerp(1, (mainSwap.offsetWidth || sw0) / sw0, k);
            const scY = lerp(1, (mainSwap.offsetHeight || sh0) / sh0, k);
            thumb2.style.transformOrigin = "top left";
            thumb2.style.transform = `translate3d(${(dx * k).toFixed(2)}px, ${(dy * k).toFixed(2)}px, 0px) scale(${scX.toFixed(4)}, ${scY.toFixed(4)})`;
            thumb2.style.opacity = "1";
            mainSwap.style.opacity = "0";
          } else {
            thumb2.style.opacity = "0";
            thumb2.style.transform = "translate3d(0px, 0px, 0px) scale(1, 1)";
            mainSwap.style.opacity = holdSwap ? "1" : t >= 0.72 ? (1 - settleBack).toFixed(3) : "0";
          }
        }
        if (weightChip) weightChip.style.opacity = seg(t, 0.66, 0.84).toFixed(3);
      }

      // 05 SMART FILE MANAGER (preserved)
      if (idx === 4) {
        const l1 = document.getElementById("pcSfmDrive");
        const l2 = document.getElementById("pcSfmProj");
        const l3 = document.getElementById("pcSfmSelected");
        const toProj = easeInOut(seg(t, 0.25, 0.34));
        const toSel = easeInOut(seg(t, 0.54, 0.64));
        if (l1) l1.style.opacity = (1 - toProj).toFixed(3);
        if (l2) l2.style.opacity = (toProj * (1 - toSel)).toFixed(3);
        if (l3) l3.style.opacity = toSel.toFixed(3);
        drivePointer(
          document.getElementById("pcSfmPointer"),
          document.getElementById("pcSfmTapRing"),
          t,
          [
            { t: 0.05, x: 52, y: 24 },
            { t: 0.17, x: 63.6, y: 3.5 },
            { t: 0.36, x: 40, y: 18 },
            { t: 0.48, x: 25.8, y: 33.5 },
            { t: 0.56, x: 25.8, y: 33.5 },
          ],
          [
            { a: 0.17, b: 0.25, x: 63.6, y: 3.5 },
            { a: 0.48, b: 0.56, x: 25.8, y: 33.5 },
          ]
        );
      }

      // 06 ASMAK SHAABAN (preserved)
      if (idx === 5) {
        const l1 = document.getElementById("pcShabanLanding");
        const l2 = document.getElementById("pcShabanBooking");
        const toBook = easeInOut(seg(t, 0.28, 0.44));
        if (l1) l1.style.opacity = (1 - toBook).toFixed(3);
        if (l2) {
          l2.style.opacity = toBook.toFixed(3);
          l2.style.transform = `translate3d(0, ${lerp(14, 0, toBook).toFixed(1)}px, 0)`;
        }
        drivePointer(
          document.getElementById("pcShabanPointer"),
          document.getElementById("pcShabanTapRing"),
          t,
          [
            { t: 0.06, x: 42, y: 46 },
            { t: 0.18, x: 49.4, y: 59.4 },
            { t: 0.28, x: 49.4, y: 59.4 },
          ],
          [{ a: 0.18, b: 0.28, x: 49.4, y: 59.4 }]
        );
      }

      // 07 DIGITAL FOOTPRINT LEAK SIMULATOR (fictional Demo User -> cyan graph -> 5 connected cards -> real disclosure overlay)
      if (idx === 6) {
        const lEmpty = document.getElementById("pcFpInputEmpty");
        const lFill = document.getElementById("pcFpInputFilled");
        const lAna = document.getElementById("pcFpAnalysis");
        const anaBadge = document.getElementById("pcFpAnalysisBadge");
        const lGraph = document.getElementById("pcFpGraph");
        const lShock = document.getElementById("pcFpShock");
        const edges = document.querySelectorAll(".fp-net-edge");

        const toFill = easeInOut(seg(t, 0.14, 0.22));
        const toAna = easeInOut(seg(t, 0.34, 0.41));
        const toGraph = easeInOut(seg(t, 0.59, 0.67));
        const toShock = easeInOut(seg(t, 0.79, 0.86));
        const lineDraw = easeInOut(seg(t, 0.37, 0.57));

        if (lEmpty) lEmpty.style.opacity = (1 - toFill).toFixed(3);
        if (lFill) lFill.style.opacity = (toFill * (1 - toAna)).toFixed(3);
        if (lAna) lAna.style.opacity = (toAna * (1 - toGraph)).toFixed(3);
        edges.forEach((edge) => { edge.style.strokeDashoffset = (1 - lineDraw).toFixed(3); });
        if (anaBadge) {
          const showPatterns = t >= 0.48;
          anaBadge.textContent = "تحليل الأنماط...";
          anaBadge.style.opacity = showPatterns ? easeInOut(seg(t, 0.48, 0.52)).toFixed(3) : "0";
        }
        if (lGraph) lGraph.style.opacity = toGraph.toFixed(3);
        if (lShock) lShock.style.opacity = toShock.toFixed(3);

        drivePointer(
          document.getElementById("pcFpPointer"),
          document.getElementById("pcFpTapRing"),
          t,
          [
            { t: 0.16, x: 50, y: 50 },
            { t: 0.28, x: 50, y: 85.2 },
            { t: 0.35, x: 50, y: 85.2 },
          ],
          [{ a: 0.28, b: 0.36, x: 50, y: 85.2 }]
        );
      }
    }

    // Preserve any intentional author tabindex attributes before dynamic toggling
    chapters.forEach((ch) => {
      ch.querySelectorAll("a, button").forEach((el) => {
        if (!("origTabindex" in el.dataset)) {
          const orig = el.getAttribute("tabindex");
          el.dataset.origTabindex = orig === null ? "__none__" : orig;
        }
      });
    });

    function restoreActionTabindex(el) {
      const orig = el.dataset.origTabindex;
      // Only honor original non-negative or intentional values (chapter-inactive -1 defaults back to native focusability)
      if (orig === undefined || orig === "__none__" || orig === "-1") {
        el.removeAttribute("tabindex");
      } else {
        el.setAttribute("tabindex", orig);
      }
    }

    let currentIdx = -1;
    let lastProgressKey = "";
    let lastReducedState = null;
    let lastStaticApplied = false;

    function shouldUseStaticFallback() {
      if (isReduced()) return true;
      const w = window.innerWidth || 1200;
      const h = window.innerHeight || 800;
      // Preserve native sticky travel on compact short-landscape phones (540–720 x 310–390, e.g. 568x320, 640x360, 667x375)
      if (w >= 540 && w <= 720 && h >= 310 && h <= 390) return false;
      // Genuinely insufficient height or heavy text-zoom fallback
      return h < 310 || (w < 540 && h <= 330);
    }

    function applyStaticReduced(epoch = 0) {
      const staticKey = `static|${epoch}`;
      if (lastStaticApplied && lastProgressKey === staticKey) return;
      lastStaticApplied = true;
      lastReducedState = true;
      lastProgressKey = staticKey;
      currentIdx = -1;

      runway.classList.add("is-reduced-static");
      if (edgeSweep) edgeSweep.style.opacity = "0";
      chapters.forEach((ch, i) => {
        ch.classList.add("is-active");
        ch.removeAttribute("aria-hidden");
        ch.inert = false;
        ch.querySelectorAll("a, button").forEach(restoreActionTabindex);
        driveChapter(i, i === chapterCount - 1 ? 0.9 : 0.88);
      });
    }

    function renderFrame(rawProgress, epoch = 0) {
      if (runway.classList.contains("is-results-mode")) return;
      const frame = projectFrame(rawProgress, chapterCount);
      const { index: idx, local: localT, progress: p } = frame;
      const pKey = `std|${Math.round(p * 10000)}|${epoch}`;

      if (!lastStaticApplied && lastReducedState === false && pKey === lastProgressKey && idx === currentIdx) {
        return;
      }

      const leavingReduced = lastStaticApplied || lastReducedState === true;
      if (leavingReduced) {
        lastStaticApplied = false;
        lastReducedState = false;
        runway.classList.remove("is-reduced-static");
      }
      lastProgressKey = pKey;

      const idxChanged = idx !== currentIdx || leavingReduced;
      if (idxChanged) {
        const activeEl = document.activeElement;
        const prevOwner = activeEl instanceof HTMLElement ? activeEl.closest(".pc-chapter") : null;
        const focusLeaving = !leavingReduced && prevOwner && Number(prevOwner.dataset.pcChapter) !== idx;

        chapters.forEach((ch, i) => {
          const act = i === idx;
          ch.classList.toggle("is-active", act);
          ch.setAttribute("aria-hidden", act ? "false" : "true");
          ch.inert = !act;
          ch.querySelectorAll("a, button").forEach((el) => {
            if (act) restoreActionTabindex(el);
            else el.setAttribute("tabindex", "-1");
          });
        });

        tabBtns.forEach((b, i) => {
          const act = i === idx;
          b.classList.toggle("is-active", act);
          b.setAttribute("aria-selected", act ? "true" : "false");
          b.tabIndex = act ? 0 : -1;
        });

        if (focusLeaving) {
          tabBtns[idx]?.focus({ preventScroll: true });
        }

        if (counterEl) counterEl.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(chapterCount).padStart(2, "0")}`;
        if (prevBtn) prevBtn.disabled = idx === 0;
        if (nextBtn) nextBtn.disabled = idx === chapterCount - 1;

        currentIdx = idx;
        predecodeAround(idx);
      }

      if (progressBar) progressBar.style.transform = `scaleX(${p.toFixed(4)})`;

      if (edgeSweep) {
        const sweepT = seg(localT, 0, 0.14);
        const sweepOp = idx === 0 && p < 0.02 ? 0 : Math.sin(sweepT * Math.PI) * 0.92;
        edgeSweep.style.opacity = sweepOp.toFixed(3);
        edgeSweep.style.transform = `scaleX(${easeOut(sweepT).toFixed(3)})`;
      }

      driveChapter(idx, localT);
    }

    let lastOrientation = (window.innerWidth || 1) >= (window.innerHeight || 1) ? "land" : "port";
    let lastStableSnap = { valid: false, idx: 0, local: 0, inRunway: false };
    let pendingRestore = null;
    let restoreRaf1 = 0;
    let restoreRaf2 = 0;

    function cancelPendingRestore() {
      if (restoreRaf1) { window.cancelAnimationFrame(restoreRaf1); restoreRaf1 = 0; }
      if (restoreRaf2) { window.cancelAnimationFrame(restoreRaf2); restoreRaf2 = 0; }
      pendingRestore = null;
    }

    function hasOpenModal() {
      return Boolean(document.querySelector(".modal.open"));
    }

    function recordStableSnap(idx, local) {
      if (pendingRestore !== null || shouldUseStaticFallback() || runway.classList.contains("is-results-mode") || hasOpenModal()) {
        return;
      }
      const r = runway.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Cinema counts as pinned/interactive strictly while viewport overlaps runway meaningfully
      const inRunway = r.top <= vh * 0.45 && r.bottom >= vh * 0.55;
      lastStableSnap = {
        valid: true,
        idx: Math.max(0, Math.min(chapterCount - 1, idx)),
        local: clamp01(local),
        inRunway,
      };
    }

    function preserveChapterOnRotate() {
      const curOrient = (window.innerWidth || 1) >= (window.innerHeight || 1) ? "land" : "port";
      // Ignore keyboard-only height shifts or non-orientation resizes
      if (curOrient === lastOrientation) return;
      const snap = { ...lastStableSnap };
      lastOrientation = curOrient;
      cancelPendingRestore();

      if (
        !snap.valid ||
        !snap.inRunway ||
        shouldUseStaticFallback() ||
        runway.classList.contains("is-results-mode") ||
        hasOpenModal()
      ) {
        return;
      }

      // Guard snapshot against the first resize render using the new geometry
      pendingRestore = { idx: snap.idx, local: snap.local };

      const safeLocal =
        snap.idx === 0 && snap.local < 0.002
          ? 0
          : snap.idx === chapterCount - 1 && snap.local > 0.998
            ? 1
            : Math.max(0.002, Math.min(0.998, snap.local));
      const targetFrac = clamp01((snap.idx + safeLocal) / chapterCount);

      // Show exact preserved chapter immediately so no flash of chapter 07 occurs while settling
      renderFrame(targetFrac, window.__mkLayoutEpoch || 0);

      restoreRaf1 = window.requestAnimationFrame(() => {
        restoreRaf1 = 0;
        restoreRaf2 = window.requestAnimationFrame(() => {
          restoreRaf2 = 0;
          if (!pendingRestore) return;
          if (shouldUseStaticFallback() || runway.classList.contains("is-results-mode") || hasOpenModal()) {
            pendingRestore = null;
            return;
          }
          const r = runway.getBoundingClientRect();
          const vh = window.innerHeight || 800;
          const travel = Math.max(1, r.height - vh);
          const newDocTop = window.scrollY + r.top;
          const targetY = Math.max(0, newDocTop + targetFrac * travel);
          pendingRestore = null;
          window.scrollTo({ top: targetY, behavior: "auto" });
          invalidate();
          renderFrame(targetFrac, window.__mkLayoutEpoch || 0);
          recordStableSnap(snap.idx, safeLocal);
        });
      });
    }

    // Cancel any pending orientation restore immediately if the user starts a gesture
    ["wheel", "touchstart", "pointerdown"].forEach((evt) => {
      window.addEventListener(evt, cancelPendingRestore, { passive: true });
    });
    window.addEventListener(
      "keydown",
      (e) => {
        if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(e.key)) {
          cancelPendingRestore();
        }
      },
      { passive: true }
    );

    function update(epoch = 0) {
      if (runway.classList.contains("is-results-mode")) return;
      if (shouldUseStaticFallback()) {
        cancelPendingRestore();
        applyStaticReduced(epoch);
        return;
      }
      if (lastStaticApplied) {
        // Exit fallback CSS before measuring runway travel (keep lastReducedState = true so renderFrame re-establishes chapter ownership!)
        runway.classList.remove("is-reduced-static");
        void runway.offsetHeight;
      }
      // Guard: while orientation restore is pending, hold the preserved chapter instead of reading clamped scrollY
      if (pendingRestore) {
        const safeLocal =
          pendingRestore.idx === 0 && pendingRestore.local < 0.002
            ? 0
            : pendingRestore.idx === chapterCount - 1 && pendingRestore.local > 0.998
              ? 1
              : Math.max(0.002, Math.min(0.998, pendingRestore.local));
        renderFrame(clamp01((pendingRestore.idx + safeLocal) / chapterCount), epoch);
        return;
      }
      const r = runway.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const travel = Math.max(1, r.height - vh);
      const rawP = -r.top / travel;
      renderFrame(rawP, epoch);
      const frame = projectFrame(rawP, chapterCount);
      recordStableSnap(frame.index, frame.local);
    }

    function jumpToChapter(idx) {
      if (runway.classList.contains("is-results-mode")) return;
      cinemaNear = true;
      predecodeAround(idx);
      if (shouldUseStaticFallback()) {
        chapters[idx]?.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
      const clamped = Math.max(0, Math.min(chapterCount - 1, idx));
      const r = runway.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const travel = Math.max(1, r.height - vh);
      const targetDocY = window.scrollY + r.top + travel * ((clamped + 0.72) / chapterCount);
      window.scrollTo({ top: targetDocY, behavior: "smooth" });
    }

    tabBtns.forEach((btn, i) => btn.addEventListener("click", () => jumpToChapter(i)));
    prevBtn?.addEventListener("click", () => jumpToChapter(Math.max(0, currentIdx - 1)));
    nextBtn?.addEventListener("click", () => jumpToChapter(Math.min(chapterCount - 1, currentIdx + 1)));
    skipBtn?.addEventListener("click", () => {
      document.getElementById("projectsHubBanner")?.scrollIntoView({ behavior: isReduced() ? "auto" : "smooth", block: "start" });
    });

    runway.addEventListener("keydown", (e) => {
      if (runway.classList.contains("is-results-mode") || isReduced()) return;
      const inTab = e.target.closest(".pc-chap-btn");
      if (!inTab) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const n = (currentIdx + 1) % chapterCount;
        tabBtns[n]?.focus();
        jumpToChapter(n);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const p = (currentIdx - 1 + chapterCount) % chapterCount;
        tabBtns[p]?.focus();
        jumpToChapter(p);
      }
    });

    function invalidate() {
      lastProgressKey = "";
      lastStaticApplied = false;
    }

    if (shouldUseStaticFallback()) applyStaticReduced(0);
    else renderFrame(0, 0);

    window.MKCinema = {
      projectFrame,
      getChapterCount: () => chapterCount,
      setResultsMode(isResults) {
        const next = Boolean(isResults);
        if (runway.classList.contains("is-results-mode") === next) return;
        runway.classList.toggle("is-results-mode", next);
        invalidate();
        if (!next) update(window.__mkLayoutEpoch || 0);
      },
      refresh: () => {
        invalidate();
        update(window.__mkLayoutEpoch || 0);
      },
      preserveChapterOnRotate,
    };

    return {
      update,
      applyResolved: (epoch = 0) => applyStaticReduced(epoch),
      invalidate,
    };
  }

  // --------------------------------------------------------------------------
  // 4. SINGLE UNIFIED RAF SCROLL + RESIZE COORDINATOR (WITH DIRTY-CHECK EPOCH)
  // --------------------------------------------------------------------------
  function bootSkillsLab() {
    if (window.__mkSkillsReady) return;
    window.__mkSkillsReady = true;
    const hadFallback = document.documentElement.classList.contains("skills-lab-fallback");
    document.documentElement.classList.remove("skills-lab-fallback");
    const skills = initSkillsAssembly();
    initSkillsExplorer();
    const lab = initCyberLabIsometric();
    const observer = initCyberLabObserver();
    initCyberLabTabs();
    const cinema = initProjectsCinema();

    let raf = 0;
    let layoutEpoch = 1;
    window.__mkLayoutEpoch = layoutEpoch;
    const reduceMq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

    function tick() {
      raf = 0;
      if (isReduced()) {
        skills?.applyResolved(layoutEpoch);
        lab?.applyResolved(layoutEpoch);
        observer?.applyResolved(layoutEpoch);
        cinema?.applyResolved(layoutEpoch);
        return;
      }
      skills?.update(layoutEpoch);
      lab?.update(layoutEpoch);
      observer?.update(layoutEpoch);
      cinema?.update(layoutEpoch);
    }

    function schedule() {
      if (!raf) raf = window.requestAnimationFrame(tick);
    }

    function invalidateAndSchedule() {
      layoutEpoch++;
      window.__mkLayoutEpoch = layoutEpoch;
      skills?.invalidate();
      lab?.invalidate();
      observer?.invalidate();
      cinema?.invalidate();
      window.MKCinema?.preserveChapterOnRotate?.();
      schedule();
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", invalidateAndSchedule, { passive: true });
    window.addEventListener("orientationchange", () => setTimeout(invalidateAndSchedule, 120), { passive: true });
    window.addEventListener("mk:layoutchange", invalidateAndSchedule);
    window.addEventListener("mk:projectsrendered", invalidateAndSchedule);
    if (reduceMq) {
      const onMotionChange = () => invalidateAndSchedule();
      if (typeof reduceMq.addEventListener === "function") reduceMq.addEventListener("change", onMotionChange);
      else if (typeof reduceMq.addListener === "function") reduceMq.addListener(onMotionChange);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(invalidateAndSchedule).catch(() => {});
    }
    tick();
    if (hadFallback) {
      window.dispatchEvent(new CustomEvent("mk:layoutchange"));
      if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === "function") {
        window.requestAnimationFrame(() => window.ScrollTrigger.refresh());
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootSkillsLab);
  } else {
    bootSkillsLab();
  }
})();
