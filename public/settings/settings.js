
/* =========================================
   DARK GPT — SETTINGS CONTROLLER
   Version 3.0
========================================= */

"use strict";

/* =========================================
   ELEMENTS
========================================= */

const settingsList = document.getElementById("settingsList");
const backBtn = document.getElementById("backBtn");
const pageTitle = document.getElementById("pageTitle");

const detailPages = document.querySelectorAll(".settings-detail");

let currentPage = null;
let activePreview = null;

/* =========================================
   STORAGE HELPERS
========================================= */

function getSetting(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch (error) {
    console.warn("Dark GPT: Unable to read setting:", key, error);
    return fallback;
  }
}

function saveSetting(key, value) {
  try {
    localStorage.setItem(key, String(value));
    return true;
  } catch (error) {
    console.error("Dark GPT: Unable to save setting:", key, error);
    return false;
  }
}

function removeSetting(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error("Dark GPT: Unable to remove setting:", key, error);
  }
}

/* =========================================
   PAGE NAVIGATION
========================================= */

const pageTitles = {
  voice: "Voice",
  appearance: "Appearance",
  theme: "Theme",
  model: "Model",
  history: "History",
  language: "Language",
  about: "About"
};

function showList() {
  currentPage = null;

  detailPages.forEach(page => {
    page.classList.add("hidden");
  });

  if (settingsList) {
    settingsList.classList.remove("hidden");
  }

  if (pageTitle) {
    pageTitle.textContent = "Settings";
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function openPage(name) {
  const page = document.getElementById(name + "Page");

  if (!page) {
    console.warn("Dark GPT: Settings page not found:", name);
    return;
  }

  currentPage = name;

  if (settingsList) {
    settingsList.classList.add("hidden");
  }

  detailPages.forEach(item => {
    item.classList.add("hidden");
  });

  page.classList.remove("hidden");

  if (pageTitle) {
    pageTitle.textContent = pageTitles[name] || "Settings";
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* Settings navigation */

document.querySelectorAll(".setting-row").forEach(row => {
  row.addEventListener("click", () => {
    const page = row.dataset.page;

    if (page) {
      openPage(page);
    }
  });
});

/* Back navigation */

if (backBtn) {
  backBtn.addEventListener("click", () => {
    if (currentPage) {
      showList();
    } else {
      window.location.href = "../index.html";
    }
  });
}

/* Keyboard back navigation */

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && currentPage) {
    showList();
  }
});

/* =========================================
   VOICE SETTINGS
========================================= */

const defaultVoices = [
  { id: "Bix", label: "Bix", desc: "Smooth and calm" },
  { id: "Sira", label: "Sira", desc: "Clear and soft" },
  { id: "Lexa", label: "Lexa", desc: "Friendly and warm" },
  { id: "Gio", label: "Gio", desc: "Smart and natural" },
  { id: "Vex", label: "Vex", desc: "Deep and cool" },
  { id: "Nova", label: "Nova", desc: "Dark GPT original" },
  { id: "Luna", label: "Luna", desc: "Soft and calm" },
  { id: "Aria", label: "Aria", desc: "Expressive and clear" },
  { id: "Echo", label: "Echo", desc: "Deep and bold" },
  { id: "Zara", label: "Zara", desc: "Bright and natural" },
  { id: "Male", label: "Male", desc: "Classic male voice" },
  { id: "Female", label: "Female", desc: "Classic female voice" }
];

function getVoices() {
  const voices = window.DARK_NOVA_VOICES;

  if (!Array.isArray(voices) || !voices.length) {
    return defaultVoices;
  }

  return voices.filter(voice =>
    voice &&
    typeof voice.id === "string" &&
    typeof voice.label === "string"
  );
}

function previewVoice(voiceId) {
  if (typeof window.playVoicePreview !== "function") {
    console.warn("Dark GPT: Voice preview is not connected.");
    return;
  }

  try {
    const result = window.playVoicePreview(voiceId);

    if (result && typeof result.catch === "function") {
      result.catch(error => {
        console.error("Dark GPT: Voice preview failed:", error);
      });
    }
  } catch (error) {
    console.error("Dark GPT: Voice preview failed:", error);
  }
}

function renderVoices() {
  const box = document.getElementById("voiceOptions");

  if (!box) return;

  const voices = getVoices();
  const savedVoice = getSetting("dark_nova_voice", "Bix");

  box.replaceChildren();

  voices.forEach(voice => {
    const btn = document.createElement("button");

    btn.type = "button";
    btn.className = "voice-btn";
    btn.dataset.voice = voice.id;

    const selected = voice.id === savedVoice;

    btn.classList.toggle("active", selected);
    btn.setAttribute("aria-pressed", String(selected));

    const left = document.createElement("span");

    const label = document.createElement("b");
    label.textContent = voice.label;

    const description = document.createElement("small");
    description.textContent = voice.desc || "AI voice";

    left.append(label, description);

    const check = document.createElement("span");
    check.className = "check";
    check.textContent = selected ? "✓" : "";

    btn.append(left, check);

    btn.addEventListener("click", () => {
      saveSetting("dark_nova_voice", voice.id);

      box.querySelectorAll(".voice-btn").forEach(button => {
        const active = button.dataset.voice === voice.id;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));

        const indicator = button.querySelector(".check");

        if (indicator) {
          indicator.textContent = active ? "✓" : "";
        }
      });

      previewVoice(voice.id);
    });

    box.appendChild(btn);
  });
}

