# Ghi chú Kỹ thuật: Cloudflare Workers SSR, SEO Trang Sản Phẩm & CDN Cache (`dfs.vn`)

> **Ngày triển khai:** 01/01/2027  
> **Mục tiêu:** Giúp Google lập chỉ mục (index) toàn bộ thiết bị & phần mềm DFS bằng URL riêng biệt, HTML SSR có sẵn thông số, Sitemap động, Schema `Product` (JSON-LD) và vẫn tối ưu hạn mức miễn phí của Cloudflare Workers cho quy mô 1.000–2.000+ mã thiết bị.

---

## 1. Kiến trúc tổng quan

Website vận hành theo mô hình **Hybrid Static Assets + Selective Cloudflare Worker SSR**:
- **~90–95% lưu lượng tĩnh** (`/`, `BrandSystem.html`, CSS, JS, logo, ảnh, video 3D, font) **bỏ qua Worker**, phục vụ thẳng từ Cloudflare Static Assets (miễn phí, không giới hạn lượt tải).
- **Chỉ 5 pattern đường dẫn** đi qua Worker (`assets.run_worker_first` trong [wrangler.jsonc](../wrangler.jsonc)):
  - `/sitemap.xml`
  - `/api/catalog-index.json`
  - `/Products.html`
  - `/products`
  - `/products/*`
- Toàn bộ mã nguồn Worker là **pure ES Module không phụ thuộc `node_modules`**, deploy tự động qua Cloudflare Workers Git Builds khi `git push` nhánh `main`.

---

## 2. Danh sách các tệp tạo mới & chỉnh sửa

| Tệp | Vai trò |
|---|---|
| [`wrangler.jsonc`](../wrangler.jsonc) | Khai báo `main: "src/worker.js"`, binding `ASSETS`, và `run_worker_first` cho 5 pattern SSR/API/Sitemap. |
| [`.assetsignore`](../.assetsignore) | Loại thư mục `src` khỏi static assets để không lộ mã nguồn Worker ra công khai. |
| [`src/worker.js`](../src/worker.js) | Entrypoint Worker: định tuyến `/sitemap.xml`, `/api/catalog-index.json`, `/Products.html`, `/products/<slug>`, redirect `301`, trang `404`, Edge Cache (`caches.default`) và header `CDN-Cache-Control`. |
| [`src/catalog.js`](../src/catalog.js) | Nạp `partners.js` + `products.js` từ `ASSETS`, fetch live R2 `https://media.dfs.vn/catalog/index.json` và `catalog/items/<slug>.json` (Edge cache 5 phút, timeout 3.5s, fallback an toàn về static), gộp cùng quy tắc với `Products.html`. |
| [`src/templates.js`](../src/templates.js) | Sinh HTML trang chi tiết chuẩn `BrandSystem.html` (8C Teal, 8C Chevron, Zero-Thickness Optical Contour, `object-fit: contain`), JSON-LD `Product` + `BreadcrumbList`, XML sitemap và thẻ SSR cho `Products.html`. |
| [`assets/css/product-detail.css`](../assets/css/product-detail.css) | Stylesheet riêng cho trang chi tiết `/products/<slug>` và trang `404`, đảm bảo Mobile Parity & `prefers-reduced-motion`. |
| [`Products.html`](../Products.html) | Thẻ sản phẩm và SKU combo chuyển thành link `<a href="/products/<slug>">`; giữ drawer riêng cho `?localAdmin=1`; giữ thẻ SSR không giật trong khi tải `/api/catalog-index.json` (fallback về `media.dfs.vn/catalog/index.json` nếu chạy tĩnh). |
| [`index.html`](../index.html) | Cập nhật link mã thiết bị trong Case Study modal sang `/products/<slug>`; tăng cache-buster `dfs-rfq.js?v=20270101a`, `i18n.js?v=20270101b`. |
| [`assets/js/dfs-rfq.js`](../assets/js/dfs-rfq.js) | Đổi link giỏ hàng trống từ `Products.html#catalog` sang đường dẫn gốc `/Products.html#catalog` để chạy đúng từ `/products/<slug>`. |
| [`assets/js/i18n.js`](../assets/js/i18n.js) | Tôn trọng thuộc tính `data-ssr-lang` và bỏ qua `detectCountryByIP()` trên trang SSR để Googlebot (IP/múi giờ nước ngoài) không tự đổi trang tiếng Việt sang tiếng Anh. |
| [`sitemap.xml`](../sitemap.xml) | Cập nhật sẵn bản tĩnh dự phòng (16 URL hiện tại). |

