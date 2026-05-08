const inputs = {
  enabledToggle: document.getElementById("enabledToggle"),
  strictToggle: document.getElementById("strictToggle"),
  blockedSites: document.getElementById("blockedSites"),
  saveSites: document.getElementById("saveSites"),
  scheduleToggle: document.getElementById("scheduleToggle"),
  scheduleStart: document.getElementById("scheduleStart"),
  scheduleEnd: document.getElementById("scheduleEnd"),
  saveSchedule: document.getElementById("saveSchedule"),
  focusMinutes: document.getElementById("focusMinutes"),
  breakMinutes: document.getElementById("breakMinutes"),
  longBreakMinutes: document.getElementById("longBreakMinutes"),
  sessionsUntilLongBreak: document.getElementById("sessionsUntilLongBreak"),
  savePomodoro: document.getElementById("savePomodoro"),
  status: document.getElementById("status")
};

let settings;

document.addEventListener("DOMContentLoaded", load);
inputs.enabledToggle.addEventListener("click", async () => saveBoolean("enabled", !settings.enabled));
inputs.strictToggle.addEventListener("click", async () => saveBoolean("strictMode", !settings.strictMode));
inputs.scheduleToggle.addEventListener("click", async () => {
  settings.schedule.enabled = !settings.schedule.enabled;
  await saveSchedule();
});
inputs.saveSites.addEventListener("click", saveSites);
inputs.saveSchedule.addEventListener("click", saveSchedule);
inputs.savePomodoro.addEventListener("click", savePomodoro);

async function load() {
  const response = await chrome.runtime.sendMessage({ type: "LGK_GET_STATE" });
  settings = response.settings;
  render();
}

function render() {
  inputs.enabledToggle.setAttribute("aria-pressed", String(Boolean(settings.enabled)));
  inputs.strictToggle.setAttribute("aria-pressed", String(Boolean(settings.strictMode)));
  inputs.scheduleToggle.setAttribute("aria-pressed", String(Boolean(settings.schedule.enabled)));
  inputs.blockedSites.value = settings.blockedSites.join("\n");
  inputs.scheduleStart.value = settings.schedule.start;
  inputs.scheduleEnd.value = settings.schedule.end;
  inputs.focusMinutes.value = settings.pomodoro.focusMinutes;
  inputs.breakMinutes.value = settings.pomodoro.breakMinutes;
  inputs.longBreakMinutes.value = settings.pomodoro.longBreakMinutes;
  inputs.sessionsUntilLongBreak.value = settings.pomodoro.sessionsUntilLongBreak;

  document.querySelectorAll(".day-grid input").forEach((checkbox) => {
    checkbox.checked = settings.schedule.days.includes(Number(checkbox.value));
  });
}

async function saveBoolean(key, value) {
  await chrome.storage.local.set({ [key]: value });
  settings[key] = value;
  render();
  showStatus("Saved");
}

async function saveSites() {
  const blockedSites = normalizeSites(inputs.blockedSites.value.split(/\s+/));
  await chrome.storage.local.set({ blockedSites });
  settings.blockedSites = blockedSites;
  render();
  showStatus("Blocklist saved");
}

async function saveSchedule() {
  const days = [...document.querySelectorAll(".day-grid input:checked")].map((input) => Number(input.value));
  const schedule = {
    enabled: settings.schedule.enabled,
    start: inputs.scheduleStart.value || "09:00",
    end: inputs.scheduleEnd.value || "17:00",
    days
  };
  await chrome.storage.local.set({ schedule });
  settings.schedule = schedule;
  render();
  showStatus("Schedule saved");
}

async function savePomodoro() {
  const pomodoro = {
    focusMinutes: clamp(inputs.focusMinutes.value, 1, 240, 25),
    breakMinutes: clamp(inputs.breakMinutes.value, 1, 60, 5),
    longBreakMinutes: clamp(inputs.longBreakMinutes.value, 1, 120, 15),
    sessionsUntilLongBreak: clamp(inputs.sessionsUntilLongBreak.value, 1, 12, 4)
  };
  await chrome.storage.local.set({ pomodoro });
  settings.pomodoro = pomodoro;
  render();
  showStatus("Pomodoro saved");
}

function normalizeSites(sites) {
  return [...new Set((sites || [])
    .map((site) => String(site).trim().toLowerCase())
    .map((site) => site.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0])
    .filter((site) => /^[a-z0-9.-]+\.[a-z]{2,}$/.test(site))
  )];
}

function clamp(value, min, max, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.max(min, Math.min(max, Math.round(number)));
}

function showStatus(message) {
  inputs.status.textContent = message;
  inputs.status.classList.add("active");
  window.clearTimeout(showStatus.timer);
  showStatus.timer = window.setTimeout(() => {
    inputs.status.classList.remove("active");
    inputs.status.textContent = "";
  }, 1800);
}
