# Currency Converter — Đổi tiền sang VND

Tiện ích mở rộng cho Chrome giúp quy đổi nhanh tiền tệ trực tiếp khi lướt web hoặc qua cửa sổ popup gọn nhẹ, hỗ trợ **48 loại tiền tệ** phổ biến trên thế giới.

---

## Tính năng nổi bật

### 1. Bôi đen để đổi tiền ngay trên trang web
- Bôi đen bất kỳ số tiền nào (trên văn bản, trong khung nhúng `iframe` hoặc trong ô nhập liệu/tìm kiếm) để xem kết quả quy đổi ngay tại chỗ.
- **2 chế độ hiển thị linh hoạt:** Mặc định hiện nút `₫` nhỏ (bấm vào để mở bảng quy đổi và ẩn nút), hoặc bật tùy chọn **Hiện kết quả ngay** trong Cài đặt để mở thẳng bảng quy đổi.
- **3 kích cỡ popup nổi (`Nhỏ` / `Vừa` / `Lớn`):**
  - **Nhỏ:** Gọn nhẹ, chỉ hiện số tiền gốc và kết quả quy đổi.
  - **Vừa (mặc định):** Kèm tỷ giá đơn vị, link đối chiếu Google/Wise và nguồn dữ liệu.
  - **Lớn:** Bổ sung tỷ giá đảo chiều, nút sao chép 1 chạm ngay trên trang và thời gian cập nhật tương đối.
- Nhận diện đa dạng ký hiệu & mã tiền tệ (`$`, `USD`, `€`, `£`, `¥`, `₩`, `฿`, `₫`, `đ`, `VNĐ`, `yên`, `đô`, `baht`...), hậu tố rút gọn (`k`, `m`, `b`, `nghìn`, `ngàn`, `triệu`, `tỷ`, `万`, `億`...) và các cách viết số (`50,000` / `50.000` / `50 000`).
- Tự động tách hiển thị cả **Yên Nhật (JPY)** và **Nhân dân tệ (CNY)** khi gặp ký hiệu `¥` / `￥`.
- Tùy chỉnh hướng đổi riêng cho ngoại tệ, tiền Việt (VND) và chế độ đổi số thuần (không kèm đơn vị tiền).

### 2. Popup đổi tiền nhanh & Cài đặt gọn gàng
- Quy đổi qua lại giữa **48 loại tiền tệ**, có nút đảo chiều nhanh, đọc số bằng chữ (triệu/tỷ cho VND) và nút sao chép kết quả 1 chạm.
- Kèm liên kết đối chiếu nhanh tỷ giá thực tế trên **Google** và **Wise**.
- Màn hình **Cài đặt (`⚙️`)** tách riêng gọn gàng, kèm nút **Đánh giá (`⭐`)** trên Chrome Web Store và nút chuyển **Sáng / Tối (`🌙` / `☀️`)** ngay trên thanh tiêu đề.
- **Hỗ trợ song ngữ (Tiếng Việt / English):** Chuyển đổi ngôn ngữ cho toàn bộ popup và bảng quy đổi trên trang web.

### 3. Trang chào mừng & dùng thử (`welcome.html`)
- Tự động mở khi cài đặt lần đầu, hướng dẫn nhanh 3 bước sử dụng kèm khu vực **bôi đen dùng thử trực tiếp** ngay trên trang.

### 4. Tỷ giá cập nhật & hoạt động khi mất mạng
- Sử dụng nguồn tỷ giá miễn phí từ **ExchangeRate-API** (`open.er-api.com`).
- Tự động lưu đệm (`cache`) theo lịch cập nhật của nguồn và dùng lại dữ liệu đã lưu khi không có kết nối mạng.

### 5. Khảo sát góp ý khi gỡ cài đặt (`uninstall.html`)
- Trang khảo sát độc lập (hỗ trợ gửi về email qua **Web3Forms**) giúp thu thập lý do và góp ý chi tiết (định dạng tiền tệ chưa nhận diện, ngân hàng đối chiếu, trang web gặp lỗi...) để cải thiện tiện ích.

---

## Cách sử dụng
1. Cài đặt tiện ích từ Chrome Web Store và ghim biểu tượng `₫` lên thanh công cụ Chrome.
2. **Trên trang web:** Bôi đen số tiền cần xem → bấm biểu tượng `₫` (hoặc xem ngay nếu đã bật chế độ tự động mở).
3. **Trên thanh công cụ:** Bấm biểu tượng `₫` để mở bảng quy đổi đầy đủ; bấm `⚙️` để tùy chỉnh ngôn ngữ, kích cỡ popup và hướng đổi mặc định.

---

## Quyền riêng tư & Giải trình quyền
- Hoàn toàn miễn phí, không quảng cáo.
- Tiện ích không thu thập hay gửi dữ liệu duyệt web của bạn đi đâu.
- Toàn bộ cài đặt và bộ nhớ đệm tỷ giá chỉ được lưu cục bộ trên trình duyệt của bạn (`chrome.storage.local`).
- **Lưu ý:** Tỷ giá được lấy từ nguồn công khai nên chỉ mang tính tham khảo, không thay thế tỷ giá giao dịch chính thức của ngân hàng.
- **Giải trình các quyền sử dụng:**
  - `storage`: Lưu cài đặt ngôn ngữ, giao diện, kích cỡ popup, đơn vị tiền tệ và cache tỷ giá cục bộ trên máy người dùng.
  - `host_permissions` (`https://open.er-api.com/*`): Chỉ dùng để tải dữ liệu tỷ giá cập nhật.
  - `content_scripts` (`<all_urls>`, `all_frames: true`): Chỉ dùng để nhận diện đoạn văn bản số tiền khi người dùng chủ động bôi đen trên trang web/iframe và hiển thị kết quả quy đổi tại chỗ.

---

## Ủng hộ tác giả
Nếu tiện ích giúp ích cho công việc hoặc mua sắm hằng ngày của bạn, bạn có thể mở mục **"Mời tác giả ly cà phê"** ở cuối cửa sổ popup (hỗ trợ chuyển khoản Vietcombank hoặc quét mã QR MoMo) để ủng hộ duy trì và phát triển thêm tính năng mới.