---

## 3. Quy tắc định tuyến URL & Redirect 301

| Đường dẫn | Hành vi |
|---|---|
| `/products/<slug>` | Trang chi tiết sản phẩm SSR tiếng Việt (`<html lang="vi" data-ssr-lang="vi">`), canonical `https://dfs.vn/products/<slug>`. |
| `/products/<slug>?lang=en` | Trang chi tiết sản phẩm SSR tiếng Anh (`<html lang="en" data-ssr-lang="en">`), canonical `https://dfs.vn/products/<slug>?lang=en`, kèm cặp `hreflang` (`vi`, `en`, `x-default`). |
| `/products/<slug-không-tồn-tại>` | Trang `404` thương hiệu DFS có `<meta name="robots" content="noindex, follow">`. |
| `/products/<slug>/` hoặc `/products/<SKU>` | Redirect **`301`** về canonical `/products/<slug>`. |
| `/products` hoặc `/products/` | Redirect **`301`** về `/Products.html`. |
| `/Products.html?sku=<SKU>` | Redirect **`301`** về `/products/<slug>` (giữ `?lang=en` nếu có). |
| `/Products.html` | SSR sẵn 24 thẻ đầu tiên (`data-ssr-rendered="1"`) + `<noscript>` link cho các mã sau 24; không nhúng inline JSON nặng; hydrate bộ lọc từ `/api/catalog-index.json`. |
| `/Products.html?localAdmin=1` | Worker pass-through nguyên bản cho chế độ xem trước local từ **DFS Admin**. |
| `/api/catalog-index.json` | JSON danh mục phần cứng rút gọn (đã lược `specGroups`, bỏ phần mềm DFS đã có sẵn trong `products.js`), phục vụ cùng origin (0 lỗi CORS), cache 5 phút. |
| `/sitemap.xml` | XML động liệt kê `/`, `/Products.html` và mọi sản phẩm đang bật (`enabled !== false` và hãng đối tác `enabled !== false`). |
| Thêm `?refresh=1` | Bỏ qua Edge/CDN cache để xem ngay dữ liệu mới nhất sau khi Publish từ DFS Admin (`Cache-Control: no-store`, `CDN-Cache-Control: no-store`). |

---

## 4. Schema Markup (`JSON-LD`) trên mỗi trang `/products/<slug>`

- **`Product`:** gồm `name` (Brand + SKU + tên sản phẩm), `sku`, `mpn`, `brand`, `category`, `description`, `image`, `url`, `additionalProperty` (tối đa 20 thông số từ `specGroups` / `specs`), và `offers` chuẩn B2B:
  - `@type: "Offer"`, `priceCurrency: "VND"`, `availability: "https://schema.org/InStock"`, `itemCondition: "https://schema.org/NewCondition"`, `seller: Organization(DFS)`.
  - **Không điền giá giả `0đ`** (chỉ tự động gắn `price` nếu dữ liệu R2 có số `item.price > 0`).
- **`BreadcrumbList`:** 4 cấp (`Trang chủ` → `Sản phẩm` → `[Hãng]` → `[SKU]`).

---

## 5. Luồng DFS Admin & Quy mô 1.000–2.000+ thiết bị

