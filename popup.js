// ---------- Dữ liệu & hàm dùng chung từ shared.js ----------
const {
  CURRENCIES, DEFAULT_SETTINGS, APP_LINKS,
  parseNumber, words, normalizeLang, getEffectiveTheme, applyThemeAttr, Storage
} = globalThis.DotieShared;

const I18N = {
  vi: {
    appTitle: "Đổi tiền", tagline: "Tỷ giá trực tuyến",
    amountLabel: "Số tiền", amountPlaceholder: "Nhập số tiền",
    fromLabel: "Từ", toLabel: "Sang", swapTitle: "Đổi chiều",
    loadingRates: "Đang tải tỷ giá…", enterAmount: "Nhập số tiền để xem kết quả.",
    fetchErr: "Không lấy được tỷ giá. Kiểm tra kết nối mạng rồi mở lại nhé.",
    settingsBtnTitle: "Cài đặt", rateBtnTitle: "Đánh giá trên Chrome Web Store",
    settingsTitle: "Cài đặt", doneBtn: "‹ Quay lại",
    generalSettings: "Cài đặt chung", pageSettings: "Chuyển đổi trên trang",
    langLabel: "Ngôn ngữ hiển thị", langSub: "Chọn ngôn ngữ giao diện",
    popupSizeLabel: "Kích cỡ popup", popupSizeSub: "Tỷ lệ hiển thị tiện ích",
    sizeSm: "Nhỏ", sizeMd: "Vừa", sizeLg: "Lớn",
    pageTargetLabel: "Ngoại tệ đổi sang", pageTargetSub: "Đơn vị đích khi quét ngoại tệ",
    vndTargetLabel: "Tiền Việt đổi sang", vndTargetSub: "Đơn vị đích khi quét VND",
    autoShowTitle: "Hiện kết quả ngay", autoShowSub: "Bỏ qua nút ₫ khi bôi đen",
    plainOnTitle: "Đổi số không kèm đơn vị", plainOnSub: "Tự nhận diện số thuần trên trang",
    plainFromLabel: "Mặc định từ",
    donateSummary: "☕ Mời tác giả ly cà phê",
    donateModalTitle: "Mời Tác Giả Ly Cà Phê ☕",
    donateDesc: "Nếu extension hữu ích, bạn có thể ủng hộ để duy trì và phát triển thêm:",
    bankLabel: "Ngân hàng:", accLabel: "Số tài khoản:", ownerLabel: "Chủ tài khoản:",
    copyStk: "Sao chép STK", momoLabel: "Ví MoMo", qrHint: "Quét mã QR",
    rateBy: "Tỷ giá bởi ", dataAt: "Dữ liệu lúc", compare: "Đối chiếu: ",
    refNote: "Lưu ý: Tỷ giá chỉ mang tính tham khảo.",
    copy: "Sao chép", copied: "Đã chép ✓",
    justNow: "vừa xong", minsAgo: "phút trước", hoursAgo: "giờ trước", daysAgo: "ngày trước",
    themeToLight: "Chuyển sang giao diện Sáng", themeToDark: "Chuyển sang giao diện Tối",
    privacyPolicy: "Chính sách quyền riêng tư",
    suggestFeature: "Suggest a feature",
    searchCurrency: "Tìm mã hoặc tên tiền…",
    noCurrencyFound: "Không tìm thấy"
  },
  en: {
    appTitle: "Dotie", tagline: "Live exchange rates",
    amountLabel: "Amount", amountPlaceholder: "Enter amount",
    fromLabel: "From", toLabel: "To", swapTitle: "Swap currencies",
    loadingRates: "Loading exchange rates…", enterAmount: "Enter an amount to convert.",
    fetchErr: "Unable to load rates. Check your internet connection and try again.",
    settingsBtnTitle: "Settings", rateBtnTitle: "Rate on Chrome Web Store",
    settingsTitle: "Settings", doneBtn: "‹ Back",
    generalSettings: "General", pageSettings: "Page conversion",
    langLabel: "Display language", langSub: "Choose interface language",
    popupSizeLabel: "Popup size", popupSizeSub: "Extension display scale",
    sizeSm: "Small", sizeMd: "Medium", sizeLg: "Large",
    pageTargetLabel: "Foreign currency to", pageTargetSub: "Target when selecting foreign currency",
    vndTargetLabel: "VND converts to", vndTargetSub: "Target when selecting VND",
    autoShowTitle: "Show result immediately", autoShowSub: "Skip ₫ button on selection",
    plainOnTitle: "Convert plain numbers", plainOnSub: "Detect numbers without currency symbol",
    plainFromLabel: "Default from",
    donateSummary: "☕ Buy the author a coffee",
    donateModalTitle: "Buy the Author a Coffee ☕",
    donateDesc: "If you find this extension helpful, you can support its development:",
    bankLabel: "Bank:", accLabel: "Account:", ownerLabel: "Account name:",
    copyStk: "Copy account", momoLabel: "MoMo Wallet", qrHint: "Scan QR code",
    rateBy: "Rates by ", dataAt: "Updated", compare: "Compare: ",
    refNote: "Note: Exchange rates are for reference only.",
    copy: "Copy", copied: "Copied ✓",
    justNow: "just now", minsAgo: "min ago", hoursAgo: "hr ago", daysAgo: "days ago",
    themeToLight: "Switch to Light mode", themeToDark: "Switch to Dark mode",
    privacyPolicy: "Privacy Policy",
    suggestFeature: "Suggest a feature",
    searchCurrency: "Search currency…",
    noCurrencyFound: "No results"
  }
};

