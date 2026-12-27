
/* ==========================================
   DARK GPT — ABOUT PAGE CONTROLLER
   Version 2.0.0
   ========================================== */

"use strict";

// ==========================================
// ELEMENT REFERENCES
// ==========================================

const backBtn = document.getElementById("aboutBackBtn");
const helpBtn = document.getElementById("aboutHelpBtn");
const contactBtn = document.getElementById("aboutContactBtn");

// ==========================================
// BACK NAVIGATION
// ==========================================

if (backBtn) {
  backBtn.addEventListener("click", () => {
    window.location.href = "settings.html";
  });
}

// ==========================================
// POPUP STYLES
// ==========================================

(function injectPopupStyles() {
  if (document.getElementById("darkGPTPopupStyles")) return;

  const style = document.createElement("style");
  style.id = "darkGPTPopupStyles";

  style.textContent = `
    #aboutPopup {
      position: fixed;
      inset: 0;
      z-index: 99999;
      background: rgba(0,0,0,.76);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      animation: darkGPTFade .2s ease;
    }

    .darkgpt-popup-card {
      width: 100%;
      max-width: 500px;
      background: linear-gradient(145deg,#191324,#100e18);
      border: 1px solid rgba(168,85,247,.25);
      border-radius: 25px 25px 0 0;
      padding: 25px 22px 30px;
      box-shadow: 0 -10px 60px rgba(0,0,0,.4);
      animation: darkGPTSlide .3s ease;
      color: #fff;
      max-height: 82vh;
      overflow-y: auto;
    }

    .darkgpt-popup-handle {
      width: 42px;
      height: 4px;
      border-radius: 20px;
      background: #554866;
      margin: 0 auto 23px;
    }

    .darkgpt-popup-icon {
      width: 47px;
      height: 47px;
      border-radius: 15px;
      background: linear-gradient(135deg,#a855f7,#6d28d9);
      display: grid;
      place-items: center;
      font-size: 23px;
      margin-bottom: 16px;
    }

    .darkgpt-popup-card h3 {
      font-size: 19px;
      margin: 0 0 12px;
      color: #fff;
    }

    .darkgpt-popup-message {
      font-size: 13px;
      line-height: 1.85;
      color: #c4bdce;
      white-space: pre-line;
    }

    .darkgpt-popup-close {
      width: 100%;
      padding: 14px;
      border: 0;
      border-radius: 13px;
      background: linear-gradient(135deg,#a855f7,#7c3aed);
      color: #fff;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      margin-top: 23px;
    }

    .darkgpt-popup-close:active {
      transform: scale(.98);
    }

    @keyframes darkGPTFade {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes darkGPTSlide {
      from { transform: translateY(50px); opacity: .5; }
      to { transform: translateY(0); opacity: 1; }
    }

    @media(min-width:600px) {
      #aboutPopup {
        align-items: center;
        padding: 20px;
      }

      .darkgpt-popup-card {
        border-radius: 23px;
      }
    }
  `;

  document.head.appendChild(style);
})();

// ==========================================
// POPUP SYSTEM
// ==========================================

function showPopup(title, message, icon = "✦") {

  // Remove previous popup
  const old = document.getElementById("aboutPopup");

  if (old) old.remove();

  const overlay = document.createElement("div");
  overlay.id = "aboutPopup";

  const card = document.createElement("div");
  card.className = "darkgpt-popup-card";

  const handle = document.createElement("div");
  handle.className = "darkgpt-popup-handle";

  const iconBox = document.createElement("div");
  iconBox.className = "darkgpt-popup-icon";
  iconBox.textContent = icon;

  const heading = document.createElement("h3");
  heading.textContent = title;

  const content = document.createElement("p");
  content.className = "darkgpt-popup-message";
  content.textContent = message;

  const close = document.createElement("button");
  close.className = "darkgpt-popup-close";
  close.textContent = "Got it";

  close.addEventListener("click", () => {
    overlay.remove();
  });

  overlay.addEventListener("click", event => {
    if (event.target === overlay) {
      overlay.remove();
    }
  });

  card.append(
    handle,
    iconBox,
    heading,
    content,
    close
  );

  overlay.appendChild(card);
  document.body.appendChild(overlay);

  // Escape key support
  function handleEscape(event) {
    if (event.key === "Escape") {
      overlay.remove();
    }
  }

  document.addEventListener("keydown", handleEscape);

  const observer = new MutationObserver(() => {
    if (!document.body.contains(overlay)) {
      document.removeEventListener("keydown", handleEscape);
      observer.disconnect();
    }
  });

  observer.observe(document.body, {
    childList: true
  });
}

// ==========================================
// HELP CENTER
// ==========================================

if (helpBtn) {

  helpBtn.addEventListener("click", () => {

    showPopup(
      "Welcome to Dark GPT",
      `Your AI assistant for learning, coding, creativity and everyday conversations.

1. START A CONVERSATION

Tap New Chat to begin a fresh conversation.

2. ASK ANYTHING

Type your question naturally. Dark GPT can help with education, programming, research and more.

3. AI MODELS

Choose an available AI model from the model selector if your application provides one.

4. VOICE INPUT

Use the microphone button if voice input is supported and microphone permission is granted.

5. IMAGE AND FILES

Upload supported images and documents when the attachment feature is available.

6. CODING

Ask Dark GPT to write code, debug errors, explain programming concepts or help with deployment.

7. CHAT HISTORY

Access previous conversations using the history interface if enabled.

8. SETTINGS

Customize available application preferences from Settings.

TIP: Be specific when asking complicated questions for more useful answers.`,
      "?"
    );

  });

}

// ==========================================
// CONTACT SUPPORT
// ==========================================

if (contactBtn) {

  contactBtn.addEventListener("click", () => {

    showPopup(
      "Contact Dark GPT Labs",
      `Thank you for using Dark GPT.

We are continuously working to improve your AI experience.

For assistance, feedback, suggestions or bug reports, use the official support contact when it becomes available.

OFFICIAL PROJECT:
Dark GPT

DEVELOPMENT:
Dark GPT Labs

Thank you for being part of the journey.

Think Beyond Limits.`,
      "✉"
    );

  });

}

// ==========================================
// INITIALIZATION
// ==========================================

console.log("Dark GPT About Page initialized successfully.");