- **Không cần sửa DFS Admin.** Luồng Publish lên R2 (`media.dfs.vn/catalog/index.json` & `catalog/items/<slug>.json`) và chế độ xem trước `?localAdmin=1` giữ nguyên 100%.
- Sau khi Publish mã mới trên DFS Admin, tối đa **5 phút** sau (hoặc ngay lập tức với `?refresh=1`), trang `/products/<slug>`, `/Products.html`, `/api/catalog-index.json` và `/sitemap.xml` tự động có mã mới mà không cần rebuild hay `git push`.
- **Lưu ý SEO quan trọng khi nhập liệu DFS Admin:**
  - **Giữ ổn định `slug` sau khi đã Publish** (vì `slug` là URL Google index).
  - Nên điền đủ `summary` (cả VI và `en.summary`), `specGroups`, `image` để `<meta description>`, bảng thông số HTML và Schema `Product` đầy đủ nhất.
  - Khi tắt `enabled: false` một hãng trong `partners.js` hoặc một sản phẩm, URL sản phẩm tự trả `404` và tự rút khỏi `sitemap.xml`.

---

## 6. Cấu hình Cloudflare Dashboard Cache Rule (ĐÃ BẬT)

Để CDN trả `HIT` trực tiếp mà **không tốn lượt gọi Worker**:
- **Đường dẫn:** Cloudflare Dashboard → domain `dfs.vn` → **Caching → Cache Rules**
- **Tên rule:** `Cache SSR Product Pages & Sitemap` (`Active`)
- **Expression:**
  ```text
  (http.host eq "dfs.vn" and http.request.method eq "GET" and not (http.request.uri.query contains "refresh=1") and not (http.request.uri.query contains "localAdmin=1") and (starts_with(http.request.uri.path, "/products/") or http.request.uri.path eq "/sitemap.xml" or http.request.uri.path eq "/api/catalog-index.json" or (http.request.uri.path eq "/Products.html" and not (http.request.uri.query contains "sku=") and not (http.request.uri.query contains "brand=") and not (http.request.uri.query contains "cat=") and not (http.request.uri.query contains "sol=") and not (http.request.uri.query contains "q="))))
  ```
- **Cache eligibility:** `Eligible for cache`
- **Edge TTL:** `Use cache-control header if present, bypass cache if not` (tự nhận `CDN-Cache-Control: public, max-age=300, stale-while-revalidate=60` từ Worker).

---

## 7. Checklist kiểm tra sau khi deploy & Google Search Console (ĐÃ THIẾT LẬP)

1. Kiểm tra live (đã xác nhận `200 OK`, 0 lỗi console/CORS):
   - `https://dfs.vn/sitemap.xml` — hiển thị đủ URL sản phẩm + `hreflang` (16 URL ban đầu).
   - `https://dfs.vn/api/catalog-index.json` — trả JSON `200 OK` (không có `specGroups`).
   - `https://dfs.vn/products/advantech-eki-2528i` — `<h1>`, 7 bảng thông số, 4 sản phẩm liên quan, và 2 khối `<script type="application/ld+json">` (`Product` + `BreadcrumbList`).
   - `https://dfs.vn/Products.html?sku=EKI-2528I` — tự redirect về `/products/advantech-eki-2528i`.
   - Test Schema bổ sung khi cần tại https://search.google.com/test/rich-results.
