# AGENTS.md — Quy Chuẩn Phát Triển & Thiết Kế DFS — Digital Factory Solutions

Tài liệu này là quy chuẩn bắt buộc (Binding Design & Architecture Rules) dành cho tất cả AI Coding Agents và lập trình viên khi thao tác, chỉnh sửa hoặc tạo trang mới trên repository **DFS — Digital Factory Solutions** (`d:\Project\WebSite`).

---

## 1. Nguyên Tắc Cốt Lõi: Tuân Thủ Tuyệt Đối `BrandSystem.html`

> **MỆNH LỆNH THIẾT KẾ:**
> Tệp [`BrandSystem.html`](file:///d:/Project/WebSite/BrandSystem.html) là **Nguồn Chân Lý Duy Nhất (Single Source of Truth — SSOT)** cho toàn bộ hệ thống nhận diện thương hiệu, bảng màu, phông chữ, CSS design tokens và quy cách thành phần UI (8C Speed Chevron).
> 
> [`SmartFactory.html`](file:///d:/Project/WebSite/SmartFactory.html), [`Products.html`](file:///d:/Project/WebSite/Products.html) và **tất cả các trang web thêm mới sau này** bắt buộc phải tuân thủ tuyệt đối quy chuẩn trong `BrandSystem.html`.

---

## 2. Bảng Token CSS Chuẩn (`:root` — Tông Màu Xanh Lục Bảo `Teal`)

Mọi trang HTML mới phải khai báo chính xác bộ Design Tokens với tông màu chủ đạo **Xanh lục bảo — Teal (`#026A74` → `#0699A8`)** cùng bộ trung tính nền tảng (`#262626` & `#F5F5F5`) trong `:root`:

```css
:root {
  /* 1. Layout */
  --nx-header-height: 72px;
  --nx-container-max: 1300px;

  /* 2. Typography: Inter (UI/Display) + IBM Plex Mono (Technical/Code) */
  --nx-ff-body: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --nx-ff-display: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  --nx-ff-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Consolas, monospace;

  /* 3. Brand Palette — Tông màu Xanh lục bảo (Teal) */
  --nx-brand: #026A74;               /* Xanh lục bảo chủ đạo (DFS & icon) */
  --nx-brand-alt: #01535B;           /* Biến thể xanh lục bảo đậm */
  --nx-brand-secondary: #0699A8;     /* Xanh lục bảo phụ / chuyển sắc */
  --nx-brand-secondary-alt: #058390; /* Biến thể xanh lục bảo phụ */
  --nx-brand-hover: #0699A8;
  --nx-brand-pressed: #01535B;
  --nx-brand-subtle: #E6F4F6;
  --nx-brand-subtle-active: #CCE9ED;
  --nx-accent-teal: #0699A8;
  --nx-brand-on-dark: #1CC0D1;
  --nx-on-brand: #FFFFFF;
  --nx-brand-rgb: 2, 106, 116;
  --nx-brand-gradient: linear-gradient(135deg, #026A74 0%, #0699A8 100%);

  /* 4. Industrial Neutrals — Đen mờ #262626 & Trắng ngà #F5F5F5 */
  --nx-steel-900: #262626;
  --nx-steel-800: #303030;
  --nx-steel-700: #3D3D3D;
  --nx-surface: #FFFFFF;
  --nx-surface-alt: #F5F5F5;
  --nx-border: rgba(38, 38, 38, 0.10);
  --nx-border-strong: rgba(38, 38, 38, 0.18);

  /* 5. Text Hierarchy */
  --nx-text: #262626;
  --nx-text-muted: #5C6661;
  --nx-text-inverse: #FFFFFF;
  --nx-text-brand: #026A74;

  /* 6. Semantic Shop-floor Status (Andon / MES) */
  --nx-status-run: #026A74;
  --nx-status-run-bg: #E6F4F6;
  --nx-status-run-text: #01535B;
  --nx-status-idle: #F5A524;
  --nx-status-idle-bg: #FEF3E2;
  --nx-status-idle-text: #B54708;
  --nx-status-down: #D92D20;
  --nx-status-down-bg: #FEE4E2;
  --nx-status-down-text: #B42318;
  --nx-status-info: #2E90FA;
  --nx-status-info-bg: #EFF8FF;
  --nx-status-info-text: #175CD3;

  /* 7. Spacing & Radius (8C Industrial Precision Scale) */
  --nx-radius-xs: 2px;
  --nx-radius-s: 3px;
  --nx-radius-m: 4px;
  --nx-radius-l: 6px;
  --nx-radius-tag: 2px;

  /* 8. Elevation */
  --nx-elev-1: 0 0.125rem 0.25rem rgba(38, 38, 38, 0.10), 0 0 0.125rem rgba(38, 38, 38, 0.08);
  --nx-elev-2: 0 0.25rem 1rem rgba(38, 38, 38, 0.12), 0 0 0.125rem rgba(38, 38, 38, 0.10);
}
```

---

## 3. Quy Chuẩn Nút Bấm 8C Speed Chevron (`.nx-btn`)

Không bao giờ sử dụng nút bo tròn mềm dạng viên thuốc (`border-radius: 9999px`) hay viền bo tròn AI generic. Toàn bộ nút tuân thủ ngôn ngữ vát góc cơ học 8C:

### 3.1. Nút Primary (`.nx-btn--primary`)
- **Hình khối:** Chevron 5 cạnh mũi nhọn hướng phải:
  `clip-path: polygon(0 0, calc(100% - 13px) 0, 100% 50%, calc(100% - 13px) 100%, 0 100%);`
- **Màu sắc:** Nền `var(--nx-brand)` (`#026A74`), chữ trắng `#FFFFFF` (`font-weight: 700`).
- **Hover:** Nền `var(--nx-brand-hover)` (`#0699A8`), vươn mũi nhọn nhẹ sang phải (`padding-right: 2.2rem; margin-right: -0.25rem;`).

### 3.2. Nút Secondary trên Nền Sáng (`.nx-btn--secondary`) — Precision Hairline 1px
- **Hình khối:** Chevron 6 cạnh có rãnh chữ V bên trái khớp nối nút Primary:
  `clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%, 9px 50%);`
- **Cấu trúc viền siêu mảnh 1px toàn bộ chu vi (Precision Hairline 1px):** Lớp ngoài `rgba(38, 38, 38, 0.20)`, lớp trong `::before` nền trắng `#FFFFFF` co lùi chính xác `1px` (`top: 1px; bottom: 1px; left: 1.2px; right: 1.2px;`) giúp viền hiển thị sắc nét, đồng đều trên cả 6 cạnh (kể cả rãnh chữ V bên trái và mũi tên nhọn bên phải).
- **Hover:** Lớp ngoài chuyển xanh lục bảo `var(--nx-brand)` (`#026A74`), lớp trong `var(--nx-brand-subtle)` (`#E6F4F6`), chữ xanh `var(--nx-text-brand)`.

### 3.3. Nút Secondary trên Nền Tối (`.nx-btn--ghost-light`) — Precision Hairline 1px
- **Hình khối:** Chevron 6 cạnh có rãnh chữ V bên trái:
  `clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%, 9px 50%);`
- **Cấu trúc viền siêu mảnh 1px toàn bộ chu vi:** Lớp ngoài trắng mờ `rgba(255, 255, 255, 0.45)`, lớp trong `::before` nền `--nx-ghost-dark-bg` (`#182628`) co lùi `1px`. Đảm bảo viền sắc nét, không bị mất nét ở rãnh chữ V bên trái và đầu mũi tên bên phải.
- **Hover:** Lớp ngoài chuyển sang `var(--nx-brand-on-dark)` (`#1CC0D1`), lớp trong `--nx-ghost-dark-hover` (`#1E3236`), chữ `#FFFFFF` / `var(--nx-brand-on-dark)`.

### 3.4. Nút Cỡ Nhỏ (`.nx-btn--sm`)
- Dùng cho Topbar/Header CTA: `padding: 0.45rem 1.35rem 0.45rem 0.85rem; font-size: 0.8rem;` (`clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%);`).

---

## 4. Quy Chuẩn Thẻ (Cards), Khung & Gợn Viền Quang Học (Zero-Thickness Optical Contour)

> **QUY CHUẨN THIẾT KẾ MỚI (0px Stroke Weight):**
> Nhằm loại bỏ cảm giác đóng hộp nặng nề của viền đen 3px và viền xám 1px, toàn bộ thẻ sử dụng **Gợn Viền Quang Học (Optical Contour)**: không dùng border stroke, phân định bề mặt bằng chênh lệch độ sáng nền (Surface Contrast) kết hợp đổ bóng vi mô (Micro-ambient Elevation).

1. **Thẻ & Khung trên nền sáng (`.nx-card`, `.nx-promo-card`, `.dfs-item-card`, `.dfs-partner-pill-card` — Inset Specular Highlight):**
   - Viền bao: `border: none;` (0px stroke thickness).
   - Gợn viền quang học bắt sáng: `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 0 0 1px rgba(38, 38, 38, 0.06), 0 3px 10px rgba(38, 38, 38, 0.05);`
   - Hover: `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 1), 0 0 0 1px rgba(var(--nx-brand-rgb), 0.30), 0 6px 18px rgba(38, 38, 38, 0.08); transform: translateY(-3px);`
   - Bo góc: `border-radius: var(--nx-radius-m);`
   - Dải nhấn Teal đỉnh/chân thẻ: Vạch siêu mảnh `2px` (`var(--nx-brand)`) vát xéo 8C (`clip-path: polygon(0 0, 100% 0, calc(100% - 4px) 100%, 0 100%);`), mở rộng toàn dải khi hover.

1.1. **Quy Chuẩn Độ Dày Viền Toàn Diện (Universal Thin Border Scale):**
   - **Hairline 1px (Đường viền bao & ô tròn):** Toàn bộ đường viền tròn (`.nx-axis-spot-thumb`), ô số, viền nút chevrons (`.nx-btn--secondary`, `.nx-btn--ghost-light`), ô nhập liệu (`.nx-input`, `input`, `select`, `textarea`) và nút menu di động (`.nx-menu-toggle`) dùng viền mảnh chuẩn xác **1px** (`1px solid ...`).
   - **Chỉ số điểm nhấn 2px (Accents & Highlights):** Các vạch chỉ thị trạng thái active (tab underline, mobile drawer border, dải vát xéo đỉnh thẻ, vạch nhấn callout/toast bên trái) chuẩn hóa độ dày **2px** (`2px solid var(--nx-brand)` hoặc `height: 2px;`).
2. **Thẻ Tab & Bộ Lọc (`.nx-axis-tab`, `.dfs-chip`):**
   - Viền mảnh quang học đồng nhất tông `#262626` và điểm nhấn `var(--nx-brand)` (`#026A74`), mở rộng chỉ thị trái → phải khi hover/active.
3. **Thẻ & Khung trên nền tối (`.nx-cta`, `.nx-spec-card`, `.nx-tier`):**
   - Viền bao: `border: none;`
   - Gợn viền quang học: `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.07);`
   - Điểm nhấn Teal trên nền tối: `inset 0 0 0 1.5px var(--nx-brand-on-dark), 0 8px 24px rgba(var(--nx-brand-rgb), 0.20);`
4. **Hiệu ứng Viền Gạch Xanh Chạy Từ Trái Sang Phải:**
   - Mọi mục menu, link, tab, filter, card có vạch nhấn đều dùng chuyển động quét từ trái sang phải: `transform: scaleX(0); transform-origin: left center; transition: transform 0.2s ease;` chuyển sang `scaleX(1)` khi `:hover` / `:focus-visible`.

---

## 5. Quy Chuẩn Mobile Parity (BẮT BUỘC)

> **QUY TẮC BẤT DI BẤT DỊCH:**
> **Nội dung hiển thị ở dạng mobile phải giống hoặc ít hơn khi xem trên web, kể cả thanh menu (`Mobile <= Desktop`).**
> Tuyệt đối không được xuất hiện nút bấm, mục menu, thẻ nội dung hay tính năng trên mobile mà desktop không có.

1. **Header & Menu Di Động:**
   - Nút mở menu di động hiển thị `< 900px` (hoặc `< 1024px`), đổi icon Hamburger ⇄ Close sắc cạnh `2.2px`.
   - Danh sách link trong drawer di động (`.nx-mobile-nav`) phải phản ánh chính xác các mục điều hướng cấp 1 trên desktop, có cùng thứ tự và đích đến.
2. **Tránh Tràn Ngang (No Horizontal Scroll):**
   - Đảm bảo `overflow-x: hidden;` trên `body` và không có phần tử nào phá vỡ viewport từ `360px` đến `430px`.
   - Các bảng dữ liệu phức tạp (`table`) phải được bọc trong container `overflow-x: auto;`.

---

## 6. Quy Chuẩn Đa Ngôn Ngữ Song Ngữ (`VI | EN` — `assets/js/i18n.js`)

1. **Từ Điển Song Ngữ Trung Tâm (`assets/js/i18n.js`):**
   - Toàn bộ nội dung văn bản trên các trang chung (`SmartFactory.html`, Header, Mega Menu, Footer, Modal) được quản lý tập trung tại [`assets/js/i18n.js`](file:///d:/Project/WebSite/assets/js/i18n.js) với cặp khóa `{ vi: "...", en: "..." }` đặt liền kề nhau.
   - Trên HTML sử dụng thuộc tính `data-i18n="key"` (và `data-i18n-meta="key"` cho thẻ `<meta name="description">`).
2. **Nút Chuyển Đổi Ngôn Ngữ (`.nx-lang-switch`):**
   - Đặt trong `.nx-header-utils`, sử dụng viền mảnh chuẩn xác `1px solid var(--nx-border-strong)`, phông chữ `var(--nx-ff-mono)`, nút đang chọn (`.nx-lang-btn.is-active`) nền `var(--nx-steel-900)` chữ `var(--nx-brand)`.
   - Lưu trạng thái vào `localStorage` (`dfs_lang`) và hỗ trợ tham số URL `?lang=en` / `?lang=vi`.

---

## 7. Quy Trình Kiểm Thử & Nghiệm Thu Cho Agents

Trước khi hoàn thành bất kỳ lượt chỉnh sửa giao diện nào:
1. **Kiểm tra CSS/HTML tính hợp lệ:** Không để lại inline style thừa mứa mâu thuẫn với `--nx-*` tokens.
2. **Chạy kiểm tra trực quan bằng Chrome:** Chụp màn hình và đọc lại các ảnh ở cả 2 chế độ Desktop (`1440×900`) và Mobile (`390×844` / `360×780`).
3. **Kiểm tra Console:** Số lỗi console (`Runtime.consoleAPICalled` / `Runtime.exceptionThrown`) phải bằng **0**.
4. **Bảo toàn khả năng truy cập (A11y):** Luôn giữ nguyên hỗ trợ `@media (prefers-reduced-motion: reduce)`.

---

## 8. Quy Chuẩn Kỹ Thuật Sân Khấu 3D, Ảnh Thiết Bị & Cache-Buster (`#solutions`)

### 8.1. Hiệu Năng & Độ Mịn Sân Khấu 3D ([`assets/js/eco-orbit-3d.js`](file:///d:/Project/WebSite/assets/js/eco-orbit-3d.js) & [`index.html`](file:///d:/Project/WebSite/index.html))
1. **Render 60 FPS & WebGL nhẹ:**
   - Trong `renderFrame`, luôn cập nhật vệt tiến trình và render WebGL đồng bộ VSync (không đặt bộ hãm theo thời gian kiểu `lastIdleRenderTime >= 80`).
   - Giới hạn `getTargetPixelRatio()` trong khoảng **`1.5–2.0`**, dùng `MeshStandardMaterial` cho thân vòng chính và tái sử dụng một biến `_projVec` trong `project3D()` thay vì cấp phát `Vector3` mới mỗi frame.
   - Khử răng cưa bằng dải ribbon làm mượt biên (`createFeatheredEllipseRibbon`), nguồn sáng môi trường mềm (`drawSoftEllipticalHighlight`) và bỏ các chi tiết notch/ống siêu mảnh dễ gãy pixel.
2. **Tối ưu GPU Compositor & Tránh Layout Thrashing:**
   - Trong `applyStageParallax()`, đưa `.nx-eco-parallax-plane` về không biến đổi (`transform` rỗng) khi chuột ở trạng thái nghỉ để giữ điểm ảnh canvas sắc nét 1:1.
   - Crossfade `.nx-eco-bg-video` thuần bằng **`opacity`** (không chạy animation `filter: blur()` hay `transform: scale()` trên `<video>` đang phát).
   - Giữ `.nx-eco-orbit-node` ở `left: 0; top: 0` với `will-change: transform, opacity`, cập nhật vị trí hoàn toàn qua **`translate3d(...)` + kiểm tra thay đổi (dirty-check)**; không gắn `backdrop-filter` hay animation `box-shadow` lặp lên 8 thẻ vệ tinh đang xoay.
   - Kích hoạt lại các class animation đổi trạng thái (`.is-swapping`, `.is-updating`) qua `window.requestAnimationFrame(...)` thay vì ép reflow đồng bộ bằng `void el.offsetWidth`.

### 8.2. Tỷ Lệ Ảnh Thiết Bị (`object-fit: contain`)
- Toàn bộ ảnh phần cứng/thiết bị trong `.nx-eco-spot-media img` và `.nx-fp-media img` (dữ liệu từ [`assets/js/eco-media-config.js`](file:///d:/Project/WebSite/assets/js/eco-media-config.js)) bắt buộc đặt **`object-fit: contain; object-position: center;`** để các thiết bị dạng đứng (như IIoT Gateway, Remote I/O) hiển thị trọn vẹn theo đúng tỷ lệ gốc, tránh `object-fit: cover` gây cắt mất đầu/đáy.

### 8.3. Quy Tắc Tăng Cache-Buster (`?v=`) Khi Sửa JS/Dữ Liệu
- Bất kỳ lượt chỉnh sửa nào chạm tới [`assets/js/eco-orbit-3d.js`](file:///d:/Project/WebSite/assets/js/eco-orbit-3d.js), [`assets/js/eco-media-config.js`](file:///d:/Project/WebSite/assets/js/eco-media-config.js), [`assets/js/i18n.js`](file:///d:/Project/WebSite/assets/js/i18n.js) hoặc các script trong `assets/js/` đều phải **tăng tham số `?v=...`** ở thẻ `<script>` tương ứng trong [`index.html`](file:///d:/Project/WebSite/index.html) (và các trang HTML gọi script đó) ngay trong cùng lượt sửa, kèm kiểm tra cú pháp bằng Node `vm.Script` trước khi mở Chrome xác minh.