/* =========================================
   VOICE SPEED
========================================= */

function setupVoiceSpeed() {
  const buttons = document.querySelectorAll(".speed-btn");

  const savedRate = getSetting("dark_nova_rate", "1");

  buttons.forEach(btn => {
    const active = btn.dataset.rate === savedRate;

    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));

    btn.addEventListener("click", () => {
      const rate = btn.dataset.rate;

      if (!rate) return;

      buttons.forEach(button => {
        const selected = button === btn;

        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });

      saveSetting("dark_nova_rate", rate);
    });
  });
}

/* =========================================
   APPEARANCE AND THEME
========================================= */

function setupThemes() {
  const buttons = document.querySelectorAll("[data-theme]");

  let savedTheme =
    getSetting("dark_nova_appearance", null) ||
    getSetting("dark_nova_theme", "dark");

  if (savedTheme === "auto") {
    savedTheme = "system";
  }

  buttons.forEach(btn => {
    const theme = btn.dataset.theme === "auto"
      ? "system"
      : btn.dataset.theme;

    const active = theme === savedTheme;

    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));

    btn.addEventListener("click", () => {
      buttons.forEach(button => {
        const selected = button === btn;

        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });

      saveSetting("dark_nova_appearance", theme);
      saveSetting("dark_nova_theme", theme);

      if (typeof window.applyTheme === "function") {
        window.applyTheme(theme);
      }

      window.dispatchEvent(
        new CustomEvent("darkgpt:themechange", {
          detail: { theme }
        })
      );
    });
  });

  if (typeof window.applyTheme === "function") {
    window.applyTheme(savedTheme);
  }
}

/* =========================================
   MODEL SETTINGS
========================================= */

function setupModels() {
  const buttons = document.querySelectorAll("[data-model]");

  const savedModel = getSetting("dark_nova_model", "gemini");

  buttons.forEach(btn => {
    const active = btn.dataset.model === savedModel;

    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));

    btn.addEventListener("click", () => {
      const model = btn.dataset.model;

      if (!model) return;

      buttons.forEach(button => {
        const selected = button === btn;

        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });

      saveSetting("dark_nova_model", model);

      window.dispatchEvent(
        new CustomEvent("darkgpt:modelchange", {
          detail: { model }
        })
      );
    });
  });
}

/* =========================================
   LANGUAGE SETTINGS
========================================= */

function setupLanguages() {
  const buttons = document.querySelectorAll("[data-lang]");

  const savedLanguage = getSetting("dark_nova_lang", "auto");

  buttons.forEach(btn => {
    const active = btn.dataset.lang === savedLanguage;

    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));

    btn.addEventListener("click", () => {
      const language = btn.dataset.lang;

      if (!language) return;

      buttons.forEach(button => {
        const selected = button === btn;

        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });

      saveSetting("dark_nova_lang", language);

      window.dispatchEvent(
        new CustomEvent("darkgpt:languagechange", {
          detail: { language }
        })
      );
    });
  });
}

/* =========================================
   AUTO SPEAK
========================================= */

function setupAutoSpeak() {
  const toggle = document.getElementById("autoSpeakToggle");
  const dot = document.getElementById("autoSpeakDot");

  if (!toggle || !dot) return;

  function updateToggle(enabled) {
    dot.classList.toggle("on", enabled);

    toggle.setAttribute("aria-pressed", String(enabled));
    toggle.setAttribute(
      "aria-label",
      enabled ? "Disable automatic speech" : "Enable automatic speech"
    );
  }

  const saved = getSetting("dark_nova_auto_speak", "off");

  updateToggle(saved === "on");

  toggle.addEventListener("click", () => {
    const enabled = !dot.classList.contains("on");

    updateToggle(enabled);

    saveSetting(
      "dark_nova_auto_speak",
      enabled ? "on" : "off"
    );

    window.dispatchEvent(
      new CustomEvent("darkgpt:autospeakchange", {
        detail: { enabled }
      })
    );
  });
}