let LANG = "vi";
const t = (k) => (I18N[LANG] || I18N.vi)[k] || k;

const $ = (id) => document.getElementById(id);
const amountEl = $("amount"), fromEl = $("from"), toEl = $("to"), targetEl = $("pageTarget"), vndTargetEl = $("vndTarget"), plainOnEl = $("plainOn"), plainFromEl = $("plainFrom"), plainToEl = $("plainTo"), autoShowEl = $("autoShow"), langSelectEl = $("langSelect"), popupSizeEl = $("popupSize"), resultEl = $("result");

let rates = null;
let meta = {};

// ---------- Định dạng số liệu & gọi nền ----------

function fmt(n, code) {
  const abs = Math.abs(n);
  const digits = code === "VND" || code === "IDR" || code === "KRW" || code === "LAK" || code === "KHR"
    ? (abs < 1 ? 4 : abs < 1000 ? 2 : 0)
    : (abs < 1 ? 6 : 2);
  return new Intl.NumberFormat("vi-VN", { maximumFractionDigits: digits }).format(n);
}
function fmtRate(n) {
  return new Intl.NumberFormat("vi-VN", { maximumSignificantDigits: 6 }).format(n);
}
const pad2 = (n) => String(n).padStart(2, "0");
function fmtTime(ms) {
  const d = new Date(ms);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())} ${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}`;
}
function ago(ms) {
  const m = Math.max(0, Math.round((Date.now() - ms) / 60000));
  if (m < 1) return t("justNow");
  if (m < 60) return `${m} ${t("minsAgo")}`;
  const h = Math.round(m / 60);
  if (h < 48) return `${h} ${t("hoursAgo")}`;
  return `${Math.round(h / 24)} ${t("daysAgo")}`;
}
async function loadRates(opts) {
  try { return await chrome.runtime.sendMessage(Object.assign({ type: "getRates" }, opts || {})); }
  catch (e) { return null; }
}
const mk = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};

// ---------- Lưu cài đặt & kết xuất giao diện kết quả ----------
function save() {
  chrome.storage.local.set({
    popupState: { amount: amountEl.value, from: fromEl.value, to: toEl.value },
    pageTarget: targetEl.value,
    vndTarget: vndTargetEl.value,
    plainOn: plainOnEl.checked,
    plainFrom: plainFromEl.value,
    plainTo: plainToEl.value,
    autoShow: autoShowEl.checked,
    lang: langSelectEl.value,
    popupSize: popupSizeEl.value
  });
}

function render(note) {
  resultEl.textContent = "";
  if (!rates) return;

  const from = fromEl.value, to = toEl.value;
  const amount = parseNumber(amountEl.value);
  if (!isFinite(amount)) {
    resultEl.appendChild(mk("div", "loading", t("enterAmount")));
    return;
  }

  const rate = rates[to] / rates[from];
  const total = amount * rate;

  resultEl.appendChild(mk("div", "src", `${fmt(amount, from)} ${from} =`));
  resultEl.appendChild(mk("div", "out", `${fmt(total, to)} ${to}`));
  const w = to === "VND" ? words(total, LANG) : "";
  if (w) resultEl.appendChild(mk("div", "words", w));
  resultEl.appendChild(mk("div", "rate", `1 ${from} = ${fmtRate(rate)} ${to}`));

  const info = mk("div", "meta");
  const srcLine = mk("div", "", t("rateBy"));
  const srcLink = mk("a", "glink", "ExchangeRate-API");
  srcLink.href = APP_LINKS.ER_HOME;
  srcLink.target = "_blank";
  srcLink.rel = "noopener noreferrer";
  srcLine.appendChild(srcLink);
  info.appendChild(srcLine);
  const dt = meta.dataTime || meta.t;
  info.appendChild(mk("div", "", `${t("dataAt")} ${fmtTime(dt)} (${ago(dt)})`));
  if (meta.warning) info.appendChild(mk("div", "warn", "⚠ " + meta.warning));
  if (note) info.appendChild(mk("div", "", note));
  const cmp = mk("div", "", t("compare"));
  const addLink = (label, href) => {
    const a = mk("a", "glink", label);
    a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
    cmp.appendChild(a);
  };
  addLink("Google ↗", `https://www.google.com/search?q=${encodeURIComponent(`${amount} ${from} to ${to}`)}`);
  if (from !== to) {
    cmp.appendChild(document.createTextNode(" · "));
    const q = amount > 0 && isFinite(amount) ? `?amount=${encodeURIComponent(String(amount))}` : "";
    addLink("Wise ↗", `https://wise.com/vn/currency-converter/${from.toLowerCase()}-to-${to.toLowerCase()}-rate${q}`);
  }
  info.appendChild(cmp);
  info.appendChild(mk("div", "", t("refNote")));
  resultEl.appendChild(info);

  const row = mk("div", "btnrow");
  const copy = mk("button", "copy", t("copy"));
  copy.type = "button";
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(fmt(total, to));
      copy.textContent = t("copied");
      setTimeout(() => (copy.textContent = t("copy")), 1200);
    } catch (e) { /* bỏ qua */ }
  });
  row.appendChild(copy);
  resultEl.appendChild(row);
}

