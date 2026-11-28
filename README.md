Currency Converter (v1.7.4)
===========================

Tiện ích mở rộng cho Chrome giúp quy đổi nhanh tiền tệ trực tiếp khi lướt web hoặc qua cửa sổ popup gọn nhẹ, hỗ trợ 48 loại tiền tệ phổ biến trên thế giới.

TÍNH NĂNG NỔI BẬT
-----------------
1. Bôi đen để đổi tiền ngay trên trang web
   - Bôi đen bất kỳ số tiền nào (trên văn bản, trong khung nhúng iframe hoặc trong ô nhập liệu/tìm kiếm), bấm biểu tượng ₫ nhỏ hiện ra để xem kết quả quy đổi ngay tại chỗ.
   - Nhận diện đa dạng ký hiệu và mã tiền tệ ($, USD, €, £, ¥, ₩, ฿, ₫, đ, VNĐ, yên, đô, baht...), hậu tố rút gọn (k, m, b, nghìn, ngàn, triệu, tỷ, 万, 億...) và các cách viết số (50,000 / 50.000 / 50 000).
   - Tự động hiển thị cả Yên Nhật (JPY) và Nhân dân tệ (CNY) khi gặp ký hiệu ¥ dễ nhầm lẫn.
   - Tùy chọn riêng hướng đổi cho ngoại tệ, tiền Việt (VND) và chế độ đổi cả số thuần (không kèm đơn vị tiền).

2. Popup đổi tiền nhanh
   - Quy đổi qua lại giữa 48 loại tiền tệ, có nút đảo chiều nhanh và nút sao chép kết quả 1 chạm.
   - Hiển thị cách đọc dễ nhớ (triệu, tỷ) khi quy đổi sang VND.
   - Kèm liên kết đối chiếu nhanh tỷ giá thực tế trên Google và Wise.

3. Tỷ giá cập nhật & hoạt động cả khi mất mạng
   - Sử dụng nguồn tỷ giá miễn phí từ ExchangeRate-API (open.er-api.com).
   - Tự động lưu đệm (cache) theo lịch cập nhật của nguồn và dùng lại dữ liệu đã lưu khi không có kết nối mạng.

4. Giao diện hiện đại (Sáng / Tối)
   - Tự động chuyển đổi theo giao diện Sáng/Tối của trình duyệt/hệ điều hành.

CÁCH SỬ DỤNG
------------
1. Cài đặt tiện ích từ Chrome Web Store và ghim biểu tượng ₫ lên thanh công cụ Chrome.
2. Trên trang web: Bôi đen số tiền cần xem → bấm biểu tượng ₫ hiện lên bên cạnh.
3. Trên thanh công cụ: Bấm biểu tượng ₫ để mở bảng quy đổi đầy đủ và tùy chỉnh cài đặt theo nhu cầu.

QUYỀN RIÊNG TƯ & GIẢI TRÌNH QUYỀN
---------------------------------
- Hoàn toàn miễn phí.
- Tiện ích không thu thập hay gửi dữ liệu duyệt web của bạn đi đâu.
- Toàn bộ cài đặt và bộ nhớ đệm tỷ giá chỉ được lưu cục bộ trên trình duyệt của bạn (chrome.storage.local).
- Lưu ý: Tỷ giá được lấy từ nguồn công khai nên chỉ mang tính tham khảo, không thay thế tỷ giá giao dịch chính thức của ngân hàng.
- Giải trình các quyền sử dụng:
  + storage: Lưu cài đặt đơn vị tiền tệ và cache tỷ giá cục bộ trên máy người dùng.
  + host_permissions (https://open.er-api.com/*): Chỉ dùng để tải dữ liệu tỷ giá cập nhật.
  + content_scripts (<all_urls>, all_frames): Chỉ dùng để nhận diện đoạn văn bản số tiền khi người dùng chủ động bôi đen trên trang web/iframe và hiển thị kết quả quy đổi tại chỗ.

ỦNG HỘ TÁC GIẢ
--------------
Nếu tiện ích giúp ích cho công việc hoặc mua sắm hằng ngày của bạn, bạn có thể mở mục "Mời tác giả ly cà phê" ở cuối cửa sổ popup để ủng hộ duy trì và phát triển thêm tính năng mới.
