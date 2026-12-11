# Thư mục Ảnh & Video Giao diện Phần mềm (`assets/images/software/`)

Thả ảnh chụp màn hình hoặc video ngắn (.mp4 / .webp / .png) giao diện phần mềm DFS thực tế vào thư mục này (ví dụ: `mes-dashboard.webp`, `traceability-genealogy.png`, `ems-energy.mp4`).

Sau đó mở [`assets/data/software-gallery.js`](../../data/software-gallery.js) và sửa 2 dòng trên phân hệ tương ứng:
```js
mediaType: 'image', // hoặc 'video'
src: 'assets/images/software/mes-dashboard.webp',
```
- **Khuyên dùng:** Ảnh `16:10` hoặc `16:9` độ phân giải tối thiểu `1440×900px` để hiển thị sắc nét trên màn hình lớn.
