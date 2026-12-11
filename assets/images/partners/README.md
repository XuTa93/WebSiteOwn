# Hướng dẫn thay thế Logo Hãng Đối Tác

Thư mục này lưu logo hiển thị cho 7 hãng đối tác trên toàn website (`index.html`, `Products.html`).

## Danh sách file hiện tại
- `advantech.svg` — Advantech
- `cognex.svg` — Cognex
- `honeywell.svg` — Honeywell
- `tsc.svg` — TSC Auto ID
- `siemens.svg` — Siemens
- `schneider.svg` — Schneider Electric
- `abb.svg` — ABB

## Quy cách khuyên dùng khi thay bằng logo bản quyền của hãng
- **Định dạng:** `.svg` (ưu tiên vector sắc nét), hoặc `.png` nền trong suốt kích thước ngang khoảng `360×96px`.
- **Tỷ lệ khung:** Tỷ lệ ngang `180:48` (khoảng `3.75 : 1`), canh giữa theo cả chiều ngang và chiều dọc.
- **Lưu ý hiển thị ở Hero Dock:** Dải logo ở chân khối Hero dùng CSS lọc đơn sắc sáng trắng trên nền tối, vì vậy logo nên có độ tương phản rõ và **nền trong suốt** (không đóng khung nền trắng đặc).
- Nếu bạn đổi tên file (VD: sang `.png`), chỉ cần cập nhật trường `logo` trong [`assets/data/partners.js`](../../data/partners.js).
