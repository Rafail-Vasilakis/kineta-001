/**
 * KINETA // 001 — LIQUID ARCHITECTURE
 * Zero-dependency waitlist, voting & password-vault logic.
 */

const CONFIG = {
  // Live Cloudflare Worker + D1 Waitlist API endpoint.
  FORMSPREE_ENDPOINT: "https://kineta-001-waitlist.atelier-expeditions.workers.dev/api/signup",

  // Target drop date: defaults to 21 days from first page load if fixed date not set.
  DROP_DAYS_FROM_NOW: 21,

  // Early Access demo password(s) for testing the locked vault modal.
  EARLY_ACCESS_PASSWORDS: ["KINETA001"]
};

const I18N = {
  el: {
    "header.status": "ARCHIVE LOCKED",
    "header.passwordBtn": "ΕΙΣΟΔΟΣ ΜΕ ΚΩΔΙΚΟ",
    "hero.eyebrow": "CAPSULE 001 // ATHENS — MILAN // 150 PCS WORLDWIDE",
    "hero.sub": "Φορέσιμη γλυπτική με υλικά που αντιδρούν στο φλας, στον αέρα και στο φως. Κανένα εξωτερικό logo. Μόνο καθαρή σιλουέτα.",
    "hero.countdownLabel": "EARLY ACCESS DROP ΣΕ:",
    "cd.days": "ΗΜΕΡΕΣ",
    "cd.hours": "ΩΡΕΣ",
    "cd.mins": "ΛΕΠΤΑ",
    "cd.secs": "ΔΕΥΤ",
    "hero.ctaPrimary": "ΜΠΕΣ ΣΤΟ EARLY ACCESS",
    "hero.ctaSecondary": "ΔΕΣ ΤΑ 4 ΚΟΜΜΑΤΙΑ ↓",
    "pillar1.title": "ZERO EXTERNAL LOGOS",
    "pillar1.desc": "Χωρίς στάμπες και ονόματα. Η κατασκευή μιλάει πριν από εσένα.",
    "pillar2.title": "CAMERA-REACTIVE MATERIALS",
    "pillar2.desc": "Υγρό χρώμιο, ανακλαστικά κανάλια φλας & ημιδιαφανές frosted organza.",
    "pillar3.title": "NUMBERED TO 150 + NFC",
    "pillar3.desc": "Κάθε κομμάτι φέρει σειριακό αριθμό και chip αυθεντικότητας.",
    "archive.eyebrow": "ARCHIVE PREVIEW // VOTE & RESERVE",
    "archive.title": "ΕΠΙΛΕΞΕ ΠΟΙΟ ΘΑ ΠΑΡΑΧΘΕΙ ΠΡΩΤΟ",
    "archive.note": "Πάτησε πάνω σε κάθε φωτογραφία για zoom στην υφή ή επίλεξε το αγαπημένο σου για Early Access προτεραιότητα.",
    "card.zoom": "ZOOM +",
    "card.select": "ΕΠΙΛΟΓΗ ΓΙΑ DROP 001",
    "card.selected": "ΕΠΙΛΕΓΜΕΝΟ ✓",
    "piece1.desc": "Cropped bomber-trench με θερμοδιαμορφωμένες 3D τοπογραφικές νευρώσεις υγρού χρωμίου και μαγνητικό wrap γιακά.",
    "piece2.desc": "Βαρύ 650gsm hoodie & articulated cargo με ανάγλυφο ribcage εξωσκελετό και ραφές που ανάβουν ice-blue στο φλας.",
    "piece3.desc": "Διπλή καμπαρντίνα με εσωτερικό sand-bone tailored γιλέκο, διάφανο frosted micro-ripstop κέλυφος και κλιπς τιτανίου.",
    "piece4.desc": "Unisex τρισδιάστατο πλεκτό σε obsidian & molten terracotta-bronze με αιωρούμενες λωρίδες τάσης και τιτάνια κουμπώματα.",
    "waitlist.eyebrow": "PRIVATE ACCESS // BATCH 001",
    "waitlist.title": "ΚΛΕΙΔΩΣΕ ΠΡΟΣΒΑΣΗ 2 ΩΡΕΣ ΠΡΙΝ",
    "waitlist.copy": "Το Drop 001 ανοίγει μόνο με προσωπικό κωδικό. Οι εγγεγραμμένοι στη λίστα λαμβάνουν πρόσβαση 2 ώρες πριν ανοίξει για το κοινό — μόλις εξαντληθούν τα 150 τεμάχια, η πόρτα κλείνει.",
    "waitlist.perk1": "✓ 2H EARLY ACCESS PASSWORD",
    "waitlist.perk2": "✓ PRIORITY NUMBERING (#001 – #150)",
    "waitlist.perk3": "✓ ZERO SPAM — ΜΟΝΟ DROP ALERTS",
    "form.pieceLabel": "ΑΓΑΠΗΜΕΝΟ ΚΟΜΜΑΤΙ (ΨΗΦΟΣ ΠΑΡΑΓΩΓΗΣ)",
    "form.emailLabel": "EMAIL ΓΙΑ ΚΩΔΙΚΟ ACCESS *",
    "form.contactLabel": "INSTAGRAM Ή WHATSAPP (ΠΡΟΑΙΡΕΤΙΚΟ)",
    "form.sizeLabel": "ΜΕΓΕΘΟΣ",
    "form.submit": "ΕΙΣΟΔΟΣ ΣΤΟ WAITLIST",
    "form.sending": "ΚΑΤΑΧΩΡΗΣΗ...",
    "form.invalidEmail": "Συμπλήρωσε ένα έγκυρο email.",
    "vip.badge": "STATUS: PRIORITY QUEUE CONFIRMED",
    "vip.title": "ΕΙΣΑΙ ΜΕΣΑ ΣΤΟ ARCHIVE.",
    "vip.note": "Κράτησε το Pass ID σου. Θα λάβεις τον κωδικό Early Access 2 ώρες πριν το επίσημο Drop. Θέλεις να ανέβεις θέσεις; Στείλε το link σε 1 φίλο.",
    "vip.another": "ΕΓΓΡΑΦΗ ΑΛΛΟΥ EMAIL",
    "footer.archive": "ARCHIVE 001",
    "footer.waitlist": "WAITLIST",
    "pwModal.eyebrow": "PRIVATE VAULT // DROP 001",
    "pwModal.title": "ΕΙΣΑΓΩΓΗ ΚΩΔΙΚΟΥ ACCESS",
    "pwModal.desc": "Το κατάστημα είναι κλειδωμένο για το κοινό. Αν έχεις λάβει τον κωδικό Early Access, γράψε τον παρακάτω.",
    "pwModal.submit": "ΞΕΚΛΕΙΔΩΜΑ",
    "pwModal.ok": "ACCESS GRANTED — Το Pre-Order Batch 001 ανοίγει σύντομα για κατόχους κωδικού.",
    "pwModal.err": "Μη έγκυρος κωδικός. Γράψου στο Waitlist για Early Access."
  },
  en: {
    "header.status": "ARCHIVE LOCKED",
    "header.passwordBtn": "ENTER PASSWORD",
    "hero.eyebrow": "CAPSULE 001 // ATHENS — MILAN // 150 PCS WORLDWIDE",
    "hero.sub": "Wearable architectural sculptures engineered with materials that react to flash, wind, and light. Zero external logos. Pure silhouette.",
    "hero.countdownLabel": "EARLY ACCESS DROP IN:",
    "cd.days": "DAYS",
    "cd.hours": "HOURS",
    "cd.mins": "MINS",
    "cd.secs": "SECS",
    "hero.ctaPrimary": "JOIN EARLY ACCESS",
    "hero.ctaSecondary": "EXPLORE 4 PIECES ↓",
    "pillar1.title": "ZERO EXTERNAL LOGOS",
    "pillar1.desc": "No chest prints or loud branding. Construction speaks before you do.",
    "pillar2.title": "CAMERA-REACTIVE MATERIALS",
    "pillar2.desc": "Liquid dark-chrome reliefs, flash-ignited seams & frosted micro-ripstop organza.",
    "pillar3.title": "NUMBERED TO 150 + NFC",
    "pillar3.desc": "Every piece carries an edition serial number and NFC authenticity tag.",
    "archive.eyebrow": "ARCHIVE PREVIEW // VOTE & RESERVE",
    "archive.title": "VOTE WHICH PIECE ENTERS PRODUCTION FIRST",
    "archive.note": "Tap any look to inspect macro fabric details, or select your favorite to reserve Early Access priority.",
    "card.zoom": "ZOOM +",
    "card.select": "SELECT FOR DROP 001",
    "card.selected": "SELECTED ✓",
    "piece1.desc": "Cropped bomber-trench with heat-molded 3D liquid-chrome topographic ribs and magnetic wrap collar.",
    "piece2.desc": "Heavyweight 650gsm French terry & articulated cargo with sculpted ribcage relief and flash-reactive ice-blue piping.",
    "piece3.desc": "Double-layer architectural trench pairing a tailored sand-bone cashmere vest with a frosted organza shell and titanium clasps.",
    "piece4.desc": "Unisex 3D-knitted obsidian & molten terracotta-bronze top with floating tension bands and brushed titanium hardware.",
    "waitlist.eyebrow": "PRIVATE ACCESS // BATCH 001",
    "waitlist.title": "UNLOCK ACCESS 2 HOURS EARLY",
    "waitlist.copy": "Drop 001 opens behind a private password. Waitlist members receive access 2 hours before public release — once 150 pieces sell out, the vault closes.",
    "waitlist.perk1": "✓ 2H EARLY ACCESS PASSWORD",
    "waitlist.perk2": "✓ PRIORITY NUMBERING (#001 – #150)",
    "waitlist.perk3": "✓ ZERO SPAM — DROP ALERTS ONLY",
    "form.pieceLabel": "FAVORITE PIECE (PRODUCTION VOTE)",
    "form.emailLabel": "EMAIL FOR ACCESS PASSWORD *",
    "form.contactLabel": "INSTAGRAM OR WHATSAPP (OPTIONAL)",
    "form.sizeLabel": "SIZE",
    "form.submit": "JOIN THE WAITLIST",
    "form.sending": "SECURING SPOT...",
    "form.invalidEmail": "Please enter a valid email address.",
    "vip.badge": "STATUS: PRIORITY QUEUE CONFIRMED",
    "vip.title": "YOU ARE IN THE ARCHIVE.",
    "vip.note": "Save your Pass ID. Your Early Access password arrives 2 hours before public drop. Share the link with a friend to move up.",
    "vip.another": "REGISTER ANOTHER EMAIL",
    "footer.archive": "ARCHIVE 001",
    "footer.waitlist": "WAITLIST",
    "pwModal.eyebrow": "PRIVATE VAULT // DROP 001",
    "pwModal.title": "ENTER ACCESS PASSWORD",
    "pwModal.desc": "The store is currently locked to the public. Enter your Early Access password below.",
    "pwModal.submit": "UNLOCK VAULT",
    "pwModal.ok": "ACCESS GRANTED — Pre-Order Batch 001 opens shortly for password holders.",
    "pwModal.err": "Invalid password. Join the Waitlist for Early Access."
  }
};