function fillSelect(sel, list) {
  const prev = sel.value;
  sel.textContent = "";
  list.forEach((item) => {
    const o = document.createElement("option");
    o.value = item.code;
    o.textContent = `${item.code} — ${item.names[LANG] || item.names.vi}`;
    sel.appendChild(o);
  });
  if (prev) sel.value = prev;
  if (sel._cselSync) sel._cselSync();
}

// ---------- Custom Searchable Select ----------
const normalizeSearch = (s) => String(s || "")
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/đ/g, "d")
  .replace(/Đ/g, "D")
  .toLowerCase();

let activeCsel = null;
function closeActiveCsel() {
  if (!activeCsel) return;
  activeCsel.wrap.classList.remove("open");
  activeCsel.menu.classList.add("hidden");
  activeCsel = null;
}

document.addEventListener("click", (e) => {
  if (activeCsel && !activeCsel.wrap.contains(e.target) && !activeCsel.menu.contains(e.target)) {
    closeActiveCsel();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && activeCsel) {
    e.stopPropagation();
    closeActiveCsel();
  }
});

function enhanceSelect(sel, { searchable = true } = {}) {
  sel.classList.add("native-select-hidden");
  sel.tabIndex = -1;

  const wrap = mk("div", "csel");
  const btn = mk("button", "csel-btn");
  btn.type = "button";
  const label = mk("span", "csel-label");
  const chev = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  chev.setAttribute("viewBox", "0 0 20 20");
  chev.setAttribute("fill", "currentColor");
  chev.setAttribute("class", "csel-chev");
  chev.innerHTML = '<path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/>';
  btn.appendChild(label);
  btn.appendChild(chev);

  const menu = mk("div", "csel-menu hidden");
  let searchInput = null;
  if (searchable) {
    const sw = mk("div", "csel-search-wrap");
    sw.appendChild(mk("span", "csel-search-icon", "🔍"));
    searchInput = mk("input", "csel-search");
    searchInput.type = "text";
    searchInput.autocomplete = "off";
    sw.appendChild(searchInput);
    menu.appendChild(sw);
  }
  const listEl = mk("div", "csel-list");
  menu.appendChild(listEl);

  wrap.appendChild(btn);
  sel.parentNode.insertBefore(wrap, sel);
  wrap.appendChild(sel);
  document.body.appendChild(menu);

  function renderOptions(filter = "") {
    listEl.textContent = "";
    const q = normalizeSearch(filter.trim());
    let count = 0;
    Array.from(sel.options).forEach((opt) => {
      if (q && !normalizeSearch(opt.textContent).includes(q)) return;
      count++;
      const item = mk("button", "csel-opt");
      item.type = "button";
      const isSel = opt.value === sel.value;
      if (isSel) item.classList.add("selected");
      item.appendChild(mk("span", "csel-opt-text", opt.textContent));
      if (isSel) item.appendChild(mk("span", "csel-check", "✓"));
      item.addEventListener("click", () => {
        sel.value = opt.value;
        sync();
        closeActiveCsel();
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      });
      listEl.appendChild(item);
    });
    if (!count) {
      listEl.appendChild(mk("div", "csel-empty", t("noCurrencyFound")));
    }
  }

  function sync() {
    const cur = sel.options[sel.selectedIndex];
    label.textContent = cur ? cur.textContent : "";
    btn.disabled = sel.disabled;
    if (searchInput) searchInput.placeholder = t("searchCurrency");
  }

  function positionMenu() {
    const rect = btn.getBoundingClientRect();
    const minW = searchable ? Math.max(rect.width, 224) : rect.width;
    const maxW = window.innerWidth - 16;
    const width = Math.min(minW, maxW);
    let left = rect.left;
    if (left + width > window.innerWidth - 8) left = window.innerWidth - width - 8;
    if (left < 8) left = 8;

    menu.style.width = `${width}px`;
    menu.style.left = `${left}px`;

    const spaceBelow = window.innerHeight - rect.bottom - 8;
    const spaceAbove = rect.top - 8;
    const openUp = spaceBelow < 170 && spaceAbove > spaceBelow;
    const avail = Math.max(110, (openUp ? spaceAbove : spaceBelow) - (searchable ? 44 : 14));
    listEl.style.maxHeight = `${Math.min(195, avail)}px`;

    if (openUp) {
      menu.style.top = "auto";
      menu.style.bottom = `${window.innerHeight - rect.top + 4}px`;
    } else {
      menu.style.bottom = "auto";
      menu.style.top = `${rect.bottom + 4}px`;
    }
  }

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (sel.disabled) return;
    if (activeCsel && activeCsel.wrap === wrap) {
      closeActiveCsel();
      return;
    }
    closeActiveCsel();
    if (searchInput) {
      searchInput.value = "";
      searchInput.placeholder = t("searchCurrency");
    }
    renderOptions("");
    menu.classList.remove("hidden");
    wrap.classList.add("open");
    positionMenu();
    activeCsel = { wrap, menu };

    const selectedItem = listEl.querySelector(".csel-opt.selected");
    if (selectedItem) selectedItem.scrollIntoView({ block: "nearest" });
    if (searchInput) searchInput.focus({ preventScroll: true });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => renderOptions(searchInput.value));
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const first = listEl.querySelector(".csel-opt");
        if (first) { e.preventDefault(); first.click(); }
      }
    });
  }

  sel._cselSync = sync;
  sync();
}

