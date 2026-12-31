# Hướng Dẫn Quản Trị Dữ Liệu & Thay Hãng Nhanh (`dfs.vn`)

Website được thiết kế theo mô hình **tách dữ liệu 100%** vào thư mục `assets/data/`. Bạn **không cần sửa HTML** khi thay đổi thông tin liên hệ, bật/tắt/đổi hãng đối tác, thêm sản phẩm hay cập nhật ảnh phần mềm.

---

## 1. Cập nhật Hotline, Địa chỉ, Zalo & Endpoint nhận Form
Mở [`assets/data/site-config.js`](../assets/data/site-config.js):
- Sửa các trường trong `company` (`legalName`, `address`, `hotlineDisplay`, `hotlineTel`, `email`, `zaloUrl`, `workingHours`) → tự động cập nhật đồng loạt trên Header/Footer và nút liên hệ nhanh của toàn bộ website.
- Để Form Khảo sát / Demo / Giỏ báo giá RFQ gửi tự động về Google Sheet + Email:
  1. Tạo Google Sheet mới → **Tiện ích mở rộng → Apps Script**, dán đoạn mã bên dưới, chọn **Triển khai (Deploy) → Ứng dụng web (Web app)**, quyền truy cập **Bất kỳ ai (Anyone)**.
  2. Dán URL Web App nhận được vào `leadCapture.endpointUrl` trong `site-config.js`.

```javascript
// Dán vào Google Apps Script (gắn với Google Sheet nhận Lead)
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents || '{}');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Thời gian', 'Nguồn', 'Họ tên', 'SĐT', 'Công ty', 'Email', 'Quan tâm / BOM RFQ', 'Ghi chú']);
  }
  var itemsText = (data.items || []).map(function(i) {
    return i.sku + ' x' + i.qty + ' (' + i.name + ')';
  }).join('; ');
  sheet.appendRow([
    new Date(),
    data.source || 'Website',
    data.name || '',
    data.phone || '',
    data.company || '',
    data.email || '',
    data.interest || itemsText,
    data.note || ''
  ]);
  // Tùy chọn gửi Email thông báo cho Sales:
  // MailApp.sendEmail('hello@dfs.vn', '[DFS.VN] Yêu cầu mới từ ' + (data.company || data.name), JSON.stringify(data, null, 2));
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```
*(Ngoài Google Apps Script, `endpointUrl` cũng hỗ trợ trực tiếp link **Formspree** hoặc **Web3Forms**.)*

---

## 2. Tắt, Đổi hoặc Thêm Hãng Đối Tác (Chỉ 1 chỗ duy nhất)
Mở [`assets/data/partners.js`](../assets/data/partners.js):
- **Tạm ẩn một hãng:** đổi `enabled: true` → `enabled: false` trên hãng đó. Hệ thống tự ẩn hãng + toàn bộ thiết bị của hãng đó ở Dải Hero, Sơ đồ 3D, Khối Đối tác trên `index.html` và trang `Products.html`.
- **Thay bằng hãng khác:** sửa khối thông tin hãng (`id`, `name`, `tier`, `logo`, `focus`, `description`, `ecoModules`), thả file logo vào `assets/images/partners/` và cập nhật `brandId` tương ứng trong `assets/data/products.js`.
- **Cập nhật danh hiệu đối tác chính thức:** sửa trực tiếp trường `tier` (VD: `"Authorized Partner"`, `"Gold System Integrator"`).

---

## 3. Thêm Sản phẩm, Ảnh Thật, Datasheet PDF & Ảnh Phần mềm
- **Sản phẩm & Combo:** Thêm hoặc sửa object trong [`assets/data/products.js`](../assets/data/products.js). Gắn `featuredOnHome: true` để đưa model nổi bật ra trang chủ.
- **Ảnh thiết bị thật:** Thả file `.webp`/`.png` vào [`assets/images/products/`](../assets/images/products/README.md) và điền đường dẫn vào trường `image`.
- **Datasheet PDF:** Thả file PDF vào [`assets/datasheets/`](../assets/datasheets/README.md) và điền đường dẫn vào trường `datasheetUrl` (khách tải trực tiếp không cần qua form).
- **Ảnh/Video giao diện phần mềm DFS:** Thả file vào [`assets/images/software/`](../assets/images/software/README.md) và điền đường dẫn `src` trong [`assets/data/software-gallery.js`](../assets/data/software-gallery.js).

---

## 4. Trang chi tiết SEO (`/products/<slug>`), Cache & Sitemap động
- Hệ thống tự động tạo trang chi tiết SSR `/products/<slug>`, Schema `Product` và cập nhật `/sitemap.xml` từ dữ liệu `products.js` + R2 (`media.dfs.vn`) thông qua Cloudflare Worker (`src/worker.js`).
- Sau khi Publish thiết bị mới từ **DFS Admin**, chờ tối đa **5 phút** để cache Edge/CDN cập nhật (hoặc thêm `?refresh=1` vào cuối URL để kiểm tra ngay).
- Giữ ổn định `slug` sau khi đã Publish để không làm gãy URL đã được Google index.
- Xem chi tiết kiến trúc, bảng định tuyến, Cache Rule trên Cloudflare và checklist Google Search Console tại [`SEO_SSR_CloudflareWorker_Note.md`](./SEO_SSR_CloudflareWorker_Note.md).
