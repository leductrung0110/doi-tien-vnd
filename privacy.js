const I18N = {
  en: {
    docTitle: "Privacy Policy — Dotie",
    brandName: "Dotie",
    title: "Privacy Policy",
    updated: "Last updated: November 29, 2026",
    summary: "Dotie does not collect, store, sell, or transmit any personal data or browsing history. All currency conversions and user settings run 100% locally in your browser.",
    s1Title: "1. Data Collection",
    s1Body: "We do not collect any personally identifiable information (PII), browsing history, keystrokes, website content, financial data, or analytics. The extension has no user accounts, no tracking scripts, and no advertisements.",
    s2Title: "2. Local Data Storage",
    s2Intro: "The extension uses Chrome's local storage API (chrome.storage.local) strictly on your device to save your preferences and improve offline reliability:",
    s2Item1: "Interface preferences (language, light/dark theme, floating popup size, instant-show mode).",
    s2Item2: "Selected source/target currencies and conversion direction settings.",
    s2Item3: "Cached public exchange rate data so the extension continues working offline.",
    s2Note: "This data never leaves your browser and is deleted automatically if you uninstall the extension.",
    s3Title: "3. Permissions & Network Requests",
    s3Item1: "storage: Saves your settings and cached exchange rates locally on your device.",
    s3Item2: "host_permissions (https://open.er-api.com/*): Used solely to fetch public, up-to-date currency exchange rates from ExchangeRate-API. No user data or browsing context is sent in these requests.",
    s3Item3: "content_scripts (<all_urls>, all_frames): Runs locally in your browser solely to detect highlighted currency amounts when you actively select text on a webpage and display the conversion popup in place. Webpage text is never logged, stored, or sent to any server.",
    s4Title: "4. Third-Party Links & Optional Feedback",
    s4Body: "The extension includes optional external links to compare rates on Google Search or Wise, which open only when you explicitly click them. If you choose to submit the optional uninstall feedback form, only the feedback fields you manually enter are submitted anonymously via Web3Forms to help improve the extension.",
    s5Title: "5. Changes to This Policy",
    s5Body: "We may update this Privacy Policy from time to time. Any updates will be reflected on this page with a revised \"Last updated\" date.",
    s6Title: "6. Contact",
    s6Body: "If you have any questions about this Privacy Policy, please contact:"
  },
  vi: {
    docTitle: "Chính sách Quyền riêng tư — Đổi tiền sang VND",
    brandName: "Đổi tiền sang VND",
    title: "Chính sách Quyền riêng tư",
    updated: "Cập nhật lần cuối: 29/11/2026",
    summary: "Tiện ích Đổi tiền sang VND không thu thập, lưu trữ, mua bán hay gửi bất kỳ dữ liệu cá nhân hoặc lịch sử duyệt web nào của bạn. Mọi thao tác quy đổi và cài đặt đều chạy 100% cục bộ trên trình duyệt.",
    s1Title: "1. Thu thập dữ liệu",
    s1Body: "Chúng tôi không thu thập thông tin định danh cá nhân (PII), lịch sử duyệt web, thao tác bàn phím, nội dung trang web, dữ liệu tài chính hay dữ liệu phân tích hành vi. Tiện ích không yêu cầu đăng nhập, không chứa mã theo dõi và không có quảng cáo.",
    s2Title: "2. Lưu trữ dữ liệu cục bộ",
    s2Intro: "Tiện ích chỉ sử dụng bộ nhớ cục bộ của Chrome (chrome.storage.local) ngay trên thiết bị của bạn để lưu tùy chọn cá nhân và hỗ trợ dùng khi mất mạng:",
    s2Item1: "Tùy chọn giao diện (ngôn ngữ, chế độ Sáng/Tối, kích cỡ popup nổi, chế độ hiện kết quả ngay).",
    s2Item2: "Đơn vị tiền tệ đã chọn và hướng quy đổi mặc định.",
    s2Item3: "Dữ liệu tỷ giá công khai được lưu đệm (cache) để tiếp tục hoạt động khi ngoại tuyến.",
    s2Note: "Các dữ liệu này không bao giờ rời khỏi trình duyệt của bạn và sẽ tự động bị xóa khi bạn gỡ cài đặt tiện ích.",
    s3Title: "3. Giải trình quyền & Kết nối mạng",
    s3Item1: "storage: Lưu cài đặt cá nhân và bộ nhớ đệm tỷ giá cục bộ trên thiết bị của bạn.",
    s3Item2: "host_permissions (https://open.er-api.com/*): Chỉ dùng để tải dữ liệu tỷ giá công khai từ ExchangeRate-API. Không có dữ liệu người dùng hay thông tin trang web nào được gửi kèm trong các yêu cầu này.",
    s3Item3: "content_scripts (<all_urls>, all_frames): Chỉ chạy cục bộ trên trình duyệt để nhận diện số tiền khi bạn chủ động bôi đen văn bản trên trang web và hiển thị bảng quy đổi tại chỗ. Nội dung trang web không bao giờ bị ghi lại, lưu trữ hay gửi đi bất kỳ máy chủ nào.",
    s4Title: "4. Liên kết bên thứ ba & Góp ý tùy chọn",
    s4Body: "Tiện ích có đính kèm liên kết đối chiếu tỷ giá trên Google Search hoặc Wise và chỉ mở khi bạn chủ động bấm vào. Nếu bạn chọn gửi biểu mẫu góp ý khi gỡ cài đặt (không bắt buộc), chỉ những nội dung bạn tự điền mới được gửi ẩn danh qua Web3Forms để giúp cải thiện tiện ích.",
    s5Title: "5. Thay đổi chính sách",
    s5Body: "Chính sách Quyền riêng tư này có thể được cập nhật theo thời gian. Mọi thay đổi sẽ được cập nhật trực tiếp tại trang này kèm ngày chỉnh sửa mới nhất.",
    s6Title: "6. Liên hệ",
    s6Body: "Nếu bạn có bất kỳ câu hỏi nào về Chính sách Quyền riêng tư, vui lòng liên hệ:"
  }
};

let LANG = "en";
const langBtn = document.getElementById("langToggle");

function applyLang(lang) {
  LANG = lang === "vi" ? "vi" : "en";
  const dict = I18N[LANG];
  document.documentElement.lang = LANG;
  document.title = dict.docTitle;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (dict[k] !== undefined) el.textContent = dict[k];
  });
  langBtn.textContent = LANG === "en" ? "VI" : "EN";
  langBtn.title = LANG === "en" ? "Chuyển sang Tiếng Việt" : "Switch to English";
}

langBtn.addEventListener("click", () => {
  applyLang(LANG === "en" ? "vi" : "en");
});