[fromEl, toEl, targetEl, vndTargetEl, plainFromEl, plainToEl].forEach((s) => enhanceSelect(s, { searchable: true }));
enhanceSelect(langSelectEl, { searchable: false });

function applyLang(lang) {
  LANG = normalizeLang(lang, Object.keys(I18N));
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  amountEl.placeholder = t("amountPlaceholder");
  $("swap").title = t("swapTitle");
  $("settingsBtn").title = t("settingsBtnTitle");
  $("rateBtn").title = t("rateBtnTitle");
  [fromEl, toEl, langSelectEl, targetEl, vndTargetEl, plainFromEl, plainToEl].forEach((s) => s._cselSync && s._cselSync());
}

// ---------- Chuyển đổi giao diện Sáng / Tối ----------
const themeBtn = $("themeToggle");
function applyTheme(saved) {
  const mode = applyThemeAttr(saved);
  themeBtn.textContent = mode === "dark" ? "☀️" : "🌙";
  themeBtn.title = mode === "dark" ? t("themeToLight") : t("themeToDark");
}

function syncPlainPairState() {
  const off = !plainOnEl.checked;
  $("plainPair").classList.toggle("off", off);
  plainFromEl.disabled = off;
  plainToEl.disabled = off;
  if (plainFromEl._cselSync) plainFromEl._cselSync();
  if (plainToEl._cselSync) plainToEl._cselSync();
}
async function init() {
  const stored = await Storage.get(["popupState", ...Object.keys(DEFAULT_SETTINGS)]);
  LANG = normalizeLang(stored.lang, Object.keys(I18N));
  langSelectEl.value = LANG;
  popupSizeEl.value = ["sm", "md", "lg"].includes(stored.popupSize) ? stored.popupSize : DEFAULT_SETTINGS.popupSize;
  syncPopupSizeSeg();
  applyLang(LANG);
  applyTheme(stored.theme);
  const state = Object.assign({ amount: "100", from: "USD", to: "VND" }, stored.popupState || {});

  // Tải tỷ giá trước để chỉ hiện những loại tiền có tỷ giá
  const resp = await loadRates();
  if (!resp || !resp.ok) {
    resultEl.textContent = "";
    resultEl.appendChild(mk("div", "error", t("fetchErr")));
    fillSelect(fromEl, CURRENCIES); fillSelect(toEl, CURRENCIES); fillSelect(targetEl, CURRENCIES); fillSelect(vndTargetEl, CURRENCIES); fillSelect(plainFromEl, CURRENCIES); fillSelect(plainToEl, CURRENCIES);
    return;
  }
  rates = resp.data.rates;
  meta = resp.data;

  const list = CURRENCIES.filter((c) => rates[c.code]);
  fillSelect(fromEl, list); fillSelect(toEl, list); fillSelect(targetEl, list); fillSelect(vndTargetEl, list); fillSelect(plainFromEl, list); fillSelect(plainToEl, list);

  amountEl.value = state.amount;
  fromEl.value = rates[state.from] ? state.from : "USD";
  toEl.value = rates[state.to] ? state.to : "VND";
  targetEl.value = rates[stored.pageTarget] ? stored.pageTarget : DEFAULT_SETTINGS.pageTarget;
  vndTargetEl.value = rates[stored.vndTarget] ? stored.vndTarget : DEFAULT_SETTINGS.vndTarget;
  plainOnEl.checked = stored.plainOn !== false;
  syncPlainPairState();
  plainFromEl.value = rates[stored.plainFrom] ? stored.plainFrom : DEFAULT_SETTINGS.plainFrom;
  plainToEl.value = rates[stored.plainTo] ? stored.plainTo : DEFAULT_SETTINGS.plainTo;
  autoShowEl.checked = stored.autoShow === true;
  [fromEl, toEl, langSelectEl, targetEl, vndTargetEl, plainFromEl, plainToEl].forEach((s) => s._cselSync && s._cselSync());

  render();
  amountEl.focus({ preventScroll: true });
  amountEl.select();
}

