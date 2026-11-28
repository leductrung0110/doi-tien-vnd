// Đồng bộ giao diện Sáng / Tối của trang hướng dẫn với cài đặt extension
const themeBtn = document.getElementById("themeToggle");

function getEffectiveTheme(saved) {
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(saved) {
  const mode = getEffectiveTheme(saved);
  if (saved === "dark" || saved === "light") document.documentElement.setAttribute("data-theme", saved);
  else document.documentElement.removeAttribute("data-theme");
  themeBtn.textContent = mode === "dark" ? "☀️" : "🌙";
}

chrome.storage.local.get("theme").then(({ theme }) => applyTheme(theme));
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.theme) applyTheme(changes.theme.newValue);
});

themeBtn.addEventListener("click", async () => {
  const { theme } = await chrome.storage.local.get("theme");
  const next = getEffectiveTheme(theme) === "dark" ? "light" : "dark";
  applyTheme(next);
  chrome.storage.local.set({ theme: next });
});
