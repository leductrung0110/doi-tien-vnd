// Module dùng chung cho background.js, content.js, popup.js và welcome.js.
// Gắn lên globalThis.DotieShared để chạy đồng thời trên Browser Extension, trang web thường và Node.js test.
((root) => {
  const CURRENCIES = [
    { code: "VND", names: { vi: "Đồng Việt Nam", en: "Vietnamese Dong" } },
    { code: "USD", names: { vi: "Đô la Mỹ", en: "US Dollar" } },
    { code: "EUR", names: { vi: "Euro", en: "Euro" } },
    { code: "JPY", names: { vi: "Yên Nhật", en: "Japanese Yen" } },
    { code: "CNY", names: { vi: "Nhân dân tệ (Trung Quốc)", en: "Chinese Yuan" } },
    { code: "KRW", names: { vi: "Won Hàn Quốc", en: "South Korean Won" } },
    { code: "THB", names: { vi: "Bạt Thái (Baht)", en: "Thai Baht" } },
    { code: "GBP", names: { vi: "Bảng Anh", en: "British Pound" } },
    { code: "AUD", names: { vi: "Đô la Úc", en: "Australian Dollar" } },
    { code: "CAD", names: { vi: "Đô la Canada", en: "Canadian Dollar" } },
    { code: "SGD", names: { vi: "Đô la Singapore", en: "Singapore Dollar" } },
    { code: "HKD", names: { vi: "Đô la Hồng Kông", en: "Hong Kong Dollar" } },
    { code: "TWD", names: { vi: "Đô la Đài Loan", en: "Taiwan Dollar" } },
    { code: "CHF", names: { vi: "Franc Thụy Sĩ", en: "Swiss Franc" } },
    { code: "NZD", names: { vi: "Đô la New Zealand", en: "New Zealand Dollar" } },
    { code: "MYR", names: { vi: "Ringgit Malaysia", en: "Malaysian Ringgit" } },
    { code: "IDR", names: { vi: "Rupiah Indonesia", en: "Indonesian Rupiah" } },
    { code: "PHP", names: { vi: "Peso Philippines", en: "Philippine Peso" } },
    { code: "INR", names: { vi: "Rupee Ấn Độ", en: "Indian Rupee" } },
    { code: "RUB", names: { vi: "Rúp Nga", en: "Russian Ruble" } },
    { code: "AED", names: { vi: "Dirham UAE", en: "UAE Dirham" } },
    { code: "SAR", names: { vi: "Riyal Ả Rập Xê Út", en: "Saudi Riyal" } },
    { code: "QAR", names: { vi: "Riyal Qatar", en: "Qatari Riyal" } },
    { code: "KWD", names: { vi: "Dinar Kuwait", en: "Kuwaiti Dinar" } },
    { code: "SEK", names: { vi: "Krona Thụy Điển", en: "Swedish Krona" } },
    { code: "NOK", names: { vi: "Krone Na Uy", en: "Norwegian Krone" } },
    { code: "DKK", names: { vi: "Krone Đan Mạch", en: "Danish Krone" } },
    { code: "PLN", names: { vi: "Złoty Ba Lan", en: "Polish Zloty" } },
    { code: "CZK", names: { vi: "Koruna Séc", en: "Czech Koruna" } },
    { code: "HUF", names: { vi: "Forint Hungary", en: "Hungarian Forint" } },
    { code: "RON", names: { vi: "Leu Romania", en: "Romanian Leu" } },
    { code: "UAH", names: { vi: "Hryvnia Ukraine", en: "Ukrainian Hryvnia" } },
    { code: "TRY", names: { vi: "Lira Thổ Nhĩ Kỳ", en: "Turkish Lira" } },
    { code: "ILS", names: { vi: "Shekel Israel", en: "Israeli Shekel" } },
    { code: "EGP", names: { vi: "Bảng Ai Cập", en: "Egyptian Pound" } },
    { code: "ZAR", names: { vi: "Rand Nam Phi", en: "South African Rand" } },
    { code: "NGN", names: { vi: "Naira Nigeria", en: "Nigerian Naira" } },
    { code: "BRL", names: { vi: "Real Brazil", en: "Brazilian Real" } },
    { code: "MXN", names: { vi: "Peso Mexico", en: "Mexican Peso" } },
    { code: "ARS", names: { vi: "Peso Argentina", en: "Argentine Peso" } },
    { code: "CLP", names: { vi: "Peso Chile", en: "Chilean Peso" } },
    { code: "COP", names: { vi: "Peso Colombia", en: "Colombian Peso" } },
    { code: "LAK", names: { vi: "Kíp Lào", en: "Lao Kip" } },
    { code: "KHR", names: { vi: "Riel Campuchia", en: "Cambodian Riel" } },
    { code: "MMK", names: { vi: "Kyat Myanmar", en: "Myanmar Kyat" } },
    { code: "BND", names: { vi: "Đô la Brunei", en: "Brunei Dollar" } },
    { code: "PKR", names: { vi: "Rupee Pakistan", en: "Pakistani Rupee" } },
    { code: "BDT", names: { vi: "Taka Bangladesh", en: "Bangladeshi Taka" } }
  ];

  const CODES = CURRENCIES.map((c) => c.code);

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

  function normalizeLang(lang, supported = ["vi", "en"]) {
    return supported.includes(lang) ? lang : "vi";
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
    CURRENCIES,
    CODES,
    DEFAULT_SETTINGS,
    APP_LINKS,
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
