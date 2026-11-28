// ---------- Danh sách 48 loại tiền tệ hiển thị trong các ô chọn ----------
const CURRENCIES = [
  ["VND", "Đồng Việt Nam"], ["USD", "Đô la Mỹ"], ["EUR", "Euro"], ["JPY", "Yên Nhật"],
  ["CNY", "Nhân dân tệ (Trung Quốc)"], ["KRW", "Won Hàn Quốc"], ["THB", "Bạt Thái (Baht)"],
  ["GBP", "Bảng Anh"], ["AUD", "Đô la Úc"], ["CAD", "Đô la Canada"], ["SGD", "Đô la Singapore"],
  ["HKD", "Đô la Hồng Kông"], ["TWD", "Đô la Đài Loan"], ["CHF", "Franc Thụy Sĩ"],
  ["NZD", "Đô la New Zealand"], ["MYR", "Ringgit Malaysia"], ["IDR", "Rupiah Indonesia"],
  ["PHP", "Peso Philippines"], ["INR", "Rupee Ấn Độ"], ["RUB", "Rúp Nga"], ["AED", "Dirham UAE"],
  ["SAR", "Riyal Ả Rập Xê Út"], ["QAR", "Riyal Qatar"], ["KWD", "Dinar Kuwait"],
  ["SEK", "Krona Thụy Điển"], ["NOK", "Krone Na Uy"], ["DKK", "Krone Đan Mạch"],
  ["PLN", "Złoty Ba Lan"], ["CZK", "Koruna Séc"], ["HUF", "Forint Hungary"], ["RON", "Leu Romania"],
  ["UAH", "Hryvnia Ukraine"], ["TRY", "Lira Thổ Nhĩ Kỳ"], ["ILS", "Shekel Israel"],
  ["EGP", "Bảng Ai Cập"], ["ZAR", "Rand Nam Phi"], ["NGN", "Naira Nigeria"],
  ["BRL", "Real Brazil"], ["MXN", "Peso Mexico"], ["ARS", "Peso Argentina"],
  ["CLP", "Peso Chile"], ["COP", "Peso Colombia"],
  ["LAK", "Kíp Lào"], ["KHR", "Riel Campuchia"], ["MMK", "Kyat Myanmar"],
  ["BND", "Đô la Brunei"], ["PKR", "Rupee Pakistan"], ["BDT", "Taka Bangladesh"]
];

const $ = (id) => document.getElementById(id);
const amountEl = $("amount"), fromEl = $("from"), toEl = $("to"), targetEl = $("pageTarget"), vndTargetEl = $("vndTarget"), plainOnEl = $("plainOn"), plainFromEl = $("plainFrom"), plainToEl = $("plainTo"), autoShowEl = $("autoShow"), resultEl = $("result");

let rates = null;
let meta = {};

