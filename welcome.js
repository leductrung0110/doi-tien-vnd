// Đồng bộ giao diện Sáng/Tối và ngôn ngữ Việt/Anh cho trang hướng dẫn
const themeBtn = document.getElementById("themeToggle");
const langBtn = document.getElementById("langToggle");
const hasExtStorage = typeof chrome !== "undefined" && chrome.storage && chrome.storage.local;

const I18N = {
  vi: {
    docTitle: "Hướng dẫn sử dụng — Currency Converter",
    brandName: "Currency Converter",
    heroTitle: "Quy đổi tiền tệ trực tiếp khi duyệt web.",
    heroDesc: "Hỗ trợ 48 loại tiền tệ, nhận diện nhiều định dạng số và hoạt động cả khi mất mạng bằng dữ liệu lưu đệm.",
    quickStart: "Bắt đầu nhanh",
    step1Title: "Ghim lên thanh công cụ",
    step1Desc: "Mở biểu tượng mảnh ghép trên Chrome và chọn ghim Currency Converter để truy cập nhanh bộ chuyển đổi.",
    step2Title: "Bôi đen để quy đổi",
    step2Desc: "Chọn bất kỳ số tiền nào trên trang web, bấm nút ₫ bên cạnh để xem kết quả quy đổi tức thì.",
    step3Title: "Tùy chỉnh trong Cài đặt",
    step3Desc: "Bấm biểu tượng ₫ trên thanh công cụ để đổi ngôn ngữ, kích cỡ popup nổi hoặc chế độ hiện kết quả ngay.",
    playgroundLabel: "Khu vực dùng thử",
    playgroundDesc: "Bôi đen trực tiếp bất kỳ giá trị nào dưới đây rồi bấm biểu tượng ₫ để kiểm tra.",
    rowUsd: "USD & Định dạng số",
    rowForeign: "Ngoại tệ & Tên gọi",
    rowSuffix: "Hậu tố & Tiền Việt",
    rowYen: "Ký hiệu ¥ (JPY / CNY)",
    rowInput: "Bên trong ô nhập liệu",
    sampleInputVal: "Giá sản phẩm khoảng $129.50 hoặc 3,500 JPY",
    footRate: "Nguồn tỷ giá: ExchangeRate-API (chỉ mang tính tham khảo).",
    footPrivacy: "Mọi cài đặt được lưu cục bộ trên trình duyệt của bạn."
  },
  en: {
    docTitle: "Getting Started — Currency Converter",
    brandName: "Currency Converter",
    heroTitle: "Convert currencies directly while browsing.",
    heroDesc: "Supports 48 currencies, recognizes multiple number formats, and works offline using cached rates.",
    quickStart: "Quick Start",
    step1Title: "Pin to toolbar",
    step1Desc: "Click the puzzle icon in Chrome and pin Currency Converter for instant access to the calculator.",
    step2Title: "Highlight to convert",
    step2Desc: "Select any price or amount on a webpage, then click the ₫ badge nearby to see the conversion.",
    step3Title: "Customize in Settings",
    step3Desc: "Click the ₫ icon on your toolbar to change language, popup size, or instant-convert mode.",
    playgroundLabel: "Interactive Playground",
    playgroundDesc: "Highlight any sample value below and click the ₫ icon to test it live.",
    rowUsd: "USD & Number formats",
    rowForeign: "Foreign currencies",
    rowSuffix: "Suffixes & VND",
    rowYen: "¥ symbol (JPY / CNY)",
    rowInput: "Inside text input",
    sampleInputVal: "Item price is around $129.50 or 3,500 JPY",
    footRate: "Rates by ExchangeRate-API (for reference only).",
    footPrivacy: "All settings are stored locally in your browser."
  }
};

let LANG = "vi";

function getEffectiveTheme(saved) {
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(saved) {
  const mode = getEffectiveTheme(saved);
  if (saved === "dark" || saved === "light") document.documentElement.setAttribute("data-theme", saved);
  else document.documentElement.removeAttribute("data-theme");
  themeBtn.title = mode === "dark"
    ? (LANG === "en" ? "Switch to Light mode" : "Chuyển sang giao diện Sáng")
    : (LANG === "en" ? "Switch to Dark mode" : "Chuyển sang giao diện Tối");
}

function applyLang(lang) {
  LANG = lang === "en" ? "en" : "vi";
  const dict = I18N[LANG];
  document.documentElement.lang = LANG;
  document.title = dict.docTitle;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (dict[k]) el.textContent = dict[k];
  });
  const sampleInput = document.getElementById("sampleInput");
  if (sampleInput) sampleInput.value = dict.sampleInputVal;
  langBtn.textContent = LANG === "en" ? "VI" : "EN";
  langBtn.title = LANG === "en" ? "Chuyển sang Tiếng Việt" : "Switch to English";
  applyTheme(document.documentElement.getAttribute("data-theme"));
}

async function loadPrefs() {
  if (hasExtStorage) {
    return await chrome.storage.local.get(["theme", "lang"]);
  }
  return { theme: localStorage.getItem("theme"), lang: localStorage.getItem("lang") };
}

function savePref(obj) {
  if (hasExtStorage) chrome.storage.local.set(obj);
  else Object.entries(obj).forEach(([k, v]) => localStorage.setItem(k, v));
}

loadPrefs()
  .then(({ theme, lang }) => {
    applyLang(lang);
    applyTheme(theme);
  })
  .catch(() => {
    applyLang("vi");
    applyTheme(null);
  });

if (hasExtStorage) {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes.lang) applyLang(changes.lang.newValue);
    if (changes.theme) applyTheme(changes.theme.newValue);
  });
}

themeBtn.addEventListener("click", async () => {
  const { theme } = await loadPrefs().catch(() => ({ theme: document.documentElement.getAttribute("data-theme") }));
  const next = getEffectiveTheme(theme) === "dark" ? "light" : "dark";
  applyTheme(next);
  savePref({ theme: next });
});

langBtn.addEventListener("click", () => {
  const next = LANG === "en" ? "vi" : "en";
  applyLang(next);
  savePref({ lang: next });
});

// Chỉ nạp content.js trực tiếp khi mở dưới dạng trang nội bộ của extension (tránh chạy 2 lần nếu mở qua http/file)
if (location.protocol === "chrome-extension:") {
  const s = document.createElement("script");
  s.src = "content.js";
  document.body.appendChild(s);
}