/* =========================================
   TEST VOICE
========================================= */

function setupTestVoice() {
  const testBtn = document.getElementById("testVoiceBtn");

  if (!testBtn) return;

  testBtn.addEventListener("click", () => {
    const voice = getSetting("dark_nova_voice", "Bix");
    previewVoice(voice);
  });
}

/* =========================================
   CONFIRMATION DIALOG
========================================= */

function showConfirmation(title, message, confirmText, onConfirm) {
  const oldDialog = document.getElementById("darkGptConfirm");

  if (oldDialog) oldDialog.remove();

  const overlay = document.createElement("div");

  overlay.id = "darkGptConfirm";

  overlay.style.cssText = `
    position:fixed;
    inset:0;
    z-index:9999;
    display:flex;
    align-items:flex-end;
    justify-content:center;
    padding:16px;
    background:rgba(0,0,0,.75);
    backdrop-filter:blur(8px);
    -webkit-backdrop-filter:blur(8px);
  `;

  const panel = document.createElement("div");

  panel.style.cssText = `
    width:100%;
    max-width:480px;
    padding:24px 20px;
    background:#171720;
    border:1px solid rgba(255,255,255,.09);
    border-radius:24px;
    box-shadow:0 20px 70px rgba(0,0,0,.45);
    animation:darkGptDialogIn .25s ease;
  `;

  const heading = document.createElement("h3");

  heading.textContent = title;

  heading.style.cssText = `
    color:#f4f0fa;
    font-size:19px;
    margin-bottom:10px;
  `;

  const description = document.createElement("p");

  description.textContent = message;

  description.style.cssText = `
    color:#b3adbf;
    font-size:14px;
    line-height:1.7;
  `;

  const confirmBtn = document.createElement("button");

  confirmBtn.type = "button";
  confirmBtn.textContent = confirmText;

  confirmBtn.style.cssText = `
    width:100%;
    padding:14px;
    margin-top:22px;
    border-radius:14px;
    background:#dc4545;
    color:white;
    font-weight:600;
  `;

  const cancelBtn = document.createElement("button");

  cancelBtn.type = "button";
  cancelBtn.textContent = "Cancel";

  cancelBtn.style.cssText = `
    width:100%;
    padding:14px;
    margin-top:9px;
    border-radius:14px;
    background:#292934;
    color:#f4f0fa;
  `;

  function closeDialog() {
    document.removeEventListener("keydown", handleEscape);
    overlay.remove();
  }

  function handleEscape(event) {
    if (event.key === "Escape") {
      closeDialog();
    }
  }

  cancelBtn.addEventListener("click", closeDialog);

  overlay.addEventListener("click", event => {
    if (event.target === overlay) {
      closeDialog();
    }
  });

  confirmBtn.addEventListener("click", () => {
    closeDialog();

    if (typeof onConfirm === "function") {
      onConfirm();
    }
  });

  panel.append(
    heading,
    description,
    confirmBtn,
    cancelBtn
  );

  overlay.appendChild(panel);
  document.body.appendChild(overlay);

  document.addEventListener("keydown", handleEscape);

  confirmBtn.focus();
}

/* Dialog animation */

if (!document.getElementById("darkGptDialogStyle")) {
  const style = document.createElement("style");

  style.id = "darkGptDialogStyle";

  style.textContent = `
    @keyframes darkGptDialogIn {
      from {
        opacity:0;
        transform:translateY(20px);
      }
      to {
        opacity:1;
        transform:translateY(0);
      }
    }
  `;

  document.head.appendChild(style);
}

/* =========================================
   CLEAR CHAT HISTORY
========================================= */

function setupClearHistory() {
  const clearBtn = document.getElementById("clearHistoryBtn");

  if (!clearBtn) return;

  clearBtn.addEventListener("click", () => {
    showConfirmation(
      "Clear all history?",
      "This will remove your locally saved Dark GPT conversation history. This action cannot be undone.",
      "Yes, Clear History",
      () => {
        removeSetting("dark_nova_history_v1");

        window.dispatchEvent(
          new CustomEvent("darkgpt:historycleared")
        );
      }
    );
  });
}

/* =========================================
   SETTINGS INITIALIZATION
========================================= */

function initializeSettings() {
  renderVoices();
  setupVoiceSpeed();
  setupThemes();
  setupModels();
  setupLanguages();
  setupAutoSpeak();
  setupTestVoice();
  setupClearHistory();

  showList();

  console.log("Dark GPT Settings initialized.");
}

/* =========================================
   START APPLICATION
========================================= */

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeSettings,
    { once: true }
  );
} else {
  initializeSettings();
}
