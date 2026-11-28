// ============================================================================
// EDIT ONLY THIS OBJECT TO RETARGET THE SAMPLE VAULT FOR A NEW CREATOR
// ============================================================================
const CONFIG = {
  creatorName: "Session Lab Audio",
  niche: "Audio Mixing & Routing Templates",
  tagline: "Stop rebuilding routing chains from scratch on every mix.",
  heroSubhead:
    "Ready-to-open DAW routing templates, bus chains, and reference setups built from real studio sessions. Instant download, zero monthly fee.",
  heroCtaLabel: "Get the vault",
  accentColor: "#F59E0B",
  bannerText: "SAMPLE PAGE: placeholder content, not a live store.",
  footerDisclaimer:
    "Sample mockup only — placeholder names, pricing, and files. Not a live store or active checkout.",

  trustPoints: [
    "Instant ZIP download",
    "Setup notes included",
    "Simple email support"
  ],

  whatsInsideLead:
    "Every file shown below is a placeholder example of how a creator's workflow assets get packaged, named, and documented.",

  files: [
    {
      icon: "bus",
      name: "Drum Bus Parallel Routing",
      description: "Pre-routed smash, dry blend, and transient control send setup."
    },
    {
      icon: "eq",
      name: "Guitar Bus Glue Strip",
      description: "Double-tracked rhythm bus balancing, tame EQ, and stereo routing chain."
    },
    {
      icon: "mic",
      name: "Lead Vocal Pocket Rack",
      description: "Serial compression and de-ess routing built with stock plugins."
    },
    {
      icon: "sliders",
      name: "Synth Pad Stereo Matrix",
      description: "Mid/side width balancing and ducked ambience send template."
    },
    {
      icon: "wave",
      name: "Master Bus Check Chain",
      description: "Gain-matched limiter and loudness reference routing for final bounces."
    },
    {
      icon: "doc",
      name: "Session Routing Cheatsheet",
      description: "Clean PDF breakdown explaining gain staging and signal flow."
    }
  ],

  bundles: [
    {
      name: "Starter Pack",
      price: "$15",
      description: "Core drum and vocal routing chains for everyday sessions.",
      includedFiles: [
        "Drum Bus Parallel Routing",
        "Lead Vocal Pocket Rack",
        "Session Routing Cheatsheet (PDF)"
      ]
    },
    {
      name: "Full Vault",
      price: "$29",
      highlighted: true,
      badge: "Complete Vault",
      description: "Every mixing template, bus chain, and routing sheet in one download.",
      includedFiles: [
        "Everything in Starter Pack",
        "Guitar Bus Glue Strip",
        "Synth Pad Stereo Matrix",
        "Master Bus Check Chain",
        "Annotated setup notes"
      ]
    }
  ],

  howItWorks: [
    {
      title: "Pick your pack & buy",
      description: "Simple one-click checkout — no account or recurring subscription required."
    },
    {
      title: "Get an instant download link by email",
      description: "A clean, organized ZIP file with setup notes arrives in your inbox right away."
    },
    {
      title: "Ask setup questions",
      description: "Stuck importing a template? Reply to your receipt email for setup guidance."
    }
  ],

  faq: [
    {
      question: "What software versions are supported?",
      answer:
        "Placeholder — exact compatibility notes and required stock plugins are listed per creator before launch."
    },
    {
      question: "What is your refund policy?",
      answer:
        "Placeholder — refund terms are set by the creator before launch (for example, support-assisted refunds if a file fails to open)."
    },
    {
      question: "What does the license cover?",
      answer:
        "Placeholder — usage terms are set by the creator before launch (typically single-user project use, with no redistribution or reselling of raw files)."
    },
    {
      question: "How does delivery and support work?",
      answer:
        "Each purchase sends an instant ZIP download link and setup guide by email, with a reply address for basic setup questions. No recurring subscription or future drop obligation."
    }
  ]
};

// ============================================================================
// RENDERING & ACCESSIBILITY LOGIC (NO NEED TO EDIT BELOW THIS LINE)
// ============================================================================

const ICONS = {
  bus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 9v6M12 7v10M16 10v4"/></svg>',
  eq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 16c3 0 3-8 6-8s3 6 6 6 2-5 4-5"/><path d="M4 20h16"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/></svg>',
  sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/></svg>',
  wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h2l2-5 3 10 3-13 3 12 2-4h3"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
  chevron: '<svg class="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
};

