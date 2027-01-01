/* ==========================================================================
   Rizaldi Sakim Suhadi — Original Orbital Sky Portfolio
   Swirling cosmic canvas + shooting stars + Web Audio sky ambience
   ========================================================================== */

(() => {
  "use strict";

  const RESUME = {
    name: "Rizaldi Sakim Suhadi",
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
      { id: "cert-sysint", title: "Systems Integrator", issuer: "Badan Nasional Sertifikasi Profesi (BNSP)", year: "2025", category: "systems" },
      { id: "cert-devops", title: "DevOps Engineer", issuer: "Nurul Fikri Academy", year: "2025", category: "systems" },
      { id: "cert-jrpentest", title: "Jr Penetration Tester", issuer: "TryHackMe", year: "2025", category: "security" },
      { id: "cert-xcode", title: "Cybersecurity Engineer & Penetration Tester", issuer: "X-Code", year: "2025", category: "security" },
      { id: "cert-linux", title: "Linux Unhatched", issuer: "Cisco", year: "2025", category: "systems" },
      { id: "cert-aws", title: "Cloud Practitioner Essentials AWS", issuer: "Dicoding Indonesia and Indosat Ooredoo", year: "2023", category: "systems" },
      { id: "cert-sql", title: "Structured Query Language", issuer: "Dicoding Indonesia", year: "2023", category: "data" }
    ],

    certCategories: [
      { id: "all", label: "All" },
      { id: "systems", label: "Systems & Cloud" },
      { id: "security", label: "Cybersecurity" },
      { id: "data", label: "Data" }
    ],

    skills: [
      { id: "skill-devops", name: "DevOps", items: ["Linux System Administration", "IoT Automation", "AWS", "Ubuntu", "Docker", "Grafana", "Node-RED", "Virtualization"] },
      { id: "skill-security", name: "Cybersecurity", items: ["Penetration Testing", "Kali Linux", "Metasploit", "Wireshark", "Nmap", "Burpsuite"] },
      { id: "skill-lang", name: "Programming Languages", items: ["JavaScript", "Python", "C", "Rust", "SQL"] }
    ]
  };

  const SUBJECTS = [
    { id: "summary", label: "Summary", key: "gs", num: "1" },
    { id: "experience", label: "Experience", key: "ge", num: "2" },
    { id: "education", label: "Education", key: "gd", num: "3" },
    { id: "certifications", label: "Certifications", key: "gc", num: "4" },
    { id: "skills", label: "Skills", key: "gk", num: "5" },
    { id: "contact", label: "Contact", key: "gx", num: "6" },
    { id: "all", label: "All", key: "ga", num: "7" }
  ];

  // Original minimalist Orbital Node emblem (unique to Rizaldi)
  const ICONS = {
    orbit: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="3.6" fill="currentColor"/><ellipse cx="16" cy="16" rx="12.2" ry="4.9" stroke="currentColor" stroke-width="1.6" transform="rotate(-28 16 16)"/><circle cx="25.8" cy="10.8" r="2.1" fill="currentColor"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5 12 13l8-5.5"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.6 3.5h3l1.4 4.2-2.1 1.6a13.5 13.5 0 0 0 5.8 5.8l1.6-2.1 4.2 1.4v3A2.5 2.5 0 0 1 18 20C9.7 20 4 14.3 4 6a2.5 2.5 0 0 1 2.6-2.5z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path d="M8 10.5V16M8 7.6v.1M12 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M12 10.5V16"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M3.8 12h16.4M12 3.5c2.6 2.5 3.9 5.3 3.9 8.5s-1.3 6-3.9 8.5c-2.6-2.5-3.9-5.3-3.9-8.5s1.3-6 3.9-8.5z"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6.8A2.3 2.3 0 0 0 13.2 4.5H6.8a2.3 2.3 0 0 0-2.3 2.3v6.4a2.3 2.3 0 0 0 2.3 2.3h1.7"/></svg>`,
    "arrow-up-right": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>`,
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
    expandedExp: { "exp-prod-admin": true, "exp-iiot": true, "exp-cyber": true },
    expFilter: "all",
    certFilter: "all",
    expandedCerts: {},
    activeSkillGroups: { "skill-devops": true, "skill-security": true, "skill-lang": true },
    eduExpanded: true,
    cursorIndex: 0,
    chord: "",
    chordTimer: null,
    crtOn: false,
    theme: "dark",
    audioOn: false
  };

  // DOM References
  const elCanvas = document.getElementById("sky-canvas");
  const elSubjectButtons = document.getElementById("subject-buttons");
  const elMobileSubjectButtons = document.getElementById("mobile-subject-buttons");
  const elMobileMenu = document.getElementById("mobile-menu-overlay");
  const elBtnMobileMenu = document.getElementById("btn-mobile-menu");
  const elBrandLink = document.getElementById("brand-link");
  const elStageShell = document.getElementById("stage-shell");
  const elStageHeading = document.getElementById("stage-heading");
  const elStageMeta = document.getElementById("stage-meta");
  const elSubtoggleBar = document.getElementById("subtoggle-bar");
  const elStageContent = document.getElementById("stage-content");
  const elStatusMsg = document.getElementById("status-message");
  const elStatusPos = document.getElementById("status-pos");
  const elBtnAudio = document.getElementById("btn-toggle-audio");
  const elAudioLabel = document.getElementById("audio-label");
  const elBtnTheme = document.getElementById("btn-toggle-theme");
  const elThemeIcon = document.getElementById("theme-icon");
  const elBtnNavPrint = document.getElementById("btn-nav-print");
  const elBtnEnter = document.getElementById("btn-enter-portfolio");
  const elBtnQuickCopy = document.getElementById("btn-quick-copy-email");
  const elQuickCopyLabel = document.getElementById("quick-copy-label");
  const elBtnCrt = document.getElementById("btn-toggle-crt");
  const elBtnShortcuts = document.getElementById("btn-shortcuts");
  const elShortcutsPopover = document.getElementById("shortcuts-popover");
  const elBtnCloseShortcuts = document.getElementById("btn-close-shortcuts");
  const elBtnFooterPrint = document.getElementById("btn-footer-print");
  const elPrintResume = document.getElementById("print-resume");

  /* ========================================================================
     1. Swirling Starfield + Shooting Stars Canvas Engine
     ======================================================================== */
  function startSkyCanvas() {
    if (!elCanvas) return;
    const ctx = elCanvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let lastTime = 0;

    // Swirling orbital particles
    const STAR_COUNT = 135;
    const stars = [];

    // Active shooting stars (comets with smooth tapering luminous tails)
    const meteors = [];
    let meteorCooldown = 0.8;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      elCanvas.width = Math.floor(width * dpr);
      elCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seedStars() {
      stars.length = 0;
      const maxR = Math.hypot(width, height) * 0.62;
      for (let i = 0; i < STAR_COUNT; i++) {
        const radius = 65 + Math.pow(Math.random(), 0.72) * maxR;
        const angle = Math.random() * Math.PI * 2;
        stars.push({
          radius,
          angle,
          // Inner stars swirl slightly faster than outer stars
          speed: (0.018 + (1 - radius / maxR) * 0.045) * (Math.random() > 0.1 ? 1 : 1.4),
          size: 0.7 + Math.random() * 1.5,
          alpha: 0.16 + Math.random() * 0.56,
          twinklePhase: Math.random() * Math.PI * 2
        });
      }
    }

    function spawnMeteor() {
      const fromRight = Math.random() > 0.35;
      const startX = fromRight
        ? width * (0.35 + Math.random() * 0.75)
        : width * (0.05 + Math.random() * 0.4);
      const startY = -20 + Math.random() * height * 0.32;
      const speed = 420 + Math.random() * 280;
      const angle = fromRight
        ? Math.PI * (0.76 + Math.random() * 0.12)
        : Math.PI * (0.16 + Math.random() * 0.12);

      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        // Gentle orbital curve angular drift so each shooting star arcs softly
        curve: (Math.random() - 0.5) * 0.28,
        length: 95 + Math.random() * 115,
        life: 0,
        maxLife: 1.05 + Math.random() * 0.65
      });
    }

    function drawFrame(dt, timeSec) {
      const isLight = state.theme === "light";
      const rgb = isLight ? "15, 15, 22" : "245, 245, 255";
      ctx.clearRect(0, 0, width, height);

      // Center the swirl behind the right-side hero orbital dial on desktop
      const cx = width >= 960 ? width * 0.74 : width * 0.5;
      const cy = Math.min(height * 0.36, 300);

      // Subtle atmospheric vortex ring glow
      const halo = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.min(width, height) * 0.42);
      if (isLight) {
        halo.addColorStop(0, "rgba(0, 0, 0, 0.045)");
        halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else {
        halo.addColorStop(0, "rgba(255, 255, 255, 0.075)");
        halo.addColorStop(0.5, "rgba(180, 180, 210, 0.025)");
        halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      }
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      // Faint swirling spiral orbital tracks
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.22);
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        const rx = 145 + i * 118;
        const ry = rx * 0.48;
        const rotOffset = timeSec * (0.04 + i * 0.015) * (i % 2 === 0 ? 1 : -1);
        ctx.save();
        ctx.rotate(rotOffset * 0.15);
        ctx.strokeStyle = isLight
          ? `rgba(0, 0, 0, ${(0.065 - i * 0.015).toFixed(3)})`
          : `rgba(255, 255, 255, ${(0.07 - i * 0.016).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // Update & draw swirling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!reduceMotion) s.angle += s.speed * dt;
        const ex = cx + Math.cos(s.angle) * s.radius;
        const ey = cy + Math.sin(s.angle) * s.radius * 0.56;
        if (ex < -10 || ex > width + 10 || ey < -10 || ey > height + 10) continue;

        const twinkle = 0.72 + 0.28 * Math.sin(timeSec * 1.4 + s.twinklePhase);
        const a = Math.max(0.05, s.alpha * twinkle * (isLight ? 0.55 : 0.9));
        ctx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ex, ey, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Spawn & draw shooting stars with tapering tails
      if (!reduceMotion) {
        meteorCooldown -= dt;
        if (meteorCooldown <= 0 && meteors.length < 3) {
          spawnMeteor();
          meteorCooldown = 1.6 + Math.random() * 2.1;
        }
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.life += dt;
        if (m.life >= m.maxLife) {
          meteors.splice(i, 1);
          continue;
        }

        // Apply slight orbital bend to velocity vector
        const cos = Math.cos(m.curve * dt);
        const sin = Math.sin(m.curve * dt);
        const nvx = m.vx * cos - m.vy * sin;
        const nvy = m.vx * sin + m.vy * cos;
        m.vx = nvx;
        m.vy = nvy;

        m.x += m.vx * dt;
        m.y += m.vy * dt;

        const p = m.life / m.maxLife;
        const fade = p < 0.15 ? p / 0.15 : (1 - p) / 0.85;
        const mag = Math.hypot(m.vx, m.vy) || 1;
        const tx = m.x - (m.vx / mag) * m.length;
        const ty = m.y - (m.vy / mag) * m.length;

        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
        const headAlpha = (isLight ? 0.65 : 0.92) * fade;
        grad.addColorStop(0, `rgba(${rgb}, ${headAlpha.toFixed(3)})`);
        grad.addColorStop(0.32, `rgba(${rgb}, ${(headAlpha * 0.38).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = isLight ? 1.5 : 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();

        // Luminous shooting star head
        ctx.fillStyle = `rgba(${rgb}, ${headAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(ts) {
      if (document.hidden) {
        lastTime = ts;
        rafId = requestAnimationFrame(loop);
        return;
      }
      if (!lastTime) lastTime = ts;
      const dt = Math.min(0.05, (ts - lastTime) / 1000);
      lastTime = ts;
      drawFrame(dt, ts / 1000);
      if (!reduceMotion) {
        rafId = requestAnimationFrame(loop);
      }
    }

    resize();
    seedStars();
    // Pre-seed one visible shooting star on initial paint so the sky feels alive immediately
    spawnMeteor();
    meteors[0].x = width * 0.62;
    meteors[0].y = height * 0.18;
    meteors[0].life = 0.25;
    drawFrame(0.016, 0.5);

    if (!reduceMotion) {
      rafId = requestAnimationFrame(loop);
    }

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        seedStars();
        drawFrame(0.016, performance.now() / 1000);
      }, 120);
    });
  }

  function renderIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      const name = el.getAttribute("data-icon");
      if (ICONS[name]) el.innerHTML = ICONS[name];
    });
  }

  /* ========================================================================
     2. Futuristic Sky-ish Web Audio Synth + Soft UI Chimes
     ======================================================================== */
  const SkyAudio = (() => {
    let ctx = null;
    let masterGain = null;
    let started = false;

    function ensureContext() {
      if (ctx) return true;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(ctx.destination);
      return true;
    }

    function buildAmbience() {
      if (started || !ctx) return;
      started = true;

      const freqs = [261.63, 392.0, 587.33, 880.0];
      const padFilter = ctx.createBiquadFilter();
      padFilter.type = "lowpass";
      padFilter.frequency.value = 920;
      padFilter.Q.value = 0.7;
      padFilter.connect(masterGain);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.value = 0.09;
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain);
      lfoGain.connect(padFilter.frequency);
      lfo.start();

      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.value = f;
        osc.detune.value = (idx - 1.5) * 4;
        g.gain.value = idx === 3 ? 0.09 : 0.14;
        osc.connect(g);
        g.connect(padFilter);
        osc.start();
      });

      const bufferSize = ctx.sampleRate * 2;
      const noiseBuf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.025 * white) / 1.025;
        lastOut = data[i];
      }
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuf;
      noise.loop = true;

      const windFilter = ctx.createBiquadFilter();
      windFilter.type = "bandpass";
      windFilter.frequency.value = 620;
      windFilter.Q.value = 1.4;

      const windGain = ctx.createGain();
      windGain.gain.value = 0.12;

      noise.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(masterGain);
      noise.start();
    }

    function setEnabled(on) {
      if (!ensureContext()) return false;
      if (on) {
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        buildAmbience();
        masterGain.gain.setTargetAtTime(0.055, ctx.currentTime, 0.35);
        playChime(659.25, 0.45);
      } else {
        masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
      }
      return true;
    }

    function playChime(freq = 587.33, duration = 0.24) {
      if (!state.audioOn || !ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.02, now + duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    }

    return { setEnabled, playChime };
  })();

  function toggleAudio() {
    const next = !state.audioOn;
    const ok = SkyAudio.setEnabled(next);
    if (!ok) {
      setStatus("Web Audio unavailable in this browser");
      return;
    }
    state.audioOn = next;
    elBtnAudio.setAttribute("aria-pressed", String(next));
    if (elAudioLabel) elAudioLabel.textContent = next ? "Sky On" : "Sound";
    setStatus(next ? "Futuristic sky ambience enabled" : "Sky ambience muted");
  }

  /* ========================================================================
     3. Helpers, Theme & Popovers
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
    SkyAudio.playChime(783.99, 0.22);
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
        setTimeout(() => { buttonEl.textContent = orig; }, 1200);
      }
    } catch {
      setStatus(`Copy failed — ${text}`);
    }
  }

  function setTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    const isLight = state.theme === "light";
    elBtnTheme.setAttribute("aria-pressed", String(isLight));
    elThemeIcon.innerHTML = isLight ? ICONS.moon : ICONS.sun;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", isLight ? "#f6f6f8" : "#050507");
    try { localStorage.setItem(STORAGE_KEYS.theme, state.theme); } catch { /* ignore */ }
  }

  function setCrt(on) {
    state.crtOn = Boolean(on);
    document.body.classList.toggle("crt-on", state.crtOn);
    document.body.classList.toggle("crt-off", !state.crtOn);
    elBtnCrt.setAttribute("aria-pressed", String(state.crtOn));
    elBtnCrt.textContent = state.crtOn ? "Scanlines On" : "Scanlines Off";
    try { localStorage.setItem(STORAGE_KEYS.crt, state.crtOn ? "1" : "0"); } catch { /* ignore */ }
  }

  function setShortcutsOpen(open) {
    elShortcutsPopover.hidden = !open;
    elBtnShortcuts.setAttribute("aria-expanded", String(open));
  }

  function setMobileMenuOpen(open) {
    elMobileMenu.hidden = !open;
    elBtnMobileMenu.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  function syncUrlHash(id) {
    const next = `#${id}`;
    if (window.location.hash !== next) history.replaceState(null, "", next);
  }

  function scrollToStage() {
    elStageShell.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ========================================================================
     4. Navigation & Subject Toggles
     ======================================================================== */
  function renderNavs() {
    elSubjectButtons.innerHTML = "";
    elMobileSubjectButtons.innerHTML = "";

    SUBJECTS.forEach((subject, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-link";
      btn.dataset.subject = subject.id;
      btn.setAttribute("aria-pressed", String(state.activeSubject === subject.id));
      btn.title = `${subject.label} (${subject.num} or ${subject.key})`;
      btn.textContent = subject.label;
      btn.addEventListener("click", () => selectSubject(subject.id, true, true));
      elSubjectButtons.appendChild(btn);

      const mBtn = document.createElement("button");
      mBtn.type = "button";
      mBtn.className = "mobile-menu-link";
      mBtn.style.setProperty("--d", `${idx * 45}ms`);
      mBtn.setAttribute("aria-pressed", String(state.activeSubject === subject.id));
      mBtn.textContent = subject.label;
      mBtn.addEventListener("click", () => {
        setMobileMenuOpen(false);
        selectSubject(subject.id, true, true);
      });
      elMobileSubjectButtons.appendChild(mBtn);
    });
  }

  function selectSubject(id, announce, shouldScroll) {
    if (!SUBJECTS.some((s) => s.id === id)) return;
    state.activeSubject = id;
    state.cursorIndex = 0;

    try { localStorage.setItem(STORAGE_KEYS.subject, id); } catch { /* ignore */ }
    syncUrlHash(id);
    renderNavs();
    renderSubtoggleBar();
    renderStage(true);

    if (announce) {
      SkyAudio.playChime(523.25 + SUBJECTS.findIndex((s) => s.id === id) * 55, 0.22);
      const label = SUBJECTS.find((s) => s.id === id)?.label || id;
      setStatus(`Viewing ${label}`);
    }
    if (shouldScroll) scrollToStage();
  }

  /* ========================================================================
     5. Per-Subject Sub-Toggle Bar
     ======================================================================== */
  function makeChip(label, count, pressed, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-toggle";
    btn.setAttribute("aria-pressed", String(pressed));
    btn.innerHTML =
      `<span>${escapeHtml(label)}</span>` +
      (count !== null ? `<span class="chip-count">${count}</span>` : "");
    btn.addEventListener("click", () => {
      SkyAudio.playChime(659.25, 0.18);
      onClick();
    });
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
        RESUME.experience.forEach((e) => { state.expandedExp[e.id] = next; });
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
      card.innerHTML = `<span class="metric-value">${escapeHtml(h.value)}</span><span class="metric-label">${escapeHtml(h.label)}</span>`;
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
      ["experience", "education", "certifications", "skills", "contact"].forEach((id) => {
        const meta = SUBJECTS.find((s) => s.id === id);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chip-toggle";
        btn.textContent = meta.label;
        btn.addEventListener("click", () => selectSubject(id, true, false));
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
        `<span class="entry-title-wrap"><span class="entry-title">${escapeHtml(exp.role)}</span><span class="entry-sub">${escapeHtml(exp.company)} · ${escapeHtml(exp.location)}</span></span>` +
        `<span class="entry-right"><span class="entry-meta">${escapeHtml(exp.period)}</span><span class="entry-chevron" aria-hidden="true">+</span></span>` +
        `</button>` +
        (isExpanded ? `<div class="entry-body"><ul class="entry-list">${exp.bullets.map((b) => `<li><span>${escapeHtml(b)}</span></li>`).join("")}</ul></div>` : "");
      card.querySelector(".entry-trigger").addEventListener("click", () => {
        SkyAudio.playChime(isExpanded ? 440 : 622.25, 0.18);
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
      `<span class="entry-title-wrap"><span class="entry-title">${escapeHtml(ed.degree)}</span><span class="entry-sub">${escapeHtml(ed.institution)} · ${escapeHtml(ed.location)}</span></span>` +
      `<span class="entry-right"><span class="entry-meta">${escapeHtml(ed.year)} · GPA ${escapeHtml(ed.gpa)}</span><span class="entry-chevron" aria-hidden="true">+</span></span>` +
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
      SkyAudio.playChime(isExpanded ? 440 : 622.25, 0.18);
      state.eduExpanded = !state.eduExpanded;
      renderStage(false);
    });
    wrap.appendChild(card);
    return wrap;
  }

  function createCertificationsBlock(ignoreFilter) {
    const wrap = document.createDocumentFragment();
    const list = ignoreFilter || state.certFilter === "all"
      ? RESUME.certifications
      : RESUME.certifications.filter((c) => c.category === state.certFilter);
    const catMap = { systems: "Systems & Cloud", security: "Cybersecurity", data: "Data" };

    list.forEach((cert) => {
      const expanded = Boolean(state.expandedCerts[cert.id]);
      const card = document.createElement("article");
      card.className = "entry-card cert-card focusable-item";
      card.innerHTML =
        `<button type="button" class="entry-trigger" aria-expanded="${expanded}">` +
        `<span class="entry-title-wrap"><span class="entry-title">${escapeHtml(cert.title)}</span><span class="entry-sub">${escapeHtml(cert.issuer)}</span></span>` +
        `<span class="entry-right"><span class="entry-meta">${escapeHtml(catMap[cert.category])} · ${escapeHtml(cert.year)}</span><span class="entry-chevron" aria-hidden="true">+</span></span>` +
        `</button>` +
        (expanded
          ? `<div class="entry-body"><div class="detail-grid">` +
            `<div class="detail-item"><span class="detail-key">Issuer</span><span class="detail-val">${escapeHtml(cert.issuer)}</span></div>` +
            `<div class="detail-item"><span class="detail-key">Subject Area</span><span class="detail-val">${escapeHtml(catMap[cert.category])}</span></div>` +
            `<div class="detail-item"><span class="detail-key">Year</span><span class="detail-val">${escapeHtml(cert.year)}</span></div>` +
            `</div></div>`
          : "");
      card.querySelector(".entry-trigger").addEventListener("click", () => {
        SkyAudio.playChime(expanded ? 440 : 622.25, 0.18);
        state.expandedCerts[cert.id] = !expanded;
        renderStage(false);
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
        `<div class="skill-group-head"><span class="skill-group-title">${escapeHtml(group.name)}</span><span class="skill-group-count">${group.items.length} skills</span></div>` +
        `<div class="skill-tags">${group.items.map((item) => `<span class="skill-tag">${escapeHtml(item)}</span>`).join("")}</div>`;
      wrap.appendChild(box);
    });
    return wrap;
  }

  function createContactBlock() {
    const wrap = document.createDocumentFragment();
    const list = document.createElement("div");
    list.className = "contact-list";
    [
      { key: "Location", val: RESUME.location, href: null, copy: null },
      { key: "Email", val: RESUME.email, href: `mailto:${RESUME.email}`, copy: "email" },
      { key: "Phone", val: RESUME.phone, href: `tel:${RESUME.phone}`, copy: "phone" },
      { key: "LinkedIn", val: RESUME.linkedinDisplay, href: RESUME.linkedinUrl, external: true, copy: null },
      { key: "Portfolio", val: RESUME.portfolioDisplay, href: RESUME.portfolioUrl, external: true, copy: null }
    ].forEach((r) => {
      const row = document.createElement("div");
      row.className = "contact-row focusable-item";
      const valHtml = r.href
        ? `<a class="contact-val" href="${escapeHtml(r.href)}"${r.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(r.val)}</a>`
        : `<span class="contact-val">${escapeHtml(r.val)}</span>`;
      const btnHtml = r.copy ? `<button type="button" class="micro-pill" data-copy="${escapeHtml(r.val)}">Copy</button>` : "";
      row.innerHTML = `<div class="contact-info"><span class="contact-key">${escapeHtml(r.key)}</span>${valHtml}</div>${btnHtml}`;
      const copyBtn = row.querySelector("[data-copy]");
      if (copyBtn) copyBtn.addEventListener("click", () => copyText(r.val, r.copy, copyBtn));
      list.appendChild(row);
    });
    wrap.appendChild(list);

    const ctas = document.createElement("div");
    ctas.className = "cta-row";
    ctas.innerHTML =
      `<a class="btn-island btn-primary" href="mailto:${escapeHtml(RESUME.email)}"><span>Send Email</span><span class="btn-circle">${ICONS["arrow-up-right"]}</span></a>` +
      `<button type="button" class="btn-island" id="btn-stage-print"><span>Print Resume</span><span class="btn-circle">${ICONS["arrow-up-right"]}</span></button>`;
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

  function renderStage(animate) {
    const subject = state.activeSubject;
    const frag = document.createDocumentFragment();

    if (subject === "summary") {
      elStageHeading.textContent = "Summary";
      elStageMeta.textContent = `${RESUME.highlights.length} highlights`;
      frag.appendChild(createSummaryBlock(true));
    } else if (subject === "experience") {
      const count = state.expFilter === "all" ? RESUME.experience.length : RESUME.experience.filter((e) => e.group === state.expFilter).length;
      elStageHeading.textContent = "Experience";
      elStageMeta.textContent = `${count} role${count === 1 ? "" : "s"}`;
      frag.appendChild(createExperienceBlock(false));
    } else if (subject === "education") {
      elStageHeading.textContent = "Education";
      elStageMeta.textContent = `GPA ${RESUME.education.gpa}`;
      frag.appendChild(createEducationBlock());
    } else if (subject === "certifications") {
      const count = state.certFilter === "all" ? RESUME.certifications.length : RESUME.certifications.filter((c) => c.category === state.certFilter).length;
      elStageHeading.textContent = "Certifications";
      elStageMeta.textContent = `${count} credential${count === 1 ? "" : "s"}`;
      frag.appendChild(createCertificationsBlock(false));
    } else if (subject === "skills") {
      const shown = RESUME.skills.filter((g) => state.activeSkillGroups[g.id]).reduce((s, g) => s + g.items.length, 0);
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
    if (!items.length) { elStatusPos.textContent = "0/0"; return; }
    state.cursorIndex = Math.max(0, Math.min(state.cursorIndex, items.length - 1));
    items.forEach((el, idx) => el.classList.toggle("is-cursor", idx === state.cursorIndex));
    elStatusPos.textContent = `${state.cursorIndex + 1}/${items.length}`;
    if (shouldScroll) items[state.cursorIndex].scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  /* ========================================================================
     7. Printable Resume
     ======================================================================== */
  function buildPrintResume() {
    const expHtml = RESUME.experience
      .map((e) =>
        `<div class="print-role-head"><span>${escapeHtml(e.role)}</span><span>${escapeHtml(e.period)}</span></div>` +
        `<div class="print-role-sub"><span>${escapeHtml(e.company)}</span><span>${escapeHtml(e.location)}</span></div>` +
        `<ul>${e.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
      ).join("");
    const certHtml = RESUME.certifications.map((c) => `<li><strong>${escapeHtml(c.title)}</strong> — ${escapeHtml(c.issuer)} (${escapeHtml(c.year)})</li>`).join("");
    const skillHtml = RESUME.skills.map((s) => `<p style="margin:3px 0"><strong>${escapeHtml(s.name)}:</strong> ${escapeHtml(s.items.join(", "))}</p>`).join("");

    elPrintResume.innerHTML =
      `<h1>${escapeHtml(RESUME.name.toUpperCase())}</h1>` +
      `<p class="print-contact">${escapeHtml(RESUME.location)} · ${escapeHtml(RESUME.email)} · ${escapeHtml(RESUME.phone)} · ${escapeHtml(RESUME.linkedinDisplay)} · ${escapeHtml(RESUME.portfolioDisplay)}</p>` +
      `<h2>Summary</h2><p style="margin:4px 0">Computer Science undergraduate and Production Administrator. Proven expertise in Linux system administration, IoT automation, and ERP systems, combining strong operational leadership with technical infrastructure execution.</p>` +
      `<h2>Experience</h2>${expHtml}` +
      `<h2>Education</h2><div class="print-role-head"><span>${escapeHtml(RESUME.education.degree)}</span><span>${escapeHtml(RESUME.education.year)} · GPA ${escapeHtml(RESUME.education.gpa)}</span></div>` +
      `<p style="margin:2px 0 6px">${escapeHtml(RESUME.education.institution)} · ${escapeHtml(RESUME.education.location)}</p>` +
      `<h2>Certifications</h2><ul>${certHtml}</ul><h2>Skills</h2>${skillHtml}`;
  }

  /* ========================================================================
     8. Keyboard Shortcuts
     ======================================================================== */
  function clearChord() {
    state.chord = "";
    if (state.chordTimer) { clearTimeout(state.chordTimer); state.chordTimer = null; }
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
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key.toLowerCase();

    if (key === "escape") {
      clearChord();
      if (!elMobileMenu.hidden) { setMobileMenuOpen(false); return; }
      if (!elShortcutsPopover.hidden) { setShortcutsOpen(false); return; }
      state.expFilter = "all";
      state.certFilter = "all";
      RESUME.skills.forEach((g) => (state.activeSkillGroups[g.id] = true));
      renderSubtoggleBar();
      renderStage(false);
      setStatus("Filters cleared");
      return;
    }

    if (event.key === "?") { setShortcutsOpen(elShortcutsPopover.hidden); return; }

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
      if (match) { event.preventDefault(); selectSubject(match.id, true, false); }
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
    if (numMatch) { event.preventDefault(); selectSubject(numMatch.id, true, false); return; }

    if (key === "m") { toggleAudio(); return; }
    if (key === "t") {
      setTheme(state.theme === "light" ? "dark" : "light");
      SkyAudio.playChime(state.theme === "light" ? 783.99 : 493.88, 0.22);
      setStatus(state.theme === "light" ? "Theme: White / Black" : "Theme: Black / White");
      return;
    }
    if (key === "c") {
      setCrt(!state.crtOn);
      SkyAudio.playChime(587.33, 0.16);
      setStatus(`Scanlines ${state.crtOn ? "on" : "off"}`);
      return;
    }
    if (key === "j" || event.key === "ArrowDown") { event.preventDefault(); state.cursorIndex += 1; updateCursor(true); return; }
    if (key === "k" || event.key === "ArrowUp") { event.preventDefault(); state.cursorIndex -= 1; updateCursor(true); return; }
    if (key === "l" || (event.key === "Enter" && (tag === "BODY" || event.target === elStageContent))) {
      const items = elStageContent.querySelectorAll(".focusable-item");
      const action = items[state.cursorIndex]?.querySelector("button, a");
      if (action) { event.preventDefault(); action.click(); }
    }
  }

  /* ========================================================================
     9. Init
     ======================================================================== */
  function init() {
    renderIcons();
    buildPrintResume();

    try { setTheme(localStorage.getItem(STORAGE_KEYS.theme) || "dark"); } catch { setTheme("dark"); }
    try { setCrt(localStorage.getItem(STORAGE_KEYS.crt) === "1"); } catch { setCrt(false); }

    const hashSubject = window.location.hash.replace(/^#/, "").trim();
    let initial = "summary";
    if (SUBJECTS.some((s) => s.id === hashSubject)) {
      initial = hashSubject;
    } else {
      try {
        const saved = localStorage.getItem(STORAGE_KEYS.subject);
        if (saved && SUBJECTS.some((s) => s.id === saved)) initial = saved;
      } catch { /* ignore */ }
    }

    renderNavs();
    selectSubject(initial, false, false);
    startSkyCanvas();

    elBrandLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      selectSubject("summary", true, false);
    });
    elBtnAudio.addEventListener("click", toggleAudio);
    elBtnTheme.addEventListener("click", () => {
      setTheme(state.theme === "light" ? "dark" : "light");
      SkyAudio.playChime(state.theme === "light" ? 783.99 : 493.88, 0.22);
      setStatus(state.theme === "light" ? "Theme: White / Black" : "Theme: Black / White");
    });
    elBtnMobileMenu.addEventListener("click", () => setMobileMenuOpen(elMobileMenu.hidden));
    elBtnNavPrint.addEventListener("click", () => window.print());
    elBtnFooterPrint.addEventListener("click", () => window.print());
    elBtnEnter.addEventListener("click", () => {
      SkyAudio.playChime(523.25, 0.28);
      scrollToStage();
    });
    elBtnQuickCopy.addEventListener("click", () => copyText(RESUME.email, "email", elQuickCopyLabel));
    elBtnCrt.addEventListener("click", () => {
      setCrt(!state.crtOn);
      SkyAudio.playChime(587.33, 0.16);
      setStatus(`Scanlines ${state.crtOn ? "on" : "off"}`);
    });
    elBtnShortcuts.addEventListener("click", () => setShortcutsOpen(elShortcutsPopover.hidden));
    elBtnCloseShortcuts.addEventListener("click", () => setShortcutsOpen(false));

    window.addEventListener("hashchange", () => {
      const next = window.location.hash.replace(/^#/, "").trim();
      if (SUBJECTS.some((s) => s.id === next) && next !== state.activeSubject) {
        selectSubject(next, true, false);
      }
    });

    document.addEventListener("keydown", handleKeydown);
  }

  init();
})();
