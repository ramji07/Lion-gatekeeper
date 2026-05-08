const elements = {
  enabledToggle: document.getElementById("enabledToggle"),
  modeLabel: document.getElementById("modeLabel"),
  timer: document.getElementById("timer"),
  startFocus: document.getElementById("startFocus"),
  stopFocus: document.getElementById("stopFocus"),
  blockedAttempts: document.getElementById("blockedAttempts"),
  focusHours: document.getElementById("focusHours"),
  sessionsCompleted: document.getElementById("sessionsCompleted"),
  siteList: document.getElementById("siteList"),
  openOptions: document.getElementById("openOptions")
};

let state;

document.addEventListener("DOMContentLoaded", init);
elements.enabledToggle.addEventListener("click", toggleEnabled);
elements.startFocus.addEventListener("click", () => sendMessage({ type: "LGK_START_FOCUS", minutes: state?.pomodoro?.focusMinutes || 25 }));
elements.stopFocus.addEventListener("click", () => sendMessage({ type: "LGK_STOP_FOCUS" }));
elements.openOptions.addEventListener("click", () => chrome.runtime.openOptionsPage());

async function init() {
  await loadState();
  window.setInterval(renderTimer, 1000);
}

async function loadState() {
  const response = await sendMessage({ type: "LGK_GET_STATE" });
  state = response.settings;
  render();
}

async function toggleEnabled() {
  await chrome.storage.local.set({ enabled: !state.enabled });
  await loadState();
}

async function sendMessage(message) {
  return chrome.runtime.sendMessage(message).then(async (response) => {
    if (response?.settings) {
      state = response.settings;
      render();
    }
    return response;
  });
}

function render() {
  elements.enabledToggle.setAttribute("aria-pressed", String(Boolean(state.enabled)));
  elements.modeLabel.textContent = getModeLabel();
  elements.blockedAttempts.textContent = state.stats.blockedAttempts;
  elements.focusHours.textContent = `${Math.floor(state.stats.focusSeconds / 3600)}h`;
  elements.sessionsCompleted.textContent = state.stats.sessionsCompleted;
  elements.siteList.innerHTML = "";

  state.blockedSites.slice(0, 6).forEach((site) => {
    const item = document.createElement("div");
    item.className = "site-pill";
    item.innerHTML = `<span>${escapeHtml(site)}</span><span aria-hidden="true">Blocked</span>`;
    elements.siteList.appendChild(item);
  });

  renderTimer();
}

function renderTimer() {
  const active = state?.focusSession?.active && state.focusSession.endsAt > Date.now();
  if (!active) {
    elements.timer.textContent = `${String(state?.pomodoro?.focusMinutes || 25).padStart(2, "0")}:00`;
    return;
  }

  const remaining = Math.max(0, state.focusSession.endsAt - Date.now());
  const minutes = Math.floor(remaining / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  elements.timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function getModeLabel() {
  if (state.focusSession.active && state.focusSession.endsAt > Date.now()) return "Deep focus active";
  if (state.enabled) return "Blocking active";
  if (state.schedule.enabled) return "Schedule armed";
  return "Focus guard ready";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  })[char]);
}