let currentLang = "el";
let selectedPiece = "01 // THE MERCURY SHELL";

document.addEventListener("DOMContentLoaded", () => {
  initCountdown();
  initRevealObserver();
  initPieceSelection();
  initLanguageToggle();
  initModals();
  initWaitlistForm();
});

function initCountdown() {
  const storageKey = "kineta_drop_target_ts";
  let targetTs = Number(localStorage.getItem(storageKey));
  if (!targetTs || targetTs < Date.now()) {
    targetTs = Date.now() + CONFIG.DROP_DAYS_FROM_NOW * 24 * 60 * 60 * 1000;
    localStorage.setItem(storageKey, String(targetTs));
  }

  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

  const tick = () => {
    const diff = Math.max(0, targetTs - Date.now());
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(d);
    hoursEl.textContent = pad(h);
    minsEl.textContent = pad(m);
    secsEl.textContent = pad(s);
  };

  tick();
  setInterval(tick, 1000);
}

function initRevealObserver() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

function initPieceSelection() {
  const selectDropdown = document.getElementById("wl-piece");
  const cards = document.querySelectorAll(".piece-card");

  const syncSelection = (pieceName, shouldScroll = false) => {
    selectedPiece = pieceName;
    selectDropdown.value = pieceName;

    cards.forEach((card) => {
      const btn = card.querySelector(".btn-select");
      const isMatch = card.dataset.piece === pieceName;
      card.classList.toggle("is-selected", isMatch);
      btn.textContent = isMatch
        ? I18N[currentLang]["card.selected"]
        : I18N[currentLang]["card.select"];
    });

    if (shouldScroll) {
      document.getElementById("waitlist").scrollIntoView({ behavior: "smooth" });
    }
  };

  document.querySelectorAll("[data-select-piece]").forEach((btn) => {
    btn.addEventListener("click", () => {
      syncSelection(btn.dataset.selectPiece, true);
    });
  });

  selectDropdown.addEventListener("change", () => {
    syncSelection(selectDropdown.value, false);
  });

  syncSelection(selectedPiece, false);
}

