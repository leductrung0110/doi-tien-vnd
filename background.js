// Lấy tỷ giá từ ExchangeRate-API (open.er-api.com, miễn phí, không cần khóa).
// Chỉ gọi lại khi nguồn có dữ liệu mới; dùng bản lưu tạm khi mất mạng.
if (typeof importScripts === "function" && !globalThis.DotieShared) {
  importScripts("shared.js");
}

const { APP_LINKS } = globalThis.DotieShared;
const ER_URL = APP_LINKS.ER_API;
const HOUR = 60 * 60 * 1000;

// Tải tỷ giá mới nhất từ ExchangeRate-API (mốc chuẩn USD)
async function fetchRates() {
  const res = await fetch(ER_URL);
  const json = await res.json();
  if (json.result !== "success" || !json.rates || !json.rates.VND) throw new Error("Dữ liệu không hợp lệ");
  const now = Date.now();
  const next = (json.time_next_update_unix || 0) * 1000;
  // Hết hạn khi đến giờ nguồn cập nhật kế tiếp (tối thiểu 10 phút, tối đa 12 tiếng)
  const expires = Math.min(Math.max(next + 2 * 60 * 1000, now + 10 * 60 * 1000), now + 12 * HOUR);
  return {
    rates: json.rates,
    dataTime: (json.time_last_update_unix || 0) * 1000,
    source: "ExchangeRate-API",
    t: now,
    expires,
    warning: ""
  };
}

// Trả về tỷ giá từ cache nếu còn hạn; hết hạn thì gọi API mới, mất mạng thì dùng cache cũ
async function getRates() {
  const { cache } = await chrome.storage.local.get("cache");
  const now = Date.now();

  if (cache && cache.expires > now) return cache;

  try {
    const fresh = await fetchRates();
    await chrome.storage.local.set({ cache: fresh });
    return fresh;
  } catch (e) {
    if (cache) return { ...cache, warning: "Không có mạng — đang dùng tỷ giá đã lưu lần trước." };
    throw new Error("Không lấy được tỷ giá");
  }
}

// Nhận yêu cầu lấy tỷ giá từ popup.js và content.js
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg && msg.type === "getRates") {
    getRates()
      .then((data) => sendResponse({ ok: true, data }))
      .catch((err) => sendResponse({ ok: false, error: err.message }));
    return true; // phản hồi bất đồng bộ
  }
});

// Đường dẫn trang khảo sát khi người dùng gỡ cài đặt (bắt buộc phải là https://, không dùng được chrome-extension://)
// Hãy đưa file uninstall.html lên GitHub Pages / Netlify / Vercel (hoặc dùng link Google Form) rồi dán URL vào đây
const UNINSTALL_URL = APP_LINKS.UNINSTALL_URL;

// Dọn dữ liệu của bản trước và mở trang hướng dẫn khi người dùng cài đặt lần đầu
chrome.runtime.onInstalled.addListener((details) => {
  chrome.storage.local.remove(["oxrKey", "cache"]);
  if (UNINSTALL_URL) chrome.runtime.setUninstallURL(UNINSTALL_URL);
  if (details.reason === "install") {
    chrome.tabs.create({ url: chrome.runtime.getURL("welcome.html") });
  }
});