amountEl.addEventListener("input", () => { render(); save(); });
fromEl.addEventListener("change", () => { render(); save(); });
toEl.addEventListener("change", () => { render(); save(); });
targetEl.addEventListener("change", save);
vndTargetEl.addEventListener("change", save);
plainOnEl.addEventListener("change", () => {
  syncPlainPairState();
  save();
});
plainFromEl.addEventListener("change", save);
plainToEl.addEventListener("change", save);
autoShowEl.addEventListener("change", save);
popupSizeEl.addEventListener("change", () => { syncPopupSizeSeg(); save(); });
function syncPopupSizeSeg() {
  document.querySelectorAll("#popupSizeSeg .seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.size === popupSizeEl.value);
  });
}
document.querySelectorAll("#popupSizeSeg .seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    popupSizeEl.value = btn.dataset.size;
    syncPopupSizeSeg();
    save();
  });
});
langSelectEl.addEventListener("change", () => {
  applyLang(langSelectEl.value);
  applyTheme(document.documentElement.getAttribute("data-theme"));
  const list = rates ? CURRENCIES.filter((c) => rates[c.code]) : CURRENCIES;
  fillSelect(fromEl, list); fillSelect(toEl, list); fillSelect(targetEl, list); fillSelect(vndTargetEl, list); fillSelect(plainFromEl, list); fillSelect(plainToEl, list);
  render();
  save();
});
$("swap").addEventListener("click", () => {
  const t = fromEl.value;
  fromEl.value = toEl.value;
  toEl.value = t;
  if (fromEl._cselSync) fromEl._cselSync();
  if (toEl._cselSync) toEl._cselSync();
  render(); save();
});
$("copyStk").addEventListener("click", async () => {
  const btn = $("copyStk");
  try {
    await navigator.clipboard.writeText($("bankAcc").textContent.trim());
    btn.textContent = t("copied");
    setTimeout(() => (btn.textContent = t("copyStk")), 1200);
  } catch (e) { /* bỏ qua */ }
});
themeBtn.addEventListener("click", async () => {
  const { theme } = await chrome.storage.local.get("theme");
  const next = getEffectiveTheme(theme) === "dark" ? "light" : "dark";
  applyTheme(next);
  chrome.storage.local.set({ theme: next });
});

