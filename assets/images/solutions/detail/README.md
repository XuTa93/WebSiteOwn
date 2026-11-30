# Hướng Dẫn Tự Thay Đổi Hình Ảnh 10 Mô-đun Hệ Sinh Thái

Toàn bộ phần **Hệ sinh thái Nhà máy Thông minh** đã được tách lớp để bạn thay hình bất cứ lúc nào mà không cần sửa `index.html`:

## 1. Thay ảnh nền nhà máy (Background)
- Chuẩn bị ảnh sạch tỷ lệ `16:9` (khuyên dùng `1920×1080` trở lên, định dạng `.jpg` hoặc `.webp`).
- Ghi đè file `assets/images/solutions/factory-bg.jpg` (hoặc đặt tên mới và cập nhật dòng `background` trong `assets/js/eco-media-config.js`).

## 2. Thay hình từng mô-đun trên Sơ đồ Tổng quan
- Đặt file ảnh tự thiết kế (khuyên dùng `.svg` hoặc `.png` nền trong suốt, tỷ lệ ngang `~2.2 : 1` chẳng hạn `520×232px`) vào thư mục `assets/images/solutions/modules/`:
  - `production.svg` — Sản xuất (`MES / SFT / OEE`)
  - `quality_trace.svg` — Edge AI & Chất lượng / Truy vết
  - `ems.svg` — Quản lý Năng lượng (`EMS`)
  - `cmms.svg` — Bảo trì & Thiết bị (`CMMS / PdM`)
  - `wms_asrs.svg` — Kho thông minh (`WMS & ASRS`)
  - `hw_plc.svg` — `PLC / Cảm biến / Đồng hồ`
  - `hw_edge.svg` — `Edge Gateway & IIoT`
  - `hw_edge_ai.svg` — `Thiết bị Edge AI`
  - `hw_aidc.svg` — `Thiết bị AIDC`
  - `hw_robot.svg` — `Robot / Cobot / AMR`
- Nếu đổi sang đuôi `.png` hoặc `.webp`, chỉ cần cập nhật đường dẫn `cardImage` tương ứng trong `assets/js/eco-media-config.js`.

## 3. Dùng ảnh thiết kế riêng trong Chế độ Chi tiết (Detail View)
- Lưu ảnh vào thư mục này (`assets/images/solutions/detail/`, khuyến nghị `760×400px` hoặc tỷ lệ `16:9`).
- Mở `assets/js/eco-media-config.js`, điền đường dẫn vào trường `detailImage` của mô-đun muốn đổi (ví dụ `"assets/images/solutions/detail/ems.webp"`).
- Để trống `""` nếu muốn giữ hình vector động mặc định.
