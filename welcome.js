// Đồng bộ giao diện Sáng / Tối của trang hướng dẫn với cài đặt extension
const themeBtn = document.getElementById("themeToggle");
const hasExtStorage = typeof chrome !== "undefined" && chrome.storage && chrome.storage.local;

function getEffectiveTheme(saved) {
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(saved) {
  const mode = getEffectiveTheme(saved);
  if (saved === "dark" || saved === "light") document.documentElement.setAttribute("data-theme", saved);
  else document.documentElement.removeAttribute("data-theme");
  themeBtn.textContent = mode === "dark" ? "☀️" : "🌙";
  themeBtn.title = mode === "dark" ? "Chuyển sang giao diện Sáng" : "Chuyển sang giao diện Tối";
}

async function loadSavedTheme() {
  if (hasExtStorage) {
    const { theme } = await chrome.storage.local.get("theme");
    return theme;
  }
  return localStorage.getItem("theme");
}

function saveTheme(next) {
  if (hasExtStorage) chrome.storage.local.set({ theme: next });
  else localStorage.setItem("theme", next);
}

loadSavedTheme().then(applyTheme).catch(() => applyTheme(null));

if (hasExtStorage) {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.theme) applyTheme(changes.theme.newValue);
  });
}

themeBtn.addEventListener("click", async () => {
  const current = await loadSavedTheme().catch(() => document.documentElement.getAttribute("data-theme"));
  const next = getEffectiveTheme(current) === "dark" ? "light" : "dark";
  applyTheme(next);
  saveTheme(next);
});

// Chỉ nạp content.js trực tiếp khi mở dưới dạng trang nội bộ của extension (tránh chạy 2 lần nếu mở qua http/file)
if (location.protocol === "chrome-extension:") {
  const s = document.createElement("script");
  s.src = "content.js";
  document.body.appendChild(s);
}