const settingsBtn = $("settingsBtn");
const converterPanel = $("converterPanel");
const settingsPanel = $("settingsPanel");
const donateBtn = $("donateBtn");
const popupFooter = document.querySelector(".popup-footer");
function toggleSettings(show) {
  closeActiveCsel();
  const open = show !== undefined ? show : settingsPanel.classList.contains("hidden");
  settingsPanel.classList.toggle("hidden", !open);
  converterPanel.classList.toggle("hidden", open);
  donateBtn.classList.toggle("hidden", open);
  if (popupFooter) popupFooter.classList.toggle("hidden", open);
  settingsBtn.classList.toggle("active", open);
}
settingsBtn.addEventListener("click", () => toggleSettings());
$("settingsBack").addEventListener("click", () => toggleSettings(false));

const donateModal = $("donateModal");
function toggleDonateModal(show) {
  const open = show !== undefined ? show : donateModal.classList.contains("hidden");
  donateModal.classList.toggle("hidden", !open);
}
$("donateBtn").addEventListener("click", () => toggleDonateModal(true));
$("donateClose").addEventListener("click", () => toggleDonateModal(false));
donateModal.addEventListener("click", (e) => {
  if (e.target === donateModal) toggleDonateModal(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !donateModal.classList.contains("hidden")) {
    toggleDonateModal(false);
  }
});

// Gắn link đánh giá trên Chrome Web Store / Firefox Add-ons
if (navigator.userAgent.includes("Firefox")) {
  if (APP_LINKS.FIREFOX_REVIEW_URL) $("rateBtn").href = APP_LINKS.FIREFOX_REVIEW_URL;
  else $("rateBtn").classList.add("hidden");
} else {
  $("rateBtn").href = APP_LINKS.STORE_REVIEW_URL || `https://chromewebstore.google.com/detail/${chrome.runtime.id}/reviews`;
}

// Gắn link trang Chính sách quyền riêng tư
$("privacyLink").href = APP_LINKS.PRIVACY_URL || chrome.runtime.getURL("privacy.html");

// Gắn link Google Form đề xuất tính năng
$("suggestLink").href = APP_LINKS.SUGGEST_FEATURE_URL;

init();

