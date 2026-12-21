# Thiệp Mời Tốt Nghiệp Vui Nhộn — Cường Lê 🎓

Trang web thiệp mời dự lễ tốt nghiệp phong cách hài hước → ý nghĩa, tương tác mượt trên cả điện thoại (Zalo/Messenger) lẫn máy tính.

## Các tính năng nổi bật
1. **Phong bì bí mật (Intro)**: Chạm vào phong bì niêm phong `CL` để mở thiệp.
2. **Cú twist Loading 99% giả báo "Hoãn tốt nghiệp"**: Thanh tải chạy tới `99%` rồi cảnh báo đỏ → lật kèo tung pháo giấy **"Đùa thôi! ĐẬU RỒI NÈ!!"**.
3. **Câu hỏi "Cường Lê có đẹp trai không?"**:
   - Nút **"Không"** tự động **né/chạy sang chỗ khác** cả khi rê chuột (máy tính) lẫn chạm tay (điện thoại), đổi text hài hước, giảm kích thước dần.
   - Nút **"Có"** lớn dần, phát sáng và đổi lời khen mỗi lần bạn cố bấm "Không".
   - Mascot biểu cảm phản ứng theo từng lần bấm hụt + thanh đo **"Độ cố chấp"** + âm thanh vui nhộn (có nút bật/tắt).
4. **Câu hỏi phụ lầy lội**: Sau khi xác nhận đẹp trai sẽ có pháo giấy + đóng dấu `ĐÃ DUYỆT 1000%`, rồi hỏi nhẹ "Hôm đó có đi chung vui không?" trước khi mở thiệp chính thức.
5. **Thiệp mời chính thức**:
   - Thẻ Polaroid chạm vào để thả tim (dễ thay ảnh thật).
   - **Đồng hồ đếm ngược** tới giờ G.
   - **Thêm vào lịch (`.ics`)**, mở Google Maps, copy địa chỉ & SĐT.
   - **Dress code**, **Cẩm nang sinh tồn** (checklist tick được).
   - **Thẻ cào bí mật (Scratch Card)**: Dùng ngón tay cào lớp bạc để lộ voucher đặc quyền từ Cường Lê (~58% tự bung pháo giấy!).
   - **Mini-game 10 giây "Né Deadline, Hứng Bằng Đỏ"**: Kéo trái/phải hứng `🎓 (+2)` & `🧋 (+1)`, né `💣 (-2)` & `🍜 (-1)`, lưu kỷ lục đua điểm khoe hội bạn thân.
   - **Ký tay xuất "Vé Khách Mời VIP" (.png)**: Khách ký tên trực tiếp trên màn hình, ghép tên + chữ ký + số lần cố bấm "Không" + kỷ lục game + voucher để tải về hoặc đăng Story.
   - **Cú twist cuối trang — "Thôi, không đùa nữa…"**: Mở bức thư chân thành không còn đùa cợt, cá nhân hóa theo tên khách mời.
6. **Cá nhân hóa tên khách mời & lời nhắn thật lòng qua URL (`?to=`, `?role=`, `?note=`)**:
   - Bấm **✏️ Tùy chỉnh thông tin** ở cuối trang → khung **🔗 Tạo link & lời nhắn riêng từng khách**:
     - Gõ tên khách mời (`?to=`).
     - Chọn **mẫu lời nhắn thật lòng** (`?role=family` / `bestie` / `sibling` / `teacher` / `crush`) để link siêu ngắn gọn.
     - Hoặc gõ **lời nhắn riêng** bất kỳ (`?note=...`, nhấn Enter để tách đoạn).
     - Bấm **👁️ Xem thử bức thư**, **Copy link**, hoặc **Copy kèm lời mời Zalo**!

## Cách chỉnh sửa thông tin nhanh
- **Cách 1 (dễ nhất)**: Mở trang thiệp → cuộn xuống cuối → bấm nút **✏️ Tùy chỉnh thông tin** → sửa tên, ngày giờ, địa điểm, link Maps, SĐT... → bấm **Lưu & Áp dụng**. Sau đó bấm **Copy CONFIG** rồi dán đè vào `DEFAULT_CONFIG` ở đầu file `script.js` để áp dụng cho mọi người khi đăng lên mạng.
- **Cách 2**: Mở trực tiếp file `script.js` và chỉnh các dòng trong `DEFAULT_CONFIG`.

## Cách thay ảnh thật của Cường Lê
1. Trang đang dùng ảnh `anhtotngiep.png` cùng thư mục với `index.html`.
2. Nếu muốn đổi ảnh khác, mở `script.js`, tìm dòng `photoUrl: 'anhtotngiep.png'` và đổi thành tên file mới:
   ```js
   photoUrl: 'ten-anh-moi.jpg',
   ```

## Lưu ý về dữ liệu cục bộ
Vì đây là website tĩnh (không cần backend/server), kỷ lục mini-game, checklist, lượt thả tim và cấu hình chỉnh sửa nhanh được lưu trên trình duyệt (`localStorage`) của từng thiết bị.

## Cách đưa lên mạng miễn phí
- **Netlify Drop**: Kéo thả cả thư mục này vào [app.netlify.com/drop](https://app.netlify.com/drop) là có link gửi Zalo ngay sau 10 giây.
- **GitHub Pages**: Đẩy các file (`index.html`, `styles.css`, `script.js`, ảnh nếu có) lên repository GitHub và bật Pages ở nhánh `main`.