function initLanguageToggle() {
  const toggleBtn = document.getElementById("lang-toggle");

  const applyTranslations = (lang) => {
    currentLang = lang;
    document.documentElement.lang = lang;
    toggleBtn.textContent = lang === "el" ? "EN" : "GR";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (I18N[lang][key]) {
        el.textContent = I18N[lang][key];
      }
    });

    // Re-sync selected button label after bulk translation
    document.querySelectorAll(".piece-card").forEach((card) => {
      const btn = card.querySelector(".btn-select");
      const isMatch = card.dataset.piece === selectedPiece;
      btn.textContent = isMatch
        ? I18N[lang]["card.selected"]
        : I18N[lang]["card.select"];
    });
  };

  toggleBtn.addEventListener("click", () => {
    applyTranslations(currentLang === "el" ? "en" : "el");
  });
}

function initModals() {
  const lightbox = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  const pwModal = document.getElementById("password-modal");
  const openPwBtn = document.getElementById("open-password-modal");
  const pwForm = document.getElementById("password-form");
  const pwInput = document.getElementById("pw-input");
  const pwFeedback = document.getElementById("pw-feedback");

  document.querySelectorAll("[data-zoom-src]").forEach((el) => {
    el.addEventListener("click", () => {
      lightboxImg.src = el.dataset.zoomSrc;
      lightboxImg.alt = el.dataset.zoomTitle || "KINETA 001";
      lightboxCaption.textContent = el.dataset.zoomTitle || "";
      lightbox.hidden = false;
    });
  });

  openPwBtn.addEventListener("click", () => {
    pwFeedback.hidden = true;
    pwInput.value = "";
    pwModal.hidden = false;
    setTimeout(() => pwInput.focus(), 60);
  });

  pwForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = pwInput.value.trim().toUpperCase();
    const isValid = CONFIG.EARLY_ACCESS_PASSWORDS.includes(entered);

    pwFeedback.hidden = false;
    pwFeedback.classList.toggle("ok", isValid);
    pwFeedback.classList.toggle("err", !isValid);
    pwFeedback.textContent = isValid
      ? I18N[currentLang]["pwModal.ok"]
      : I18N[currentLang]["pwModal.err"];
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      lightbox.hidden = true;
      pwModal.hidden = true;
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      lightbox.hidden = true;
      pwModal.hidden = true;
    }
  });
}

