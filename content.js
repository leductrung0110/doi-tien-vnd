(() => {
  if (window.__doiTienVndInit) return;
  window.__doiTienVndInit = true;

  // ---------- Cài đặt cho trường hợp chỉ bôi đen một con số & giao diện Sáng/Tối ----------
  const PLAIN = { on: true, from: "USD", to: "VND" };
  let THEME = ""; // "light" | "dark" | "" (theo hệ thống)
  let AUTO_SHOW = false; // false: hiện logo ₫ trước (mặc định); true: hiện thẳng bảng quy đổi
  let LANG = "vi"; // "vi" | "en"
  let POPUP_SIZE = "md"; // "sm" | "md" | "lg"
  const applyPlain = (st) => {
    if (!st) return;
    if (st.plainOn !== undefined) PLAIN.on = st.plainOn !== false;
    if (st.plainFrom) PLAIN.from = st.plainFrom;
    if (st.plainTo) PLAIN.to = st.plainTo;
    if (st.autoShow !== undefined) AUTO_SHOW = st.autoShow === true;
    if (st.lang) LANG = st.lang === "en" ? "en" : "vi";
    if (["sm", "md", "lg"].includes(st.popupSize)) POPUP_SIZE = st.popupSize;
    if (st.theme !== undefined) {
      THEME = st.theme || "";
      if (host) {
        if (THEME) host.setAttribute("data-theme", THEME);
        else host.removeAttribute("data-theme");
      }
    }
  };
  try {
    chrome.storage.local.get(["plainOn", "plainFrom", "plainTo", "autoShow", "theme", "lang", "popupSize"]).then(applyPlain);
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "local") return;
      const st = {};
      ["plainOn", "plainFrom", "plainTo", "autoShow", "theme", "lang", "popupSize"].forEach((k) => { if (changes[k]) st[k] = changes[k].newValue; });
      applyPlain(st);
    });
  } catch (e) { /* ngoài môi trường extension */ }

  // ---------- Bảng ký hiệu / mã tiền tệ ----------
  const SYMBOLS = {
    "US$": "USD", "USD$": "USD", "$": "USD", "đô": "USD", "đô la": "USD",
    "A$": "AUD", "AU$": "AUD", "AUD$": "AUD",
    "C$": "CAD", "CA$": "CAD", "CAD$": "CAD",
    "NZ$": "NZD", "NZD$": "NZD",
    "HK$": "HKD", "HKD$": "HKD",
    "S$": "SGD", "SG$": "SGD", "SGD$": "SGD",
    "NT$": "TWD", "TWD$": "TWD",
    "R$": "BRL", "MX$": "MXN", "B$": "BND",
    "CN¥": "CNY", "JP¥": "JPY", "RMB": "CNY", "元": "CNY", "块": "CNY", "塊": "CNY", "￥": "AMBIG", "¥": "AMBIG",
    "円": "JPY", "圓": "JPY", "yên": "JPY",
    "€": "EUR", "euro": "EUR", "£": "GBP",
    "₩": "KRW", "원": "KRW", "Won": "KRW",
    "฿": "THB", "baht": "THB", "bạt": "THB",
    "₹": "INR", "Rs.": "INR", "Rs": "INR",
    "₽": "RUB", "rúp": "RUB",
    "₱": "PHP", "₺": "TRY", "₪": "ILS", "RM": "MYR", "Rp": "IDR",
    "zł": "PLN", "Kč": "CZK", "kr": "SEK", "CHF": "CHF", "SFr": "CHF", "Fr.": "CHF",
    "₴": "UAH", "₦": "NGN", "৳": "BDT", "₭": "LAK", "kíp": "LAK",
    "៛": "KHR", "riel": "KHR", "Ft": "HUF", "lei": "RON",
    "₫": "VND", "đ": "VND", "VNĐ": "VND", "đồng": "VND"
  };
  const CODES = [
    "USD", "EUR", "GBP", "JPY", "CNY", "KRW", "THB", "INR", "AUD", "CAD", "SGD", "HKD", "TWD",
    "CHF", "NZD", "MYR", "IDR", "PHP", "RUB", "AED", "SEK", "NOK", "DKK", "PLN", "CZK", "TRY",
    "BRL", "MXN", "VND", "ZAR", "SAR", "QAR", "KWD", "LAK", "KHR", "MMK", "BND", "ILS", "EGP",
    "HUF", "RON", "UAH", "NGN", "ARS", "CLP", "COP", "PKR", "BDT"
  ];

  const TOKEN_MAP = {};
  Object.entries(SYMBOLS).forEach(([k, v]) => { TOKEN_MAP[k.toLowerCase()] = v; });
  CODES.forEach((c) => { TOKEN_MAP[c.toLowerCase()] = c; });
  const lookup = (t) => TOKEN_MAP[t.toLowerCase()];

  const esc = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const T = Object.keys(TOKEN_MAP).sort((x, y) => y.length - x.length).map(esc).join("|");

  const NUM = "(\\d{1,3}(?: \\d{3})+(?:[.,]\\d+)?|\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?|\\d+(?:[.,]\\d+)?)";
  const SUF = "(?:\\s*(thousand|million|billion|triệu|nghìn|ngàn|mn|mm|bn|tr|tỷ|tỉ|k|m|b|万|萬|億|亿|千)(?![\\p{Script=Latin}]))?";

  const RE_PREFIX = new RegExp(`(?<![\\p{Script=Latin}])(${T})\\s*${NUM}${SUF}`, "iu");
  const RE_SUFFIX = new RegExp(`${NUM}${SUF}\\s*(${T})(?![\\p{Script=Latin}])`, "iu");
  const RE_PLAIN = new RegExp("^\\s*" + NUM + SUF + "\\s*$", "iu");

  const MULT = {
    k: 1e3, thousand: 1e3, "千": 1e3,
    m: 1e6, mm: 1e6, mn: 1e6, million: 1e6,
    b: 1e9, bn: 1e9, billion: 1e9,
    "nghìn": 1e3, "ngàn": 1e3, "triệu": 1e6, "tr": 1e6, "tỷ": 1e9, "tỉ": 1e9,
    "万": 1e4, "萬": 1e4, "億": 1e8, "亿": 1e8
  };

  // Chuẩn hóa chuỗi số (hỗ trợ cả dấu phẩy/chấm/khoảng trắng ngăn hàng nghìn và thập phân kiểu Âu)
  function parseNumber(raw) {
    const s = String(raw).replace(/[\s\u00A0]+/g, "");
    const hasComma = s.includes(","), hasDot = s.includes(".");
    if (hasComma && hasDot) {
      const dec = s.lastIndexOf(",") > s.lastIndexOf(".") ? "," : ".";
      const thou = dec === "," ? "." : ",";
      return parseFloat(s.split(thou).join("").replace(dec, "."));
    }
    if (hasComma) {
      if (/^\d{1,3}(,\d{3})+$/.test(s)) return parseFloat(s.replace(/,/g, ""));
      // Dấu phẩy + không phải nhóm 3 → thập phân kiểu Âu (vd: 50,5)
      return parseFloat(s.replace(",", "."));
    }
    if (hasDot && (s.match(/\./g) || []).length > 1) return parseFloat(s.replace(/\./g, ""));
    // Đúng 3 chữ số sau dấu chấm → luôn là dấu phân cách nghìn (50.000 = 50,000)
    // bất kể tiền tệ, vì giá trị thập phân thực tế hiếm khi có đúng 3 số 0
    if (hasDot && /^\d{1,3}\.\d{3}$/.test(s)) return parseFloat(s.replace(".", ""));
    return parseFloat(s);
  }

  // Tách số tiền, đơn vị tiền tệ và hậu tố (k, triệu, tỷ...) từ đoạn văn bản bôi đen
  function parseMoney(text) {
    const norm = text.replace(/[\s\u00A0]+/g, " ").trim();
    const m1 = RE_PREFIX.exec(norm);
    const m2 = RE_SUFFIX.exec(norm);
    let hit = null;
    if (m1 && (!m2 || m1.index <= m2.index)) hit = { token: m1[1], num: m1[2], suf: m1[3] };
    else if (m2) hit = { token: m2[3], num: m2[1], suf: m2[2] };
    if (!hit) {
      if (!PLAIN.on) return null;
      const pm = RE_PLAIN.exec(norm);
      if (!pm) return null; // phải là MỘT con số thuần, không kèm chữ nào khác
      let val = parseNumber(pm[1]);
      if (!isFinite(val) || val <= 0) return null;
      if (pm[2]) val *= MULT[pm[2].toLowerCase()] || MULT[pm[2]] || 1;
      return { amount: val, cur: PLAIN.from, plain: true };
    }

    const cur = lookup(hit.token);
    if (!cur) return null;

    let amount = parseNumber(hit.num);
    if (!isFinite(amount)) return null;
    if (hit.suf) amount *= MULT[hit.suf.toLowerCase()] || MULT[hit.suf] || 1;
    return { amount, cur };
  }

  // ---------- Định dạng ----------
  const fmtOrig = (n) =>
    new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 }).format(n);
  let TARGET = "VND";      // đích khi bôi đen tiền nước ngoài
  let VND_TARGET = "USD";  // đích khi bôi đen tiền Việt
  function targetFor(cur) {
    if (cur === "VND") return VND_TARGET === "VND" ? "USD" : VND_TARGET;
    return cur === TARGET ? "VND" : TARGET;
  }
  const fmtTarget = (n, code) => {
    const d = n >= 1000 ? 0 : n >= 1 ? 2 : 6;
    const num = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: d }).format(n);
    return code === "VND" ? num + " ₫" : num + " " + code;
  };
  function words(n) {
    const f = (x) => new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 }).format(x);
    if (n >= 1e9) return "≈ " + f(n / 1e9) + " tỷ";
    if (n >= 1e6) return "≈ " + f(n / 1e6) + " triệu";
    return "";
  }

  // ---------- Giao diện (Shadow DOM để không bị CSS của trang ảnh hưởng) ----------
  let host = null;
  let badgeTimer = null;

  function closePopup() {
    clearTimeout(badgeTimer);
    if (host) { host.remove(); host = null; }
  }

  const CSS = `
    :host { all: initial; }
    @keyframes popIn {
      from { opacity: 0; transform: scale(0.88) translateY(2px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    .badge {
      all: unset; box-sizing: border-box; cursor: pointer;
      width: 26px; height: 26px; border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      background: linear-gradient(135deg, #10b981, #047857); color: #fff;
      border: 1.5px solid rgba(255,255,255,.85);
      font: 700 13.5px/1 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      box-shadow: 0 4px 12px rgba(5, 150, 105, .38);
      animation: popIn .14s ease-out;
      transition: transform .15s, box-shadow .15s;
    }
    .badge:hover { transform: scale(1.1); box-shadow: 0 6px 16px rgba(5, 150, 105, .48); }
    .box {
      font: 13.5px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      width: 284px; box-sizing: border-box; padding: 13px 15px;
      background: #ffffff; color: #0f172a; border: 1px solid #e2e8f0;
      border-radius: 14px; box-shadow: 0 12px 32px rgba(15, 23, 42, .18);
      animation: popIn .14s ease-out;
    }
    .box.sz-sm { width: 210px; padding: 10px 12px; border-radius: 12px; }
    .box.sz-sm .vnd { font-size: 18px; }
    .box.sz-lg { width: 336px; padding: 15px 17px; }
    .box.sz-lg .vnd { font-size: 27px; }
    .row-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .copy-btn {
      all: unset; cursor: pointer; font-size: 11px; font-weight: 600;
      color: #059669; border: 1px solid #e2e8f0; border-radius: 6px; padding: 2px 8px;
    }
    .copy-btn:hover { background: rgba(5, 150, 105, .1); border-color: #059669; }
    @media (prefers-color-scheme: dark) {
      :host(:not([data-theme="light"])) .copy-btn { color: #34d399; border-color: #2d3340; }
    }
    :host([data-theme="dark"]) .copy-btn { color: #34d399; border-color: #2d3340; }
    @media (prefers-color-scheme: dark) {
      :host(:not([data-theme="light"])) .box { background: #1a1d24; color: #f1f5f9; border-color: #2d3340; box-shadow: 0 12px 32px rgba(0, 0, 0, .45); }
      :host(:not([data-theme="light"])) .sub, :host(:not([data-theme="light"])) .foot { color: #94a3b8 !important; }
      :host(:not([data-theme="light"])) .foot { border-top-color: #2d3340 !important; }
      :host(:not([data-theme="light"])) .row + .row { border-top-color: #2d3340 !important; }
    }
    :host([data-theme="dark"]) .box { background: #1a1d24; color: #f1f5f9; border-color: #2d3340; box-shadow: 0 12px 32px rgba(0, 0, 0, .45); }
    :host([data-theme="dark"]) .sub, :host([data-theme="dark"]) .foot { color: #94a3b8 !important; }
    :host([data-theme="dark"]) .foot { border-top-color: #2d3340 !important; }
    :host([data-theme="dark"]) .row + .row { border-top-color: #2d3340 !important; }
    .row + .row { margin-top: 10px; padding-top: 10px; border-top: 1px dashed #e2e8f0; }
    .orig { font-size: 12px; color: #64748b; font-variant-numeric: tabular-nums; }
    .sub, .foot { color: #64748b; font-size: 11.5px; font-variant-numeric: tabular-nums; }
    .vnd {
      font-size: 23px; font-weight: 700; margin: 2px 0; color: #059669;
      font-variant-numeric: tabular-nums; letter-spacing: -0.02em;
    }
    @media (prefers-color-scheme: dark) { :host(:not([data-theme="light"])) .vnd { color: #34d399; } :host(:not([data-theme="light"])) .orig { color: #94a3b8; } }
    :host([data-theme="dark"]) .vnd { color: #34d399; }
    :host([data-theme="dark"]) .orig { color: #94a3b8; }
    .label { font-size: 11px; font-weight: 700; color: #d97706; margin-bottom: 3px; text-transform: uppercase; letter-spacing: 0.02em; }
    .cmp { font-size: 11.5px; color: #64748b; margin-top: 5px; }
    .cmp a { color: #059669; text-decoration: none; font-weight: 600; }
    .cmp a:hover { text-decoration: underline; }
    @media (prefers-color-scheme: dark) { :host(:not([data-theme="light"])) .cmp { color: #94a3b8; } :host(:not([data-theme="light"])) .cmp a { color: #34d399; } }
    :host([data-theme="dark"]) .cmp { color: #94a3b8; }
    :host([data-theme="dark"]) .cmp a { color: #34d399; }
    .foot { margin-top: 10px; padding-top: 8px; border-top: 1px solid #e2e8f0; }
    .err { color: #dc2626; font-weight: 500; }
  `;

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function buildRow(amount, cur, rates, label, tgtOverride) {
    const tgt = tgtOverride || targetFor(cur);
    const rate = rates[tgt] / rates[cur];
    const total = amount * rate;
    const row = el("div", "row");
    if (label) row.appendChild(el("div", "label", label));
    const topLine = el("div", "row-top");
    topLine.appendChild(el("div", "orig", `${fmtOrig(amount)} ${cur}`));
    if (POPUP_SIZE === "lg") {
      const cp = el("button", "copy-btn", LANG === "en" ? "Copy" : "Sao chép");
      cp.type = "button";
      cp.addEventListener("click", async (e) => {
        e.stopPropagation();
        try {
          await navigator.clipboard.writeText(fmtTarget(total, tgt));
          cp.textContent = LANG === "en" ? "Copied ✓" : "Đã chép ✓";
          setTimeout(() => { cp.textContent = LANG === "en" ? "Copy" : "Sao chép"; }, 1200);
        } catch (err) { /* bỏ qua */ }
      });
      topLine.appendChild(cp);
    }
    row.appendChild(topLine);
    row.appendChild(el("div", "vnd", fmtTarget(total, tgt)));
    const w = tgt === "VND" && LANG === "vi" ? words(total) : "";
    if (w) row.appendChild(el("div", "sub", w));
    if (POPUP_SIZE !== "sm") {
      row.appendChild(el("div", "sub", `1 ${cur} = ${fmtTarget(rate, tgt)}`));
      if (POPUP_SIZE === "lg" && cur !== tgt) {
        row.appendChild(el("div", "sub", `1 ${tgt} = ${fmtTarget(1 / rate, cur)}`));
      }

      const cmp = el("div", "cmp", LANG === "en" ? "Compare: " : "Đối chiếu: ");
      const addLink = (linkLabel, href) => {
        const a = el("a", "", linkLabel);
        a.href = href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        cmp.appendChild(a);
      };
      addLink("Google ↗", `https://www.google.com/search?q=${encodeURIComponent(`${amount} ${cur} to ${tgt}`)}`);
      if (cur !== tgt) {
        cmp.appendChild(document.createTextNode(" · "));
        const q = amount > 0 && isFinite(amount) ? `?amount=${encodeURIComponent(String(amount))}` : "";
        addLink("Wise ↗", `https://wise.com/vn/currency-converter/${cur.toLowerCase()}-to-${tgt.toLowerCase()}-rate${q}`);
      }
      row.appendChild(cmp);
    }
    return row;
  }

  function mount(left, top, node, hidden) {
    closePopup();
    host = document.createElement("div");
    host.id = "doi-tien-vnd-host";
    if (THEME) host.setAttribute("data-theme", THEME);
    host.style.cssText = "position:absolute;z-index:2147483647;left:0;top:0;" + (hidden ? "visibility:hidden;" : "");
    const root = host.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = CSS;
    root.append(style, node);
    document.documentElement.appendChild(host);
    host.style.left = left + "px";
    host.style.top = top + "px";
  }

  // Chọn vị trí popup linh động: dưới → trên → phải → trái → (kẹp vào khung nhìn)
  function placeBox(rect, box) {
    const GAP = 8, PAD = 8;
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const { width: w, height: h } = box.getBoundingClientRect();
    const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
    const cx = clamp(rect.left, PAD, vw - w - PAD);
    const cy = clamp(rect.top, PAD, vh - h - PAD);

    const options = [
      { ok: rect.bottom + GAP + h <= vh - PAD, x: cx, y: rect.bottom + GAP },           // dưới
      { ok: rect.top - GAP - h >= PAD, x: cx, y: rect.top - GAP - h },          // trên
      { ok: rect.right + GAP + w <= vw - PAD, x: rect.right + GAP, y: cy },            // phải
      { ok: rect.left - GAP - w >= PAD, x: rect.left - GAP - w, y: cy }          // trái
    ];
    const pick = options.find((o) => o.ok) || {
      // không hướng nào đủ chỗ: đặt ở phía có nhiều khoảng trống hơn, kẹp trong màn hình
      x: cx,
      y: clamp(vh - rect.bottom >= rect.top ? rect.bottom + GAP : rect.top - GAP - h, PAD, Math.max(PAD, vh - h - PAD))
    };

    host.style.left = pick.x + window.scrollX + "px";
    host.style.top = pick.y + window.scrollY + "px";
    host.style.visibility = "visible";
  }

  // Bước 2: bấm logo → hiện bảng quy đổi
  async function showResult(getRect, money) {
    const rect = getRect();
    let resp;
    try {
      resp = await chrome.runtime.sendMessage({ type: "getRates" });
    } catch (e) {
      return; // extension vừa được reload, cần tải lại trang
    }

    try {
      const st = await chrome.storage.local.get(["pageTarget", "vndTarget", "lang", "popupSize"]);
      TARGET = st.pageTarget || "VND";
      VND_TARGET = st.vndTarget || "USD";
      if (st.lang) LANG = st.lang === "en" ? "en" : "vi";
      if (["sm", "md", "lg"].includes(st.popupSize)) POPUP_SIZE = st.popupSize;
      if (resp && resp.ok) {
        if (!resp.data.rates[TARGET]) TARGET = "VND";
        if (!resp.data.rates[VND_TARGET]) VND_TARGET = "USD";
      }
    } catch (e) { TARGET = "VND"; VND_TARGET = "USD"; }

    const box = el("div", `box sz-${POPUP_SIZE}`);
    if (!resp || !resp.ok) {
      box.appendChild(el("div", "err", LANG === "en" ? "Unable to fetch rates. Please check your connection." : "Không lấy được tỷ giá. Kiểm tra kết nối mạng nhé."));
    } else {
      const { rates, t, dataTime, source, warning } = resp.data;
      if (money.plain) {
        if (!rates[PLAIN.from] || !rates[PLAIN.to]) {
          box.appendChild(el("div", "err", LANG === "en" ? "Selected currency is not supported." : "Chưa hỗ trợ loại tiền đã chọn."));
        } else {
          box.appendChild(buildRow(money.amount, PLAIN.from, rates, null, PLAIN.to));
        }
      } else if (money.cur === "AMBIG") {
        // Ký hiệu ¥ dùng chung cho Yên Nhật và Nhân dân tệ → hiện cả hai
        const zhFirst = /^zh/i.test(document.documentElement.lang || "") || /[\u4e00-\u9fff]/.test(document.title);
        const order = zhFirst ? ["CNY", "JPY"] : ["JPY", "CNY"];
        const names = LANG === "en"
          ? { JPY: "If Japanese Yen (JPY)", CNY: "If Chinese Yuan (CNY)" }
          : { JPY: "Nếu là Yên Nhật (JPY)", CNY: "Nếu là Nhân dân tệ (CNY)" };
        order.forEach((c) => box.appendChild(buildRow(money.amount, c, rates, names[c])));
      } else if (!rates[money.cur] || !rates[targetFor(money.cur)]) {
        box.appendChild(el("div", "err", LANG === "en" ? `Currency ${money.cur} is not supported.` : `Chưa hỗ trợ tiền tệ ${money.cur}.`));
      } else {
        box.appendChild(buildRow(money.amount, money.cur, rates));
      }
      if (POPUP_SIZE !== "sm") {
        const d = new Date(dataTime || t);
        const pad = (n) => String(n).padStart(2, "0");
        const foot = el("div", "foot");
        const srcA = el("a", "", source || "ExchangeRate-API");
        srcA.href = "https://www.exchangerate-api.com";
        srcA.target = "_blank";
        srcA.rel = "noopener noreferrer";
        srcA.style.cssText = "color:inherit;text-decoration:underline;";
        const refSuffix = LANG === "en" ? "reference only" : "tham khảo";
        let extra = "";
        if (POPUP_SIZE === "lg") {
          const mins = Math.max(0, Math.round((Date.now() - d.getTime()) / 60000));
          const agoTxt = mins < 1 ? (LANG === "en" ? "just now" : "vừa xong")
            : mins < 60 ? `${mins} ${LANG === "en" ? "min ago" : "phút trước"}`
            : `${Math.round(mins / 60)} ${LANG === "en" ? "hr ago" : "giờ trước"}`;
          extra = ` (${agoTxt})`;
        }
        foot.append(srcA, document.createTextNode(` · ${pad(d.getHours())}:${pad(d.getMinutes())} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}${extra} · ${refSuffix}`));
        box.appendChild(foot);
      }
      if (warning) box.appendChild(el("div", "sub", "⚠ " + warning));
    }

    mount(0, 0, box, true);
    placeBox(rect, box);
  }

  // Tạo lớp đo ẩn có cùng kiểu chữ với ô input/textarea để xác định đúng tọa độ đoạn chữ đang bôi đen
  function getInputSelectionRect(input) {
    const r = input.getBoundingClientRect();
    const cs = getComputedStyle(input);
    const div = document.createElement("div");
    const props = [
      "boxSizing", "fontFamily", "fontSize", "fontWeight", "fontStyle",
      "letterSpacing", "textTransform", "wordSpacing", "textIndent",
      "paddingTop", "paddingRight", "paddingBottom", "paddingLeft",
      "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth",
      "lineHeight", "textAlign", "direction"
    ];
    div.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;overflow:hidden;margin:0;";
    props.forEach((p) => { div.style[p] = cs[p]; });
    div.style.left = r.left + "px";
    div.style.top = r.top + "px";
    div.style.width = r.width + "px";
    div.style.height = r.height + "px";
    div.style.whiteSpace = input.tagName === "TEXTAREA" ? "pre-wrap" : "pre";
    if (input.tagName === "TEXTAREA") div.style.wordWrap = "break-word";

    const before = input.value.slice(0, input.selectionStart);
    const selected = input.value.slice(input.selectionStart, input.selectionEnd);
    const span = document.createElement("span");
    span.textContent = selected;
    div.append(document.createTextNode(before), span);
    document.documentElement.appendChild(div);
    div.scrollLeft = input.scrollLeft;
    div.scrollTop = input.scrollTop;

    const sr = span.getBoundingClientRect();
    div.remove();

    const left = Math.max(r.left, Math.min(sr.left, r.right));
    const right = Math.max(left, Math.min(sr.right, r.right));
    const top = Math.max(r.top, Math.min(sr.top, r.bottom));
    const bottom = Math.max(top, Math.min(sr.bottom, r.bottom));
    return (right > left || bottom > top)
      ? { left, right, top, bottom, width: right - left, height: bottom - top }
      : r;
  }

  // Lấy nội dung và hàm tính tọa độ vùng bôi đen (ưu tiên input/textarea trước, sau đó đến DOM thường)
  function getSelectionData() {
    const active = document.activeElement;
    if (active && (active.tagName === "TEXTAREA" || (active.tagName === "INPUT" && active.type !== "password" && active.type !== "hidden"))) {
      try {
        if (typeof active.selectionStart === "number" && active.selectionEnd > active.selectionStart) {
          const text = active.value.slice(active.selectionStart, active.selectionEnd).trim();
          if (text) return { text, getRect: () => getInputSelectionRect(active) };
        }
      } catch (e) { /* một số input type không hỗ trợ selectionStart */ }
    }
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null;
    const text = sel.toString().trim();
    if (!text) return null;
    const range = sel.getRangeAt(0).cloneRange();
    return { text, getRect: () => range.getBoundingClientRect() };
  }

  // Bước 1: bôi đen số tiền → hiện logo nhỏ hoặc mở thẳng bảng quy đổi tùy cài đặt
  async function handleSelection() {
    const data = getSelectionData();
    if (!data || data.text.length > 80) return;

    const money = parseMoney(data.text);
    if (!money) return;

    const rect = data.getRect();
    if (!rect || (!rect.width && !rect.height)) return;

    try {
      const st = await chrome.storage.local.get(["autoShow", "lang"]);
      if (st.autoShow !== undefined) AUTO_SHOW = st.autoShow === true;
      if (st.lang) LANG = st.lang === "en" ? "en" : "vi";
    } catch (e) { /* ngoài môi trường extension */ }

    if (AUTO_SHOW) {
      showResult(data.getRect, money);
      return;
    }

    const badge = el("button", "badge", "₫");
    badge.title = LANG === "en" ? "Convert currency" : "Đổi sang tiền Việt";
    badge.addEventListener("mousedown", (e) => e.preventDefault()); // giữ nguyên vùng bôi đen
    badge.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      closePopup();
      showResult(data.getRect, money);
    });

    // Đặt ở góc trên bên phải đoạn bôi đen (tránh vùng bên dưới, nơi các extension dịch thuật hay hiện)
    const left = Math.min(rect.right + window.scrollX + 4, window.scrollX + window.innerWidth - 32);
    const top = Math.max(window.scrollY + 4, rect.top + window.scrollY - 30);
    mount(left, top, badge);

    // Tự ẩn nếu không bấm sau 5 giây
    badgeTimer = setTimeout(closePopup, 5000);
  }

  // ---------- Sự kiện (dùng capture: true để không bị trang web chặn bằng stopPropagation) ----------
  document.addEventListener("mouseup", (e) => {
    if (host && e.composedPath().includes(host)) return;
    setTimeout(handleSelection, 10);
  }, true);
  document.addEventListener("keyup", (e) => {
    if (e.key === "Shift" || e.key.startsWith("Arrow")) setTimeout(handleSelection, 10);
    if (e.key === "Escape") closePopup();
  }, true);
  document.addEventListener("mousedown", (e) => {
    if (host && !e.composedPath().includes(host)) closePopup();
  }, true);
})();
