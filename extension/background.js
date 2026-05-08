const DEFAULT_SETTINGS = {
  enabled: false,
  strictMode: false,
  blockedSites: [
    "facebook.com",
    "instagram.com",
    "x.com",
    "twitter.com",
    "tiktok.com",
    "reddit.com",
    "netflix.com"
  ],
  schedule: {
    enabled: false,
    start: "09:00",
    end: "17:00",
    days: [1, 2, 3, 4, 5]
  },
  focusSession: {
    active: false,
    endsAt: 0,
    startedAt: 0
  },
  pomodoro: {
    focusMinutes: 25,
    breakMinutes: 5,
    longBreakMinutes: 15,
    sessionsUntilLongBreak: 4
  },
  stats: {
    blockedAttempts: 0,
    focusSeconds: 0,
    sessionsCompleted: 0,
    lastUpdated: Date.now()
  }
};

chrome.runtime.onInstalled.addListener(async () => {
  const current = await chrome.storage.local.get(Object.keys(DEFAULT_SETTINGS));
  await chrome.storage.local.set({ ...DEFAULT_SETTINGS, ...current });
  await refreshBlockingRules();
  chrome.alarms.create("lion-gatekeeper-tick", { periodInMinutes: 1 });
});

chrome.runtime.onStartup.addListener(refreshBlockingRules);

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;
  if (changes.enabled || changes.strictMode || changes.blockedSites || changes.schedule || changes.focusSession) {
    refreshBlockingRules();
  }
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name !== "lion-gatekeeper-tick") return;
  const settings = await getSettings();
  const now = Date.now();

  if (settings.focusSession.active && settings.focusSession.endsAt <= now) {
    await chrome.storage.local.set({
      focusSession: { active: false, endsAt: 0, startedAt: 0 },
      stats: {
        ...settings.stats,
        sessionsCompleted: settings.stats.sessionsCompleted + 1,
        focusSeconds: settings.stats.focusSeconds + Math.max(0, Math.round((settings.focusSession.endsAt - settings.focusSession.startedAt) / 1000)),
        lastUpdated: now
      }
    });
    await chrome.notifications.create({
      type: "basic",
      iconUrl: "icons/icon128.png",
      title: "Lion Gatekeeper",
      message: "Focus session complete. Take a deliberate break."
    }).catch(() => undefined);
  }

  await refreshBlockingRules();
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === "LGK_GET_STATE") {
    getSettings().then((settings) => sendResponse({ ok: true, settings }));
    return true;
  }

  if (message?.type === "LGK_START_FOCUS") {
    startFocusSession(message.minutes).then((settings) => sendResponse({ ok: true, settings }));
    return true;
  }

  if (message?.type === "LGK_STOP_FOCUS") {
    stopFocusSession().then((settings) => sendResponse({ ok: true, settings }));
    return true;
  }

  if (message?.type === "LGK_BLOCKED_ATTEMPT") {
    incrementBlockedAttempt().then(() => sendResponse({ ok: true }));
    return true;
  }

  return false;
});

async function getSettings() {
  const stored = await chrome.storage.local.get(Object.keys(DEFAULT_SETTINGS));
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    schedule: { ...DEFAULT_SETTINGS.schedule, ...(stored.schedule || {}) },
    focusSession: { ...DEFAULT_SETTINGS.focusSession, ...(stored.focusSession || {}) },
    pomodoro: { ...DEFAULT_SETTINGS.pomodoro, ...(stored.pomodoro || {}) },
    stats: { ...DEFAULT_SETTINGS.stats, ...(stored.stats || {}) }
  };
}

async function refreshBlockingRules() {
  const settings = await getSettings();
  const existing = await chrome.declarativeNetRequest.getDynamicRules();
  const removeRuleIds = existing.map((rule) => rule.id);
  const active = isBlockingActive(settings);
  const sites = normalizeSites(settings.blockedSites);

  if (!active || sites.length === 0) {
    await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds });
    return;
  }

  const addRules = sites.slice(0, 200).map((site, index) => ({
    id: index + 1,
    priority: settings.strictMode ? 2 : 1,
    action: {
      type: "redirect",
      redirect: {
        extensionPath: `/blocked.html?site=${encodeURIComponent(site)}`
      }
    },
    condition: {
      urlFilter: `||${site}^`,
      resourceTypes: ["main_frame"]
    }
  }));

  await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds, addRules });
}

function isBlockingActive(settings) {
  if (settings.enabled) return true;
  if (settings.focusSession.active && settings.focusSession.endsAt > Date.now()) return true;
  return isScheduleActive(settings.schedule);
}

function isScheduleActive(schedule) {
  if (!schedule?.enabled) return false;
  const now = new Date();
  const day = now.getDay();
  if (!schedule.days.includes(day)) return false;

  const current = minutesSinceMidnight(now);
  const start = timeToMinutes(schedule.start);
  const end = timeToMinutes(schedule.end);

  if (start === end) return true;
  if (start < end) return current >= start && current < end;
  return current >= start || current < end;
}

function minutesSinceMidnight(date) {
  return date.getHours() * 60 + date.getMinutes();
}

function timeToMinutes(value) {
  const [hours, minutes] = String(value || "00:00").split(":").map(Number);
  return Math.max(0, Math.min(1439, (hours || 0) * 60 + (minutes || 0)));
}

function normalizeSites(sites) {
  return [...new Set((sites || [])
    .map((site) => String(site).trim().toLowerCase())
    .map((site) => site.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0])
    .filter((site) => /^[a-z0-9.-]+\.[a-z]{2,}$/.test(site))
  )];
}

async function startFocusSession(minutes = 25) {
  const safeMinutes = Math.max(1, Math.min(240, Number(minutes) || 25));
  const now = Date.now();
  const focusSession = {
    active: true,
    startedAt: now,
    endsAt: now + safeMinutes * 60 * 1000
  };
  await chrome.storage.local.set({ enabled: true, focusSession });
  await refreshBlockingRules();
  return getSettings();
}

async function stopFocusSession() {
  const settings = await getSettings();
  const now = Date.now();
  const elapsed = settings.focusSession.startedAt ? Math.max(0, Math.round((now - settings.focusSession.startedAt) / 1000)) : 0;
  await chrome.storage.local.set({
    focusSession: { active: false, startedAt: 0, endsAt: 0 },
    stats: {
      ...settings.stats,
      focusSeconds: settings.stats.focusSeconds + elapsed,
      lastUpdated: now
    }
  });
  await refreshBlockingRules();
  return getSettings();
}

async function incrementBlockedAttempt() {
  const settings = await getSettings();
  await chrome.storage.local.set({
    stats: {
      ...settings.stats,
      blockedAttempts: settings.stats.blockedAttempts + 1,
      lastUpdated: Date.now()
    }
  });
}