2. Trạng thái [Google Search Console](https://search.google.com/search-console?hl=vi) (`sc-domain:dfs.vn`):
   - Đã xác minh quyền sở hữu miền `dfs.vn` bằng bản ghi DNS **`TXT`** trên Cloudflare (`DNS only`).
   - Đã gửi **`https://dfs.vn/sitemap.xml`** trong mục **Sơ đồ trang web (Sitemaps)**.
   - Đã chạy kiểm tra & yêu cầu lập chỉ mục cho `https://dfs.vn/Products.html` (và mẫu `https://dfs.vn/products/advantech-eki-2528i`).
   - Theo dõi sau 1–3 tuần tại **Lập chỉ mục → Trang** và **Đoạn trích sản phẩm (Product snippets)**.

---

## 8. Lịch & Nguyên tắc Yêu cầu Lập chỉ mục Google theo từng Giai đoạn Phát triển

> **Nguyên tắc vàng:** **`sitemap.xml` chỉ cần gửi 1 lần duy nhất** (Google tự quay lại đọc định kỳ). Bạn **không** cần bấm `Yêu cầu lập chỉ mục` cho mọi thiết bị đăng hàng ngày.

| Giai đoạn phát triển | Hành động hằng ngày | Khi nào NÊN bấm `Yêu cầu lập chỉ mục` thủ công? | Tần suất theo dõi trên GSC |
|---|---|---|---|
| **Giai đoạn 1: Khởi tạo (10–100 mã đầu)** | Đăng thiết bị bình thường qua **DFS Admin** → Worker tự cập nhật `/sitemap.xml` & `/products/<slug>` sau tối đa 5 phút. | • Khi vừa lên sóng cấu trúc mới (đã làm).<br>• Chỉ chọn **5–10 mã chủ lực / doanh số cao** để Google index nhanh trong 1–2 ngày. | **1 lần/tuần** trong tháng đầu: xem số trang *"Đã lập chỉ mục"* có tăng dần khớp số mã đang bật không. |
| **Giai đoạn 2: Vận hành thường xuyên (100–500 mã)** | Chỉ cần đăng mã qua DFS Admin, **KHÔNG cần** mở GSC mỗi lần đăng. | • Khi vừa **sửa lớn** `name`, `summary`, `specGroups` của một mã quan trọng.<br>• Khi chạy chiến dịch/LinkedIn/email cho 1–3 mã cụ thể và muốn Google nhận tiêu đề mới sớm. | **2 tuần/lần**: kiểm tra mục *Trang (Pages)* xem có cảnh báo *404*, *bị loại trừ*, hay *Trùng lặp* không. |
| **Giai đoạn 3: Mở rộng lớn (500–2.000+ mã / thêm hãng mới)** | Đẩy lô hàng lớn qua DFS Admin lên R2. | • Khi thêm **một hãng đối tác mới** hoặc **nhóm danh mục mới**: bấm `Yêu cầu lập chỉ mục` cho **`https://dfs.vn/Products.html`** (hoặc trang lọc hãng đại diện nếu có) + 2–3 mã tiêu biểu của hãng đó để Google phát hiện nhanh cả cụm.<br>• **Không** spam gửi thủ công hàng trăm URL/ngày (Google có giới hạn quota hằng ngày). | **1 lần/tháng**: xem *Đoạn trích sản phẩm (Product snippets)* và *Lượt hiển thị / từ khóa mã SKU* trong mục **Hiệu suất (Performance)**. |
| **Giai đoạn 4: Nâng cấp web / thêm trang tĩnh / đổi Schema** | Deploy code qua GitHub → Cloudflare Workers. | • Khi thêm **trang HTML tĩnh mới** (VD: trang Blog kỹ thuật, Case Study riêng, trang Giải pháp riêng) → kiểm tra & bấm `Yêu cầu lập chỉ mục` cho URL mới.<br>• Khi thay đổi lớn **Schema `Product`**, **SEO `<title>`/`<h1>`** hoặc **giao diện `Products.html`** → yêu cầu index lại `Products.html` + 1–2 mã mẫu để xác nhận Rich Results Test. | Sau mỗi lần nâng cấp lớn (1–2 tuần kiểm tra lại 1 lần). |

### Cách kiểm tra nhanh tiến độ Google index
- Gõ trực tiếp trên Google:
  - `site:dfs.vn/products/` — xem tổng số trang chi tiết sản phẩm đã xuất hiện.
  - `site:dfs.vn/products/advantech-eki-2528i` — kiểm tra riêng 1 mã cụ thể (nếu sau **2–3 tuần** chưa có thì mới bấm `Yêu cầu lập chỉ mục` lại).
  - Hoặc tìm trực tiếp mã SKU (ví dụ: `EKI-2528I dfs.vn`) để xem tiêu đề & mô tả hiển thị.

### Những lỗi cần tránh trong quá trình phát triển
- **Không đổi `slug`** của mã đã được Google index (nếu bắt buộc đổi, cần thêm redirect `301` từ `slug` cũ sang `slug` mới trong `src/worker.js`).
- **Không** bấm `Gửi lại sitemap.xml` liên tục sau mỗi lần đăng 1 mã (không giúp nhanh hơn).
- Khi **ngưng bán / ẩn** 1 mã, chỉ cần đổi `enabled: false` (hoặc xóa khỏi R2) — Worker tự trả `404` và tự rút khỏi `sitemap.xml`, Google sẽ tự gỡ dần.
