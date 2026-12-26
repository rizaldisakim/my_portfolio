/* ==========================================================================
   Rizaldi Sakim Suhadi — Interactive 90s Pixel Retro Portfolio
   Data sourced strictly from the provided resume PDF.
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

    summaryParagraphs: [
      "Hi, I'm Rizaldi Sakim Suhadi, based in Jeddah, Saudi Arabia.",
      "I'm a Computer Science undergraduate and Production Administrator.",
      "I work across Linux system administration, IoT automation, and ERP systems.",
      "I combine operational leadership on the floor with technical infrastructure work."
    ],

    highlights: [
      { value: "300+", text: "production personnel covered by shift schedules and overtime planning" },
      { value: "10+", text: "supervisors and foremen trained in Microsoft Dynamics NAV workshops" },
      { value: "19 areas", text: "monitored using stale data detection for Zigbee temperature sensors" },
      { value: "95.28%", text: "accuracy (4.72% error margin) in long-term IoT telemetry testing" },
      { value: "100%", text: "Proxmox cluster uptime with zero critical incidents during internship" },
      { value: "7", text: "technical certifications completed across systems, cloud, security, and SQL" }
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
    { id: "summary", label: "Summary", file: "summary.txt", key: "gs", num: "1" },
    { id: "experience", label: "Experience", file: "experience.txt", key: "ge", num: "2" },
    { id: "education", label: "Education", file: "education.txt", key: "gd", num: "3" },
    { id: "certifications", label: "Certifications", file: "certifications.txt", key: "gc", num: "4" },
    { id: "skills", label: "Skills", file: "skills.txt", key: "gk", num: "5" },
    { id: "contact", label: "Contact", file: "contact.txt", key: "gx", num: "6" },
    { id: "all", label: "Show All", file: "all_resume.txt", key: "ga", num: "7", dividerBefore: true }
  ];

  // Authentic 16x16 pixel-art SVG icon paths (shape-rendering: crispEdges)
  const PIXEL_ICONS = {
    mail: [
      "M1 3h14v10H1V3zm1 1v1h1v1h2v1h2v1h2V7h2V6h2V5h1V4H2zm0 2v6h12V6h-1v1h-2v1H9v1H7V8H5V7H3V6H2z"
    ],
    phone: [
      "M2 2h4v3H4v2h1v2h1v1h1v1h2v1h2v-2h3v4h-3v-1H8v-1H6v-1H5v-1H4V8H3V5H2V2z"
    ],
    linkedin: [
      "M2 2h2v2H2V2z",
      "M2 6h2v8H2V6z",
      "M6 6h2v1h1V6h3v1h1v1h1v6h-2V9h-1V8H9v1H8v5H6V6z"
    ],
    globe: [
      "M5 1h6v1h2v1h1v2h1v6h-1v2h-1v1h-2v1H5v-1H3v-1H2v-2H1V5h1V3h1V2h2V1zm1 2v1H4v2h3V3H6zm3 0v3h3V4h-2V3H9zM3 7v2h4V7H3zm6 0v2h4V7H9zm-5 3v2h2v1h1v-3H4zm5 0v3h1v-1h2v-2H9z"
    ],
    copy: [
      "M5 1h9v10h-2V3H5V1z",
      "M2 4h9v11H2V4zm2 2v7h5V6H4z"
    ]
  };

  const STORAGE_KEYS = {
    subject: "rizaldi_portfolio_subject_v1",
    crt: "rizaldi_portfolio_crt_v1"
  };

  const state = {
    activeSubject: "summary",
    // Sub-toggles for Experience roles (true = expanded)
    expandedExp: {
      "exp-prod-admin": true,
      "exp-iiot": true,
      "exp-cyber": true
    },
    expFilter: "all", // all | pinehill | siber
    // Sub-toggles for Certifications
    certFilter: "all", // all | systems | security | data
    expandedCerts: {},
    // Sub-toggles for Skills categories (true = visible/expanded)
    activeSkillGroups: {
      "skill-devops": true,
      "skill-security": true,
      "skill-lang": true
    },
    // Sub-toggle for Education details
    eduExpanded: true,
    // Keyboard navigation state
    cursorIndex: 0,
    chord: "",
    chordTimer: null,
    crtOn: false
  };

  // DOM References
  const elBorderTracerLayer = document.getElementById("border-tracer-layer");
  const elSubjectButtons = document.getElementById("subject-buttons");
  const elSubtoggleBar = document.getElementById("subtoggle-bar");
  const elBufferContent = document.getElementById("buffer-content");
  const elBufferCmd = document.getElementById("buffer-cmd");
  const elBufferCount = document.getElementById("buffer-count");
  const elStatusFile = document.getElementById("status-file");
  const elStatusMsg = document.getElementById("status-message");
  const elStatusPos = document.getElementById("status-pos");
  const elBtnCrt = document.getElementById("btn-toggle-crt");
  const elBtnQuickCopy = document.getElementById("btn-quick-copy-email");
  const elBtnFooterPrint = document.getElementById("btn-footer-print");
  const elPrintResume = document.getElementById("print-resume");

  /* ========================================================================
     1. Pixel Icon Rendering & Random 0.5s Border-Circling Tracer
     ======================================================================== */
  function renderPixelIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      const name = el.getAttribute("data-icon");
      const paths = PIXEL_ICONS[name];
      if (!paths) return;
      const fillRule = name === "mail" || name === "globe" || name === "copy" ? ' fill-rule="evenodd"' : "";
      el.innerHTML =
        `<svg viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
        paths.map((d) => `<path d="${d}"${fillRule}/>`).join("") +
        `</svg>`;
    });
  }

  /* ========================================================================
     2. Helpers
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

  async function copyText(text, label) {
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
    } catch {
      setStatus(`Copy failed — ${text}`);
    }
  }

  function setCrt(on) {
    state.crtOn = Boolean(on);
    document.body.classList.toggle("crt-on", state.crtOn);
    document.body.classList.toggle("crt-off", !state.crtOn);
    elBtnCrt.setAttribute("aria-pressed", String(state.crtOn));
    elBtnCrt.textContent = state.crtOn ? "CRT: ON" : "CRT: OFF";
    try {
      localStorage.setItem(STORAGE_KEYS.crt, state.crtOn ? "1" : "0");
    } catch {
      /* ignore storage errors */
    }
  }

  function getSubjectMeta(id) {
    return SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
  }

  function syncUrlHash(id) {
    const targetHash = `#${id}`;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, "", targetHash);
    }
  }

  /* ========================================================================
     3. Left Rail Subject Toggle Buttons
     ======================================================================== */
  function renderSubjectRail() {
    elSubjectButtons.innerHTML = "";
    SUBJECTS.forEach((subject) => {
      if (subject.dividerBefore) {
        const hr = document.createElement("hr");
        hr.className = "rail-divider";
        hr.setAttribute("aria-hidden", "true");
        elSubjectButtons.appendChild(hr);
      }

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "subject-btn";
      btn.dataset.subject = subject.id;
      btn.setAttribute("aria-pressed", String(state.activeSubject === subject.id));
      btn.setAttribute("aria-controls", "buffer-content");
      btn.title = `${subject.label} (shortcut ${subject.key} or ${subject.num})`;

      btn.innerHTML =
        `<span class="subject-btn-label">` +
        `<span class="subject-led" aria-hidden="true"></span>` +
        `<span>${escapeHtml(subject.label)}</span>` +
        `</span>` +
        `<span class="subject-btn-key" aria-hidden="true">${escapeHtml(subject.key)}</span>`;

      btn.addEventListener("click", () => {
        selectSubject(subject.id, true);
      });

      elSubjectButtons.appendChild(btn);
    });
  }

  function selectSubject(id, updateMsg) {
    if (!SUBJECTS.some((s) => s.id === id)) return;
    state.activeSubject = id;
    state.cursorIndex = 0;

    try {
      localStorage.setItem(STORAGE_KEYS.subject, id);
    } catch {
      /* ignore */
    }
    syncUrlHash(id);

    renderSubjectRail();
    renderSubtoggleBar();
    renderBuffer();

    const meta = getSubjectMeta(id);
    if (updateMsg) {
      setStatus(`Opened ${meta.file}`);
    }
  }

  /* ========================================================================
     4. Sub-Subject Toggle Bar (inside buffer header per section)
     ======================================================================== */
  function renderSubtoggleBar() {
    elSubtoggleBar.innerHTML = "";
    const subject = state.activeSubject;

    if (subject === "experience") {
      elSubtoggleBar.hidden = false;
      const lbl = makeSubLabel("TOGGLE ROLE:");
      elSubtoggleBar.appendChild(lbl);

      const filters = [
        { id: "all", label: "All", count: RESUME.experience.length },
        { id: "pinehill", label: "Pinehill", count: RESUME.experience.filter((e) => e.group === "pinehill").length },
        { id: "siber", label: "Siber Expert", count: RESUME.experience.filter((e) => e.group === "siber").length }
      ];

      filters.forEach((f) => {
        const chip = makeChipToggle(
          f.label,
          f.count,
          state.expFilter === f.id,
          () => {
            state.expFilter = f.id;
            state.cursorIndex = 0;
            renderSubtoggleBar();
            renderBuffer();
            setStatus(`Filtered experience: ${f.label}`);
          }
        );
        elSubtoggleBar.appendChild(chip);
      });

      const allOpen = RESUME.experience.every((e) => state.expandedExp[e.id]);
      const toggleAllBtn = document.createElement("button");
      toggleAllBtn.type = "button";
      toggleAllBtn.className = "chip-toggle subtoggle-action";
      toggleAllBtn.textContent = allOpen ? "Collapse All" : "Expand All";
      toggleAllBtn.addEventListener("click", () => {
        const next = !allOpen;
        RESUME.experience.forEach((e) => {
          state.expandedExp[e.id] = next;
        });
        renderSubtoggleBar();
        renderBuffer();
        setStatus(next ? "Expanded all roles" : "Collapsed all roles");
      });
      elSubtoggleBar.appendChild(toggleAllBtn);
      return;
    }

    if (subject === "certifications") {
      elSubtoggleBar.hidden = false;
      elSubtoggleBar.appendChild(makeSubLabel("SUBJECT:"));

      RESUME.certCategories.forEach((cat) => {
        const count =
          cat.id === "all"
            ? RESUME.certifications.length
            : RESUME.certifications.filter((c) => c.category === cat.id).length;

        const chip = makeChipToggle(
          cat.label,
          count,
          state.certFilter === cat.id,
          () => {
            state.certFilter = cat.id;
            state.cursorIndex = 0;
            renderSubtoggleBar();
            renderBuffer();
            setStatus(`Showing ${count} ${cat.label.toLowerCase()} certification${count === 1 ? "" : "s"}`);
          }
        );
        elSubtoggleBar.appendChild(chip);
      });
      return;
    }

    if (subject === "skills") {
      elSubtoggleBar.hidden = false;
      elSubtoggleBar.appendChild(makeSubLabel("TOGGLE GROUP:"));

      RESUME.skills.forEach((group) => {
        const active = Boolean(state.activeSkillGroups[group.id]);
        const chip = makeChipToggle(
          group.name,
          group.items.length,
          active,
          () => {
            state.activeSkillGroups[group.id] = !active;
            state.cursorIndex = 0;
            renderSubtoggleBar();
            renderBuffer();
            const label = state.activeSkillGroups[group.id] ? "Shown" : "Hidden";
            setStatus(`${label}: ${group.name}`);
          }
        );
        elSubtoggleBar.appendChild(chip);
      });

      const showAllBtn = document.createElement("button");
      showAllBtn.type = "button";
      showAllBtn.className = "chip-toggle subtoggle-action";
      showAllBtn.textContent = "Reset All";
      showAllBtn.addEventListener("click", () => {
        RESUME.skills.forEach((g) => {
          state.activeSkillGroups[g.id] = true;
        });
        renderSubtoggleBar();
        renderBuffer();
        setStatus("All skill groups enabled");
      });
      elSubtoggleBar.appendChild(showAllBtn);
      return;
    }

    elSubtoggleBar.hidden = true;
  }

  function makeSubLabel(text) {
    const span = document.createElement("span");
    span.className = "subtoggle-label";
    span.textContent = text;
    return span;
  }

  function makeChipToggle(label, count, pressed, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-toggle";
    btn.setAttribute("aria-pressed", String(pressed));
    btn.innerHTML =
      `<span>${escapeHtml(label)}</span>` +
      `<span class="chip-toggle-count">(${count})</span>`;
    btn.addEventListener("click", onClick);
    return btn;
  }

  /* ========================================================================
     5. Buffer Line Builder Helpers
     ======================================================================== */
  function makeLine(innerHtml, options = {}) {
    const row = document.createElement("div");
    row.className = "buf-line";
    if (options.blank) row.classList.add("is-blank");
    if (options.interactive) row.classList.add("is-interactive");

    const body = document.createElement("div");
    body.className = "buf-body";
    body.innerHTML = innerHtml;
    row.appendChild(body);
    return row;
  }

  function appendHeading(frag, title) {
    frag.appendChild(
      makeLine(
        `<span class="buf-heading"><span class="buf-heading-hash">##</span><span>${escapeHtml(title)}</span></span>`
      )
    );
  }

  function appendBlank(frag) {
    frag.appendChild(makeLine("", { blank: true }));
  }

  function appendSummaryLines(frag, includeJumpButtons) {
    RESUME.summaryParagraphs.forEach((line) => {
      frag.appendChild(makeLine(escapeHtml(line)));
    });

    appendBlank(frag);
    frag.appendChild(makeLine(`<span class="buf-strong">A brief summary of my work:</span>`));
    appendBlank(frag);

    RESUME.highlights.forEach((item) => {
      frag.appendChild(
        makeLine(
          `<span class="buf-bullet"><span><span class="buf-metric">${escapeHtml(item.value)}</span> ${escapeHtml(item.text)}</span></span>`
        )
      );
    });

    if (includeJumpButtons) {
      appendBlank(frag);
      frag.appendChild(makeLine(`<span class="buf-comment">// Jump directly to a subject:</span>`));
      const row = makeLine(
        `<div class="buf-actions">` +
        `<button type="button" class="pixel-btn" data-jump="experience">[2] Experience</button>` +
        `<button type="button" class="pixel-btn" data-jump="education">[3] Education</button>` +
        `<button type="button" class="pixel-btn" data-jump="certifications">[4] Certifications</button>` +
        `<button type="button" class="pixel-btn" data-jump="skills">[5] Skills</button>` +
        `<button type="button" class="pixel-btn" data-jump="contact">[6] Contact</button>` +
        `</div>`
      );
      row.querySelectorAll("[data-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectSubject(btn.getAttribute("data-jump"), true);
        });
      });
      frag.appendChild(row);
    }
  }

  function appendExperienceLines(frag, ignoreFilter) {
    appendHeading(frag, "EXPERIENCE");
    const roles = ignoreFilter || state.expFilter === "all"
      ? RESUME.experience
      : RESUME.experience.filter((e) => e.group === state.expFilter);

    roles.forEach((exp, idx) => {
      if (idx > 0) appendBlank(frag);

      const isExpanded = Boolean(state.expandedExp[exp.id]);
      const caret = isExpanded ? "[-]" : "[+]";
      const headerRow = makeLine(
        `<button type="button" class="buf-toggle-btn" aria-expanded="${isExpanded}" data-exp-id="${exp.id}">` +
        `<span class="buf-toggle-left">` +
        `<span class="buf-caret">${caret}</span>` +
        `<span class="buf-toggle-title">${escapeHtml(exp.role)}</span>` +
        `</span>` +
        `<span class="buf-toggle-meta">${escapeHtml(exp.period)}</span>` +
        `</button>`,
        { interactive: true }
      );
      const toggleBtn = headerRow.querySelector("button");
      toggleBtn.addEventListener("click", () => {
        state.expandedExp[exp.id] = !isExpanded;
        renderSubtoggleBar();
        renderBuffer();
        setStatus(`${!isExpanded ? "Expanded" : "Collapsed"}: ${exp.shortLabel}`);
      });
      frag.appendChild(headerRow);

      if (isExpanded) {
        frag.appendChild(
          makeLine(
            `<span class="buf-role-company">${escapeHtml(exp.company)} · ${escapeHtml(exp.location)}</span>`
          )
        );
        exp.bullets.forEach((bullet) => {
          frag.appendChild(
            makeLine(`<span class="buf-bullet"><span>${escapeHtml(bullet)}</span></span>`)
          );
        });
      }
    });
  }

  function appendEducationLines(frag) {
    appendHeading(frag, "EDUCATION");
    const ed = RESUME.education;
    const isExpanded = state.eduExpanded;
    const caret = isExpanded ? "[-]" : "[+]";

    const headRow = makeLine(
      `<button type="button" class="buf-toggle-btn" aria-expanded="${isExpanded}">` +
      `<span class="buf-toggle-left">` +
      `<span class="buf-caret">${caret}</span>` +
      `<span class="buf-toggle-title">${escapeHtml(ed.degree)}</span>` +
      `</span>` +
      `<span class="buf-toggle-meta">${escapeHtml(ed.year)} · GPA ${escapeHtml(ed.gpa)}</span>` +
      `</button>`,
      { interactive: true }
    );
    headRow.querySelector("button").addEventListener("click", () => {
      state.eduExpanded = !state.eduExpanded;
      renderBuffer();
      setStatus(state.eduExpanded ? "Expanded education details" : "Collapsed education details");
    });
    frag.appendChild(headRow);

    if (isExpanded) {
      appendBlank(frag);
      frag.appendChild(
        makeLine(`<span class="buf-bullet"><span><span class="buf-strong">Institution:</span> ${escapeHtml(ed.institution)}</span></span>`)
      );
      frag.appendChild(
        makeLine(`<span class="buf-bullet"><span><span class="buf-strong">Location:</span> ${escapeHtml(ed.location)}</span></span>`)
      );
      frag.appendChild(
        makeLine(`<span class="buf-bullet"><span><span class="buf-strong">Start Year:</span> ${escapeHtml(ed.year)}</span></span>`)
      );
      frag.appendChild(
        makeLine(`<span class="buf-bullet"><span><span class="buf-strong">GPA:</span> ${escapeHtml(ed.gpa)}</span></span>`)
      );
    }
  }

  function appendCertificationsLines(frag, ignoreFilter) {
    appendHeading(frag, "CERTIFICATIONS");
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
      const caret = expanded ? "[-]" : "[+]";

      const row = makeLine(
        `<button type="button" class="buf-toggle-btn" aria-expanded="${expanded}">` +
        `<span class="cert-row">` +
        `<span class="buf-toggle-left">` +
        `<span class="buf-caret">${caret}</span>` +
        `<span class="buf-toggle-title">${escapeHtml(cert.title)}</span>` +
        `</span>` +
        `<span class="cert-tag">${escapeHtml(catLabelMap[cert.category])} · ${escapeHtml(cert.year)}</span>` +
        `</span>` +
        `</button>`,
        { interactive: true }
      );
      row.querySelector("button").addEventListener("click", () => {
        state.expandedCerts[cert.id] = !expanded;
        renderBuffer();
        setStatus(`${!expanded ? "Opened" : "Closed"} ${cert.title}`);
      });
      frag.appendChild(row);

      if (expanded) {
        frag.appendChild(
          makeLine(
            `<span class="cert-detail">Issuer: <span class="buf-strong">${escapeHtml(cert.issuer)}</span> · Subject: ${escapeHtml(catLabelMap[cert.category])} · Year: ${escapeHtml(cert.year)}</span>`
          )
        );
      } else {
        frag.appendChild(
          makeLine(
            `<span class="cert-detail">${escapeHtml(cert.issuer)}</span>`
          )
        );
      }
    });
  }

  function appendSkillsLines(frag, ignoreToggles) {
    appendHeading(frag, "SKILLS");
    const activeGroups = ignoreToggles
      ? RESUME.skills
      : RESUME.skills.filter((g) => state.activeSkillGroups[g.id]);

    if (activeGroups.length === 0) {
      frag.appendChild(
        makeLine(`<span class="buf-muted">All skill groups are toggled off. Click a group above or Reset All.</span>`)
      );
      return;
    }

    activeGroups.forEach((group, idx) => {
      if (idx > 0) appendBlank(frag);

      const headerRow = makeLine(
        `<span class="buf-bullet"><span class="buf-strong">${escapeHtml(group.name)} <span class="buf-muted">(${group.items.length})</span></span></span>`
      );
      frag.appendChild(headerRow);

      const tagsHtml = group.items
        .map((item) => `<span class="skill-tag">${escapeHtml(item)}</span>`)
        .join("");
      frag.appendChild(makeLine(`<div class="skill-tags">${tagsHtml}</div>`));
    });
  }

  function appendContactLines(frag) {
    appendHeading(frag, "CONTACT");

    frag.appendChild(
      makeLine(
        `<div class="kv-row">` +
        `<span class="kv-key">Location</span>` +
        `<span class="kv-val">${escapeHtml(RESUME.location)}</span>` +
        `<span></span>` +
        `</div>`
      )
    );

    const emailRow = makeLine(
      `<div class="kv-row">` +
      `<span class="kv-key">Email</span>` +
      `<a class="kv-val buf-link" href="mailto:${escapeHtml(RESUME.email)}">${escapeHtml(RESUME.email)}</a>` +
      `<button type="button" class="mini-copy-btn" data-copy="${escapeHtml(RESUME.email)}" data-copy-label="email">Copy</button>` +
      `</div>`
    );
    frag.appendChild(emailRow);

    const phoneRow = makeLine(
      `<div class="kv-row">` +
      `<span class="kv-key">Phone</span>` +
      `<a class="kv-val buf-link" href="tel:${escapeHtml(RESUME.phone)}">${escapeHtml(RESUME.phone)}</a>` +
      `<button type="button" class="mini-copy-btn" data-copy="${escapeHtml(RESUME.phone)}" data-copy-label="phone">Copy</button>` +
      `</div>`
    );
    frag.appendChild(phoneRow);

    frag.appendChild(
      makeLine(
        `<div class="kv-row">` +
        `<span class="kv-key">LinkedIn</span>` +
        `<a class="kv-val buf-link" href="${escapeHtml(RESUME.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(RESUME.linkedinDisplay)}</a>` +
        `<span></span>` +
        `</div>`
      )
    );

    frag.appendChild(
      makeLine(
        `<div class="kv-row">` +
        `<span class="kv-key">Portfolio</span>` +
        `<a class="kv-val buf-link" href="${escapeHtml(RESUME.portfolioUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(RESUME.portfolioDisplay)}</a>` +
        `<span></span>` +
        `</div>`
      )
    );

    appendBlank(frag);
    const actionsRow = makeLine(
      `<div class="buf-actions">` +
      `<a class="pixel-btn" href="mailto:${escapeHtml(RESUME.email)}">Send Email</a>` +
      `<button type="button" class="pixel-btn" id="btn-buffer-copy-email">Copy Email</button>` +
      `<button type="button" class="pixel-btn" id="btn-buffer-print">Print CV</button>` +
      `</div>`
    );
    frag.appendChild(actionsRow);

    frag.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(btn.getAttribute("data-copy"), btn.getAttribute("data-copy-label"));
      });
    });

    const copyBtn = actionsRow.querySelector("#btn-buffer-copy-email");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => copyText(RESUME.email, "email"));
    }
    const printBtn = actionsRow.querySelector("#btn-buffer-print");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
  }

  /* ========================================================================
     6. Main Buffer Renderer + Cursor Sync
     ======================================================================== */
  function renderBuffer() {
    const meta = getSubjectMeta(state.activeSubject);
    elBufferCmd.textContent = `cat ${meta.file}`;
    elStatusFile.textContent = meta.file;

    const frag = document.createDocumentFragment();

    if (state.activeSubject === "summary") {
      appendSummaryLines(frag, true);
    } else if (state.activeSubject === "experience") {
      appendExperienceLines(frag, false);
    } else if (state.activeSubject === "education") {
      appendEducationLines(frag);
    } else if (state.activeSubject === "certifications") {
      appendCertificationsLines(frag, false);
    } else if (state.activeSubject === "skills") {
      appendSkillsLines(frag, false);
    } else if (state.activeSubject === "contact") {
      appendContactLines(frag);
    } else if (state.activeSubject === "all") {
      appendHeading(frag, "SUMMARY");
      appendSummaryLines(frag, false);
      appendBlank(frag);
      appendExperienceLines(frag, true);
      appendBlank(frag);
      appendEducationLines(frag);
      appendBlank(frag);
      appendCertificationsLines(frag, true);
      appendBlank(frag);
      appendSkillsLines(frag, true);
      appendBlank(frag);
      appendContactLines(frag);
    }

    elBufferContent.innerHTML = "";
    elBufferContent.appendChild(frag);

    const lines = elBufferContent.querySelectorAll(".buf-line");
    const total = lines.length;
    elBufferCount.textContent = `${total} line${total === 1 ? "" : "s"}`;

    if (state.cursorIndex >= total) state.cursorIndex = Math.max(0, total - 1);
    updateCursorLine(false);
  }

  function updateCursorLine(shouldScroll) {
    const lines = Array.from(elBufferContent.querySelectorAll(".buf-line"));
    if (!lines.length) {
      elStatusPos.textContent = "Ln 0/0";
      return;
    }

    state.cursorIndex = Math.max(0, Math.min(state.cursorIndex, lines.length - 1));
    lines.forEach((line, i) => {
      line.classList.toggle("is-cursor", i === state.cursorIndex);
    });
    elStatusPos.textContent = `Ln ${state.cursorIndex + 1}/${lines.length}`;

    if (shouldScroll) {
      lines[state.cursorIndex].scrollIntoView({ block: "nearest" });
    }
  }

  /* ========================================================================
     7. Printable Resume HTML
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
     8. Vim-Style Keyboard Chord Engine (matches CHSHERSH feel)
     ======================================================================== */
  function clearChord() {
    state.chord = "";
    if (state.chordTimer) {
      clearTimeout(state.chordTimer);
      state.chordTimer = null;
    }
    document.querySelectorAll(".is-chord-active").forEach((el) => {
      el.classList.remove("is-chord-active");
    });
  }

  function triggerIconChord(chord) {
    const target = document.querySelector(`[data-chord="${chord}"]`);
    if (!target) return false;
    target.classList.add("is-chord-active");
    setTimeout(() => target.classList.remove("is-chord-active"), 220);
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
      state.expFilter = "all";
      state.certFilter = "all";
      RESUME.skills.forEach((g) => (state.activeSkillGroups[g.id] = true));
      renderSubtoggleBar();
      renderBuffer();
      setStatus("Filters cleared");
      return;
    }

    // Handle active `g` chord sequences (`gs`, `ge`, `gd`, `gc`, `gk`, `gx`, `ga`, `gge`, `ggp`, `ggl`, `ggw`, `ggc`)
    if (state.chord === "g") {
      if (key === "g") {
        state.chord = "gg";
        setStatus("gg- (e:email p:phone l:linkedin w:web c:copy)");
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
      const fullChord = `gg${key}`;
      clearChord();
      if (triggerIconChord(fullChord)) {
        event.preventDefault();
      }
      return;
    }

    if (key === "g") {
      state.chord = "g";
      setStatus("g- (s:summary e:exp d:edu c:cert k:skills x:contact a:all g:links)");
      clearTimeout(state.chordTimer);
      state.chordTimer = setTimeout(clearChord, 1600);
      return;
    }

    // Number shortcuts 1-7
    const numMatch = SUBJECTS.find((s) => s.num === key);
    if (numMatch) {
      event.preventDefault();
      selectSubject(numMatch.id, true);
      return;
    }

    // CRT toggle shortcut
    if (key === "c") {
      setCrt(!state.crtOn);
      setStatus(`CRT scanlines ${state.crtOn ? "enabled" : "disabled"}`);
      return;
    }

    // Line cursor navigation inside buffer
    if (key === "j" || event.key === "ArrowDown") {
      event.preventDefault();
      state.cursorIndex += 1;
      updateCursorLine(true);
      return;
    }
    if (key === "k" || event.key === "ArrowUp") {
      event.preventDefault();
      state.cursorIndex -= 1;
      updateCursorLine(true);
      return;
    }

    // Activate focused row (`l` or `Enter` when buffer or body has focus)
    if (key === "l" || (event.key === "Enter" && (tag === "BODY" || event.target === elBufferContent))) {
      const lines = elBufferContent.querySelectorAll(".buf-line");
      const currentLine = lines[state.cursorIndex];
      if (!currentLine) return;
      const actionEl = currentLine.querySelector("button, a");
      if (actionEl) {
        event.preventDefault();
        actionEl.click();
      }
    }
  }

  function startRandomBorderTracer() {
    if (!elBorderTracerLayer) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const selector = [
      ".identity-box",
      ".icon-box",
      ".subject-btn",
      ".buffer-frame",
      ".chip-toggle",
      ".skill-tag",
      ".pixel-btn",
      ".mini-copy-btn"
    ].join(", ");

    let lastTarget = null;
    let timerId = null;

    function pickCandidate() {
      const candidates = Array.from(document.querySelectorAll(selector)).filter((el) => {
        if (el.offsetParent === null) return false;
        const rect = el.getBoundingClientRect();
        return (
          rect.width >= 20 &&
          rect.height >= 16 &&
          rect.bottom > 8 &&
          rect.top < window.innerHeight - 8 &&
          rect.right > 8 &&
          rect.left < window.innerWidth - 8
        );
      });
      if (!candidates.length) return null;
      const pool = candidates.length > 1 ? candidates.filter((el) => el !== lastTarget) : candidates;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function launchTrace() {
      if (document.hidden) {
        scheduleNext(1200);
        return;
      }

      const target = pickCandidate();
      if (!target) {
        scheduleNext(1400);
        return;
      }
      lastTarget = target;

      const startRect = target.getBoundingClientRect();
      const pad = 1;
      const w = Math.max(16, Math.round(startRect.width + pad * 2));
      const h = Math.max(14, Math.round(startRect.height + pad * 2));

      // Start on a random corner/edge each time (0, -25, -50, or -75)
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

      // Keep tracer glued tightly to the target element during its 0.5s lap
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

      scheduleNext(1300 + Math.random() * 1400);
    }

    function scheduleNext(delayMs) {
      if (timerId !== null) clearTimeout(timerId);
      timerId = setTimeout(launchTrace, delayMs);
    }

    scheduleNext(700);
  }

  /* ========================================================================
     9. Init
     ======================================================================== */
  function init() {
    renderPixelIcons();
    buildPrintResume();

    // Restore CRT preference
    try {
      const savedCrt = localStorage.getItem(STORAGE_KEYS.crt);
      setCrt(savedCrt === "1");
    } catch {
      setCrt(false);
    }

    // Restore subject from hash > localStorage > default "summary"
    const hashSubject = window.location.hash.replace(/^#/, "").trim();
    let initialSubject = "summary";
    if (SUBJECTS.some((s) => s.id === hashSubject)) {
      initialSubject = hashSubject;
    } else {
      try {
        const saved = localStorage.getItem(STORAGE_KEYS.subject);
        if (saved && SUBJECTS.some((s) => s.id === saved)) {
          initialSubject = saved;
        }
      } catch {
        /* ignore */
      }
    }

    renderSubjectRail();
    selectSubject(initialSubject, false);

    // Quick copy email & Print buttons
    elBtnQuickCopy.addEventListener("click", () => copyText(RESUME.email, "email"));
    elBtnFooterPrint.addEventListener("click", () => window.print());
    elBtnCrt.addEventListener("click", () => {
      setCrt(!state.crtOn);
      setStatus(`CRT scanlines ${state.crtOn ? "enabled" : "disabled"}`);
    });

    // Click any line inside buffer to move cursor line cleanly
    elBufferContent.addEventListener("click", (e) => {
      const row = e.target.closest(".buf-line");
      if (!row) return;
      const allRows = Array.from(elBufferContent.querySelectorAll(".buf-line"));
      const idx = allRows.indexOf(row);
      if (idx >= 0) {
        state.cursorIndex = idx;
        updateCursorLine(false);
      }
    });

    window.addEventListener("hashchange", () => {
      const next = window.location.hash.replace(/^#/, "").trim();
      if (SUBJECTS.some((s) => s.id === next) && next !== state.activeSubject) {
        selectSubject(next, true);
      }
    });

    document.addEventListener("keydown", handleKeydown);
    startRandomBorderTracer();
  }

  init();
})();
