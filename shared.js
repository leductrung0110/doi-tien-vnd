// Module dùng chung cho background.js, content.js, popup.js và welcome.js.
// Gắn lên globalThis.DotieShared để chạy đồng thời trên Browser Extension, trang web thường và Node.js test.
((root) => {
  const CODES = [
    "VND", "USD", "EUR", "JPY", "CNY", "KRW", "THB", "GBP",
    "AUD", "CAD", "SGD", "HKD", "TWD", "CHF", "NZD", "MYR",
    "IDR", "PHP", "INR", "RUB", "AED", "SAR", "QAR", "KWD",
    "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "RON", "UAH",
    "TRY", "ILS", "EGP", "ZAR", "NGN", "BRL", "MXN", "ARS",
    "CLP", "COP", "LAK", "KHR", "MMK", "BND", "PKR", "BDT"
  ];

  // Danh sách ngôn ngữ hiển thị (chỉ cần thêm dòng ở đây + file locales/<code>.json là có ngôn ngữ mới)
  const SUPPORTED_LANGS = [
    { code: "vi", label: "Tiếng Việt" },
    { code: "en", label: "English" }
  ];

  const DEFAULT_SETTINGS = {
    pageTarget: "VND",
    vndTarget: "USD",
    plainOn: true,
    plainFrom: "USD",
    plainTo: "VND",
    autoShow: false,
    theme: "",
    lang: "vi",
    popupSize: "md"
  };

  const APP_LINKS = {
    ER_API: "https://open.er-api.com/v6/latest/USD",
    ER_HOME: "https://www.exchangerate-api.com",
    PRIVACY_URL: "https://currency-converter-privacy.netlify.app",
    SUGGEST_FEATURE_URL: "https://forms.gle/S7RSiDkGAu2TL8cX9",
    UNINSTALL_URL: "https://currency-converter-uninstall.netlify.app",
    STORE_REVIEW_URL: "",
    FIREFOX_REVIEW_URL: ""
  };

  // Tự động lấy tên tiền tệ theo bất kỳ ngôn ngữ nào bằng Intl.DisplayNames
  const displayNamesCache = new Map();
  function getCurrencyName(code, lang = "vi") {
    try {
      if (typeof Intl !== "undefined" && Intl.DisplayNames) {
        let dn = displayNamesCache.get(lang);
        if (!dn) {
          dn = new Intl.DisplayNames([lang], { type: "currency" });
          displayNamesCache.set(lang, dn);
        }
        return dn.of(code) || code;
      }
    } catch (e) { /* fallback về mã tiền */ }
    return code;
  }

  // Nạp file ngôn ngữ locales/<lang>.json (có cache trong bộ nhớ)
  const localeCache = new Map();
  async function loadLocale(lang) {
    const code = normalizeLang(lang);
    if (localeCache.has(code)) return localeCache.get(code);
    const rel = `locales/${code}.json`;
    const url = (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.getURL)
      ? chrome.runtime.getURL(rel)
      : rel;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Locale ${code} not found`);
    const json = await res.json();
    localeCache.set(code, json);
    return json;
  }

  // Chuẩn hóa chuỗi số (hỗ trợ dấu phẩy/chấm/khoảng trắng ngăn hàng nghìn và thập phân kiểu Âu)
  function parseNumber(raw) {
    const s = String(raw || "").replace(/[\s\u00A0]+/g, "");
    if (!s) return NaN;
    const hasComma = s.includes(",");
    const hasDot = s.includes(".");
    if (hasComma && hasDot) {
      const dec = s.lastIndexOf(",") > s.lastIndexOf(".") ? "," : ".";
      const thou = dec === "," ? "." : ",";
      return parseFloat(s.split(thou).join("").replace(dec, "."));
    }
    if (hasComma) {
      if (/^\d{1,3}(,\d{3})+$/.test(s)) return parseFloat(s.replace(/,/g, ""));
      return parseFloat(s.replace(",", "."));
    }
    if (hasDot && (s.match(/\./g) || []).length > 1) return parseFloat(s.replace(/\./g, ""));
    if (hasDot && /^\d{1,3}\.\d{3}$/.test(s)) return parseFloat(s.replace(".", ""));
    return parseFloat(s);
  }

  function words(n, lang = "vi") {
    if (lang !== "vi") return "";
    const f = (x) => new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 }).format(x);
    if (n >= 1e9) return "≈ " + f(n / 1e9) + " tỷ";
    if (n >= 1e6) return "≈ " + f(n / 1e6) + " triệu";
    return "";
  }

  function normalizeLang(lang) {
    return SUPPORTED_LANGS.some((l) => l.code === lang) ? lang : "vi";
  }

  function getEffectiveTheme(saved) {
    if (saved === "dark" || saved === "light") return saved;
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "light";
  }

  function applyThemeAttr(saved) {
    if (typeof document === "undefined") return getEffectiveTheme(saved);
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    return getEffectiveTheme(saved);
  }

  const hasExtStorage = typeof chrome !== "undefined" && chrome.storage && chrome.storage.local;
  const Storage = {
    async get(keys) {
      if (hasExtStorage) return chrome.storage.local.get(keys);
      const out = {};
      (Array.isArray(keys) ? keys : [keys]).forEach((k) => {
        if (typeof localStorage !== "undefined") out[k] = localStorage.getItem(k);
      });
      return out;
    },
    set(obj) {
      if (hasExtStorage) return chrome.storage.local.set(obj);
      if (typeof localStorage !== "undefined") {
        Object.entries(obj).forEach(([k, v]) => localStorage.setItem(k, v));
      }
    },
    onChanged(cb) {
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.onChanged) {
        chrome.storage.onChanged.addListener((changes, area) => {
          if (area === "local") cb(changes);
        });
      }
    }
  };

  const api = {
    CODES,
    SUPPORTED_LANGS,
    DEFAULT_SETTINGS,
    APP_LINKS,
    getCurrencyName,
    loadLocale,
    parseNumber,
    words,
    normalizeLang,
    getEffectiveTheme,
    applyThemeAttr,
    Storage
  };

  root.DotieShared = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : self);
