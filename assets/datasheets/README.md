# Thư mục Datasheet Kỹ thuật PDF (`assets/datasheets/`)

Khi bạn có file PDF Datasheet chính thức (hoặc bản tiếng Việt của DFS) muốn lưu cục bộ để khách hàng tải trực tiếp từ website:
1. Thả file PDF vào thư mục này (ví dụ: `advantech-uno-2484g.pdf`).
2. Cập nhật trường `datasheetUrl` trong [`assets/data/products.js`](../data/products.js) thành `'assets/datasheets/advantech-uno-2484g.pdf'`.

Mặc định hiện tại, các model đang trỏ thẳng tới trang thông số/tài liệu chính thức của từng hãng đối tác (không khóa sau biểu mẫu đăng ký).