function initWaitlistForm() {
  const form = document.getElementById("waitlist-form");
  const emailInput = document.getElementById("wl-email");
  const contactInput = document.getElementById("wl-contact");
  const sizeSelect = document.getElementById("wl-size");
  const pieceSelect = document.getElementById("wl-piece");
  const submitBtn = document.getElementById("wl-submit");
  const errorEl = document.getElementById("wl-error");
  const successBox = document.getElementById("wl-success");
  const passIdEl = document.getElementById("vip-pass-id");
  const passPieceEl = document.getElementById("vip-piece-name");
  const resetBtn = document.getElementById("vip-reset");

  const saveLocally = (entry) => {
    const existing = JSON.parse(localStorage.getItem("kineta_waitlist_entries") || "[]");
    existing.push(entry);
    localStorage.setItem("kineta_waitlist_entries", JSON.stringify(existing));
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorEl.hidden = true;

    const email = emailInput.value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = I18N[currentLang]["form.invalidEmail"];
      errorEl.hidden = false;
      emailInput.focus();
      return;
    }

    const payload = {
      piece: pieceSelect.value,
      email,
      contact: contactInput.value.trim(),
      size: sizeSelect.value,
      lang: currentLang,
      timestamp: new Date().toISOString()
    };

    submitBtn.disabled = true;
    submitBtn.textContent = I18N[currentLang]["form.sending"];

    let serverPassId = "";
    if (CONFIG.FORMSPREE_ENDPOINT) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);
      try {
        const res = await fetch(CONFIG.FORMSPREE_ENDPOINT, {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.pass_id) {
            serverPassId = data.pass_id;
          }
        }
      } catch (err) {
        // Fallback smoothly to local pass generation if offline/timed out
      } finally {
        clearTimeout(timeoutId);
      }
    }

    saveLocally(payload);

    const fallbackNum = String(420 + Math.floor(Math.random() * 480)).padStart(4, "0");
    passIdEl.textContent = serverPassId || `KINETA-001-#${fallbackNum}`;
    passPieceEl.textContent = payload.piece;

    form.hidden = true;
    successBox.hidden = false;

    submitBtn.disabled = false;
    submitBtn.textContent = I18N[currentLang]["form.submit"];
  });

  resetBtn.addEventListener("click", () => {
    emailInput.value = "";
    contactInput.value = "";
    successBox.hidden = true;
    form.hidden = false;
  });
}
