/* ==========================================================================
   Rizaldi Sakim Suhadi — Ethereal Glass 3D Portfolio
   Resume data sourced strictly from the provided resume PDF.
   ========================================================================== */

(() => {
  "use strict";

  const RESUME = {
    name: "Rizaldi Sakim Suhadi",
    wordmark: "RIZALDI",
    location: "Jeddah, Saudi Arabia",
    email: "rizaldisakims@gmail.com",
    phone: "+966567954116",
    linkedinDisplay: "linkedin.com/in/rizaldisakimsuhadi",
    linkedinUrl: "https://linkedin.com/in/rizaldisakimsuhadi",
    portfolioDisplay: "rizaldisakim.github.io/my_portfolio/",
    portfolioUrl: "https://rizaldisakim.github.io/my_portfolio/",

    summaryLead:
      "Computer Science undergraduate and Production Administrator based in Jeddah, Saudi Arabia. I work across Linux system administration, IoT automation, and ERP systems — pairing operational leadership on the production floor with hands-on infrastructure engineering.",

    highlights: [
      { value: "300+", label: "production personnel covered by shift schedules and overtime planning" },
      { value: "10+", label: "supervisors and foremen trained in Dynamics NAV workshops" },
      { value: "19 areas", label: "monitored with stale data detection for Zigbee temperature sensors" },
      { value: "95.28%", label: "telemetry accuracy (4.72% error margin) during long-term IoT testing" },
      { value: "100%", label: "Proxmox cluster uptime with zero critical incidents during internship" },
      { value: "7", label: "certifications across systems, cloud, security, and SQL" }
    ],

    experience: [
      {
        id: "exp-prod-admin",
        shortLabel: "Production Admin",
        role: "Production Administrator",
        company: "Pinehill Arabia Food Ltd.",
        period: "April 2022 – Present",
        location: "Jeddah, Saudi Arabia",
        group: "pinehill",
        bullets: [
          "Executed daily data reconciliation and posted material consumption/output into Microsoft Dynamics NAV.",
          "Managed shift schedules and overtime planning for 300+ production personnel.",
          "Verified and submitted attendance, overtime, and incentive logs to HR/Accounting for payroll.",
          "Conducted monthly stock opnames and processed Purchase Requisitions (PR) for production/maintenance.",
          "Led Dynamics NAV workshops for 10+ supervisors/foremen to accelerate posting and PR workflows."
        ]
      },
      {
        id: "exp-iiot",
        shortLabel: "IIoT Support",
        role: "IIoT Development Support",
        company: "Pinehill Arabia Food Ltd.",
        period: "November 2025 – Present",
        location: "Jeddah, Saudi Arabia",
        group: "pinehill",
        bullets: [
          "Monitored daily Zigbee sensors uptime and engineered Python/Node-RED scripts to dispatch automated Telegram alert reports.",
          "Implemented stale data detection algorithms (4-hour inactivity threshold) for Zigbee temperature sensors, improving offline node visibility across 19 areas.",
          "Designed an ERD with the production supervisor, integrating real-time IoT telemetry data with daily production reports.",
          "Researched and deployed an IoT-based temperature monitoring system on an Ubuntu-powered Raspberry Pi edge device using Zigbee sensors, achieving 95.28% accuracy with an error margin of only 4.72% during long-term telemetry testing."
        ]
      },
      {
        id: "exp-cyber",
        shortLabel: "Cybersecurity Intern",
        role: "Intern Cybersecurity Engineer & Penetration Tester",
        company: "Siber Expert Asia (PT. Keamanan Digital Indonesia)",
        period: "March 2025 – April 2025",
        location: "Yogyakarta (Remote)",
        group: "siber",
        bullets: [
          "Monitored Proxmox cluster performance and tracked weekly metrics, maintaining 100% system uptime with zero critical incidents.",
          "Conducted security assessments and network vulnerability analysis utilizing industry-standard penetration testing tools to identify and mitigate infrastructure risks.",
          "Authored comprehensive penetration testing documentation detailing vulnerability findings and remediation steps."
        ]
      }
    ],

    education: {
      degree: "Bachelor of Computer Science",
      institution: "Universitas Bina Nusantara",
      location: "Jakarta, Indonesia (Online)",
      year: "2023",
      gpa: "3.54 / 4.00"
    },

    certifications: [
      {
        id: "cert-sysint",
        title: "Systems Integrator",
        issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
        year: "2025",
        category: "systems"
      },
      {
        id: "cert-devops",
        title: "DevOps Engineer",
        issuer: "Nurul Fikri Academy",
        year: "2025",
        category: "systems"
      },
      {
        id: "cert-jrpentest",
        title: "Jr Penetration Tester",
        issuer: "TryHackMe",
        year: "2025",
        category: "security"
      },
      {
        id: "cert-xcode",
        title: "Cybersecurity Engineer & Penetration Tester",
        issuer: "X-Code",
        year: "2025",
        category: "security"
      },
      {
        id: "cert-linux",
        title: "Linux Unhatched",
        issuer: "Cisco",
        year: "2025",
        category: "systems"
      },
      {
        id: "cert-aws",
        title: "Cloud Practitioner Essentials AWS",
        issuer: "Dicoding Indonesia and Indosat Ooredoo",
        year: "2023",
        category: "systems"
      },
      {
        id: "cert-sql",
        title: "Structured Query Language",
        issuer: "Dicoding Indonesia",
        year: "2023",
        category: "data"
      }
    ],

    certCategories: [
      { id: "all", label: "All" },
      { id: "systems", label: "Systems & Cloud" },
      { id: "security", label: "Cybersecurity" },
      { id: "data", label: "Data" }
    ],

    skills: [
      {
        id: "skill-devops",
        name: "DevOps",
        items: [
          "Linux System Administration",
          "IoT Automation",
          "AWS",
          "Ubuntu",
          "Docker",
          "Grafana",
          "Node-RED",
          "Virtualization"
        ]
      },
      {
        id: "skill-security",
        name: "Cybersecurity",
        items: [
          "Penetration Testing",
          "Kali Linux",
          "Metasploit",
          "Wireshark",
          "Nmap",
          "Burpsuite"
        ]
      },
      {
        id: "skill-lang",
        name: "Programming Languages",
        items: ["JavaScript", "Python", "C", "Rust", "SQL"]
      }
    ]
  };

  const SUBJECTS = [
    { id: "summary", label: "Summary", key: "gs", num: "1" },
    { id: "experience", label: "Experience", key: "ge", num: "2" },
    { id: "education", label: "Education", key: "gd", num: "3" },
    { id: "certifications", label: "Certifications", key: "gc", num: "4" },
    { id: "skills", label: "Skills", key: "gk", num: "5" },
    { id: "contact", label: "Contact", key: "gx", num: "6" },
    { id: "all", label: "All", key: "ga", num: "7", sepBefore: true }
  ];

  // Clean 6x7 architectural glyphs for seamless solid 3D extruded monolith SVG
  const MONOLITH_GLYPHS = {
    R: [
      "111110",
      "110011",
      "110011",
      "111110",
      "110110",
      "110011",
      "110011"
    ],
    I: [
      "111111",
      "001100",
      "001100",
      "001100",
      "001100",
      "001100",
      "111111"
    ],
    Z: [
      "111111",
      "000011",
      "000110",
      "001100",
      "011000",
      "110000",
      "111111"
    ],
    A: [
      "011110",
      "110011",
      "110011",
      "111111",
      "110011",
      "110011",
      "110011"
    ],
    L: [
      "110000",
      "110000",
      "110000",
      "110000",
      "110000",
      "110000",
      "111111"
    ],
    D: [
      "111110",
      "110011",
      "110011",
      "110011",
      "110011",
      "110011",
      "111110"
    ]
  };

  // Ultra-light 1.35px stroke precision icons
  const LINE_ICONS = {
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5 12 13l8-5.5"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6.6 3.5h3l1.4 4.2-2.1 1.6a13.5 13.5 0 0 0 5.8 5.8l1.6-2.1 4.2 1.4v3A2.5 2.5 0 0 1 18 20C9.7 20 4 14.3 4 6a2.5 2.5 0 0 1 2.6-2.5z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path d="M8 10.5V16M8 7.6v.1M12 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M12 10.5V16"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M3.8 12h16.4M12 3.5c2.6 2.5 3.9 5.3 3.9 8.5s-1.3 6-3.9 8.5c-2.6-2.5-3.9-5.3-3.9-8.5s1.3-6 3.9-8.5z"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6.8A2.3 2.3 0 0 0 13.2 4.5H6.8a2.3 2.3 0 0 0-2.3 2.3v6.4a2.3 2.3 0 0 0 2.3 2.3h1.7"/></svg>`,
    "arrow-up-right": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a6.5 6.5 0 0 0 11 11z"/></svg>`
  };

  const STORAGE_KEYS = {
    subject: "rizaldi_portfolio_subject_v1",
    crt: "rizaldi_portfolio_crt_v1",
    theme: "rizaldi_portfolio_theme_v1"
  };

  const state = {
    activeSubject: "summary",
    expandedExp: {
      "exp-prod-admin": true,
      "exp-iiot": true,
      "exp-cyber": true
    },
    expFilter: "all",
    certFilter: "all",
    expandedCerts: {},
    activeSkillGroups: {
      "skill-devops": true,
      "skill-security": true,
      "skill-lang": true
    },
    eduExpanded: true,
    cursorIndex: 0,
    chord: "",
    chordTimer: null,
    crtOn: false,
    theme: "dark"
  };

  // DOM References
  const elHero = document.getElementById("hero");
  const elWordmark3d = document.getElementById("wordmark-3d");
  const elBorderTracerLayer = document.getElementById("border-tracer-layer");
  const elGlossSweepLayer = document.getElementById("gloss-sweep-layer");
  const elSubjectButtons = document.getElementById("subject-buttons");
  const elStageHeading = document.getElementById("stage-heading");
  const elStageMeta = document.getElementById("stage-meta");
  const elSubtoggleBar = document.getElementById("subtoggle-bar");
  const elStageContent = document.getElementById("stage-content");
  const elStatusMsg = document.getElementById("status-message");
  const elStatusPos = document.getElementById("status-pos");
  const elBtnCrt = document.getElementById("btn-toggle-crt");
  const elBtnTheme = document.getElementById("btn-toggle-theme");
  const elThemeIcon = document.getElementById("theme-icon");
  const elThemeLabel = document.getElementById("theme-label");
  const elBtnShortcuts = document.getElementById("btn-shortcuts");
  const elShortcutsPopover = document.getElementById("shortcuts-popover");
  const elBtnCloseShortcuts = document.getElementById("btn-close-shortcuts");
  const elBtnQuickCopy = document.getElementById("btn-quick-copy-email");
  const elQuickCopyLabel = document.getElementById("quick-copy-label");
  const elBtnFooterPrint = document.getElementById("btn-footer-print");
  const elPrintResume = document.getElementById("print-resume");

  /* ========================================================================
     1. Seamless Sculpted 3D Vector Monolith Wordmark + Pointer Parallax
     ======================================================================== */
  function render3dWordmark() {
    if (!elWordmark3d) return;
    const word = RESUME.wordmark;
    const S = 16; // cell size
    const colsPer = 6;
    const rowsPer = 7;
    const gapCols = 1.25;
    const dx = 13; // 3D oblique extrusion X
    const dy = 18; // 3D oblique extrusion Y
    const padX = 18;
    const padTop = 10;

    const totalCols = word.length * colsPer + (word.length - 1) * gapCols;
    const width = Math.ceil(totalCols * S + dx + padX * 2);
    const height = Math.ceil(rowsPer * S + dy + 42);

    // Build global occupancy map (per letter so letters never merge)
    const cells = [];
    for (let li = 0; li < word.length; li++) {
      const bm = MONOLITH_GLYPHS[word[li]];
      if (!bm) continue;
      const baseX = padX + li * (colsPer + gapCols) * S;
      const has = (r, c) =>
        r >= 0 && r < rowsPer && c >= 0 && c < colsPer && bm[r][c] === "1";

      for (let r = 0; r < rowsPer; r++) {
        for (let c = 0; c < colsPer; c++) {
          if (!has(r, c)) continue;
          cells.push({
            x: baseX + c * S,
            y: padTop + r * S,
            r,
            c,
            topOpen: !has(r - 1, c),
            botOpen: !has(r + 1, c),
            leftOpen: !has(r, c - 1),
            rightOpen: !has(r, c + 1)
          });
        }
      }
    }

    // Painter's order for dx>0, dy>0: draw back-most (largest r, then largest c) walls first
    const wallCells = [...cells].sort((a, b) => (b.y - a.y) || (b.x - a.x));
    const backSil = [];
    const rightWalls = [];
    const botWalls = [];
    const frontFaces = [];
    const rimTops = [];
    const rimLefts = [];

    for (const cell of wallCells) {
      const { x, y, rightOpen, botOpen } = cell;
      backSil.push(
        `<rect x="${x + dx}" y="${y + dy}" width="${S + 0.5}" height="${S + 0.5}" style="fill: var(--wm-back);"/>`
      );
      if (rightOpen) {
        rightWalls.push(
          `<polygon points="${x + S},${y} ${x + S + dx},${y + dy} ${x + S + dx},${y + S + dy} ${x + S},${y + S}" fill="url(#sideRight)" stroke-width="0.4" style="stroke: var(--wm-side-stroke);"/>`
        );
      }
      if (botOpen) {
        botWalls.push(
          `<polygon points="${x},${y + S} ${x + S},${y + S} ${x + S + dx},${y + S + dy} ${x + dx},${y + S + dy}" fill="url(#sideBottom)" stroke-width="0.4" style="stroke: var(--wm-bot-stroke);"/>`
        );
      }
    }

    // Crisp smooth solid front face + specular inner rim edges
    for (const cell of cells) {
      const { x, y, topOpen, leftOpen } = cell;
      frontFaces.push(
        `<rect x="${x}" y="${y}" width="${S + 0.6}" height="${S + 0.6}" fill="url(#frontFace)"/>`
      );
      if (topOpen) {
        rimTops.push(
          `<line x1="${x}" y1="${y + 0.9}" x2="${x + S}" y2="${y + 0.9}" stroke-width="1.8" stroke-linecap="square" style="stroke: var(--wm-rim-top);"/>`
        );
      }
      if (leftOpen) {
        rimLefts.push(
          `<line x1="${x + 0.9}" y1="${y}" x2="${x + 0.9}" y2="${y + S}" stroke-width="1.2" stroke-linecap="square" style="stroke: var(--wm-rim-left);"/>`
        );
      }
    }

    const cx = width / 2;
    const shadowY = padTop + rowsPer * S + dy + 16;

    elWordmark3d.innerHTML =
      `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">` +
      `<defs>` +
      `<linearGradient id="frontFace" x1="0" y1="${padTop}" x2="0" y2="${padTop + rowsPer * S}" gradientUnits="userSpaceOnUse">` +
      `<stop offset="0%" style="stop-color: var(--wm-front-0);"/>` +
      `<stop offset="32%" style="stop-color: var(--wm-front-1);"/>` +
      `<stop offset="72%" style="stop-color: var(--wm-front-2);"/>` +
      `<stop offset="100%" style="stop-color: var(--wm-front-3);"/>` +
      `</linearGradient>` +
      `<linearGradient id="sideRight" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0%" style="stop-color: var(--wm-side-0);"/>` +
      `<stop offset="55%" style="stop-color: var(--wm-side-1);"/>` +
      `<stop offset="100%" style="stop-color: var(--wm-side-2);"/>` +
      `</linearGradient>` +
      `<linearGradient id="sideBottom" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0%" style="stop-color: var(--wm-bot-0);"/>` +
      `<stop offset="100%" style="stop-color: var(--wm-bot-1);"/>` +
      `</linearGradient>` +
      `<radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">` +
      `<stop offset="0%" style="stop-color: var(--wm-shadow-0);"/>` +
      `<stop offset="55%" style="stop-color: var(--wm-shadow-1);"/>` +
      `<stop offset="100%" stop-color="rgba(0, 0, 0, 0)"/>` +
      `</radialGradient>` +
      `</defs>` +
      `<ellipse cx="${cx}" cy="${shadowY}" rx="${width * 0.44}" ry="18" fill="url(#floorShadow)"/>` +
      `<g>${backSil.join("")}</g>` +
      `<g>${botWalls.join("")}${rightWalls.join("")}</g>` +
      `<g>${frontFaces.join("")}</g>` +
      `<g>${rimLefts.join("")}${rimTops.join("")}</g>` +
      `</svg>`;
  }

  function setupWordmarkParallax() {
    if (!elHero || !elWordmark3d) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia && window.matchMedia("(hover: none)").matches) return;

    elHero.addEventListener("pointermove", (e) => {
      const rect = elHero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (6 - ny * 16).toFixed(2);
      const ry = (-4 + nx * 18).toFixed(2);
      elWordmark3d.style.setProperty("--tilt-x", `${rx}deg`);
      elWordmark3d.style.setProperty("--tilt-y", `${ry}deg`);
    });

    elHero.addEventListener("pointerleave", () => {
      elWordmark3d.style.setProperty("--tilt-x", "4deg");
      elWordmark3d.style.setProperty("--tilt-y", "-3deg");
    });
  }

  function renderIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      const name = el.getAttribute("data-icon");
      if (LINE_ICONS[name]) el.innerHTML = LINE_ICONS[name];
    });
  }

  /* ========================================================================
     2. Delicate 0.5s Random Perimeter Tracer Animation
     ======================================================================== */
  function startRandomBorderTracer() {
    if (!elBorderTracerLayer) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const selector = [
      ".stage-shell",
      ".island-nav",
      ".quick-pill",
      ".metric-card",
      ".entry-card",
      ".skill-group",
      ".skill-tag",
      ".chip-toggle",
      ".contact-row",
      ".btn-island"
    ].join(", ");

    let lastTarget = null;
    let timerId = null;

    function pickCandidate() {
      const candidates = Array.from(document.querySelectorAll(selector)).filter((el) => {
        if (el.offsetParent === null) return false;
        const rect = el.getBoundingClientRect();
        return (
          rect.width >= 36 &&
          rect.height >= 24 &&
          rect.bottom > 12 &&
          rect.top < window.innerHeight - 12 &&
          rect.right > 12 &&
          rect.left < window.innerWidth - 12
        );
      });
      if (!candidates.length) return null;
      const pool = candidates.length > 1 ? candidates.filter((el) => el !== lastTarget) : candidates;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function launchTrace() {
      if (document.hidden) {
        scheduleNext(1400);
        return;
      }

      const target = pickCandidate();
      if (!target) {
        scheduleNext(1400);
        return;
      }
      lastTarget = target;

      const startRect = target.getBoundingClientRect();
      const cs = window.getComputedStyle(target);
      const rawRadius = parseFloat(cs.borderTopLeftRadius) || 0;
      const pad = 1;
      const w = Math.max(20, Math.round(startRect.width + pad * 2));
      const h = Math.max(18, Math.round(startRect.height + pad * 2));
      const rx = Math.min(Math.round(rawRadius + pad), Math.floor(Math.min(w, h) / 2));

      const startOffset = -[0, 25, 50, 75][Math.floor(Math.random() * 4)];
      const endOffset = startOffset - 100;

      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("class", "border-tracer-svg");
      svg.setAttribute("width", String(w));
      svg.setAttribute("height", String(h));
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      svg.setAttribute("aria-hidden", "true");
      svg.style.setProperty("--trace-start", String(startOffset));
      svg.style.setProperty("--trace-end", String(endOffset));
      svg.style.transform = `translate3d(${Math.round(startRect.left - pad)}px, ${Math.round(startRect.top - pad)}px, 0)`;

      const mkRect = (cls) => {
        const r = document.createElementNS(svgNS, "rect");
        r.setAttribute("class", cls);
        r.setAttribute("x", "1");
        r.setAttribute("y", "1");
        r.setAttribute("width", String(w - 2));
        r.setAttribute("height", String(h - 2));
        r.setAttribute("rx", String(rx));
        r.setAttribute("ry", String(rx));
        r.setAttribute("pathLength", "100");
        return r;
      };

      const glowRect = mkRect("border-tracer-glow");
      const coreRect = mkRect("border-tracer-core");
      svg.appendChild(glowRect);
      svg.appendChild(coreRect);
      elBorderTracerLayer.appendChild(svg);

      let cleaned = false;
      let rafId = null;

      function cleanup() {
        if (cleaned) return;
        cleaned = true;
        if (rafId !== null) cancelAnimationFrame(rafId);
        svg.remove();
      }

      function track() {
        if (cleaned) return;
        if (!target.isConnected) {
          cleanup();
          return;
        }
        const rect = target.getBoundingClientRect();
        svg.style.transform = `translate3d(${Math.round(rect.left - pad)}px, ${Math.round(rect.top - pad)}px, 0)`;
        rafId = requestAnimationFrame(track);
      }

      rafId = requestAnimationFrame(track);
      coreRect.addEventListener("animationend", cleanup, { once: true });
      setTimeout(cleanup, 580);

      scheduleNext(1500 + Math.random() * 1400);
    }

    function scheduleNext(delayMs) {
      if (timerId !== null) clearTimeout(timerId);
      timerId = setTimeout(launchTrace, delayMs);
    }

    scheduleNext(1300);
  }

  /* ========================================================================
     2b. Random Glossy Specular Sheen Sweep Across Visible UI Objects
     ======================================================================== */
  function startRandomGlossSweep() {
    if (!elGlossSweepLayer) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const selector = [
      ".nova-glass",
      ".stage-shell",
      ".island-nav",
      ".quick-pill",
      ".metric-card",
      ".entry-card",
      ".skill-group",
      ".chip-toggle",
      ".contact-row",
      ".theme-toggle-btn",
      ".btn-island"
    ].join(", ");

    let lastTarget = null;
    let timerId = null;

    function pickTarget() {
      const candidates = Array.from(document.querySelectorAll(selector)).filter((el) => {
        if (el.offsetParent === null) return false;
        const rect = el.getBoundingClientRect();
        return (
          rect.width >= 56 &&
          rect.height >= 28 &&
          rect.bottom > 16 &&
          rect.top < window.innerHeight - 16 &&
          rect.right > 16 &&
          rect.left < window.innerWidth - 16
        );
      });
      if (!candidates.length) return null;
      const pool = candidates.length > 1 ? candidates.filter((el) => el !== lastTarget) : candidates;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function launchGloss() {
      if (document.hidden) {
        scheduleNext(2000);
        return;
      }

      const target = pickTarget();
      if (!target) {
        scheduleNext(1800);
        return;
      }
      lastTarget = target;

      const startRect = target.getBoundingClientRect();
      const cs = window.getComputedStyle(target);
      const radius = cs.borderRadius || "16px";

      const wrap = document.createElement("div");
      wrap.className = "gloss-sweep-el";
      wrap.style.width = `${Math.round(startRect.width)}px`;
      wrap.style.height = `${Math.round(startRect.height)}px`;
      wrap.style.borderRadius = radius;
      wrap.style.transform = `translate3d(${Math.round(startRect.left)}px, ${Math.round(startRect.top)}px, 0)`;

      const beam = document.createElement("span");
      beam.className = "gloss-sweep-beam";
      wrap.appendChild(beam);
      elGlossSweepLayer.appendChild(wrap);

      let cleaned = false;
      let rafId = null;

      function cleanup() {
        if (cleaned) return;
        cleaned = true;
        if (rafId !== null) cancelAnimationFrame(rafId);
        wrap.remove();
      }

      function track() {
        if (cleaned) return;
        if (!target.isConnected) {
          cleanup();
          return;
        }
        const rect = target.getBoundingClientRect();
        wrap.style.transform = `translate3d(${Math.round(rect.left)}px, ${Math.round(rect.top)}px, 0)`;
        rafId = requestAnimationFrame(track);
      }

      rafId = requestAnimationFrame(track);
      beam.addEventListener("animationend", cleanup, { once: true });
      setTimeout(cleanup, 980);

      scheduleNext(1900 + Math.random() * 1800);
    }

    function scheduleNext(delayMs) {
      if (timerId !== null) clearTimeout(timerId);
      timerId = setTimeout(launchGloss, delayMs);
    }

    scheduleNext(1600);
  }

  /* ========================================================================
     3. Helpers & Preferences
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setStatus(msg) {
    elStatusMsg.textContent = msg;
  }

  async function copyText(text, label, buttonEl) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setStatus(`Copied ${label}: ${text}`);
      if (buttonEl) {
        const orig = buttonEl.textContent;
        buttonEl.textContent = "Copied";
        setTimeout(() => {
          buttonEl.textContent = orig;
        }, 1200);
      }
    } catch {
      setStatus(`Copy failed — ${text}`);
    }
  }

  function setTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    const isLight = state.theme === "light";
    if (elBtnTheme) {
      elBtnTheme.setAttribute("aria-pressed", String(isLight));
      elThemeLabel.textContent = isLight ? "Black Mode" : "White Mode";
      elThemeIcon.innerHTML = isLight ? LINE_ICONS.moon : LINE_ICONS.sun;
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", isLight ? "#f7f7f8" : "#050506");
    try {
      localStorage.setItem(STORAGE_KEYS.theme, state.theme);
    } catch {
      /* ignore */
    }
  }

  function setCrt(on) {
    state.crtOn = Boolean(on);
    document.body.classList.toggle("crt-on", state.crtOn);
    document.body.classList.toggle("crt-off", !state.crtOn);
    elBtnCrt.setAttribute("aria-pressed", String(state.crtOn));
    elBtnCrt.textContent = state.crtOn ? "Scanlines On" : "Scanlines Off";
    try {
      localStorage.setItem(STORAGE_KEYS.crt, state.crtOn ? "1" : "0");
    } catch {
      /* ignore */
    }
  }

  function setShortcutsOpen(open) {
    elShortcutsPopover.hidden = !open;
    elBtnShortcuts.setAttribute("aria-expanded", String(open));
  }

  function syncUrlHash(id) {
    const next = `#${id}`;
    if (window.location.hash !== next) {
      history.replaceState(null, "", next);
    }
  }

  /* ========================================================================
     4. Fluid Island Navigation
     ======================================================================== */
  function renderSubjectNav() {
    elSubjectButtons.innerHTML = "";
    SUBJECTS.forEach((subject) => {
      if (subject.sepBefore) {
        const sep = document.createElement("span");
        sep.className = "island-sep";
        sep.setAttribute("aria-hidden", "true");
        elSubjectButtons.appendChild(sep);
      }

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "subject-btn";
      btn.dataset.subject = subject.id;
      btn.setAttribute("aria-pressed", String(state.activeSubject === subject.id));
      btn.setAttribute("aria-controls", "stage-content");
      btn.title = `${subject.label} (${subject.num} or ${subject.key})`;
      btn.textContent = subject.label;
      btn.addEventListener("click", () => selectSubject(subject.id, true));
      elSubjectButtons.appendChild(btn);
    });
  }

  function selectSubject(id, announce) {
    if (!SUBJECTS.some((s) => s.id === id)) return;
    state.activeSubject = id;
    state.cursorIndex = 0;

    try {
      localStorage.setItem(STORAGE_KEYS.subject, id);
    } catch {
      /* ignore */
    }
    syncUrlHash(id);
    renderSubjectNav();
    renderSubtoggleBar();
    renderStage(true);

    if (announce) {
      const label = SUBJECTS.find((s) => s.id === id)?.label || id;
      setStatus(`Viewing ${label}`);
    }
  }

  /* ========================================================================
     5. Contextual Sub-Subject Toggle Bar
     ======================================================================== */
  function makeChip(label, count, pressed, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-toggle";
    btn.setAttribute("aria-pressed", String(pressed));
    btn.innerHTML =
      `<span>${escapeHtml(label)}</span>` +
      (count !== null ? `<span class="chip-count">${count}</span>` : "");
    btn.addEventListener("click", onClick);
    return btn;
  }

  function renderSubtoggleBar() {
    elSubtoggleBar.innerHTML = "";
    const subject = state.activeSubject;

    if (subject === "experience") {
      elSubtoggleBar.hidden = false;
      const lbl = document.createElement("span");
      lbl.className = "subtoggle-label";
      lbl.textContent = "Filter";
      elSubtoggleBar.appendChild(lbl);

      [
        { id: "all", label: "All", count: RESUME.experience.length },
        { id: "pinehill", label: "Pinehill", count: RESUME.experience.filter((e) => e.group === "pinehill").length },
        { id: "siber", label: "Siber Expert", count: RESUME.experience.filter((e) => e.group === "siber").length }
      ].forEach((f) => {
        elSubtoggleBar.appendChild(
          makeChip(f.label, f.count, state.expFilter === f.id, () => {
            state.expFilter = f.id;
            state.cursorIndex = 0;
            renderSubtoggleBar();
            renderStage(false);
            setStatus(`Filtered experience: ${f.label}`);
          })
        );
      });

      const allOpen = RESUME.experience.every((e) => state.expandedExp[e.id]);
      const bulk = makeChip(allOpen ? "Collapse All" : "Expand All", null, false, () => {
        const next = !allOpen;
        RESUME.experience.forEach((e) => {
          state.expandedExp[e.id] = next;
        });
        renderSubtoggleBar();
        renderStage(false);
        setStatus(next ? "Expanded all roles" : "Collapsed all roles");
      });
      bulk.classList.add("subtoggle-action");
      elSubtoggleBar.appendChild(bulk);
      return;
    }

    if (subject === "certifications") {
      elSubtoggleBar.hidden = false;
      const lbl = document.createElement("span");
      lbl.className = "subtoggle-label";
      lbl.textContent = "Subject";
      elSubtoggleBar.appendChild(lbl);

      RESUME.certCategories.forEach((cat) => {
        const count =
          cat.id === "all"
            ? RESUME.certifications.length
            : RESUME.certifications.filter((c) => c.category === cat.id).length;

        elSubtoggleBar.appendChild(
          makeChip(cat.label, count, state.certFilter === cat.id, () => {
            state.certFilter = cat.id;
            state.cursorIndex = 0;
            renderSubtoggleBar();
            renderStage(false);
            setStatus(`Showing ${count} ${cat.label.toLowerCase()} certification${count === 1 ? "" : "s"}`);
          })
        );
      });
      return;
    }

    if (subject === "skills") {
      elSubtoggleBar.hidden = false;
      const lbl = document.createElement("span");
      lbl.className = "subtoggle-label";
      lbl.textContent = "Groups";
      elSubtoggleBar.appendChild(lbl);

      RESUME.skills.forEach((group) => {
        const active = Boolean(state.activeSkillGroups[group.id]);
        elSubtoggleBar.appendChild(
          makeChip(group.name, group.items.length, active, () => {
            state.activeSkillGroups[group.id] = !active;
            state.cursorIndex = 0;
            renderSubtoggleBar();
            renderStage(false);
            setStatus(`${!active ? "Shown" : "Hidden"}: ${group.name}`);
          })
        );
      });

      const reset = makeChip("Reset All", null, false, () => {
        RESUME.skills.forEach((g) => (state.activeSkillGroups[g.id] = true));
        renderSubtoggleBar();
        renderStage(false);
        setStatus("All skill groups enabled");
      });
      reset.classList.add("subtoggle-action");
      elSubtoggleBar.appendChild(reset);
      return;
    }

    elSubtoggleBar.hidden = true;
  }

  /* ========================================================================
     6. Content Section Renderers
     ======================================================================== */
  function createSummaryBlock(showJumps) {
    const wrap = document.createDocumentFragment();
    const lead = document.createElement("p");
    lead.className = "summary-lead";
    lead.textContent = RESUME.summaryLead;
    wrap.appendChild(lead);

    const grid = document.createElement("div");
    grid.className = "metrics-grid";
    RESUME.highlights.forEach((h) => {
      const card = document.createElement("div");
      card.className = "metric-card focusable-item";
      card.innerHTML =
        `<span class="metric-value">${escapeHtml(h.value)}</span>` +
        `<span class="metric-label">${escapeHtml(h.label)}</span>`;
      grid.appendChild(card);
    });
    wrap.appendChild(grid);

    if (showJumps) {
      const lbl = document.createElement("p");
      lbl.className = "section-label";
      lbl.textContent = "Explore sections";
      wrap.appendChild(lbl);

      const row = document.createElement("div");
      row.className = "jump-row";
      [
        { id: "experience", label: "Experience" },
        { id: "education", label: "Education" },
        { id: "certifications", label: "Certifications" },
        { id: "skills", label: "Skills" },
        { id: "contact", label: "Contact" }
      ].forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chip-toggle";
        btn.textContent = item.label;
        btn.addEventListener("click", () => selectSubject(item.id, true));
        row.appendChild(btn);
      });
      wrap.appendChild(row);
    }

    return wrap;
  }

  function createExperienceBlock(ignoreFilter) {
    const wrap = document.createDocumentFragment();
    const roles = ignoreFilter || state.expFilter === "all"
      ? RESUME.experience
      : RESUME.experience.filter((e) => e.group === state.expFilter);

    roles.forEach((exp) => {
      const isExpanded = Boolean(state.expandedExp[exp.id]);
      const card = document.createElement("article");
      card.className = "entry-card focusable-item";

      card.innerHTML =
        `<button type="button" class="entry-trigger" aria-expanded="${isExpanded}" data-exp-id="${exp.id}">` +
        `<span class="entry-title-wrap">` +
        `<span class="entry-title">${escapeHtml(exp.role)}</span>` +
        `<span class="entry-sub">${escapeHtml(exp.company)} · ${escapeHtml(exp.location)}</span>` +
        `</span>` +
        `<span class="entry-right">` +
        `<span class="entry-meta">${escapeHtml(exp.period)}</span>` +
        `<span class="entry-chevron" aria-hidden="true">+</span>` +
        `</span>` +
        `</button>` +
        (isExpanded
          ? `<div class="entry-body"><ul class="entry-list">${exp.bullets.map((b) => `<li><span>${escapeHtml(b)}</span></li>`).join("")}</ul></div>`
          : "");

      card.querySelector(".entry-trigger").addEventListener("click", () => {
        state.expandedExp[exp.id] = !isExpanded;
        renderSubtoggleBar();
        renderStage(false);
        setStatus(`${!isExpanded ? "Expanded" : "Collapsed"}: ${exp.shortLabel}`);
      });

      wrap.appendChild(card);
    });

    return wrap;
  }

  function createEducationBlock() {
    const wrap = document.createDocumentFragment();
    const ed = RESUME.education;
    const isExpanded = state.eduExpanded;
    const card = document.createElement("article");
    card.className = "entry-card focusable-item";

    card.innerHTML =
      `<button type="button" class="entry-trigger" aria-expanded="${isExpanded}">` +
      `<span class="entry-title-wrap">` +
      `<span class="entry-title">${escapeHtml(ed.degree)}</span>` +
      `<span class="entry-sub">${escapeHtml(ed.institution)} · ${escapeHtml(ed.location)}</span>` +
      `</span>` +
      `<span class="entry-right">` +
      `<span class="entry-meta">${escapeHtml(ed.year)} · GPA ${escapeHtml(ed.gpa)}</span>` +
      `<span class="entry-chevron" aria-hidden="true">+</span>` +
      `</span>` +
      `</button>` +
      (isExpanded
        ? `<div class="entry-body"><div class="detail-grid">` +
          `<div class="detail-item"><span class="detail-key">Institution</span><span class="detail-val">${escapeHtml(ed.institution)}</span></div>` +
          `<div class="detail-item"><span class="detail-key">Location</span><span class="detail-val">${escapeHtml(ed.location)}</span></div>` +
          `<div class="detail-item"><span class="detail-key">Start Year</span><span class="detail-val">${escapeHtml(ed.year)}</span></div>` +
          `<div class="detail-item"><span class="detail-key">GPA</span><span class="detail-val">${escapeHtml(ed.gpa)}</span></div>` +
          `</div></div>`
        : "");

    card.querySelector(".entry-trigger").addEventListener("click", () => {
      state.eduExpanded = !state.eduExpanded;
      renderStage(false);
      setStatus(state.eduExpanded ? "Expanded education details" : "Collapsed education details");
    });

    wrap.appendChild(card);
    return wrap;
  }

  function createCertificationsBlock(ignoreFilter) {
    const wrap = document.createDocumentFragment();
    const list = ignoreFilter || state.certFilter === "all"
      ? RESUME.certifications
      : RESUME.certifications.filter((c) => c.category === state.certFilter);

    const catLabelMap = {
      systems: "Systems & Cloud",
      security: "Cybersecurity",
      data: "Data"
    };

    list.forEach((cert) => {
      const expanded = Boolean(state.expandedCerts[cert.id]);
      const card = document.createElement("article");
      card.className = "entry-card cert-card focusable-item";

      card.innerHTML =
        `<button type="button" class="entry-trigger" aria-expanded="${expanded}">` +
        `<span class="entry-title-wrap">` +
        `<span class="entry-title">${escapeHtml(cert.title)}</span>` +
        `<span class="entry-sub">${escapeHtml(cert.issuer)}</span>` +
        `</span>` +
        `<span class="entry-right">` +
        `<span class="entry-meta">${escapeHtml(catLabelMap[cert.category])} · ${escapeHtml(cert.year)}</span>` +
        `<span class="entry-chevron" aria-hidden="true">+</span>` +
        `</span>` +
        `</button>` +
        (expanded
          ? `<div class="entry-body"><div class="detail-grid">` +
            `<div class="detail-item"><span class="detail-key">Issuer</span><span class="detail-val">${escapeHtml(cert.issuer)}</span></div>` +
            `<div class="detail-item"><span class="detail-key">Subject Area</span><span class="detail-val">${escapeHtml(catLabelMap[cert.category])}</span></div>` +
            `<div class="detail-item"><span class="detail-key">Year</span><span class="detail-val">${escapeHtml(cert.year)}</span></div>` +
            `</div></div>`
          : "");

      card.querySelector(".entry-trigger").addEventListener("click", () => {
        state.expandedCerts[cert.id] = !expanded;
        renderStage(false);
        setStatus(`${!expanded ? "Opened" : "Closed"} ${cert.title}`);
      });

      wrap.appendChild(card);
    });

    return wrap;
  }

  function createSkillsBlock(ignoreToggles) {
    const wrap = document.createDocumentFragment();
    const groups = ignoreToggles
      ? RESUME.skills
      : RESUME.skills.filter((g) => state.activeSkillGroups[g.id]);

    if (!groups.length) {
      const empty = document.createElement("p");
      empty.className = "empty-note";
      empty.textContent = "All skill groups are hidden. Select a group above or click Reset All.";
      wrap.appendChild(empty);
      return wrap;
    }

    groups.forEach((group) => {
      const box = document.createElement("section");
      box.className = "skill-group focusable-item";
      box.innerHTML =
        `<div class="skill-group-head">` +
        `<span class="skill-group-title">${escapeHtml(group.name)}</span>` +
        `<span class="skill-group-count">${group.items.length} skills</span>` +
        `</div>` +
        `<div class="skill-tags">${group.items.map((item) => `<span class="skill-tag">${escapeHtml(item)}</span>`).join("")}</div>`;
      wrap.appendChild(box);
    });

    return wrap;
  }

  function createContactBlock() {
    const wrap = document.createDocumentFragment();
    const list = document.createElement("div");
    list.className = "contact-list";

    const rows = [
      { key: "Location", val: RESUME.location, href: null, copy: null },
      { key: "Email", val: RESUME.email, href: `mailto:${RESUME.email}`, copy: "email" },
      { key: "Phone", val: RESUME.phone, href: `tel:${RESUME.phone}`, copy: "phone" },
      { key: "LinkedIn", val: RESUME.linkedinDisplay, href: RESUME.linkedinUrl, external: true, copy: null },
      { key: "Portfolio", val: RESUME.portfolioDisplay, href: RESUME.portfolioUrl, external: true, copy: null }
    ];

    rows.forEach((r) => {
      const row = document.createElement("div");
      row.className = "contact-row focusable-item";
      const valHtml = r.href
        ? `<a class="contact-val" href="${escapeHtml(r.href)}"${r.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(r.val)}</a>`
        : `<span class="contact-val">${escapeHtml(r.val)}</span>`;
      const btnHtml = r.copy
        ? `<button type="button" class="micro-pill" data-copy="${escapeHtml(r.val)}" data-copy-label="${escapeHtml(r.copy)}">Copy</button>`
        : "";
      row.innerHTML = `<div class="contact-info"><span class="contact-key">${escapeHtml(r.key)}</span>${valHtml}</div>${btnHtml}`;
      const copyBtn = row.querySelector("[data-copy]");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => copyText(r.val, r.copy, copyBtn));
      }
      list.appendChild(row);
    });

    wrap.appendChild(list);

    const ctas = document.createElement("div");
    ctas.className = "cta-row";
    ctas.innerHTML =
      `<a class="btn-island btn-primary" href="mailto:${escapeHtml(RESUME.email)}">` +
      `<span>Send Email</span>` +
      `<span class="btn-icon-circle">${LINE_ICONS["arrow-up-right"]}</span>` +
      `</a>` +
      `<button type="button" class="btn-island" id="btn-stage-print">` +
      `<span>Print Resume</span>` +
      `<span class="btn-icon-circle">${LINE_ICONS["arrow-up-right"]}</span>` +
      `</button>`;
    ctas.querySelector("#btn-stage-print").addEventListener("click", () => window.print());
    wrap.appendChild(ctas);

    return wrap;
  }

  function addSectionLabel(frag, title) {
    const div = document.createElement("div");
    div.className = "all-divider";
    frag.appendChild(div);
    const lbl = document.createElement("p");
    lbl.className = "section-label";
    lbl.textContent = title;
    frag.appendChild(lbl);
  }

  /* ========================================================================
     7. Stage Renderer & Cursor Sync
     ======================================================================== */
  function renderStage(animate) {
    const subject = state.activeSubject;
    const frag = document.createDocumentFragment();

    if (subject === "summary") {
      elStageHeading.textContent = "Summary";
      elStageMeta.textContent = `${RESUME.highlights.length} highlights`;
      frag.appendChild(createSummaryBlock(true));
    } else if (subject === "experience") {
      const count = state.expFilter === "all"
        ? RESUME.experience.length
        : RESUME.experience.filter((e) => e.group === state.expFilter).length;
      elStageHeading.textContent = "Experience";
      elStageMeta.textContent = `${count} role${count === 1 ? "" : "s"}`;
      frag.appendChild(createExperienceBlock(false));
    } else if (subject === "education") {
      elStageHeading.textContent = "Education";
      elStageMeta.textContent = `GPA ${RESUME.education.gpa}`;
      frag.appendChild(createEducationBlock());
    } else if (subject === "certifications") {
      const count = state.certFilter === "all"
        ? RESUME.certifications.length
        : RESUME.certifications.filter((c) => c.category === state.certFilter).length;
      elStageHeading.textContent = "Certifications";
      elStageMeta.textContent = `${count} credential${count === 1 ? "" : "s"}`;
      frag.appendChild(createCertificationsBlock(false));
    } else if (subject === "skills") {
      const shown = RESUME.skills
        .filter((g) => state.activeSkillGroups[g.id])
        .reduce((sum, g) => sum + g.items.length, 0);
      elStageHeading.textContent = "Skills";
      elStageMeta.textContent = `${shown} skills shown`;
      frag.appendChild(createSkillsBlock(false));
    } else if (subject === "contact") {
      elStageHeading.textContent = "Contact";
      elStageMeta.textContent = RESUME.location;
      frag.appendChild(createContactBlock());
    } else if (subject === "all") {
      elStageHeading.textContent = "Complete Resume";
      elStageMeta.textContent = "All subjects";
      frag.appendChild(createSummaryBlock(false));
      addSectionLabel(frag, "Experience");
      frag.appendChild(createExperienceBlock(true));
      addSectionLabel(frag, "Education");
      frag.appendChild(createEducationBlock());
      addSectionLabel(frag, "Certifications");
      frag.appendChild(createCertificationsBlock(true));
      addSectionLabel(frag, "Skills");
      frag.appendChild(createSkillsBlock(true));
      addSectionLabel(frag, "Contact");
      frag.appendChild(createContactBlock());
    }

    elStageContent.innerHTML = "";
    elStageContent.appendChild(frag);

    if (animate) {
      elStageContent.classList.remove("stage-pane-enter");
      void elStageContent.offsetWidth;
      elStageContent.classList.add("stage-pane-enter");
    }

    updateCursor(false);
  }

  function updateCursor(shouldScroll) {
    const items = Array.from(elStageContent.querySelectorAll(".focusable-item"));
    if (!items.length) {
      elStatusPos.textContent = "0/0";
      return;
    }
    state.cursorIndex = Math.max(0, Math.min(state.cursorIndex, items.length - 1));
    items.forEach((el, idx) => {
      el.classList.toggle("is-cursor", idx === state.cursorIndex);
    });
    elStatusPos.textContent = `${state.cursorIndex + 1}/${items.length}`;
    if (shouldScroll) {
      items[state.cursorIndex].scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  /* ========================================================================
     8. Printable Resume HTML
     ======================================================================== */
  function buildPrintResume() {
    const expHtml = RESUME.experience
      .map(
        (e) =>
          `<div class="print-role-head"><span>${escapeHtml(e.role)}</span><span>${escapeHtml(e.period)}</span></div>` +
          `<div class="print-role-sub"><span>${escapeHtml(e.company)}</span><span>${escapeHtml(e.location)}</span></div>` +
          `<ul>${e.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
      )
      .join("");

    const certHtml = RESUME.certifications
      .map((c) => `<li><strong>${escapeHtml(c.title)}</strong> — ${escapeHtml(c.issuer)} (${escapeHtml(c.year)})</li>`)
      .join("");

    const skillHtml = RESUME.skills
      .map((s) => `<p style="margin:3px 0"><strong>${escapeHtml(s.name)}:</strong> ${escapeHtml(s.items.join(", "))}</p>`)
      .join("");

    elPrintResume.innerHTML =
      `<h1>${escapeHtml(RESUME.name.toUpperCase())}</h1>` +
      `<p class="print-contact">${escapeHtml(RESUME.location)} · ${escapeHtml(RESUME.email)} · ${escapeHtml(RESUME.phone)} · ${escapeHtml(RESUME.linkedinDisplay)} · ${escapeHtml(RESUME.portfolioDisplay)}</p>` +
      `<h2>Summary</h2>` +
      `<p style="margin:4px 0">Computer Science undergraduate and Production Administrator. Proven expertise in Linux system administration, IoT automation, and ERP systems, combining strong operational leadership with technical infrastructure execution.</p>` +
      `<h2>Experience</h2>${expHtml}` +
      `<h2>Education</h2>` +
      `<div class="print-role-head"><span>${escapeHtml(RESUME.education.degree)}</span><span>${escapeHtml(RESUME.education.year)} · GPA ${escapeHtml(RESUME.education.gpa)}</span></div>` +
      `<p style="margin:2px 0 6px">${escapeHtml(RESUME.education.institution)} · ${escapeHtml(RESUME.education.location)}</p>` +
      `<h2>Certifications</h2><ul>${certHtml}</ul>` +
      `<h2>Skills</h2>${skillHtml}`;
  }

  /* ========================================================================
     9. Keyboard Chord Engine (all shortcuts preserved cleanly)
     ======================================================================== */
  function clearChord() {
    state.chord = "";
    if (state.chordTimer) {
      clearTimeout(state.chordTimer);
      state.chordTimer = null;
    }
    document.querySelectorAll(".is-chord-active").forEach((el) => el.classList.remove("is-chord-active"));
  }

  function triggerIconChord(chord) {
    const target = document.querySelector(`[data-chord="${chord}"]`);
    if (!target) return false;
    target.classList.add("is-chord-active");
    setTimeout(() => target.classList.remove("is-chord-active"), 260);
    target.click();
    return true;
  }

  function handleKeydown(event) {
    const tag = event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    const key = event.key.toLowerCase();

    if (key === "escape") {
      clearChord();
      if (!elShortcutsPopover.hidden) {
        setShortcutsOpen(false);
        return;
      }
      state.expFilter = "all";
      state.certFilter = "all";
      RESUME.skills.forEach((g) => (state.activeSkillGroups[g.id] = true));
      renderSubtoggleBar();
      renderStage(false);
      setStatus("Filters cleared");
      return;
    }

    if (event.key === "?") {
      setShortcutsOpen(elShortcutsPopover.hidden);
      return;
    }

    if (state.chord === "g") {
      if (key === "g") {
        state.chord = "gg";
        setStatus("gg- (e:email p:call l:linkedin w:web c:copy)");
        clearTimeout(state.chordTimer);
        state.chordTimer = setTimeout(clearChord, 1600);
        return;
      }
      const match = SUBJECTS.find((s) => s.key === `g${key}`);
      clearChord();
      if (match) {
        event.preventDefault();
        selectSubject(match.id, true);
      }
      return;
    }

    if (state.chord === "gg") {
      const full = `gg${key}`;
      clearChord();
      if (triggerIconChord(full)) event.preventDefault();
      return;
    }

    if (key === "g") {
      state.chord = "g";
      setStatus("g- (s:summary e:exp d:edu c:cert k:skills x:contact a:all g:links)");
      clearTimeout(state.chordTimer);
      state.chordTimer = setTimeout(clearChord, 1600);
      return;
    }

    const numMatch = SUBJECTS.find((s) => s.num === key);
    if (numMatch) {
      event.preventDefault();
      selectSubject(numMatch.id, true);
      return;
    }

    if (key === "c") {
      setCrt(!state.crtOn);
      setStatus(`Scanlines ${state.crtOn ? "on" : "off"}`);
      return;
    }

    if (key === "t") {
      setTheme(state.theme === "light" ? "dark" : "light");
      setStatus(state.theme === "light" ? "Theme: White / Black ink" : "Theme: Black / White ink");
      return;
    }

    if (key === "j" || event.key === "ArrowDown") {
      event.preventDefault();
      state.cursorIndex += 1;
      updateCursor(true);
      return;
    }

    if (key === "k" || event.key === "ArrowUp") {
      event.preventDefault();
      state.cursorIndex -= 1;
      updateCursor(true);
      return;
    }

    if (key === "l" || (event.key === "Enter" && (tag === "BODY" || event.target === elStageContent))) {
      const items = elStageContent.querySelectorAll(".focusable-item");
      const current = items[state.cursorIndex];
      if (!current) return;
      const action = current.querySelector("button, a");
      if (action) {
        event.preventDefault();
        action.click();
      }
    }
  }

  /* ========================================================================
     10. Init
     ======================================================================== */
  function init() {
    render3dWordmark();
    setupWordmarkParallax();
    renderIcons();
    buildPrintResume();

    try {
      setTheme(localStorage.getItem(STORAGE_KEYS.theme) || "dark");
    } catch {
      setTheme("dark");
    }

    try {
      setCrt(localStorage.getItem(STORAGE_KEYS.crt) === "1");
    } catch {
      setCrt(false);
    }

    const hashSubject = window.location.hash.replace(/^#/, "").trim();
    let initial = "summary";
    if (SUBJECTS.some((s) => s.id === hashSubject)) {
      initial = hashSubject;
    } else {
      try {
        const saved = localStorage.getItem(STORAGE_KEYS.subject);
        if (saved && SUBJECTS.some((s) => s.id === saved)) initial = saved;
      } catch {
        /* ignore */
      }
    }

    renderSubjectNav();
    selectSubject(initial, false);

    if (elBtnTheme) {
      elBtnTheme.addEventListener("click", () => {
        setTheme(state.theme === "light" ? "dark" : "light");
        setStatus(state.theme === "light" ? "Theme: White / Black ink" : "Theme: Black / White ink");
      });
    }
    elBtnQuickCopy.addEventListener("click", () => copyText(RESUME.email, "email", elQuickCopyLabel));
    elBtnFooterPrint.addEventListener("click", () => window.print());
    elBtnCrt.addEventListener("click", () => {
      setCrt(!state.crtOn);
      setStatus(`Scanlines ${state.crtOn ? "on" : "off"}`);
    });
    elBtnShortcuts.addEventListener("click", () => setShortcutsOpen(elShortcutsPopover.hidden));
    elBtnCloseShortcuts.addEventListener("click", () => setShortcutsOpen(false));

    window.addEventListener("hashchange", () => {
      const next = window.location.hash.replace(/^#/, "").trim();
      if (SUBJECTS.some((s) => s.id === next) && next !== state.activeSubject) {
        selectSubject(next, true);
      }
    });

    document.addEventListener("keydown", handleKeydown);
    startRandomBorderTracer();
    startRandomGlossSweep();
  }

  init();
})();
