const WEB3FORMS_ACCESS_KEY = "31e9fb09-009f-46ef-ab5c-b84c31fd1a17";

// ── i18n ──────────────────────────────────────────────────────────────────
const I18N = {
  vi: {
    brandName: "Dotie",
    title: "Rất tiếc khi thấy bạn rời đi",
    subtitle: "Hãy cho chúng tôi biết lý do hoặc vấn đề bạn gặp phải để cải thiện tiện ích tốt hơn.",
    r1: "Không còn nhu cầu sử dụng nữa",
    r2: "Không nhận diện đúng một số định dạng tiền tệ",
    r3: "Logo/popup hiện lên gây vướng khi bôi đen văn bản",
    r3Tip: "Gợi ý: Bạn có thể tắt mục \"Đổi cả số không kèm đơn vị tiền\" trong Cài đặt để tránh hiện nhầm.",
    r4: "Tỷ giá chưa khớp với ngân hàng tôi thường dùng",
    r5: "Gặp lỗi hoặc không hoạt động trên một số trang web",
    r6: "Lý do khác",
    phParseCur: "Loại tiền / ký hiệu gì? (vd: USD, ¥, ₫, BTC...)",
    phParseFmt: "Định dạng số bạn bôi đen như thế nào? (vd: 50.000,50 USD hoặc 1tr2)",
    phParseSite: "Trên trang web nào? (vd: amazon.com, shopee.vn...)",
    phAnnoying: "Bị vướng trên trang web nào hoặc trường hợp nào?",
    phBank: "Chưa khớp với ngân hàng / nguồn nào? (vd: Vietcombank, Techcombank, Wise...)",
    phPair: "Cặp tiền tệ nào bị lệch? (vd: USD → VND, JPY → VND...)",
    phBugSite: "Không hoạt động / lỗi trên trang web nào? (vd: docs.google.com, facebook.com...)",
    phBugDetail: "Lỗi cụ thể là gì? (vd: Không hiện logo ₫, bị che chữ, sai vị trí...)",
    phOther: "Lý do cụ thể của bạn là gì?",
    commentLabel: "Góp ý thêm (không bắt buộc)",
    phComment: "Bạn muốn chúng tôi sửa lỗi hoặc bổ sung tính năng gì?",
    anonNote: "Phản hồi được gửi ẩn danh.",
    submitBtn: "Gửi góp ý",
    thanksTitle: "Cảm ơn phản hồi của bạn",
    thanksDesc: "Góp ý đã được ghi nhận để giúp chúng tôi hoàn thiện tiện ích tốt hơn.",
    validationMsg: "Vui lòng chọn ít nhất 1 lý do hoặc nhập góp ý trước khi gửi.",
    sendingBtn: "Đang gửi…"
  },
  en: {
    brandName: "Dotie",
    title: "Sorry to see you go",
    subtitle: "Tell us why you're leaving or what went wrong — your feedback helps us improve.",
    r1: "No longer needed",
    r2: "Didn't recognize certain currency formats",
    r3: "The badge / popup gets in the way when highlighting text",
    r3Tip: "Tip: You can disable \"Convert bare numbers without currency symbol\" in Settings to reduce false triggers.",
    r4: "Exchange rate didn't match my bank or source",
    r5: "Bugs or didn't work on certain websites",
    r6: "Other reason",
    phParseCur: "Which currency / symbol? (e.g. USD, ¥, ₫, BTC...)",
    phParseFmt: "What format did you highlight? (e.g. 50,000.50 USD or 1.2M)",
    phParseSite: "On which website? (e.g. amazon.com, ebay.com...)",
    phAnnoying: "On which site or in what situation was it intrusive?",
    phBank: "Which bank / source didn't match? (e.g. Chase, Wise, XE...)",
    phPair: "Which currency pair was off? (e.g. USD → VND, JPY → VND...)",
    phBugSite: "Which site didn't work / had a bug? (e.g. docs.google.com, reddit.com...)",
    phBugDetail: "What exactly went wrong? (e.g. Badge didn't appear, overlapped text, wrong position...)",
    phOther: "What was your specific reason?",
    commentLabel: "Additional feedback (optional)",
    phComment: "What should we fix or add?",
    anonNote: "Feedback is sent anonymously.",
    submitBtn: "Send feedback",
    thanksTitle: "Thank you for your feedback",
    thanksDesc: "Your response has been recorded and will help us make the extension better.",
    validationMsg: "Please select at least one reason or enter feedback before sending.",
    sendingBtn: "Sending…"
  }
};

let LANG = "vi";
const langBtn = document.getElementById("langToggle");

function applyLang(lang) {
  LANG = lang === "en" ? "en" : "vi";
  const dict = I18N[LANG];
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (dict[k] !== undefined) el.textContent = dict[k];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const k = el.dataset.i18nPh;
    if (dict[k] !== undefined) el.placeholder = dict[k];
  });
  langBtn.textContent = LANG === "en" ? "VI" : "EN";
  langBtn.title = LANG === "en" ? "Chuyển sang Tiếng Việt" : "Switch to English";
}

function loadLang() {
  try {
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get(["lang"], ({ lang }) => applyLang(lang));
      return;
    }
  } catch (_) { }
  applyLang(localStorage.getItem("lang"));
}

function saveLang(lang) {
  try {
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ lang });
      return;
    }
  } catch (_) { }
  localStorage.setItem("lang", lang);
}

loadLang();

langBtn.addEventListener("click", () => {
  const next = LANG === "en" ? "vi" : "en";
  applyLang(next);
  saveLang(next);
});

// ── Form logic ─────────────────────────────────────────────────────────────
const form = document.getElementById("feedbackForm");
const submitBtn = document.getElementById("submitBtn");

form.querySelectorAll('input[name="reason"]').forEach((cb) => {
  cb.addEventListener("change", () => {
    const group = cb.closest(".opt-group");
    if (group) group.classList.toggle("open", cb.checked);
  });
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const reasons = Array.from(form.querySelectorAll('input[name="reason"]:checked')).map((el) => el.value);
  const comment = document.getElementById("comment").value.trim();
  const getVal = (name) => (form.elements[name]?.value || "").trim();

  if (reasons.length === 0 && !comment) {
    alert(I18N[LANG].validationMsg);
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = I18N[LANG].sendingBtn;

  if (WEB3FORMS_ACCESS_KEY) {
    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "Góp ý khi gỡ cài đặt Extension Đổi tiền",
          from_name: "Extension Feedback",
          reasons: reasons.join(", ") || "Không chọn lý do cụ thể",
          parse_currency: getVal("parse_currency"),
          parse_format: getVal("parse_format"),
          parse_site: getVal("parse_site"),
          annoying_detail: getVal("annoying_detail"),
          bank_name: getVal("bank_name"),
          rate_pair: getVal("rate_pair"),
          bug_site: getVal("bug_site"),
          bug_detail: getVal("bug_detail"),
          other_reason: getVal("other_reason"),
          comment: comment || "Không có góp ý thêm",
          lang: LANG,
          time: new Date().toLocaleString("vi-VN")
        })
      });
    } catch (err) { /* Bỏ qua lỗi mạng */ }
  }

  document.getElementById("formWrap").style.display = "none";
  document.getElementById("thanksWrap").style.display = "block";
});
