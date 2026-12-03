# [Dotie](https://chromewebstore.google.com/detail/jljkcoogbcgbgicflnlcbamadfgkocej?utm_source=item-share-cb)

[English](#english) · [Tiếng Việt](#tiếng-việt)

---

<a id="english"></a>
## English

A lightweight Chrome extension that converts currencies directly while browsing or through a clean toolbar popup, supporting **48 popular currencies** worldwide.

### Key Features

#### 1. Highlight to Convert on Any Webpage
- Highlight any amount (in regular text, `iframe` embeds, or inside input/search fields) to view instant conversion results right on the page.
- **2 flexible display modes:** Shows a small `₫` badge by default (click to open the conversion card and hide the badge), or enable **Show result immediately** in Settings to open the conversion card right away.
- **3 floating popup sizes (`Small` / `Medium` / `Large`):**
  - **Small:** Compact view showing only the original amount and converted result.
  - **Medium (default):** Includes the unit exchange rate, Google/Wise comparison links, and data source.
  - **Large:** Adds reverse exchange rate, one-click copy button on the page, and relative rate update time.
- Recognizes a wide range of currency symbols & names (`$`, `USD`, `€`, `£`, `¥`, `₩`, `฿`, `₫`, `đ`, `VNĐ`, `yên`, `đô`, `baht`, etc.), shorthand suffixes (`k`, `m`, `b`, `nghìn`, `ngàn`, `triệu`, `tỷ`, `万`, `億`, etc.), and number formats (`50,000` / `50.000` / `50 000`).
- Automatically splits and displays both **Japanese Yen (JPY)** and **Chinese Yuan (CNY)** when encountering the ambiguous `¥` / `￥` symbol.
- Customizable default conversion direction for foreign currencies, VND, and optional conversion for bare numbers without currency symbols.

#### 2. Fast Popup Converter & Clean Settings
- Convert between **48 currencies** with a quick swap button, human-readable VND text (million/billion), and one-click copy.
- Includes quick comparison links to live rates on **Google** and **Wise**.
- Separate **Settings (`⚙️`)** panel, plus a **Rate (`⭐`)** button for the Chrome Web Store and a **Light / Dark (`🌙` / `☀️`)** theme toggle in the header.
- **Bilingual interface (Tiếng Việt / English):** Switches the language across the popup, floating conversion card, welcome page, and uninstall feedback page.

#### 3. Live Rates & Offline Cache
- Powered by the free **ExchangeRate-API** (`open.er-api.com`).
- Automatically caches rates based on the source update schedule and falls back to cached data when offline.

### How to Use
1. Install the extension from the Chrome Web Store and pin the `₫` icon to your Chrome toolbar.
2. **On any webpage:** Highlight a price/amount → click the `₫` badge (or view immediately if instant mode is enabled).
3. **From the toolbar:** Click the `₫` icon to open the full converter; click `⚙️` to customize language, popup size, and default conversion pairs.

### Privacy & Permissions
- Completely free, with zero ads.
- Does not collect or transmit your browsing data anywhere.
- All preferences and cached exchange rates are stored locally in your browser (`chrome.storage.local`).
- **Note:** Exchange rates come from a public feed and are for reference only, not a replacement for official bank transaction rates.
- **Permission explanations:**
  - `storage`: Stores language, theme, popup size, selected currencies, and cached rates locally on your device.
  - `host_permissions` (`https://open.er-api.com/*`): Used solely to fetch updated exchange rate data.
  - `content_scripts` (`<all_urls>`, `all_frames: true`): Used solely to detect currency text when you actively highlight text on a page/iframe and render the conversion result in place.

### Support the Author
If you find this extension helpful for your daily work or shopping, you can open **"Buy the author a coffee"** at the bottom of the popup (via Vietcombank transfer or MoMo QR code) to support maintenance and future updates.

### License
- Copyright © 2026 **Le Duc Trung**. All Rights Reserved.
- This repository is source-available for **viewing and inspection only**.
- You are **strictly prohibited** from copying, modifying, personalizing, rebranding, redistributing, republishing to the Chrome Web Store, or using any part of this code for commercial/business purposes without prior written permission from the author.
- To request permission for any use beyond viewing the source code, please contact the author in advance via email: `leductrung2021123@gmail.com`.
- See the [LICENSE](LICENSE) file for full details.

---

<a id="tiếng-việt"></a>
## Tiếng Việt

[Trải nghiệm ngay!!!](https://chromewebstore.google.com/detail/jljkcoogbcgbgicflnlcbamadfgkocej?utm_source=item-share-cb)

Tiện ích mở rộng cho Chrome giúp quy đổi nhanh tiền tệ trực tiếp khi lướt web hoặc qua cửa sổ popup gọn nhẹ, hỗ trợ **48 loại tiền tệ** phổ biến trên thế giới.

### Tính năng nổi bật

#### 1. Bôi đen để đổi tiền ngay trên trang web
- Bôi đen bất kỳ số tiền nào (trên văn bản, trong khung nhúng `iframe` hoặc trong ô nhập liệu/tìm kiếm) để xem kết quả quy đổi ngay tại chỗ.
- **2 chế độ hiển thị linh hoạt:** Mặc định hiện nút `₫` nhỏ (bấm vào để mở bảng quy đổi và ẩn nút), hoặc bật tùy chọn **Hiện kết quả ngay** trong Cài đặt để mở thẳng bảng quy đổi.
- **3 kích cỡ popup nổi (`Nhỏ` / `Vừa` / `Lớn`):**
  - **Nhỏ:** Gọn nhẹ, chỉ hiện số tiền gốc và kết quả quy đổi.
  - **Vừa (mặc định):** Kèm tỷ giá đơn vị, link đối chiếu Google/Wise và nguồn dữ liệu.
  - **Lớn:** Bổ sung tỷ giá đảo chiều, nút sao chép 1 chạm ngay trên trang và thời gian cập nhật tương đối.
- Nhận diện đa dạng ký hiệu & mã tiền tệ (`$`, `USD`, `€`, `£`, `¥`, `₩`, `฿`, `₫`, `đ`, `VNĐ`, `yên`, `đô`, `baht`...), hậu tố rút gọn (`k`, `m`, `b`, `nghìn`, `ngàn`, `triệu`, `tỷ`, `万`, `億`...) và các cách viết số (`50,000` / `50.000` / `50 000`).
- Tự động tách hiển thị cả **Yên Nhật (JPY)** và **Nhân dân tệ (CNY)** khi gặp ký hiệu `¥` / `￥`.
- Tùy chỉnh hướng đổi riêng cho ngoại tệ, tiền Việt (VND) và chế độ đổi số thuần (không kèm đơn vị tiền).

#### 2. Popup đổi tiền nhanh & Cài đặt gọn gàng
- Quy đổi qua lại giữa **48 loại tiền tệ**, có nút đảo chiều nhanh, đọc số bằng chữ (triệu/tỷ cho VND) và nút sao chép kết quả 1 chạm.
- Kèm liên kết đối chiếu nhanh tỷ giá thực tế trên **Google** và **Wise**.
- Màn hình **Cài đặt (`⚙️`)** tách riêng gọn gàng, kèm nút **Đánh giá (`⭐`)** trên Chrome Web Store và nút chuyển **Sáng / Tối (`🌙` / `☀️`)** ngay trên thanh tiêu đề.
- **Hỗ trợ song ngữ (Tiếng Việt / English):** Chuyển đổi ngôn ngữ cho toàn bộ popup, bảng quy đổi trên trang web, trang chào mừng và trang góp ý gỡ cài đặt.

#### 3. Tỷ giá cập nhật & hoạt động khi mất mạng
- Sử dụng nguồn tỷ giá miễn phí từ **ExchangeRate-API** (`open.er-api.com`).
- Tự động lưu đệm (`cache`) theo lịch cập nhật của nguồn và dùng lại dữ liệu đã lưu khi không có kết nối mạng.

### Cách sử dụng
1. Cài đặt tiện ích từ Chrome Web Store và ghim biểu tượng `₫` lên thanh công cụ Chrome.
2. **Trên trang web:** Bôi đen số tiền cần xem → bấm biểu tượng `₫` (hoặc xem ngay nếu đã bật chế độ tự động mở).
3. **Trên thanh công cụ:** Bấm biểu tượng `₫` để mở bảng quy đổi đầy đủ; bấm `⚙️` để tùy chỉnh ngôn ngữ, kích cỡ popup và hướng đổi mặc định.

### Quyền riêng tư & Giải trình quyền
- Hoàn toàn miễn phí, không quảng cáo.
- Tiện ích không thu thập hay gửi dữ liệu duyệt web của bạn đi đâu.
- Toàn bộ cài đặt và bộ nhớ đệm tỷ giá chỉ được lưu cục bộ trên trình duyệt của bạn (`chrome.storage.local`).
- **Lưu ý:** Tỷ giá được lấy từ nguồn công khai nên chỉ mang tính tham khảo, không thay thế tỷ giá giao dịch chính thức của ngân hàng.
- **Giải trình các quyền sử dụng:**
  - `storage`: Lưu cài đặt ngôn ngữ, giao diện, kích cỡ popup, đơn vị tiền tệ và cache tỷ giá cục bộ trên máy người dùng.
  - `host_permissions` (`https://open.er-api.com/*`): Chỉ dùng để tải dữ liệu tỷ giá cập nhật.
  - `content_scripts` (`<all_urls>`, `all_frames: true`): Chỉ dùng để nhận diện đoạn văn bản số tiền khi người dùng chủ động bôi đen trên trang web/iframe và hiển thị kết quả quy đổi tại chỗ.

### Ủng hộ tác giả
Nếu tiện ích giúp ích cho công việc hoặc mua sắm hằng ngày của bạn, bạn có thể mở mục **"Mời tác giả ly cà phê"** ở cuối cửa sổ popup (hỗ trợ chuyển khoản Vietcombank hoặc quét mã QR MoMo) để ủng hộ duy trì và phát triển thêm tính năng mới.

### Bản quyền & Điều khoản sử dụng
- Bản quyền © 2026 **Lê Đức Trung**. Bảo lưu mọi quyền (*All Rights Reserved*).
- Mã nguồn được công khai **chỉ để xem và tham khảo** (*View-Only*).
- **Nghiêm cấm** sao chép, chỉnh sửa, cá nhân hóa, đổi tên, phân phối lại, đăng tải lại lên Chrome Web Store hoặc sử dụng cho mục đích thương mại/kinh doanh dưới mọi hình thức khi chưa có sự đồng ý trước từ tác giả.
- Mọi nhu cầu sử dụng ngoài việc xem mã nguồn, vui lòng liên hệ xin phép trước qua email: `leductrung2021123@gmail.com`.
- Xem chi tiết tại tệp [LICENSE](LICENSE).
