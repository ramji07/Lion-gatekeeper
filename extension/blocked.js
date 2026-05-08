const params = new URLSearchParams(window.location.search);
const site = params.get("site") || "this site";

document.getElementById("blockedSite").textContent = site;

chrome.runtime.sendMessage({ type: "LGK_BLOCKED_ATTEMPT" });

document.getElementById("startFocus").addEventListener("click", async () => {
  await chrome.runtime.sendMessage({ type: "LGK_START_FOCUS", minutes: 25 });
  window.close();
});

document.getElementById("openOptions").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});
