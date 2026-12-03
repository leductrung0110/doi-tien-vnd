// Đồng bộ giao diện Sáng/Tối và ngôn ngữ từ locales/*.json cho trang hướng dẫn
const { SUPPORTED_LANGS, DEFAULT_SETTINGS, getEffectiveTheme, applyThemeAttr, normalizeLang, loadLocale, Storage } = globalThis.DotieShared;
const themeBtn = document.getElementById("themeToggle");
const langBtn = document.getElementById("langToggle");

let LANG = DEFAULT_SETTINGS.lang;
let DICT = {};

function applyTheme(saved) {
  const mode = applyThemeAttr(saved);
  themeBtn.title = mode === "dark"
    ? (DICT.themeToLight || "Chuyển sang giao diện Sáng")
    : (DICT.themeToDark || "Chuyển sang giao diện Tối");
}

async function applyLang(lang) {
  LANG = normalizeLang(lang);
  try {
    const loc = await loadLocale(LANG);
    DICT = loc.welcome || {};
  } catch (e) { /* dùng nội dung mặc định trên HTML */ }
  document.documentElement.lang = LANG;
  if (DICT.docTitle) document.title = DICT.docTitle;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (DICT[k]) el.textContent = DICT[k];
  });
  const sampleInput = document.getElementById("sampleInput");
  if (sampleInput && DICT.sampleInputVal) sampleInput.value = DICT.sampleInputVal;
  const nextIdx = (SUPPORTED_LANGS.findIndex((l) => l.code === LANG) + 1) % SUPPORTED_LANGS.length;
  langBtn.textContent = SUPPORTED_LANGS[nextIdx].code.toUpperCase();
  if (DICT.switchLangTitle) langBtn.title = DICT.switchLangTitle;
  applyTheme(document.documentElement.getAttribute("data-theme"));
}

Storage.get(["theme", "lang"])
  .then(async ({ theme, lang }) => {
    await applyLang(lang);
    applyTheme(theme);
  })
  .catch(async () => {
    await applyLang("vi");
    applyTheme(null);
  });

Storage.onChanged((changes) => {
  if (changes.lang) applyLang(changes.lang.newValue);
  if (changes.theme) applyTheme(changes.theme.newValue);
});

themeBtn.addEventListener("click", async () => {
  const { theme } = await Storage.get(["theme"]).catch(() => ({ theme: document.documentElement.getAttribute("data-theme") }));
  const next = getEffectiveTheme(theme) === "dark" ? "light" : "dark";
  applyTheme(next);
  Storage.set({ theme: next });
});

langBtn.addEventListener("click", () => {
  const nextIdx = (SUPPORTED_LANGS.findIndex((l) => l.code === LANG) + 1) % SUPPORTED_LANGS.length;
  const next = SUPPORTED_LANGS[nextIdx].code;
  applyLang(next);
  Storage.set({ lang: next });
});

// Chỉ nạp content.js trực tiếp khi mở dưới dạng trang nội bộ của extension (hỗ trợ cả Chrome và Firefox)
if (location.protocol === "chrome-extension:" || location.protocol === "moz-extension:") {
  const s = document.createElement("script");
  s.src = "content.js";
  document.body.appendChild(s);
}