// ---------- Phân tích & định dạng số liệu ----------
function parseNumber(str) {
  let s = String(str).replace(/\s/g, "");
  if (!s) return NaN;
  const hasComma = s.includes(","), hasDot = s.includes(".");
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
function words(n) {
  const f = (x) => new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 }).format(x);
  if (n >= 1e9) return "≈ " + f(n / 1e9) + " tỷ";
  if (n >= 1e6) return "≈ " + f(n / 1e6) + " triệu";
  return "";
}
const pad2 = (n) => String(n).padStart(2, "0");
function fmtTime(ms) {
  const d = new Date(ms);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())} ${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}`;
}
function ago(ms) {
  const m = Math.max(0, Math.round((Date.now() - ms) / 60000));
  if (m < 1) return "vừa xong";
  if (m < 60) return `${m} phút trước`;
  const h = Math.round(m / 60);
  if (h < 48) return `${h} giờ trước`;
  return `${Math.round(h / 24)} ngày trước`;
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
    autoShow: autoShowEl.checked
  });
}

function render(note) {
  resultEl.textContent = "";
  if (!rates) return;

  const from = fromEl.value, to = toEl.value;
  const amount = parseNumber(amountEl.value);
  if (!isFinite(amount)) {
    resultEl.appendChild(mk("div", "loading", "Nhập số tiền để xem kết quả."));
    return;
  }

  const rate = rates[to] / rates[from];
  const total = amount * rate;

  resultEl.appendChild(mk("div", "src", `${fmt(amount, from)} ${from} =`));
  resultEl.appendChild(mk("div", "out", `${fmt(total, to)} ${to}`));
  const w = to === "VND" ? words(total) : "";
  if (w) resultEl.appendChild(mk("div", "words", w));
  resultEl.appendChild(mk("div", "rate", `1 ${from} = ${fmtRate(rate)} ${to}`));

  const info = mk("div", "meta");
  const srcLine = mk("div", "", "Tỷ giá bởi ");
  const srcLink = mk("a", "glink", "ExchangeRate-API");
  srcLink.href = "https://www.exchangerate-api.com";
  srcLink.target = "_blank";
  srcLink.rel = "noopener noreferrer";
  srcLine.appendChild(srcLink);
  info.appendChild(srcLine);
  const dt = meta.dataTime || meta.t;
  info.appendChild(mk("div", "", `Dữ liệu lúc ${fmtTime(dt)} (${ago(dt)})`));
  if (meta.warning) info.appendChild(mk("div", "warn", "⚠ " + meta.warning));
  if (note) info.appendChild(mk("div", "", note));
  const cmp = mk("div", "", "Đối chiếu: ");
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
  info.appendChild(mk("div", "", "Lưu ý: Tỷ giá chỉ mang tính tham khảo."));
  resultEl.appendChild(info);

  const row = mk("div", "btnrow");
  const copy = mk("button", "copy", "Sao chép");
  copy.type = "button";
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(fmt(total, to));
      copy.textContent = "Đã chép ✓";
      setTimeout(() => (copy.textContent = "Sao chép"), 1200);
    } catch (e) { /* bỏ qua */ }
  });
  row.appendChild(copy);
  resultEl.appendChild(row);
}

function fillSelect(sel, list) {
  sel.textContent = "";
  list.forEach(([code, name]) => {
    const o = document.createElement("option");
    o.value = code;
    o.textContent = `${code} — ${name}`;
    sel.appendChild(o);
  });
}

// ---------- Chuyển đổi giao diện Sáng / Tối ----------
const themeBtn = $("themeToggle");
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

// ---------- Khởi tạo popup: lấy tỷ giá, điền danh sách tiền tệ và khôi phục cài đặt ----------
async function init() {
  const stored = await chrome.storage.local.get(["popupState", "pageTarget", "vndTarget", "plainOn", "plainFrom", "plainTo", "autoShow", "theme"]);
  applyTheme(stored.theme);
  const state = Object.assign({ amount: "100", from: "USD", to: "VND" }, stored.popupState || {});

  // Tải tỷ giá trước để chỉ hiện những loại tiền có tỷ giá
  const resp = await loadRates();
  if (!resp || !resp.ok) {
    resultEl.textContent = "";
    resultEl.appendChild(mk("div", "error", "Không lấy được tỷ giá. Kiểm tra kết nối mạng rồi mở lại nhé."));
    fillSelect(fromEl, CURRENCIES); fillSelect(toEl, CURRENCIES); fillSelect(targetEl, CURRENCIES); fillSelect(vndTargetEl, CURRENCIES); fillSelect(plainFromEl, CURRENCIES); fillSelect(plainToEl, CURRENCIES);
    return;
  }
  rates = resp.data.rates;
  meta = resp.data;

  const list = CURRENCIES.filter(([c]) => rates[c]);
  fillSelect(fromEl, list); fillSelect(toEl, list); fillSelect(targetEl, list); fillSelect(vndTargetEl, list); fillSelect(plainFromEl, list); fillSelect(plainToEl, list);

  amountEl.value = state.amount;
  fromEl.value = rates[state.from] ? state.from : "USD";
  toEl.value = rates[state.to] ? state.to : "VND";
  targetEl.value = rates[stored.pageTarget] ? stored.pageTarget : "VND";
  vndTargetEl.value = rates[stored.vndTarget] ? stored.vndTarget : "USD";
  plainOnEl.checked = stored.plainOn !== false;
  $("plainPair").classList.toggle("off", !plainOnEl.checked);
  plainFromEl.value = rates[stored.plainFrom] ? stored.plainFrom : "USD";
  plainToEl.value = rates[stored.plainTo] ? stored.plainTo : "VND";
  autoShowEl.checked = stored.autoShow === true;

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
  $("plainPair").classList.toggle("off", !plainOnEl.checked);
  save();
});
plainFromEl.addEventListener("change", save);
plainToEl.addEventListener("change", save);
autoShowEl.addEventListener("change", save);
$("swap").addEventListener("click", () => {
  const t = fromEl.value;
  fromEl.value = toEl.value;
  toEl.value = t;
  render(); save();
});
$("copyStk").addEventListener("click", async () => {
  const btn = $("copyStk");
  try {
    await navigator.clipboard.writeText($("bankAcc").textContent.trim());
    btn.textContent = "Đã chép ✓";
    setTimeout(() => (btn.textContent = "Sao chép"), 1200);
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
function toggleSettings(show) {
  const open = show !== undefined ? show : settingsPanel.classList.contains("hidden");
  settingsPanel.classList.toggle("hidden", !open);
  converterPanel.classList.toggle("hidden", open);
  settingsBtn.classList.toggle("active", open);
}
settingsBtn.addEventListener("click", () => toggleSettings());
$("settingsBack").addEventListener("click", () => toggleSettings(false));

// Gắn link đánh giá trên Chrome Web Store (tự động lấy ID của extension hoặc điền link cố định nếu cần)
const STORE_REVIEW_URL = "";
$("rateBtn").href = STORE_REVIEW_URL || `https://chromewebstore.google.com/detail/${chrome.runtime.id}/reviews`;

init();

