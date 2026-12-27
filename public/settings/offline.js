
function showOfflineBanner() {
  let banner = document.getElementById("settingsOfflineBanner");

  if (!banner) {
    banner = document.createElement("div");
    banner.id = "settingsOfflineBanner";
    banner.className = "offline-banner";
    banner.textContent =
      "Hmmm, it looks like you are offline. Please try to reconnect.";

    const top = document.querySelector(".settings-top");

    if (top && top.parentElement) {
      top.parentElement.insertBefore(banner, top.nextSibling);
    } else {
      document.body.prepend(banner);
    }
  }

  banner.classList.remove("hidden");

  setOfflineButtonState(true);
}

function hideOfflineBanner() {
  const banner = document.getElementById("settingsOfflineBanner");

  if (banner) {
    banner.classList.add("hidden");
  }

  setOfflineButtonState(false);
}

function setOfflineButtonState(offline) {
  const buttonIds = ["sendBtn", "testVoiceBtn"];

  buttonIds.forEach((id) => {
    const button = document.getElementById(id);
    if (!button) return;

    if (offline) {
      if (!button.disabled) {
        button.dataset.disabledBeforeOffline = "false";
      } else {
        button.dataset.disabledBeforeOffline = "true";
      }

      button.disabled = true;
    } else {
      if (button.dataset.disabledBeforeOffline !== "true") {
        button.disabled = false;
      }

      delete button.dataset.disabledBeforeOffline;
    }
  });
}

function checkOffline() {
  if (!navigator.onLine) {
    showOfflineBanner();
  } else {
    hideOfflineBanner();
  }
}

window.addEventListener("online", checkOffline);
window.addEventListener("offline", checkOffline);

window.addEventListener("focus", checkOffline);

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) checkOffline();
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", checkOffline, {
    once: true
  });
} else {
  checkOffline();
}