function applyAccentTheme(hex) {
  const clean = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(hex) ? hex : "#F59E0B";
  const fullHex =
    clean.length === 4
      ? "#" + clean[1] + clean[1] + clean[2] + clean[2] + clean[3] + clean[3]
      : clean;
  const r = parseInt(fullHex.slice(1, 3), 16);
  const g = parseInt(fullHex.slice(3, 5), 16);
  const b = parseInt(fullHex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  const root = document.documentElement.style;
  root.setProperty("--accent", fullHex);
  root.setProperty("--accent-contrast", luminance > 0.58 ? "#0B0D12" : "#FFFFFF");
  root.setProperty("--accent-soft", `rgba(${r}, ${g}, ${b}, 0.13)`);
  root.setProperty("--accent-border", `rgba(${r}, ${g}, ${b}, 0.42)`);
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderPage() {
  applyAccentTheme(CONFIG.accentColor);

  document.title = `${CONFIG.creatorName} — Sample Digital Vault`;
  document.getElementById("banner-text").textContent = CONFIG.bannerText;
  document.getElementById("brand-name").textContent = CONFIG.creatorName;
  document.getElementById("brand-niche").textContent = CONFIG.niche;
  document.getElementById("hero-eyebrow").textContent = `${CONFIG.creatorName} · ${CONFIG.niche}`;
  document.getElementById("hero-title").textContent = CONFIG.tagline;
  document.getElementById("hero-subhead").textContent = CONFIG.heroSubhead;
  document.getElementById("hero-cta").textContent = CONFIG.heroCtaLabel;
  document.getElementById("inside-lead").textContent = CONFIG.whatsInsideLead;
  document.getElementById("footer-brand").textContent = `${CONFIG.creatorName} — Digital Vault Sample`;
  document.getElementById("footer-disclaimer").textContent = CONFIG.footerDisclaimer;

  // Trust Row
  const trustRow = document.getElementById("trust-row");
  trustRow.innerHTML = "";
  CONFIG.trustPoints.forEach((point) => {
    const li = document.createElement("li");
    li.innerHTML = ICONS.check;
    li.appendChild(el("span", "", point));
    trustRow.appendChild(li);
  });

  // What's Inside Cards
  const filesGrid = document.getElementById("files-grid");
  filesGrid.innerHTML = "";
  CONFIG.files.forEach((file) => {
    const card = el("article", "file-card");
    const iconBox = el("div", "file-card__icon");
    iconBox.innerHTML = ICONS[file.icon] || ICONS.doc;

    const body = el("div");
    body.appendChild(el("h3", "file-card__title", file.name));
    body.appendChild(el("p", "file-card__desc", file.description));

    card.appendChild(iconBox);
    card.appendChild(body);
    filesGrid.appendChild(card);
  });

  // Pricing Tiers (highlight middle tier or explicit highlighted flag)
  const pricingGrid = document.getElementById("pricing-grid");
  pricingGrid.innerHTML = "";
  pricingGrid.classList.toggle("pricing-grid--two", CONFIG.bundles.length === 2);
  const hasExplicitHighlight = CONFIG.bundles.some((b) => b.highlighted);

  CONFIG.bundles.forEach((bundle, index) => {
    const isFeatured = hasExplicitHighlight ? Boolean(bundle.highlighted) : index === 1;
    const card = el("article", `tier-card${isFeatured ? " tier-card--featured" : ""}`);

    if (isFeatured) {
      card.appendChild(el("span", "tier-card__badge", bundle.badge || "Most Popular"));
    }

    card.appendChild(el("h3", "tier-card__name", bundle.name));
    card.appendChild(el("p", "tier-card__price", bundle.price));
    card.appendChild(el("p", "tier-card__desc", bundle.description));

    const ul = el("ul", "tier-card__list");
    bundle.includedFiles.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = ICONS.check;
      li.appendChild(el("span", "", item));
      ul.appendChild(li);
    });
    card.appendChild(ul);

    const buyBtn = el(
      "button",
      `btn btn--full ${isFeatured ? "btn--primary" : "btn--secondary"}`,
      `Buy ${bundle.name}`
    );
    buyBtn.type = "button";
    buyBtn.addEventListener("click", (e) => openModal(bundle, e.currentTarget));
    card.appendChild(buyBtn);

    pricingGrid.appendChild(card);
  });

  // How It Works (3 steps)
  const stepsGrid = document.getElementById("steps-grid");
  stepsGrid.innerHTML = "";
  CONFIG.howItWorks.forEach((step, idx) => {
    const li = el("li", "step-card");
    li.appendChild(el("div", "step-card__num", String(idx + 1)));
    li.appendChild(el("h3", "step-card__title", step.title));
    li.appendChild(el("p", "step-card__desc", step.description));
    stepsGrid.appendChild(li);
  });

  // FAQ Accordion
  const faqList = document.getElementById("faq-list");
  faqList.innerHTML = "";
  CONFIG.faq.forEach((entry, idx) => {
    const item = el("div", "faq-item");
    item.dataset.open = "false";

    const panelId = `faq-panel-${idx}`;
    const btnId = `faq-btn-${idx}`;

    const btn = el("button", "faq-trigger");
    btn.type = "button";
    btn.id = btnId;
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", panelId);
    btn.appendChild(el("span", "", entry.question));
    btn.insertAdjacentHTML("beforeend", ICONS.chevron);

    const panel = el("div", "faq-panel");
    panel.id = panelId;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", btnId);
    panel.hidden = true;
    panel.appendChild(el("p", "", entry.answer));

    btn.addEventListener("click", () => {
      const nextOpen = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(nextOpen));
      item.dataset.open = String(nextOpen);
      panel.hidden = !nextOpen;
    });

    btn.addEventListener("keydown", (e) => {
      const triggers = Array.from(faqList.querySelectorAll(".faq-trigger"));
      const currentIdx = triggers.indexOf(btn);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        triggers[(currentIdx + 1) % triggers.length].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        triggers[(currentIdx - 1 + triggers.length) % triggers.length].focus();
      }
    });

    item.appendChild(btn);
    item.appendChild(panel);
    faqList.appendChild(item);
  });
}

// Accessible Sample Modal
const modalBackdrop = document.getElementById("checkout-modal");
const modalSelection = document.getElementById("modal-selection");
const modalCloseBtn = document.getElementById("modal-close-btn");
let lastTriggerEl = null;

function openModal(bundle, triggerEl) {
  lastTriggerEl = triggerEl || document.activeElement;
  modalSelection.textContent = `${bundle.name} (${bundle.price})`;
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  modalCloseBtn.focus();
}

function closeModal() {
  if (modalBackdrop.hidden) return;
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
  if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
    lastTriggerEl.focus();
  }
}

modalCloseBtn.addEventListener("click", closeModal);

modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) {
    closeModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (modalBackdrop.hidden) return;
  if (e.key === "Escape") {
    e.preventDefault();
    closeModal();
  } else if (e.key === "Tab") {
    const focusables = modalBackdrop.querySelectorAll(
      'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

renderPage();
