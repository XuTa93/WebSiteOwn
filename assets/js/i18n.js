/**
 * ============================================================================
 * TỪ ĐIỂN SONG NGỮ TRUNG TÂM — DFS (Digital Factory Solutions)
 * File: assets/js/i18n.js
 * ============================================================================
 * HƯỚNG DẪN CẬP NHẬT NỘI DUNG DÀNH CHO BẠN:
 * 1. Mỗi mục nội dung đều có 2 dòng nằm ngay cạnh nhau:
 *      vi: "Nội dung Tiếng Việt",
 *      en: "English content"
 * 2. Bạn chỉ cần sửa chữ nằm bên trong dấu ngoặc kép "..." hoặc '...'.
 * 3. Lưu ý giữ nguyên các thẻ đánh dấu màu xanh nếu có (ví dụ: <span class="hl">...</span>
 *    hoặc <strong>...</strong>).
 * 4. Sau khi sửa xong, nhấn Ctrl + S để lưu file và tải lại trang web (F5) để xem ngay.
 * ============================================================================
 */

window.DFS_I18N = {
  defaultLang: "vi",

  // ==========================================================================
  // PHẦN A: TỪ ĐIỂN VĂN BẢN TRÊN TRANG (Gắn với thuộc tính data-i18n="...")
  // ==========================================================================
  dict: {

    // ------------------------------------------------------------------------
    // 0. TIÊU ĐỀ TRANG & THANH TOPBAR / HEADER MENU (Dùng chung)
    // ------------------------------------------------------------------------
    "meta.sf.title": {
      vi: "DFS | Giải pháp Nhà máy Thông minh: MES, Số hóa xưởng & Truy xuất nguồn gốc",
      en: "DFS | Smart Factory Software: MES, Shop-Floor Digitalization & Traceability"
    },
    "meta.sf.desc": {
      vi: "DFS (Digital Factory Solutions) cung cấp phần mềm điều hành sản xuất MES, số hóa biểu mẫu xưởng, giám sát OEE/IIoT và truy xuất nguồn gốc theo lô, serial chuẩn GS1.",
      en: "DFS (Digital Factory Solutions) provides MES production execution, paperless shop-floor forms, OEE/IIoT machine monitoring, and GS1 lot/serial traceability."
    },
    "topbar.tagline": {
      vi: "DFS | Phần mềm MES, Số hóa xưởng và Truy xuất nguồn gốc",
      en: "DFS | MES, Paperless Shop Floor and GS1 Traceability"
    },
    "topbar.survey_cta": {
      vi: "Đăng ký khảo sát miễn phí",
      en: "Book a Free Factory Audit"
    },
    "topbar.pr.tagline": {
      vi: "Thiết bị IIoT và Phần mềm sản xuất chuẩn mở | DFS",
      en: "Open-Standard IIoT Hardware and Plant Software | DFS"
    },
    "topbar.pr.consult": {
      vi: "Tư vấn & Báo giá dự án:",
      en: "Project Consultation & Quote:"
    },
    "topbar.pr.back_mes": {
      vi: "Trang Giải pháp MES",
      en: "MES Solutions Page"
    },

    // Menu chính trên Header & Mobile Drawer
    "nav.solutions": {
      vi: "Giải pháp",
      en: "Solutions"
    },
    "nav.products": {
      vi: "Sản phẩm",
      en: "Products"
    },
    "nav.platform": {
      vi: "Nền tảng",
      en: "Platform"
    },
    "nav.cases": {
      vi: "Dự án",
      en: "Case Studies"
    },
    "nav.roadmap": {
      vi: "Triển khai",
      en: "Deployment"
    },
    "nav.about": {
      vi: "Về chúng tôi",
      en: "About Us"
    },
    "nav.book_demo": {
      vi: "Đặt lịch demo",
      en: "Book Demo"
    },
    "nav.quote_full": {
      vi: "Liên hệ báo giá",
      en: "Request Quote"
    },
    "nav.quote_short": {
      vi: "Báo giá",
      en: "Quote"
    },

    // Mega Menu: Sản phẩm
    "mega.prod.tab_cat": {
      vi: "Danh mục sản phẩm",
      en: "Product Categories"
    },
    "mega.prod.tab_col": {
      vi: "Gói thiết bị theo khu vực",
      en: "Hardware Kits by Area"
    },
    "mega.prod.view_all": {
      vi: "Xem toàn bộ trang Sản phẩm →",
      en: "View All Products →"
    },
    "mega.prod.cat_title": {
      vi: "Danh mục sản phẩm",
      en: "Product Categories"
    },
    "mega.prod.cat_desc": {
      vi: "Phần mềm MES và thiết bị công nghiệp chuẩn mở dùng cho dây chuyền sản xuất",
      en: "MES software and open-standard industrial hardware for production lines"
    },
    "mega.prod.c1": { vi: "Bộ thu thập dữ liệu IIoT & Edge", en: "IIoT & Edge Gateways" },
    "mega.prod.c2": { vi: "Máy quét mã vạch & PDA", en: "Barcode Scanners & PDAs" },
    "mega.prod.c3": { vi: "Thị giác máy (AI Vision)", en: "Machine Vision (AI Vision)" },
    "mega.prod.c4": { vi: "Màn hình công nghiệp & Panel PC", en: "Industrial Displays & Panel PCs" },
    "mega.prod.c5": { vi: "Máy in nhãn mã vạch GS1", en: "GS1 Barcode Label Printers" },
    "mega.prod.c6": { vi: "Cân điện tử & Đo lường", en: "Industrial Scales & Weighing" },
    "mega.prod.c7": { vi: "Hệ thống hiển thị & Đèn Andon", en: "Andon Boards & Signal Towers" },
    "mega.prod.c8": { vi: "Thiết bị đọc & Thẻ RFID", en: "RFID Readers & Tags" },
    "mega.prod.c9": { vi: "Thiết bị mạng & Switch công nghiệp", en: "Industrial Switches & Networking" },
    "mega.prod.c10": { vi: "Phần mềm MES & Điều hành", en: "MES & MOM Software Suite" },
    "mega.prod.c11": { vi: "Cảm biến & Đồng hồ năng lượng", en: "Sensors & Smart Energy Meters" },
    "mega.prod.c12": { vi: "Phụ kiện & Tủ rack công nghiệp", en: "Industrial Enclosures & Mounts" },

    "mega.prod.col_title": {
      vi: "Gói thiết bị theo khu vực",
      en: "Hardware Kits by Area"
    },
    "mega.prod.col_desc": {
      vi: "Các bộ thiết bị ghép sẵn theo từng môi trường làm việc tại nhà máy",
      en: "Pre-configured hardware kits matched to specific plant environments"
    },
    "mega.prod.b1": { vi: "Trạm phòng sạch & Chống cháy nổ", en: "Cleanroom & Explosion-Proof Workstations" },
    "mega.prod.b2": { vi: "Thiết bị gắn xe nâng & Kho vận", en: "Forklift-Mounted & Warehouse Kits" },
    "mega.prod.b3": { vi: "Gói nâng cấp máy cơ đời cũ", en: "Legacy Machine IIoT Retrofit Kit" },

    "mega.prod.s1_title": { vi: "Sản phẩm mới ra mắt", en: "New Releases" },
    "mega.prod.s1_desc": { vi: "Các dòng thiết bị IIoT và bản cập nhật phần mềm mới", en: "Latest IIoT hardware models and software releases" },
    "mega.prod.s2_title": { vi: "Giải pháp theo ngành", en: "Industry Solutions" },
    "mega.prod.s2_desc": { vi: "Cấu hình triển khai cho Điện tử, Thực phẩm và Dược phẩm", en: "Reference setups for Electronics, F&B, and GMP Pharma" },
    "mega.prod.s3_title": { vi: "Công cụ chọn cấu hình", en: "System Configurator" },
    "mega.prod.s3_desc": { vi: "Tính toán số lượng Gateway, trạm HMI & ước tính ROI", en: "Estimate gateways, HMI stations & project ROI" },

    // Mega Menu: Giải pháp
    "mega.sol.tab_mod": {
      vi: "Giải pháp theo phân hệ",
      en: "Solutions by Module"
    },
    "mega.sol.tab_ind": {
      vi: "Giải pháp theo ngành",
      en: "Solutions by Industry"
    },
    "mega.sol.roadmap_link": {
      vi: "Lộ trình triển khai 5 bước →",
      en: "5-Step Deployment Roadmap →"
    },
    "mega.sol.mod_title": {
      vi: "Giải pháp theo phân hệ",
      en: "Solutions by Module"
    },
    "mega.sol.mod_desc": {
      vi: "Triển khai theo từng phân hệ, ưu tiên xử lý điểm nghẽn trước",
      en: "Deploy by module, starting with the main bottleneck on the floor"
    },
    "mega.sol.m1": { vi: "MES: Điều hành sản xuất", en: "MES: Manufacturing Execution" },
    "mega.sol.m2": { vi: "Truy xuất nguồn gốc GS1", en: "GS1 Lot & Serial Traceability" },
    "mega.sol.m3": { vi: "Giám sát máy & OEE (IIoT)", en: "Machine Monitoring & OEE (IIoT)" },
    "mega.sol.m4": { vi: "Quản lý chất lượng (QMS / SPC)", en: "Quality Management (QMS / SPC)" },
    "mega.sol.m5": { vi: "Kho thông minh & Intralogistics", en: "Smart Warehouse & Intralogistics" },
    "mega.sol.m6": { vi: "Quản lý năng lượng (EMS)", en: "Energy Management (EMS)" },
    "mega.sol.m7": { vi: "Bảo trì thiết bị (CMMS)", en: "Maintenance Management (CMMS)" },
    "mega.sol.m8": { vi: "Số hóa biểu mẫu (Paperless)", en: "Paperless Digital Workforms" },
    "mega.sol.m9": { vi: "Hồ sơ lô điện tử (eBR / eDHR)", en: "Electronic Batch Record (eBR / eDHR)" },
    "mega.sol.m10": { vi: "Kiểm kê Carbon & ESG (ISO 50001)", en: "Carbon Accounting & ESG (ISO 50001)" },
    "mega.sol.m11": { vi: "Thị giác máy (AI Vision QC)", en: "AI Vision Quality Inspection" },
    "mega.sol.m12": { vi: "Tích hợp hai chiều ERP ⇄ MES", en: "Bi-directional ERP ⇄ MES Sync" },

    "mega.sol.ind_title": {
      vi: "Giải pháp theo ngành công nghiệp",
      en: "Solutions by Industry Sector"
    },
    "mega.sol.ind_desc": {
      vi: "Áp dụng quy trình vận hành, truy xuất và hồ sơ audit theo đặc thù từng ngành",
      en: "Workflows, lot genealogy, and audit records structured for each industry"
    },
    "mega.sol.i1": { vi: "Điện tử & Lắp ráp SMT", en: "Electronics & SMT Assembly" },
    "mega.sol.i2": { vi: "Cơ khí chính xác & Ô tô", en: "Precision Machining & Automotive" },
    "mega.sol.i3": { vi: "Thực phẩm & Đồ uống (F&B)", en: "Food & Beverage (F&B)" },
    "mega.sol.i4": { vi: "Nông thủy sản xuất khẩu", en: "Seafood & Agricultural Export" },
    "mega.sol.i5": { vi: "Dược phẩm & Y tế GMP", en: "GMP Pharmaceuticals & Medical" },
    "mega.sol.i6": { vi: "Mỹ phẩm & Hóa mỹ phẩm", en: "Cosmetics & Personal Care" },
    "mega.sol.i7": { vi: "Bao bì, Nhựa & Ép phun", en: "Packaging, Plastics & Injection Molding" },
    "mega.sol.i8": { vi: "Dệt may & Da giày", en: "Textiles, Apparel & Footwear" },

    "mega.sol.s1_title": { vi: "Khảo sát nhà máy miễn phí", en: "Free Factory Walkthrough" },
    "mega.sol.s1_desc": { vi: "Đánh giá 1 ngày tại xưởng & nhận lộ trình ROI chi tiết", en: "1-day on-site assessment & detailed ROI roadmap" },
    "mega.sol.s2_title": { vi: "Kiến trúc chuẩn ISA-95", en: "ISA-95 Open Architecture" },
    "mega.sol.s2_desc": { vi: "Kết nối trực tiếp dữ liệu từ PLC, cảm biến lên phần mềm ERP", en: "Direct data integration from shop-floor PLCs and sensors to ERP" },
    "mega.sol.s3_title": { vi: "Kết quả thực tế tại VN", en: "Proven Factory Results" },
    "mega.sol.s3_desc": { vi: "Tăng 18% OEE và truy xuất lô hàng dưới 30 giây", en: "+18% OEE gain and lot traceability in under 30 seconds" },

    // ------------------------------------------------------------------------
    // 1. PHẦN MỞ ĐẦU (HERO SECTION)
    // ------------------------------------------------------------------------
    "hero.eyebrow": {
      vi: "SMART FACTORY / MES / TRACEABILITY",
      en: "SMART FACTORY / MES / TRACEABILITY"
    },
    "hero.title": {
      vi: 'Số hóa dây chuyền, <span class="hl">kiểm soát rõ từng công đoạn</span> sản xuất',
      en: 'Digitize production lines with <span class="hl">clear control at every stage</span>'
    },
    "hero.desc": {
      vi: "DFS kết nối máy móc, công nhân và dữ liệu xưởng vào chung một hệ thống MES. Quản lý theo dõi sản lượng theo ca, đo OEE thực tế và truy xuất lịch sử từng lô hàng ngay khi cần.",
      en: "DFS connects machines, operators, and shop-floor data in one MES system. Plant teams track shift output, measure real OEE, and trace any production lot in seconds."
    },
    "hero.cta_primary": {
      vi: "Khám phá giải pháp",
      en: "Explore Solutions"
    },
    "hero.cta_secondary": {
      vi: "Khảo sát nhà máy miễn phí",
      en: "Free Factory Assessment"
    },

    // ------------------------------------------------------------------------
    // 2. BA THẺ CÔNG CỤ NỔI (PROMO STRIP)
    // ------------------------------------------------------------------------
    "promo.1.tag": { vi: "Công cụ đánh giá", en: "Readiness Tool" },
    "promo.1.title": {
      vi: "Nhà máy của bạn đang ở cấp độ số hóa nào?",
      en: "What is your factory's digital maturity level?"
    },
    "promo.1.desc": {
      vi: "Trả lời 12 câu hỏi ngắn để xác định mức độ số hóa hiện tại (cấp 1–5) và hạng mục nên làm trước.",
      en: "Answer 12 short questions to assess your current maturity (Levels 1–5) and pick first-phase priorities."
    },
    "promo.1.cta": { vi: "Làm bài đánh giá →", en: "Take Assessment →" },

    "promo.2.tag": { vi: "Demo hệ thống", en: "Live Demo" },
    "promo.2.title": {
      vi: "Trải nghiệm MES với dữ liệu dây chuyền thực",
      en: "Experience MES with live production line data"
    },
    "promo.2.desc": {
      vi: "Xem trực tiếp lệnh sản xuất, chỉ số OEE, cảnh báo dừng máy và hồ sơ lô điện tử trên màn hình xưởng.",
      en: "Review work orders, live OEE, downtime alerts, and electronic batch records on a shop-floor screen."
    },
    "promo.2.cta": { vi: "Đặt lịch demo 45 phút →", en: "Schedule 45-Min Demo →" },

    "promo.3.tag": { vi: "Tài liệu kỹ thuật", en: "Technical Guide" },
    "promo.3.title": {
      vi: "Hướng dẫn truy xuất nguồn gốc cho nhà máy xuất khẩu",
      en: "Traceability Guide for Export Plants"
    },
    "promo.3.desc": {
      vi: "Tổng hợp yêu cầu thị trường EU, Mỹ, Nhật và cách áp dụng mã GS1 kết hợp MES.",
      en: "Summary of EU, US, and Japan export requirements and how to implement GS1 coding with MES."
    },
    "promo.3.cta": { vi: "Tải cẩm nang (PDF) →", en: "Download Guide (PDF) →" },

    // ------------------------------------------------------------------------
    // 3. THÁCH THỨC THƯỜNG GẶP TẠI XƯỞNG (4 PAIN POINTS)
    // ------------------------------------------------------------------------
    "pain.kicker": {
      vi: "Vấn đề tại xưởng",
      en: "Common Floor Issues"
    },
    "pain.title": {
      vi: "4 điểm nghẽn thường gặp khi quản lý sản xuất bằng giấy và Excel",
      en: "4 common bottlenecks when running a plant on paper and Excel"
    },
    "pain.desc": {
      vi: "Dữ liệu phân tán giữa các bộ phận làm chậm việc xử lý sự cố, khó đối chiếu chất lượng và tốn nhiều công chuẩn bị khi khách hàng audit.",
      en: "Scattered floor records slow down daily decisions, make quality audits harder, and raise the cost of recalls."
    },

    "pain.1.title": { vi: "Báo cáo sản xuất trễ 1–2 ngày", en: "Production reports delayed 1–2 days" },
    "pain.1.desc": {
      vi: "Ghi tay cuối ca rồi nhập lại vào Excel, dễ sai số và khó đối chiếu khi cần.",
      en: "Shift tallies written on paper and re-entered in Excel lead to input errors and delays."
    },
    "pain.1.fix": { vi: "Giải pháp: MES ghi nhận trực tiếp theo ca", en: "Fix: Direct shift capture in MES" },

    "pain.2.title": { vi: "Không biết OEE thực tế", en: "Hidden machine losses & unknown OEE" },
    "pain.2.desc": {
      vi: "Các lần dừng máy ngắn, chạy dưới tốc độ thiết kế và hàng lỗi không được ghi nhận đầy đủ.",
      en: "Short stops, slow cycle speeds, and scrap go unrecorded, hiding actual line capacity."
    },
    "pain.2.fix": { vi: "Giải pháp: Kết nối máy (IIoT) và phân tích tổn thất", en: "Fix: IIoT machine capture and loss breakdown" },

    "pain.3.title": { vi: "Truy xuất lô mất hàng giờ", en: "Hours wasted tracing a single lot" },
    "pain.3.desc": {
      vi: "Khi có khiếu nại hoặc cần thu hồi, nhân sự phải dò sổ sách nhiều bộ phận mới khoanh vùng được lô lỗi.",
      en: "During a claim or recall, staff have to check paper logs across multiple departments to find affected lots."
    },
    "pain.3.fix": { vi: "Giải pháp: Tra cứu phả hệ lô trong vài giây", en: "Fix: Lot genealogy lookup in seconds" },

    "pain.4.title": { vi: "ERP và xưởng sản xuất bị lệch dữ liệu", en: "ERP and shop floor data out of sync" },
    "pain.4.desc": {
      vi: "Kế hoạch trên ERP không khớp với tiến độ chạy máy thực tế, tồn kho bán thành phẩm (WIP) hay sai lệch.",
      en: "ERP schedules lag behind actual line progress, leaving WIP inventory counts inaccurate."
    },
    "pain.4.fix": { vi: "Giải pháp: Đồng bộ hai chiều ERP ⇄ MES ⇄ Máy", en: "Fix: Two-way sync across ERP, MES, and machines" },

    // ------------------------------------------------------------------------
    // 4. BỘ GIẢI PHÁP SMART FACTORY THEO MÔ-ĐUN (7 SOLUTION TABS)
    // ------------------------------------------------------------------------
    "sol.kicker": { vi: "Giải pháp", en: "Solutions" },
    "sol.title": {
      vi: "Bộ giải pháp Smart Factory theo mô-đun",
      en: "Modular Smart Factory Solution Suite"
    },
    "sol.tab.mes": { vi: "MES: Điều hành sản xuất", en: "MES: Production Execution" },
    "sol.tab.trace": { vi: "Truy xuất nguồn gốc", en: "GS1 Traceability" },
    "sol.tab.oee": { vi: "Giám sát máy & OEE", en: "Machine Monitoring & OEE" },
    "sol.tab.qms": { vi: "Quản lý chất lượng", en: "Quality Management (QMS)" },
    "sol.tab.wms": { vi: "Kho & Logistics (WMS)", en: "Warehouse & Logistics (WMS)" },
    "sol.tab.cmms": { vi: "Bảo trì & Số hóa biểu mẫu", en: "Maintenance & Paperless" },
    "sol.tab.ems": { vi: "Quản lý năng lượng (EMS)", en: "Energy Management (EMS)" },
    "sol.btn_explore": { vi: "Nhận tài liệu giải pháp", en: "Get Solution Brochure" },
    "sol.btn_cases": { vi: "Xem dự án thực tế", en: "View Case Studies" },
    "sol.metric_label": { vi: "Hiệu quả điển hình", en: "Typical Impact" },
    "sol.orbit.center_title": { vi: "NHÀ MÁY THÔNG MINH", en: "SMART FACTORY" },
    "sol.orbit.mes": { vi: "Điều hành SX", en: "MES Execution" },
    "sol.orbit.trace": { vi: "Truy xuất GS1", en: "GS1 Traceability" },
    "sol.orbit.oee": { vi: "Giám sát & OEE", en: "Machine & OEE" },
    "sol.orbit.qms": { vi: "Chất lượng QMS", en: "Quality QMS" },
    "sol.orbit.wms": { vi: "Kho & Logistics", en: "Smart Warehouse" },
    "sol.orbit.cmms": { vi: "Bảo trì & Biểu mẫu", en: "CMMS & Forms" },
    "sol.orbit.ems": { vi: "Năng lượng EMS", en: "Energy EMS" },
    "sol.modules_kicker": {
      vi: "Chi tiết theo mô-đun & Hiệu quả KPI",
      en: "Module Breakdown & Typical KPI Impact"
    },
    "eco.title": {
      vi: "Hệ sinh thái Nhà máy Thông minh (5 Trụ cột & 5 Nền tảng)",
      en: "Smart Factory Ecosystem (5 Pillars & 5 Foundations)"
    },
    "eco.subtitle": {
      vi: "Nhấp vào 5 trụ cột giải pháp hoặc 5 khối thiết bị nền tảng bên dưới để xem chi tiết kiến trúc",
      en: "Click any of the 5 solution pillars or 5 hardware & automation blocks below to inspect architecture"
    },
    "eco.auto_tour": { vi: "▶ Trình chiếu tự động", en: "▶ Auto Tour" },
    "eco.stop_tour": { vi: "❚❚ Dừng trình chiếu", en: "❚❚ Stop Tour" },
    "eco.tour_kicker": {
      vi: "GIÁ TRỊ DFS MANG LẠI",
      en: "DFS VALUE DELIVERED"
    },
    "eco.tour_open": {
      vi: "Xem chi tiết mô-đun →",
      en: "Inspect module →"
    },
    "eco.opacity_label": {
      vi: "Độ trong suốt",
      en: "Transparency"
    },
    "eco.hint": {
      vi: "Di chuột hoặc nhấp vào từng giải pháp để xem chi tiết",
      en: "Hover or click a subsystem to view details"
    },
    "eco.badge_detail": { vi: "Chi tiết ↗", en: "Details ↗" },
    "eco.features_label": {
      vi: "Chức năng triển khai chính",
      en: "Core Implementation Capabilities"
    },
    "eco.protocols_label": {
      vi: "Chuẩn kết nối & Tích hợp",
      en: "Connectivity & Integration Standards"
    },
    "eco.brands_label": {
      vi: "Hãng thiết bị tương thích & Tích hợp tiêu biểu",
      en: "Compatible Hardware Ecosystem"
    },
    "eco.brands_note": {
      vi: "* Tích hợp mở đa hãng theo thiết bị sẵn có tại xưởng hoặc cung cấp đồng bộ theo dự án.",
      en: "* Open multi-vendor integration with existing plant equipment or turnkey project supply."
    },
    "eco.prev": { vi: "← Trước", en: "← Prev" },
    "eco.next": { vi: "Tiếp →", en: "Next →" },
    "eco.cta_detail": {
      vi: "Xem chi tiết phân hệ ↓",
      en: "View Module Details ↓"
    },
    "eco.cta_consult": {
      vi: "Nhận tài liệu giải pháp ↗",
      en: "Get Solution Brochure ↗"
    },
    "eco.back_label": { vi: "Hệ sinh thái", en: "Ecosystem" },
    "eco.back_mobile": {
      vi: "Quay lại sơ đồ hệ sinh thái Nhà máy Thông minh",
      en: "Back to Smart Factory Ecosystem Map"
    },
    "eco.back_aria": {
      vi: "Quay lại sơ đồ hệ sinh thái Nhà máy Thông minh",
      en: "Back to Smart Factory ecosystem map"
    },
    "eco.group_pillars": {
      vi: "Tầng trên · 5 Trụ cột Giải pháp",
      en: "Upper Tier · 5 Solution Pillars"
    },
    "eco.group_infra": {
      vi: "Tầng nền · Nền tảng Thiết bị & Kết nối",
      en: "Foundation Tier · Hardware & Connectivity"
    },
    "eco.dock_title": {
      vi: "NỀN TẢNG THIẾT BỊ & KẾT NỐI",
      en: "HARDWARE & CONNECTIVITY FOUNDATION"
    },
    "eco.btn_hardware": {
      vi: "Xem thiết bị phần cứng",
      en: "View Hardware Catalog"
    },
    "eco.spec_layer_hw": {
      vi: "Lớp kiến trúc",
      en: "Architecture Layer"
    },
    "eco.spec_isa": { vi: "Tầng ISA-95", en: "ISA-95 Layer" },
    "eco.spec_pilot": { vi: "Thí điểm 1 chuyền", en: "1-Line Pilot" },
    "eco.spec_infra": { vi: "Hạ tầng triển khai", en: "Deployment" },
    "eco.btn_consult": {
      vi: "Nhận tài liệu & tư vấn",
      en: "Get Brochure & Consult"
    },
    "eco.btn_cases": {
      vi: "Xem dự án thực tế",
      en: "View Case Studies"
    },
    "eco.prev_aria": { vi: "Phân hệ trước", en: "Previous subsystem" },
    "eco.next_aria": { vi: "Phân hệ tiếp theo", en: "Next subsystem" },

    // ------------------------------------------------------------------------
    // 5. KIẾN TRÚC MỞ ISA-95 (PLATFORM SECTION)
    // ------------------------------------------------------------------------
    "plat.kicker": {
      vi: "Kiến trúc hệ thống DFS",
      en: "DFS System Architecture"
    },
    "plat.title": {
      vi: "Kiến trúc mở ISA-95 & Chuẩn tương thích",
      en: "Open ISA-95 Architecture & Interoperability"
    },
    "plat.tier4.title": { vi: "Cấp 4: ERP Quản trị", en: "Level 4: Enterprise ERP" },
    "plat.tier4.meta": { vi: "SAP / Oracle / Odoo", en: "SAP / Oracle / Odoo" },
    "plat.arrow1": { vi: "↑↓ API Đồng bộ hai chiều", en: "↑↓ Bi-directional API Sync" },
    "plat.tier3.title": { vi: "Cấp 3: DFS MES / MOM", en: "Level 3: DFS MES / MOM" },
    "plat.tier3.sub": { vi: "Trung tâm điều hành & dữ liệu nhà máy", en: "Plant-wide execution & data hub" },
    "plat.arrow2": { vi: "↑↓ Thu thập thời gian thực", en: "↑↓ Real-Time Data Acquisition" },
    "plat.tier0.title": { vi: "Cấp 0–2: Edge, PLC & Hiện trường", en: "Levels 0–2: Edge, PLC & Shop Floor" },
    "plat.tier0.meta": { vi: "Máy móc & Cảm biến", en: "Machines & Sensors" },

    "plat.spec.head": { vi: "Bảng Chuẩn Kết nối & Triển khai", en: "Connectivity & Deployment Matrix" },
    "plat.spec.r1_label": { vi: "Giao thức Máy (OT)", en: "Machine Protocols (OT)" },
    "plat.spec.r1_val": {
      vi: "OPC UA · MQTT · Modbus TCP/RTU · Siemens S7 · EtherNet/IP · MTConnect",
      en: "OPC UA · MQTT · Modbus TCP/RTU · Siemens S7 · EtherNet/IP · MTConnect"
    },
    "plat.spec.r2_label": { vi: "Phần mềm ERP (IT)", en: "ERP Systems (IT)" },
    "plat.spec.r2_val": {
      vi: "SAP · Oracle · MS Dynamics · Odoo · REST / Webhook",
      en: "SAP · Oracle · MS Dynamics · Odoo · REST / Webhook"
    },
    "plat.spec.r3_label": { vi: "Thiết bị Hiện trường", en: "Shop-Floor Hardware" },
    "plat.spec.r3_val": {
      vi: "Robot / AGV · PLC · IoT Devices · Cảm biến · AI Vision · Máy quét DPM · Máy in GS1 · UHF RFID · Cân điện tử · Tablet / Andon",
      en: "Robots / AGVs · PLCs · IIoT Gateways · Sensors · AI Vision · DPM Scanners · GS1 Printers · UHF RFID · Scales · Tablets / Andon"
    },
    "plat.spec.r4_label": { vi: "Mô hình Hạ tầng", en: "Deployment Models" },
    "plat.spec.r4_val": {
      vi: "Cài đặt On-premise tại nhà máy, Cloud hoặc Hybrid; hỗ trợ kết nối cả máy đời cũ",
      en: "On-premise server, Private Cloud, or Hybrid; compatible with legacy machines"
    },

    // ------------------------------------------------------------------------
    // 6. DỰ ÁN TIÊU BIỂU (CASE STUDIES)
    // ------------------------------------------------------------------------
    "cases.kicker": { vi: "Dự án tiêu biểu", en: "Featured Case Studies" },
    "cases.title": { vi: "Kết quả đo được tại nhà máy", en: "Measurable Shop-Floor Impact" },
    "cases.desc": {
      vi: "Mỗi dự án bắt đầu từ một dây chuyền thí điểm và mở rộng khi hiệu quả đã được chứng minh.",
      en: "Every deployment begins with a focused pilot line and scales once ROI is proven."
    },
    "cases.filter.all": { vi: "Tất cả", en: "All" },
    "cases.filter.elec": { vi: "Điện tử & Cơ khí", en: "Electronics & Automotive" },
    "cases.filter.fnb": { vi: "Thực phẩm & Đồ uống", en: "Food & Beverage" },
    "cases.filter.pharma": { vi: "Dược & Mỹ phẩm", en: "Pharma & Cosmetics" },

    "cases.1.cat": { vi: "Linh kiện cơ điện tử", en: "Automotive & Mechatronics" },
    "cases.1.title": {
      vi: "MES + OEE cho 12 chuyền lắp ráp linh kiện ô tô",
      en: "MES + OEE across 12 automotive component assembly lines"
    },
    "cases.1.desc": {
      vi: "Kết nối 85 máy qua OPC UA, thay thế báo cáo giấy bằng màn hình Andon và phân tích nguyên nhân dừng máy theo Pareto.",
      en: "Connected 85 machines via OPC UA, replaced paper logs with live Andon boards, and analyzed downtime via Pareto charts."
    },
    "cases.1.kpi1": { vi: "<b>+18%</b>OEE", en: "<b>+18%</b>OEE" },
    "cases.1.kpi2": { vi: "<b>-35%</b>Dừng máy", en: "<b>-35%</b>Downtime" },
    "cases.1.kpi3": { vi: "<b>100%</b>Paperless", en: "<b>100%</b>Paperless" },

    "cases.2.cat": { vi: "Thực phẩm xuất khẩu", en: "Food Export" },
    "cases.2.title": {
      vi: "Truy xuất nguồn gốc từ vùng nguyên liệu đến container",
      en: "Farm-to-container GS1 traceability for export food processing"
    },
    "cases.2.desc": {
      vi: "Mã hóa GS1 cho từng thùng – pallet, liên kết lô nguyên liệu, thông số chế biến và chứng từ xuất khẩu sang EU, Nhật Bản.",
      en: "GS1 coding for cartons & pallets, linking raw material lots, processing parameters, and export compliance for EU & Japan."
    },
    "cases.2.kpi1": { vi: "<b>&lt; 30s</b>Truy xuất lô", en: "<b>&lt; 30s</b>Lot Lookup" },
    "cases.2.kpi2": { vi: "<b>-70%</b>Thời gian audit", en: "<b>-70%</b>Audit Prep Time" },

    "cases.3.cat": { vi: "Dược phẩm GMP", en: "GMP Pharmaceuticals" },
    "cases.3.title": {
      vi: "Hồ sơ lô điện tử (eBR) cho nhà máy đạt chuẩn GMP",
      en: "Electronic Batch Records (eBR) for EU-GMP pharmaceutical plant"
    },
    "cases.3.desc": {
      vi: "Số hóa 140 biểu mẫu sản xuất – kiểm nghiệm, chữ ký điện tử và audit trail, rút ngắn thời gian duyệt xuất xưởng lô thuốc.",
      en: "Digitized 140 production & QC forms with 21 CFR Part 11 e-signatures and audit trails, accelerating batch release."
    },
    "cases.3.kpi1": { vi: "<b>-60%</b>Thời gian duyệt lô", en: "<b>-60%</b>Batch Release Time" },
    "cases.3.kpi2": { vi: "<b>0</b>Lỗi ghi chép", en: "<b>0</b>Recording Errors" },

    "cases.read_more": { vi: "Đọc case study", en: "Read case study" },

    // ------------------------------------------------------------------------
    // 7. LỘ TRÌNH TRIỂN KHAI 5 BƯỚC (ROADMAP)
    // ------------------------------------------------------------------------
    "road.kicker": { vi: "Phương pháp triển khai", en: "Implementation Methodology" },
    "road.title": {
      vi: "Lộ trình triển khai 5 bước: thí điểm 1 chuyền trước khi mở rộng",
      en: "5-Step Rollout: Pilot One Line Before Scaling"
    },
    "road.desc": {
      vi: "Triển khai thí điểm có KPI đo lường cụ thể trên 1 dây chuyền trước khi đầu tư mở rộng toàn nhà máy.",
      en: "Validate results against baseline KPIs on one pilot line before investing in a plant-wide rollout."
    },
    "road.1.title": { vi: "Khảo sát & đánh giá", en: "Factory Audit & Scoping" },
    "road.1.desc": {
      vi: "Đánh giá hiện trạng quy trình, thiết bị, dữ liệu; xác định bài toán ưu tiên và KPI mục tiêu.",
      en: "Assess current workflows, machines, and data; define priority bottlenecks and target KPIs."
    },
    "road.1.time": { vi: "1–2 tuần", en: "1–2 weeks" },

    "road.2.title": { vi: "Thiết kế giải pháp", en: "Solution Blueprint" },
    "road.2.desc": {
      vi: "Thiết kế quy trình số, kiến trúc kết nối máy, tích hợp ERP và phương án mã hóa.",
      en: "Design digital workflows, IIoT machine connectivity, ERP integration, and GS1 coding scheme."
    },
    "road.2.time": { vi: "2–4 tuần", en: "2–4 weeks" },

    "road.3.title": { vi: "Thí điểm 1 chuyền", en: "Pilot Line Go-Live" },
    "road.3.desc": {
      vi: "Triển khai trên dây chuyền đại diện, đào tạo người dùng, đo lường so với KPI ban đầu.",
      en: "Deploy on a representative line, train operators, and validate gains against baseline KPIs."
    },
    "road.3.time": { vi: "8–12 tuần", en: "8–12 weeks" },

    "road.4.title": { vi: "Mở rộng toàn nhà máy", en: "Plant-Wide Rollout" },
    "road.4.desc": {
      vi: "Nhân rộng theo mẫu chuẩn đã kiểm chứng sang các xưởng, chuyền và nhà máy khác.",
      en: "Replicate the proven template across remaining lines, workshops, and sister plants."
    },
    "road.4.time": { vi: "3–6 tháng", en: "3–6 months" },

    "road.5.title": { vi: "Vận hành & tối ưu", en: "Continuous Optimization" },
    "road.5.desc": {
      vi: "Hỗ trợ kỹ thuật, giám sát hệ thống, cải tiến liên tục dựa trên dữ liệu.",
      en: "24/7 technical SLA, system monitoring, and data-driven continuous improvement."
    },
    "road.5.time": { vi: "Liên tục", en: "Ongoing" },

    // ------------------------------------------------------------------------
    // 8. NĂNG LỰC & CON SỐ (NUMBERS & STANDARDS)
    // ------------------------------------------------------------------------
    "about.kicker": { vi: "Năng lực", en: "Track Record" },
    "about.title": {
      vi: "Đội ngũ triển khai am hiểu cả phần mềm IT và thiết bị xưởng OT",
      en: "Engineers Experienced in Both Plant OT and Enterprise IT"
    },
    "about.desc": {
      vi: "Kỹ sư DFS làm việc trực tiếp tại xưởng để kết nối PLC, cảm biến, thiết bị mã vạch và đồng bộ dữ liệu với ERP.",
      en: "DFS engineers work on-site to connect PLCs, sensors, and barcode hardware directly to plant MES and ERP."
    },
    "about.n1": { vi: "Nhà máy triển khai", en: "Factories Deployed" },
    "about.n2": { vi: "Máy móc được kết nối", en: "Connected Machines" },
    "about.n3": { vi: "Cải thiện OEE trung bình", en: "Average OEE Gain" },
    "about.n4": { vi: "Truy xuất một lô hàng", en: "Lot Traceability Time" },

    // ------------------------------------------------------------------------
    // 9. KHỐI KÊU GỌI HÀNH ĐỘNG (CTA BANNER)
    // ------------------------------------------------------------------------
    "cta.title": {
      vi: "Đặt lịch khảo sát hiện trạng nhà máy",
      en: "Schedule an On-Site Plant Walkthrough"
    },
    "cta.desc": {
      vi: "Đăng ký khảo sát 1 ngày miễn phí tại xưởng. Kỹ sư DFS sẽ đánh giá hiện trạng kết nối máy, quy trình và gửi đề xuất lộ trình cùng ước tính chi phí.",
      en: "Book a free 1-day walkthrough at your plant. Our engineers review your machines and workflows and send a rollout plan with budget estimates."
    },
    "cta.btn_survey": { vi: "Đăng ký khảo sát", en: "Book Free Audit" },
    "cta.btn_demo": { vi: "Đặt lịch demo", en: "Schedule Demo" },

    // ------------------------------------------------------------------------
    // 10. CHÂN TRANG (FOOTER — Dùng chung)
    // ------------------------------------------------------------------------
    "footer.col1": { vi: "Sản phẩm & Thiết bị", en: "Products & Hardware" },
    "footer.c1.l1": { vi: "Phần mềm MES / Trace / OEE", en: "MES / Traceability / OEE Suite" },
    "footer.c1.l2": { vi: "DFS Edge Gateway (IIoT)", en: "DFS Edge Gateway (IIoT)" },
    "footer.c1.l3": { vi: "Màn hình Andon & Panel PC", en: "Andon Displays & Panel PCs" },
    "footer.c1.l4": { vi: "Máy quét PDA & In nhãn GS1", en: "Rugged PDAs & GS1 Printers" },
    "footer.c1.l5": { vi: "Cảm biến & Tháp đèn Andon", en: "IIoT Sensors & Andon Towers" },

    "footer.col2": { vi: "Giải pháp & Ngành", en: "Solutions & Industries" },
    "footer.c2.l1": { vi: "Nhà máy không giấy tờ", en: "Paperless Manufacturing" },
    "footer.c2.l2": { vi: "Điện tử & Cơ khí", en: "Electronics & Machining" },
    "footer.c2.l3": { vi: "Thực phẩm & Đồ uống", en: "Food & Beverage" },
    "footer.c2.l4": { vi: "Dược phẩm GMP", en: "GMP Pharmaceuticals" },
    "footer.c2.l5": { vi: "Quản lý năng lượng (EMS)", en: "Energy Management (EMS)" },
    "footer.c2.l6": { vi: "Tích hợp xưởng ⇄ ERP", en: "Shop-Floor ⇄ ERP Integration" },

    "footer.col3": { vi: "Tài nguyên", en: "Resources" },
    "footer.c3.l1": { vi: "Case study", en: "Case Studies" },
    "footer.c3.l2": { vi: "Cẩm nang truy xuất", en: "Traceability Playbook" },
    "footer.c3.l3": { vi: "Đánh giá mức độ số hóa", en: "Digital Maturity Assessment" },
    "footer.c3.l4": { vi: "Phương pháp triển khai", en: "Deployment Methodology" },

    "footer.col4": { vi: "Công ty", en: "Company" },
    "footer.c4.l1": { vi: "Về DFS", en: "About DFS" },
    "footer.c4.l2": { vi: "Hệ thống nhận diện (Brand Guide)", en: "Brand Identity & Design System" },
    "footer.c4.l3": { vi: "Đối tác công nghệ", en: "Technology Partners" },
    "footer.c4.l4": { vi: "Tin tức", en: "News & Insights" },

    "footer.col5": { vi: "Liên hệ", en: "Contact" },
    "footer.c5.survey": { vi: "Đăng ký khảo sát", en: "Book Factory Audit" },
    "footer.copyright": {
      vi: "<strong>DFS (Digital Factory Solutions)</strong> | Phần mềm MES & Tự động hóa dữ liệu nhà máy. © 2026",
      en: "<strong>DFS (Digital Factory Solutions)</strong> | MES & Plant Data Software. © 2026"
    },
    "footer.back_top": { vi: "Lên đầu trang ↑", en: "Back to top ↑" },

    // ------------------------------------------------------------------------
    // 11. HỘP THOẠI ĐĂNG KÝ (MODAL FORM)
    // ------------------------------------------------------------------------
    "modal.default_tag": { vi: "Liên hệ", en: "Contact" },
    "modal.default_title": { vi: "Đăng ký khảo sát nhà máy", en: "Book a Factory Assessment" },
    "modal.default_body": {
      vi: "Để lại thông tin, chuyên gia sẽ liên hệ trong 24 giờ làm việc.",
      en: "Leave your details and our solution engineers will reach out within 24 business hours."
    },
    "modal.lbl_name": { vi: "Họ và tên", en: "Full Name" },
    "modal.lbl_role": { vi: "Chức vụ", en: "Job Title" },
    "modal.lbl_company": { vi: "Công ty / Nhà máy", en: "Company / Plant Name" },
    "modal.lbl_phone": { vi: "Điện thoại", en: "Phone Number" },
    "modal.lbl_email": { vi: "Email", en: "Work Email" },
    "modal.lbl_interest": { vi: "Mối quan tâm chính", en: "Primary Area of Interest" },
    "modal.opt.mes": { vi: "Hệ thống MES", en: "MES: Manufacturing Execution" },
    "modal.opt.trace": { vi: "Truy xuất nguồn gốc", en: "GS1 Lot & Serial Traceability" },
    "modal.opt.oee": { vi: "Giám sát máy & OEE", en: "Machine Monitoring & OEE" },
    "modal.opt.ems": { vi: "Quản lý năng lượng (EMS / ESG)", en: "Energy Management (EMS / ESG)" },
    "modal.opt.qms": { vi: "Quản lý chất lượng", en: "Quality Management (QMS / SPC)" },
    "modal.opt.paperless": { vi: "Số hóa biểu mẫu / Paperless", en: "Paperless Digital Forms" },
    "modal.opt.consult": { vi: "Chưa rõ, cần tư vấn tổng thể", en: "Not sure yet, need general consultation" },
    "modal.btn_cancel": { vi: "Đóng", en: "Cancel" },
    "modal.btn_submit": { vi: "Gửi yêu cầu", en: "Submit Request" },
    "toast.success": {
      vi: "Đã ghi nhận yêu cầu! Chuyên gia sẽ liên hệ trong 24 giờ làm việc.",
      en: "Request received! Our specialist will contact you within 24 business hours."
    }
  },

  // ==========================================================================
  // PHẦN B: DỮ LIỆU CHI TIẾT 7 MÔ-ĐUN GIẢI PHÁP (Khi bấm chọn từng Tab)
  // ==========================================================================
  solutionsData: {
    mes: {
      vi: {
        badge: "Manufacturing Execution System",
        title: "Điều hành sản xuất theo thời gian thực, không giấy tờ",
        desc: "Quản lý xuyên suốt lệnh sản xuất: nhận kế hoạch từ ERP, điều độ xuống từng chuyền/máy, cấp phát vật tư, ghi nhận sản lượng, phế phẩm và tổng hợp hồ sơ lô khi đóng lệnh.",
        bullets: [
          "Lập và điều độ lệnh sản xuất theo năng lực chuyền, ca, công nhân",
          "Hướng dẫn công việc điện tử (eWI) & ghi nhận sản lượng bằng máy quét, tablet",
          "Theo dõi bán thành phẩm (WIP), tiến độ đơn hàng và năng suất ca làm việc",
          "Hồ sơ lô điện tử (eBR/eDHR) tự động tổng hợp khi đóng lệnh"
        ],
        metricVal: "-90%",
        metricCap: "Thời gian lập báo cáo sản xuất cuối ca, cuối tháng",
        note: "<strong>Tích hợp:</strong> đồng bộ lệnh, BOM, routing và tồn kho hai chiều với ERP qua REST API / middleware."
      },
      en: {
        badge: "Manufacturing Execution System",
        title: "Real-time, paperless shop-floor production execution",
        desc: "Manage the full work-order flow: receive ERP schedules, dispatch to lines and machines, issue materials, record output and scrap, and compile batch records at order close.",
        bullets: [
          "Dispatch and schedule work orders by line capacity, shift, and operator skill",
          "Electronic Work Instructions (eWI) & barcode/tablet output reporting",
          "Real-time WIP tracking, order progress, and labor productivity analytics",
          "Automated Electronic Batch / Device History Records (eBR/eDHR) upon closure"
        ],
        metricVal: "-90%",
        metricCap: "Time spent compiling shift and monthly production reports",
        note: "<strong>Integration:</strong> Bi-directional sync of work orders, BOM, routings, and inventory with ERP via REST API / middleware."
      }
    },
    trace: {
      vi: {
        badge: "Traceability & Genealogy",
        title: "Truy xuất nguồn gốc theo lô và serial chuẩn GS1",
        desc: "Lưu vết phả hệ sản phẩm từ lô nguyên liệu đầu vào, lệnh sản xuất, thông số máy, kết quả QC đến đóng gói thùng/pallet và xuất kho.",
        bullets: [
          "Sinh và in mã định danh GS1: GTIN, SSCC, QR, DataMatrix, GS1-128",
          "Liên kết phả hệ cha – con: đơn vị → hộp → thùng → pallet (aggregation)",
          "Truy xuất xuôi – ngược 6 bước, khoanh vùng chính xác lô ảnh hưởng < 30 giây khi thu hồi",
          "Cổng tra cứu cho khách hàng/người tiêu dùng & xác thực hàng chính hãng qua QR"
        ],
        metricVal: "< 30s",
        metricCap: "Thời gian khoanh vùng một lô hàng thay vì nhiều giờ tra sổ sách",
        note: "<strong>Tuân thủ:</strong> định hướng theo TCVN 12850:2019, ISO 22000/HACCP, GMP và yêu cầu xuất khẩu EU/Mỹ/Nhật."
      },
      en: {
        badge: "Traceability & Genealogy",
        title: "Lot and unit serialization built on GS1 standards",
        desc: "Link supplier raw material lots, production work orders, machine logs, and QC checks through carton/pallet packing and dispatch.",
        bullets: [
          "Generate and print GS1 identifiers: GTIN, SSCC, QR, DataMatrix, GS1-128",
          "Parent–child packaging hierarchy: unit → inner box → carton → pallet",
          "Forward & backward genealogy trace to isolate affected lots in < 30 seconds",
          "Customer verification portal & anti-counterfeit QR authentication"
        ],
        metricVal: "< 30s",
        metricCap: "Time required to isolate an affected batch during recalls or audits",
        note: "<strong>Compliance:</strong> Aligned with GS1 Global, ISO 22000/HACCP, EU-GMP, FDA FSMA, and EU/US/Japan export mandates."
      }
    },
    oee: {
      vi: {
        badge: "IIoT / Machine Monitoring",
        title: "Giám sát máy và tối ưu hiệu suất thiết bị tổng thể (OEE)",
        desc: "Lấy tự động trạng thái chạy/dừng, tốc độ, sản lượng và mã lỗi từ PLC hoặc cảm biến, áp dụng được cho cả máy cơ đời cũ.",
        bullets: [
          "Dashboard OEE theo máy, chuyền, ca (Availability, Performance, Quality)",
          "Phân loại nguyên nhân dừng máy, biểu đồ Pareto 6 tổn thất lớn",
          "Màn hình Andon tại xưởng, cảnh báo qua Zalo/Email/SMS",
          "Edge gateway kết nối OPC UA, Modbus, MQTT, Siemens S7…"
        ],
        metricVal: "+15–25%",
        metricCap: "Mức cải thiện OEE điển hình sau 6 tháng vận hành",
        note: "<strong>Không cần thay máy:</strong> bổ sung cảm biến/IO module cho máy chưa có PLC."
      },
      en: {
        badge: "IIoT / Machine Monitoring",
        title: "Machine monitoring and OEE loss tracking",
        desc: "Read run/stop states, cycle speed, part counts, and alarms from PLCs or sensors, including older mechanical machines.",
        bullets: [
          "Live OEE dashboards by machine, line, and shift (Availability, Performance, Quality)",
          "Downtime reason categorization & Six Big Losses Pareto analytics",
          "Shop-floor Andon displays with instant alerts via Email/SMS/Messaging",
          "Edge Gateways supporting OPC UA, Modbus, MQTT, Siemens S7"
        ],
        metricVal: "+15–25%",
        metricCap: "Typical OEE improvement within 6 months of go-live",
        note: "<strong>Zero machine replacement:</strong> Non-intrusive sensor & I/O retrofit kits for legacy mechanical machines."
      }
    },
    qms: {
      vi: {
        badge: "Quality Management / SPC",
        title: "Kiểm soát chất lượng ngay tại công đoạn",
        desc: "Đưa kế hoạch kiểm tra lên tablet, thu thập kết quả đo trực tiếp từ thiết bị và cảnh báo sớm khi quá trình có xu hướng vượt giới hạn kiểm soát.",
        bullets: [
          "Kế hoạch kiểm tra IQC – IPQC – OQC số hóa theo sản phẩm, công đoạn",
          "Biểu đồ kiểm soát SPC, Cp/Cpk tự động",
          "Quản lý hàng không phù hợp (NCR), CAPA, 8D",
          "Khóa lô (hold) tự động khi phát hiện bất thường"
        ],
        metricVal: "-40%",
        metricCap: "Tỷ lệ phế phẩm và làm lại nhờ phát hiện sớm sai lệch",
        note: "<strong>Hỗ trợ:</strong> ISO 9001, IATF 16949, HACCP/ISO 22000, GMP."
      },
      en: {
        badge: "Quality Management / SPC",
        title: "In-line quality control & real-time Statistical Process Control",
        desc: "Deploy digital inspection plans on shop-floor tablets, capture measurements directly from digital gauges/scales, and trigger early alerts before processes drift out of spec.",
        bullets: [
          "Digital IQC – IPQC – OQC inspection checklists by item and routing step",
          "Automated SPC control charts and real-time Cp/Cpk capability indices",
          "Non-Conformance Report (NCR), CAPA, and 8D workflow management",
          "Automated lot hold / quarantine upon critical defect detection"
        ],
        metricVal: "-40%",
        metricCap: "Reduction in scrap and rework through early drift detection",
        note: "<strong>Standards:</strong> Supports ISO 9001, IATF 16949, HACCP/ISO 22000, and GMP quality systems."
      }
    },
    wms: {
      vi: {
        badge: "Warehouse & Intralogistics",
        title: "Kho nguyên liệu, bán thành phẩm và thành phẩm chính xác",
        desc: "Quản lý vị trí, lô, hạn dùng bằng mã vạch/RFID; đồng bộ cấp phát nguyên vật liệu theo lệnh sản xuất và xuất hàng theo đơn.",
        bullets: [
          "Nhập – xuất – chuyển kho bằng thiết bị cầm tay (PDA)",
          "Quản lý FIFO/FEFO, hạn sử dụng, vị trí kệ",
          "Cấp phát theo lệnh (kitting) & bổ sung nguyên liệu cho chuyền",
          "Kiểm kê nhanh, đối soát tồn kho với ERP"
        ],
        metricVal: "99,8%",
        metricCap: "Độ chính xác tồn kho khi quét mã vạch ở các bước nhập, xuất, chuyển kho",
        note: "<strong>Kết nối:</strong> máy in nhãn, PDA, RFID, cân điện tử, AGV/AMR."
      },
      en: {
        badge: "Warehouse & Intralogistics",
        title: "Precision raw material, WIP, and finished goods warehouse",
        desc: "Track bin locations, lots, and shelf-life via barcode/RFID; synchronize material kitting to production lines and outbound order fulfillment.",
        bullets: [
          "Receiving, putaway, picking, and transfers via rugged mobile PDAs",
          "Strict FIFO/FEFO enforcement, shelf-life alerts, and bin-level tracking",
          "Work-order material kitting & kanban line-side replenishment",
          "Rapid cycle counting and real-time ERP inventory reconciliation"
        ],
        metricVal: "99.8%",
        metricCap: "Inventory accuracy when barcode scanning covers receiving, picking, and transfers",
        note: "<strong>Hardware ready:</strong> Works with GS1 printers, PDAs, UHF RFID, scales, and AGV/AMRs."
      }
    },
    cmms: {
      vi: {
        badge: "Maintenance / Digital Forms",
        title: "Bảo trì chủ động và số hóa biểu mẫu xưởng",
        desc: "Lập kế hoạch bảo trì định kỳ dựa trên giờ chạy thực tế từ máy; số hóa checklist, nhật ký ca, biểu mẫu 5S/an toàn thay cho giấy tờ.",
        bullets: [
          "Lịch bảo trì phòng ngừa theo thời gian hoặc theo bộ đếm máy",
          "Yêu cầu sửa chữa từ Andon, theo dõi MTTR/MTBF",
          "Quản lý phụ tùng thay thế và chi phí bảo trì",
          "Trình thiết kế biểu mẫu điện tử kéo – thả, chữ ký số, audit trail"
        ],
        metricVal: "-30%",
        metricCap: "Thời gian dừng máy ngoài kế hoạch",
        note: "<strong>Paperless:</strong> toàn bộ biểu mẫu lưu tập trung, tra cứu nhanh khi cần audit."
      },
      en: {
        badge: "Maintenance / Digital Forms",
        title: "Condition-based maintenance & paperless shop-floor checklists",
        desc: "Schedule preventive maintenance based on actual machine runtime hours; replace paper clipboards with digital checklists, shift handovers, and 5S/safety audits.",
        bullets: [
          "Calendar-based and runtime-counter-based Preventive Maintenance (PM)",
          "Andon repair requests with live MTTR and MTBF tracking",
          "Spare parts inventory control and maintenance cost tracking",
          "Drag-and-drop digital form builder with e-signatures and audit trails"
        ],
        metricVal: "-30%",
        metricCap: "Reduction in unplanned equipment downtime",
        note: "<strong>Paperless:</strong> Centralized digital records searchable in seconds during customer or ISO audits."
      }
    },
    ems: {
      vi: {
        badge: "Energy Management / ESG",
        title: "Giám sát năng lượng thời gian thực & Tối ưu chi phí",
        desc: "Thu thập liên tục dữ liệu điện năng, khí nén, hơi, nước từ đồng hồ đo thông minh theo từng phân xưởng, chuyền và máy; liên kết mức tiêu thụ với từng lệnh sản xuất và chuẩn bị báo cáo phát thải CO₂.",
        bullets: [
          "Theo dõi phụ tải đỉnh (Peak Demand), hệ số công suất (cosφ) và cảnh báo quá tải",
          "Tính định mức tiêu hao năng lượng (kWh, m³) trên từng sản phẩm và lô sản xuất",
          "Phát hiện máy chạy không tải, rò rỉ khí nén và thiết bị tiêu thụ điện bất thường",
          "Tự động tổng hợp báo cáo kiểm kê khí nhà kính Scope 1–2 theo ISO 50001 & ESG"
        ],
        metricVal: "-12–20%",
        metricCap: "Chi phí điện năng & tổn thất chạy không tải trên mỗi đơn vị sản phẩm",
        note: "<strong>Kết nối phần cứng:</strong> tương thích đồng hồ 3 pha Modbus RTU/TCP, biến dòng CT kẹp mở, cảm biến lưu lượng và DFS PowerMeter PM-3P."
      },
      en: {
        badge: "Energy Management / ESG",
        title: "Real-time energy monitoring, cost reduction & ESG reporting",
        desc: "Continuously meter electricity, compressed air, steam, and water across workshops, lines, and machines; allocate energy usage per production lot and automate Scope 1–2 CO₂ reporting.",
        bullets: [
          "Monitor Peak Demand, power factor (cosφ), and instant overload alerts",
          "Calculate energy intensity (kWh, m³) per unit produced and per batch",
          "Detect idle-running machines, compressed-air leaks, and abnormal draws",
          "Automated Scope 1–2 greenhouse gas accounting aligned with ISO 50001 & ESG"
        ],
        metricVal: "-12–20%",
        metricCap: "Reduction in energy cost and idle-load waste per unit produced",
        note: "<strong>Hardware ready:</strong> Compatible with Modbus RTU/TCP 3-phase meters, split-core CTs, flow sensors, and DFS PowerMeter PM-3P."
      }
    }
  },

  // ==========================================================================
  // PHẦN B2: HỆ SINH THÁI NHÀ MÁY THÔNG MINH 2 TẦNG (5 TRỤ CỘT + 4 NỀN TẢNG)
  // ==========================================================================
  ecosystemData: {
    production: {
      vi: {
        shortName: "Sản xuất",
        code: "MES / SFT / OEE",
        mapTitle: "SẢN XUẤT",
        mapSub: "(MES / SFT / OEE)",
        hudTitle: "SẢN XUẤT (MES / SFT / OEE)",
        hudChannel: "MES · SFT · OEE",
        hudTelemetry: "OEE 86.4% · WO 14/16",
        title: "Quản Lý Sản Xuất & Hiệu Suất (MES / SFT / OEE)",
        summary: "Hợp nhất điều hành thực thi sản xuất (MES), theo dõi hiện trường theo công đoạn (SFT) và giám sát hiệu suất thiết bị tổng thể (OEE) theo thời gian thực giữa ERP và PLC/SCADA.",
        metricVal: "+15–25%",
        metricCap: "Cải thiện hiệu suất OEE và giảm 90% thời gian lập báo cáo cuối ca",
        tourValue: "DFS giúp chuẩn hóa điều độ lệnh sản xuất, tự động đo OEE thời gian thực và cảnh báo dừng máy tức thì — giảm 90% báo cáo giấy cuối ca.",
        specs: { isa: "Level 3 – Core", pilot: "4–6 tuần", infra: "On-premise / Private Cloud" },
        features: [
          "Điều độ lệnh sản xuất (Work Order) từ ERP xuống từng chuyền/máy và kiểm soát cấp phát đúng định mức BOM.",
          "Thu thập dữ liệu hiện trường SFT (Shop-Floor Tracking): sản lượng đạt/lỗi, WIP từng công đoạn và e-SOP tại HMI/IPC.",
          "Đo lường tự động 3 trụ cột OEE (Availability, Performance, Quality) và phân tích Pareto 6 tổn thất dừng máy.",
          "Hiển thị trực quan trên bảng điện tử Andon tại xưởng và cảnh báo dừng chuyền tức thì."
        ],
        protocols: ["ISA-95", "OPC UA / Modbus / REST API", "SAP / Oracle / Odoo Sync", "Andon / Dashboard Real-time"]
      },
      en: {
        shortName: "Production",
        code: "MES / SFT / OEE",
        mapTitle: "PRODUCTION",
        mapSub: "(MES / SFT / OEE)",
        hudTitle: "PRODUCTION (MES / SFT / OEE)",
        hudChannel: "MES · SFT · OEE",
        hudTelemetry: "OEE 86.4% · WO 14/16",
        title: "Production Execution & Performance (MES / SFT / OEE)",
        summary: "Unify Manufacturing Execution (MES), Shop-Floor Tracking (SFT), and real-time Overall Equipment Effectiveness (OEE) to bridge ERP planning with PLC/SCADA automation.",
        metricVal: "+15–25%",
        metricCap: "Typical OEE gain while cutting shift reporting time by 90%",
        tourValue: "DFS unifies work-order dispatch, real-time OEE tracking, and instant stoppage alerts — cutting end-of-shift paper reporting by 90%.",
        specs: { isa: "Level 3 – Core", pilot: "4–6 weeks", infra: "On-premise / Private Cloud" },
        features: [
          "Dispatch ERP Work Orders across lines and machines while enforcing accurate BOM material issuance.",
          "Capture paperless SFT WIP progress, OK/NG counts, and digital e-SOP work instructions on HMIs/IPCs.",
          "Automatically track OEE Availability, Performance, and Quality with Pareto downtime analytics.",
          "Live shop-floor Andon boards and instant escalation alerts when stoppages exceed thresholds."
        ],
        protocols: ["ISA-95", "OPC UA / Modbus / REST API", "SAP / Oracle / Odoo Sync", "Andon / Real-Time Dashboard"]
      }
    },
    quality_trace: {
      vi: {
        shortName: "Edge AI & Chất lượng",
        code: "EDGE AI / QMS / GS1",
        mapTitle: "EDGE AI & CHẤT LƯỢNG / TRUY VẾT",
        mapSub: "",
        hudTitle: "CHẤT LƯỢNG & TRUY VẾT (AI / GS1)",
        hudChannel: "AI VISION · GS1",
        hudTelemetry: "TRACE 12s · 99.4%",
        title: "Kiểm Soát Chất Lượng & Truy Vết Nguồn Gốc",
        summary: "Kết hợp thị giác máy Edge AI (AOI), quản lý chất lượng IQC/IPQC/OQC và phả hệ truy xuất nguồn gốc chuẩn GS1 từ nguyên liệu đầu vào đến đóng gói xuất xưởng.",
        metricVal: "< 30s",
        metricCap: "Khoanh vùng chính xác 1 lô hàng khi audit hoặc thu hồi & phát hiện lỗi ngay trên chuyền",
        tourValue: "DFS kết hợp thị giác máy Edge AI bắt lỗi ngay trên chuyền với truy xuất nguồn gốc chuẩn GS1, khoanh vùng chính xác lô lỗi chỉ trong dưới 30 giây.",
        specs: { isa: "Level 2–3 – QMS", pilot: "4–6 tuần", infra: "Edge AI + On-premise" },
        features: [
          "Edge AI Vision (AOI): kiểm tra ngoại quan, thiếu linh kiện, sai tem nhãn và giám sát an toàn lao động tức thì.",
          "Định danh duy nhất đơn vị, thùng, pallet bằng QR Code, DataMatrix, GS1-128 hoặc thẻ RFID.",
          "Số hóa IQC/IPQC/OQC với biểu đồ SPC (Cp/Cpk), quy trình NCR/CAPA và khóa lô tự động khi bất thường.",
          "Truy xuất ngược/xuôi phả hệ lô (Product Genealogy) đáp ứng xuất khẩu EU, Mỹ, Nhật và GMP/HACCP."
        ],
        protocols: ["GS1 / QR / DataMatrix", "Edge AI Vision (AOI)", "SPC / NCR / CAPA", "Kết nối MES / ERP"]
      },
      en: {
        shortName: "Edge AI & Quality",
        code: "EDGE AI / QMS / GS1",
        mapTitle: "EDGE AI & QUALITY / TRACEABILITY",
        mapSub: "",
        hudTitle: "QUALITY & TRACEABILITY (AI / GS1)",
        hudChannel: "AI VISION · GS1",
        hudTelemetry: "TRACE 12s · 99.4%",
        title: "Quality Management & End-to-End Traceability",
        summary: "Combine Edge AI machine vision (AOI), in-line IQC/IPQC/OQC quality checks, and GS1 product genealogy from raw material lots through packaging and dispatch.",
        metricVal: "< 30s",
        metricCap: "Isolate an affected batch during audits or recalls with automated in-line defect detection",
        tourValue: "DFS pairs inline Edge AI visual inspection with GS1 genealogy, isolating defective lots in under 30 seconds for audits and recalls.",
        specs: { isa: "Level 2–3 – QMS", pilot: "4–6 weeks", infra: "Edge AI + On-premise" },
        features: [
          "Edge AI Vision (AOI): inspect surface defects, missing parts, label accuracy, and shop-floor PPE compliance.",
          "Unique serialization per unit, carton, and pallet via QR Code, DataMatrix, GS1-128, or RFID tags.",
          "Digital IQC/IPQC/OQC with automated SPC charts (Cp/Cpk), NCR/CAPA workflows, and automatic lot hold.",
          "Full forward/backward lot genealogy aligned with EU/US/Japan export mandates and GMP/HACCP."
        ],
        protocols: ["GS1 / QR / DataMatrix", "Edge AI Vision (AOI)", "SPC / NCR / CAPA", "MES / ERP Sync"]
      }
    },
    ems: {
      vi: {
        shortName: "Năng lượng",
        code: "EMS",
        mapTitle: "QUẢN LÝ NĂNG LƯỢNG",
        mapSub: "(EMS)",
        hudTitle: "QUẢN LÝ NĂNG LƯỢNG (EMS)",
        hudChannel: "EMS · ISO 50001",
        hudTelemetry: "412 kW · COSφ 0.96",
        title: "Quản Lý Năng Lượng (EMS)",
        summary: "Giám sát tập trung và phân tích tiêu thụ năng lượng (điện lưới, điện mặt trời áp mái, máy phát điện, nước, khí nén, hơi) theo thời gian thực để tối ưu chi phí vận hành và báo cáo ESG.",
        metricVal: "-12–20%",
        metricCap: "Chi phí điện năng & tổn thất chạy không tải trên mỗi đơn vị sản phẩm",
        tourValue: "DFS đo lường điện – khí – nước theo từng chuyền & đơn vị sản phẩm, phát hiện máy chạy không tải giúp cắt 12–20% chi phí và tự động hóa báo cáo ESG.",
        specs: { isa: "Level 2–3 – IIoT", pilot: "3–4 tuần", infra: "On-premise / Hybrid Cloud" },
        features: [
          "Thu thập dữ liệu liên tục từ đồng hồ điện đa năng, inverter solar, tủ phân phối, máy phát và cảm biến lưu lượng.",
          "Tính toán định mức tiêu hao năng lượng trên từng dây chuyền, ca sản xuất hoặc đơn vị sản phẩm.",
          "Cảnh báo sớm công suất đỉnh (Peak Demand), hệ số công suất thấp (Cos φ) và rò rỉ bất thường.",
          "Tự động xuất báo cáo chi phí năng lượng và quy đổi phát thải CO₂ phục vụ kiểm kê khí nhà kính."
        ],
        protocols: ["Modbus RTU / TCP", "MQTT / OPC UA", "Solar Inverter & Genset", "ISO 50001 / ESG"]
      },
      en: {
        shortName: "Energy",
        code: "EMS",
        mapTitle: "ENERGY MANAGEMENT",
        mapSub: "(EMS)",
        hudTitle: "ENERGY MANAGEMENT (EMS)",
        hudChannel: "EMS · ISO 50001",
        hudTelemetry: "412 kW · PF 0.96",
        title: "Energy Management System (EMS)",
        summary: "Centralized real-time monitoring and analytics for electricity, rooftop solar, generators, water, compressed air, and steam to reduce operating costs and streamline ESG reporting.",
        metricVal: "-12–20%",
        metricCap: "Reduction in energy cost and idle-load waste per unit produced",
        tourValue: "DFS meters electricity, air, and water per line and unit produced, curbing idle-load waste by 12–20% while automating ESG CO₂ reports.",
        specs: { isa: "Level 2–3 – IIoT", pilot: "3–4 weeks", infra: "On-premise / Hybrid Cloud" },
        features: [
          "Continuous acquisition from multifunction power meters, solar inverters, switchgear, gensets, and flow sensors.",
          "Compute specific energy intensity per production line, shift, or unit produced.",
          "Early alerts for Peak Demand spikes, low power factor (cosφ), and abnormal compressed-air/water leaks.",
          "Automated energy cost allocation and CO₂ emissions conversion for GHG accounting."
        ],
        protocols: ["Modbus RTU / TCP", "MQTT / OPC UA", "Solar Inverter & Genset", "ISO 50001 / ESG"]
      }
    },
    cmms: {
      vi: {
        shortName: "Bảo trì & Thiết bị",
        code: "CMMS / PdM",
        mapTitle: "BẢO TRÌ & THIẾT BỊ",
        mapSub: "(CMMS / PdM)",
        hudTitle: "BẢO TRÌ & THIẾT BỊ (CMMS / PDM)",
        hudChannel: "CMMS · PM/PdM",
        hudTelemetry: "MTBF 420h · OK",
        title: "Bảo Trì, Bảo Dưỡng & Dự Đoán Hỏng Hóc (CMMS / PdM)",
        summary: "Chuẩn hóa quản lý lý lịch tài sản, lịch bảo trì phòng ngừa (PM) theo giờ chạy máy và tích hợp phân tích dự đoán hỏng hóc (PdM) từ Edge AI để giảm dừng máy đột xuất.",
        metricVal: "-30%",
        metricCap: "Giảm thời gian dừng máy đột xuất ngoài kế hoạch",
        tourValue: "DFS chuyển từ sửa chữa bị động sang bảo trì phòng ngừa & dự đoán PdM theo giờ chạy máy thực tế, giảm 30% dừng máy đột xuất ngoài kế hoạch.",
        specs: { isa: "Level 3 – MOM", pilot: "4–6 tuần", infra: "Web / Mobile On-premise" },
        features: [
          "Quản lý lý lịch thiết bị tập trung, tài liệu kỹ thuật, lịch sử sự cố và chi phí sửa chữa.",
          "Tự động lập kế hoạch bảo trì phòng ngừa (PM) theo lịch hoặc số giờ chạy thực tế từ PLC/SCADA.",
          "Bảo trì dự đoán (PdM): nhận diện sớm rung động, nhiệt độ, dòng điện bất thường từ Edge AI để tạo phiếu sửa trước khi hỏng.",
          "Quản lý phiếu công việc (Work Order) trên di động, tồn kho vật tư dự phòng và chỉ số MTBF/MTTR."
        ],
        protocols: ["Mobile App / QR Tài sản", "Tích hợp PLC / SCADA", "Cảm biến Rung & Nhiệt (IIoT)", "Edge AI Predictive Maint."]
      },
      en: {
        shortName: "Maintenance",
        code: "CMMS / PdM",
        mapTitle: "MAINTENANCE & ASSETS",
        mapSub: "(CMMS / PdM)",
        hudTitle: "MAINTENANCE & ASSETS (CMMS / PDM)",
        hudChannel: "CMMS · PM/PdM",
        hudTelemetry: "MTBF 420h · OK",
        title: "Asset Maintenance & Predictive Reliability (CMMS / PdM)",
        summary: "Standardize equipment asset registries and runtime-based Preventive Maintenance (PM) alongside Edge AI Predictive Maintenance (PdM) to eliminate unplanned breakdowns.",
        metricVal: "-30%",
        metricCap: "Reduction in unplanned machine downtime",
        tourValue: "DFS shifts plants from reactive repairs to runtime-based PM and predictive PdM alerts, cutting unplanned downtime by 30%.",
        specs: { isa: "Level 3 – MOM", pilot: "4–6 weeks", infra: "Web / Mobile On-premise" },
        features: [
          "Centralized equipment dossier, manuals, breakdown logs, and repair cost history.",
          "Automated Preventive Maintenance (PM) scheduling by calendar or live PLC/SCADA runtime hours.",
          "Predictive Maintenance (PdM): detect early vibration, temperature, and current anomalies before failure.",
          "Mobile Work Order dispatch, spare parts inventory control, and live MTBF / MTTR analytics."
        ],
        protocols: ["Mobile App / Asset QR", "PLC / SCADA Integration", "Vibration & Temp IIoT", "Edge AI Predictive Maint."]
      }
    },
    wms_asrs: {
      vi: {
        shortName: "Kho thông minh",
        code: "WMS & ASRS",
        mapTitle: "KHO THÔNG MINH",
        mapSub: "(WMS & ASRS)",
        hudTitle: "KHO THÔNG MINH (WMS & ASRS)",
        hudChannel: "WMS ↔ ASRS",
        hudTelemetry: "BIN 99.8% · FIFO",
        title: "Kho Thông Minh (WMS & ASRS)",
        summary: "Kết hợp phần mềm quản trị nghiệp vụ kho (WMS) với hệ thống lưu trữ & lấy hàng tự động (ASRS/WCS), tối đa hóa sức chứa theo chiều cao và nâng độ chính xác xuất nhập.",
        metricVal: "99,8%",
        metricCap: "Độ chính xác tồn kho khi quét mã vạch & điều phối tự động",
        tourValue: "DFS đồng bộ bộ não WMS với hệ thống kho tự động ASRS & kiểm soát FIFO/FEFO theo lô, đạt độ chính xác tồn kho 99,8% và cấp liệu kịp thời cho chuyền.",
        specs: { isa: "Level 2–3 – WCS", pilot: "6–10 tuần", infra: "On-premise (WMS ↔ PLC)" },
        features: [
          "WMS đóng vai trò bộ não: quản lý sơ đồ vị trí, quy tắc FIFO/FEFO, số lô, hạn sử dụng và trạng thái QC.",
          "ASRS & WCS đóng vai trò thực thi: điều phối cần trục (Stacker Crane), Shuttle, băng tải và AGV/AMR tự động.",
          "Quản lý đồng nhất cả khu vực kho tự động lẫn khu tiếp nhận, tập kết (Staging) và khu xe nâng thường.",
          "Đồng bộ lệnh cấp vật tư cho sản xuất (MES) và đơn xuất hàng (ERP) theo thời gian thực."
        ],
        protocols: ["WMS ↔ WCS ↔ PLC", "Stacker Crane / Shuttle / AMR", "Barcode / RFID Gate", "FIFO / FEFO / Lot Control"]
      },
      en: {
        shortName: "Smart Warehouse",
        code: "WMS & ASRS",
        mapTitle: "SMART WAREHOUSE",
        mapSub: "(WMS & ASRS)",
        hudTitle: "SMART WAREHOUSE (WMS & ASRS)",
        hudChannel: "WMS ↔ ASRS",
        hudTelemetry: "BIN 99.8% · FIFO",
        title: "Smart Warehouse (WMS & ASRS)",
        summary: "Combine Warehouse Management Software (WMS) with Automated Storage & Retrieval Systems (ASRS/WCS) to maximize vertical density and inbound/outbound accuracy.",
        metricVal: "99.8%",
        metricCap: "Inventory accuracy across barcode scanning & automated ASRS",
        tourValue: "DFS connects WMS intelligence with automated ASRS handling and strict FIFO/FEFO lot rules for 99.8% stock accuracy and JIT line feeding.",
        specs: { isa: "Level 2–3 – WCS", pilot: "6–10 weeks", infra: "On-premise (WMS ↔ PLC)" },
        features: [
          "WMS orchestrates bin mapping, FIFO/FEFO rules, lot tracking, expiry control, and QC release status.",
          "ASRS & WCS control execution across stacker cranes, shuttles, conveyors, and AGVs/AMRs.",
          "Unified inventory control spanning automated high-bay racks, staging lanes, and conventional forklift zones.",
          "Real-time sync with MES line-side feeding orders and ERP outbound shipments."
        ],
        protocols: ["WMS ↔ WCS ↔ PLC", "Stacker Crane / Shuttle / AMR", "Barcode / RFID Gate", "FIFO / FEFO / Lot Control"]
      }
    },
    hw_plc: {
      vi: {
        shortName: "PLC / Cảm biến / Đồng hồ",
        code: "OT / SENSORS",
        mapTitle: "PLC / CẢM BIẾN / ĐỒNG HỒ",
        mapSub: "",
        hudTitle: "PLC / CẢM BIẾN / ĐỒNG HỒ",
        hudChannel: "LEVEL 0–1 · OT",
        hudTelemetry: "PLC RUN · 10ms",
        title: "Tầng Thiết Bị Hiện Trường: PLC, Cảm Biến & Đồng Hồ Đo",
        summary: "Thu thập tín hiệu gốc chính xác và tin cậy trực tiếp từ máy móc, dây chuyền và tủ điện: kết nối PLC sẵn có hoặc bổ sung cảm biến, bộ đếm và đồng hồ đo năng lượng cho cả máy cơ đời cũ.",
        metricVal: "100%",
        metricCap: "Tự động hóa lấy tín hiệu chạy/dừng, sản lượng và điện năng không cần nhập tay",
        tourValue: "DFS kết nối trực tiếp đa hãng PLC sẵn có và gắn bổ sung cảm biến/đồng hồ cho cả máy cơ đời cũ — tự động lấy dữ liệu gốc không cần nhập tay.",
        specs: { isa: "Level 0–1 – OT", pilot: "1–2 tuần", infra: "PLC / I/O / Power Meter" },
        features: [
          "Kết nối trực tiếp đa dạng bộ điều khiển PLC công nghiệp (Rockwell Automation, ABB, Schneider Electric, Siemens, Mitsubishi, Omron, Delta...).",
          "Lắp đặt bổ sung cảm biến quang, tiệm cận, rung động, nhiệt độ và áp suất cho máy cơ chưa có PLC.",
          "Tích hợp đồng hồ điện đa năng 3 pha, biến dòng CT kẹp mở và cảm biến lưu lượng nước, khí nén, hơi.",
          "Chuẩn hóa tín hiệu DI/DO/AI/Counter với tủ điều khiển chuẩn công nghiệp chống nhiễu và IP65–IP67."
        ],
        protocols: ["Siemens / Mitsubishi / Omron", "Digital & Analog I/O", "Modbus RTU / TCP", "Power Meter 3-Phase"],
        brands: ["Rockwell Automation", "ABB", "Schneider Electric", "Siemens", "Mitsubishi", "Omron", "Delta"]
      },
      en: {
        shortName: "PLC / Sensors / Meters",
        code: "OT / SENSORS",
        mapTitle: "PLC / SENSORS / METERS",
        mapSub: "",
        hudTitle: "PLC / SENSORS / METERS",
        hudChannel: "LEVEL 0–1 · OT",
        hudTelemetry: "PLC RUN · 10ms",
        title: "Field Equipment Layer: PLCs, Sensors & Smart Meters",
        summary: "Capture accurate raw machine signals directly from lines and electrical panels: connect existing PLCs or retrofit sensors, counters, and energy meters onto legacy mechanical machines.",
        metricVal: "100%",
        metricCap: "Automated run/stop, output count, and utility telemetry without manual logging",
        tourValue: "DFS interfaces natively with multi-vendor PLCs and retrofits sensors/meters onto legacy machines — eliminating manual production logging.",
        specs: { isa: "Level 0–1 – OT", pilot: "1–2 weeks", infra: "PLC / I/O / Power Meter" },
        features: [
          "Native connectivity across industrial PLCs (Rockwell Automation, ABB, Schneider Electric, Siemens, Mitsubishi, Omron, Delta).",
          "Retrofit optical, proximity, vibration, temperature, and pressure sensors for legacy non-PLC machinery.",
          "Integrate 3-phase power meters, split-core CTs, and flow sensors for water, air, and steam.",
          "Noise-immune industrial Digital/Analog I/O panels rated up to IP65–IP67."
        ],
        protocols: ["Siemens / Mitsubishi / Omron", "Digital & Analog I/O", "Modbus RTU / TCP", "Power Meter 3-Phase"],
        brands: ["Rockwell Automation", "ABB", "Schneider Electric", "Siemens", "Mitsubishi", "Omron", "Delta"]
      }
    },
    hw_edge: {
      vi: {
        shortName: "Edge Gateway & IIoT",
        code: "EDGE / IIOT",
        mapTitle: "EDGE GATEWAY & IIoT",
        mapSub: "",
        hudTitle: "EDGE GATEWAY & IIOT",
        hudChannel: "LEVEL 2 · IIOT",
        hudTelemetry: "MQTT · 0% LOSS",
        title: "Edge Gateway & Hạ Tầng Thu Thập Dữ Liệu IIoT",
        summary: "Cầu nối chuyển đổi đa giao thức công nghiệp từ hiện trường lên tầng phần mềm MES/EMS/CMMS, đảm bảo truyền dữ liệu ổn định, mã hóa an toàn và lưu đệm cục bộ (Store & Forward) khi mất mạng.",
        metricVal: "99,9%",
        metricCap: "Độ tin cậy truyền dữ liệu nhờ cơ chế lưu đệm cục bộ Store & Forward",
        tourValue: "DFS cung cấp cầu nối chuyển đổi đa giao thức công nghiệp có lưu đệm cục bộ Store & Forward, đảm bảo truyền dữ liệu an toàn, không thất thoát khi mất mạng.",
        specs: { isa: "Level 2 – Edge", pilot: "1–3 tuần", infra: "DIN-Rail IIoT Gateway" },
        features: [
          "Chuyển đổi đa giao thức công nghiệp (OPC UA, Modbus RTU/TCP, Siemens S7, MC Protocol, FINS) sang MQTT/REST API.",
          "Lưu đệm dữ liệu cục bộ (Store & Forward) trên bộ nhớ công nghiệp, tự động đồng bộ lại khi mạng khôi phục.",
          "Quản trị cấu hình từ xa OTA, giám sát sức khỏe kết nối từng node và cảnh báo đứt tín hiệu máy.",
          "Phân tách an toàn mạng điều khiển OT tại xưởng với mạng IT doanh nghiệp."
        ],
        protocols: ["OPC UA / MQTT / REST", "RS485 / Ethernet / 4G", "Store & Forward", "OT/IT Security"],
        brands: ["Advantech", "Schneider Electric", "Siemens", "ABB", "Delta"]
      },
      en: {
        shortName: "Edge Gateway & IIoT",
        code: "EDGE / IIOT",
        mapTitle: "EDGE GATEWAY & IIoT",
        mapSub: "",
        hudTitle: "EDGE GATEWAY & IIOT",
        hudChannel: "LEVEL 2 · IIOT",
        hudTelemetry: "MQTT · 0% LOSS",
        title: "Edge Gateways & IIoT Telemetry Infrastructure",
        summary: "Protocol-agnostic industrial bridge between shop-floor equipment and MES/EMS/CMMS software, featuring encrypted transport and local Store & Forward buffering during outages.",
        metricVal: "99.9%",
        metricCap: "Data delivery reliability backed by local Store & Forward buffering",
        tourValue: "DFS delivers protocol-agnostic IIoT gateways with local Store & Forward buffering so shop-floor data stays secure and lossless during outages.",
        specs: { isa: "Level 2 – Edge", pilot: "1–3 weeks", infra: "DIN-Rail IIoT Gateway" },
        features: [
          "Convert OPC UA, Modbus RTU/TCP, Siemens S7, MC Protocol, and FINS cleanly into MQTT/REST APIs.",
          "Local Store & Forward buffering in industrial flash memory with zero data loss across network drops.",
          "Remote OTA firmware updates, node health heartbeats, and instant machine disconnect alerts.",
          "Strict OT/IT network segmentation protecting factory-floor control networks."
        ],
        protocols: ["OPC UA / MQTT / REST", "RS485 / Ethernet / 4G", "Store & Forward", "OT/IT Security"],
        brands: ["Advantech", "Schneider Electric", "Siemens", "ABB", "Delta"]
      }
    },
    hw_edge_ai: {
      vi: {
        shortName: "Thiết bị Edge AI",
        code: "EDGE AI HW",
        mapTitle: "THIẾT BỊ EDGE AI",
        mapSub: "(IPC / GPU / CAMERA)",
        hudTitle: "THIẾT BỊ EDGE AI (IPC / GPU / CAMERA)",
        hudChannel: "EDGE AI · GPU",
        hudTelemetry: "INF < 50ms · LOCAL",
        title: "Thiết Bị Edge AI: Máy Tính Công Nghiệp IPC/GPU & Camera Vision",
        summary: "Phần cứng suy luận AI chuyên dụng lắp đặt trực tiếp tại dây chuyền sản xuất (Edge IPC/GPU không quạt, camera công nghiệp tốc độ cao), xử lý hình ảnh và chuỗi thời gian với độ trễ cực thấp.",
        metricVal: "< 50ms",
        metricCap: "Độ trễ suy luận AI ngay tại biên, đảm bảo dữ liệu nhà máy không rời xưởng",
        tourValue: "DFS triển khai máy tính công nghiệp IPC/GPU không quạt và camera tốc độ cao xử lý AI ngay tại chuyền (< 50ms), giữ toàn bộ dữ liệu nhà máy tại chỗ.",
        specs: { isa: "Level 2 – Edge AI", pilot: "2–4 tuần", infra: "Edge IPC / GPU / Vision Cam" },
        features: [
          "Máy tính công nghiệp IPC/GPU thiết kế không quạt (Fanless), chống bụi và vận hành bền bỉ 24/7 ở nhiệt độ xưởng.",
          "Camera công nghiệp GigE/USB3/RTSP kết hợp ống kính và đèn chuyên dụng cho kiểm tra ngoại quan AOI & đọc mã.",
          "Chạy đồng thời mô hình thị giác máy và phân tích bất thường rung/nhiệt đa biến không phụ thuộc Internet.",
          "Xuất tín hiệu kích loại trực tiếp xuống PLC/xy-lanh khi phát hiện sản phẩm lỗi trên băng chuyền."
        ],
        protocols: ["Industrial Edge IPC / GPU", "GigE / RTSP / ONVIF", "TensorRT / ONNX Runtime", "PLC Reject Trigger I/O"],
        brands: ["Advantech", "Cognex"]
      },
      en: {
        shortName: "Edge AI Hardware",
        code: "EDGE AI HW",
        mapTitle: "EDGE AI HARDWARE",
        mapSub: "(IPC / GPU / CAMERA)",
        hudTitle: "EDGE AI HARDWARE (IPC / GPU / CAM)",
        hudChannel: "EDGE AI · GPU",
        hudTelemetry: "INF < 50ms · LOCAL",
        title: "Edge AI Hardware: Industrial IPC/GPU & Machine Vision Cameras",
        summary: "Dedicated shop-floor AI inference hardware combining fanless industrial IPC/GPU boxes and high-speed vision cameras for ultra-low-latency inspection right on the line.",
        metricVal: "< 50ms",
        metricCap: "On-line edge inference latency keeping all sensitive plant data on-premise",
        tourValue: "DFS deploys fanless Edge IPC/GPU hardware and high-speed vision cameras for <50ms inline AI inference while keeping all data on-premise.",
        specs: { isa: "Level 2 – Edge AI", pilot: "2–4 weeks", infra: "Edge IPC / GPU / Vision Cam" },
        features: [
          "Rugged fanless industrial Edge IPC/GPU hardware engineered for 24/7 heat and dust conditions.",
          "High-speed GigE/USB3/RTSP vision cameras with tailored optics and industrial lighting for AOI & OCR.",
          "Run computer vision and multivariate vibration/thermal anomaly models offline without Internet.",
          "Direct PLC/IO reject triggers to divert defective units cleanly off high-speed conveyors."
        ],
        protocols: ["Industrial Edge IPC / GPU", "GigE / RTSP / ONVIF", "TensorRT / ONNX Runtime", "PLC Reject Trigger I/O"],
        brands: ["Advantech", "Cognex"]
      }
    },
    hw_aidc: {
      vi: {
        shortName: "Thiết bị AIDC",
        code: "AIDC DEVICES",
        mapTitle: "THIẾT BỊ AIDC",
        mapSub: "(IN TEM, QUÉT MÃ, RFID, PDA)",
        hudTitle: "THIẾT BỊ AIDC (IN TEM, QUÉT MÃ, RFID, PDA)",
        hudChannel: "AIDC · GS1/RFID",
        hudTelemetry: "SCAN 99.9% · SYNC",
        title: "Thiết Bị Định Danh Tự Động AIDC: In Tem, Quét Mã, RFID & PDA",
        summary: "Đồng bộ trọn bộ phần cứng thu thập dữ liệu định danh tại chuyền và kho vận: máy in tem nhãn công nghiệp, đầu đọc mã vạch cố định/cầm tay, cổng RFID và thiết bị PDA kiểm kho.",
        metricVal: "5×",
        metricCap: "Tốc độ ghi nhận nhập – xuất kho và định danh công đoạn so với ghi chép tay",
        tourValue: "DFS đồng bộ trọn bộ máy in tem, đầu đọc mã vạch, cổng RFID và PDA công nghiệp — tăng gấp 5 lần tốc độ định danh công đoạn và nhập xuất kho.",
        specs: { isa: "Level 1–2 – AIDC", pilot: "1–2 tuần", infra: "Printer / Scanner / RFID / PDA" },
        features: [
          "Máy in nhãn mã vạch công nghiệp & cụm dán nhãn tự động chuẩn GS1-128, QR Code, DataMatrix sắc nét.",
          "Máy quét 1D/2D cầm tay không dây và đầu đọc cố định tốc độ cao lắp trên băng tải đóng gói.",
          "Cổng đọc thẻ RFID UHF/HF kiểm đếm tự động hàng loạt pallet/thùng khi đi qua cửa kho.",
          "Thiết bị kiểm kho PDA công nghiệp chuẩn IP65 kết nối Wi-Fi/4G đồng bộ tức thời với MES & WMS."
        ],
        protocols: ["GS1 Barcode / QR / DPM", "RFID UHF / HF Gate", "Industrial Label Printer", "Rugged Android PDA"],
        brands: ["TSC", "Zebra", "Honeywell", "Cognex"]
      },
      en: {
        shortName: "AIDC Devices",
        code: "AIDC DEVICES",
        mapTitle: "AIDC DEVICES",
        mapSub: "(PRINTER, SCANNER, RFID, PDA)",
        hudTitle: "AIDC DEVICES (PRINTER, SCANNER, RFID, PDA)",
        hudChannel: "AIDC · GS1/RFID",
        hudTelemetry: "SCAN 99.9% · SYNC",
        title: "AIDC Auto-ID Hardware: Label Printers, Scanners, RFID & PDAs",
        summary: "Unified identification hardware for shop floors and warehouses: industrial thermal label printers, fixed/handheld barcode readers, RFID portals, and rugged warehouse PDAs.",
        metricVal: "5×",
        metricCap: "Faster inbound/outbound stock capture and WIP serialization vs manual logs",
        tourValue: "DFS unifies industrial printers, scanners, RFID gates, and rugged PDAs — accelerating WIP serialization and warehouse transactions 5×.",
        specs: { isa: "Level 1–2 – AIDC", pilot: "1–2 weeks", infra: "Printer / Scanner / RFID / PDA" },
        features: [
          "Industrial label printers and automated print-and-apply applicators for GS1-128, QR, and DataMatrix.",
          "Rugged wireless 1D/2D handheld scanners and high-speed fixed conveyor barcode readers.",
          "RFID UHF/HF dock gates for hands-free bulk pallet scanning during inbound and outbound dispatch.",
          "IP65 industrial Android PDAs syncing real-time bin transfers directly with MES & WMS."
        ],
        protocols: ["GS1 Barcode / QR / DPM", "RFID UHF / HF Gate", "Industrial Label Printer", "Rugged Android PDA"],
        brands: ["TSC", "Zebra", "Honeywell", "Cognex"]
      }
    },
    hw_robot: {
      vi: {
        shortName: "ROBOT / COBOT / AMR",
        code: "ROBOT / COBOT / AMR",
        mapTitle: "ROBOT / COBOT / AMR",
        mapSub: "",
        hudTitle: "ROBOT / COBOT / AMR",
        hudChannel: "LEVEL 1–2 · ROBOTICS",
        hudTelemetry: "COBOT · AMR SYNC",
        title: "Tự Động Hóa Robot: Cobot, Delta Robot & Xe Tự Hành AMR",
        summary: "Tích hợp robot cộng tác có thị giác AI (Techman Cobot), robot công nghiệp tốc độ cao (Delta Robot) và xe tự hành AMR vận chuyển vật tư nội bộ, kết nối liền mạch với MES, QMS và WMS/ASRS.",
        metricVal: "24/7",
        metricCap: "Vận hành tự động hóa liên tục cho gắp – đặt, kiểm tra ngoại quan AOI và cấp liệu nội bộ",
        tourValue: "DFS tích hợp Cobot có AI Vision, Delta Robot tốc độ cao và xe tự hành AMR kết nối trực tiếp MES/WMS — tự động hóa gắp đặt và cấp liệu liên tục 24/7.",
        specs: { isa: "Level 1–2 – Robotics", pilot: "3–6 tuần", infra: "Cobot / Delta Robot / AMR" },
        features: [
          "Robot cộng tác Techman Cobot tích hợp sẵn AI Vision cho machine tending, lắp ráp và kiểm tra AOI linh hoạt.",
          "Robot công nghiệp Delta Robot tốc độ cao cho các công đoạn gắp – đặt (Pick & Place) và đóng gói trên băng tải.",
          "Xe tự hành AMR điều phối vận chuyển bán thành phẩm, pallet và cấp liệu đúng lúc (JIT) giữa các chuyền & kho.",
          "Đồng bộ lệnh công việc, trạng thái nhiệm vụ và cảnh báo an toàn ISO/TS 15066 về thẳng hệ thống MES/WMS."
        ],
        protocols: ["Techman AI Vision Cobot", "OPC UA / Modbus TCP / I/O", "Fleet Manager / WMS Sync", "ISO/TS 15066 Safety"],
        brands: ["Techman Cobot", "Delta Robot", "AMR"]
      },
      en: {
        shortName: "ROBOT / COBOT / AMR",
        code: "ROBOT / COBOT / AMR",
        mapTitle: "ROBOT / COBOT / AMR",
        mapSub: "",
        hudTitle: "ROBOT / COBOT / AMR",
        hudChannel: "LEVEL 1–2 · ROBOTICS",
        hudTelemetry: "COBOT · AMR SYNC",
        title: "Robotics Automation: Cobots, Delta Robots & Mobile AMRs",
        summary: "Integrate vision-enabled collaborative robots (Techman Cobot), high-speed Delta industrial robots, and autonomous mobile robots (AMR) connected seamlessly to MES, QMS, and WMS/ASRS.",
        metricVal: "24/7",
        metricCap: "Continuous autonomous pick-and-place, inline AOI inspection, and intralogistics handling",
        tourValue: "DFS integrates AI-vision Cobots, high-speed Delta Robots, and AMRs directly with MES/WMS for continuous 24/7 pick-and-place and JIT logistics.",
        specs: { isa: "Level 1–2 – Robotics", pilot: "3–6 weeks", infra: "Cobot / Delta Robot / AMR" },
        features: [
          "Techman Cobot with built-in AI Vision for flexible machine tending, assembly, and inline AOI inspection.",
          "High-speed Delta industrial robots engineered for rapid conveyor pick-and-place and secondary packaging.",
          "Autonomous Mobile Robots (AMR) automating JIT material replenishment and pallet transfers between lines and WMS.",
          "Live task dispatching, fleet telemetry, and ISO/TS 15066 safety interlocking integrated with MES & WMS."
        ],
        protocols: ["Techman AI Vision Cobot", "OPC UA / Modbus TCP / I/O", "Fleet Manager / WMS Sync", "ISO/TS 15066 Safety"],
        brands: ["Techman Cobot", "Delta Robot", "AMR"]
      }
    }
  },

  // ==========================================================================
  // PHẦN C: NỘI DUNG HỘP THOẠI ĐỘNG (Khi bấm các nút mở Popup / Case Study)
  // ==========================================================================
  modalContent: {
    survey: {
      vi: ["Miễn phí", "Đăng ký khảo sát nhà máy", "Chuyên gia khảo sát 1 ngày tại xưởng và gửi báo cáo hiện trạng số hóa kèm lộ trình đề xuất."],
      en: ["Free Audit", "Book an On-Site Factory Walkthrough", "Our engineers spend 1 day on your floor and send a current-state report with a phased rollout plan."]
    },
    demo: {
      vi: ["Demo trực tiếp", "Đặt lịch demo hệ thống MES", "Buổi demo 45 phút (online hoặc tại văn phòng) với kịch bản theo ngành của bạn."],
      en: ["Live Demo", "Schedule a 1-on-1 MES Demo", "A 45-minute session (online or on-site) using scenarios from your industry."]
    },
    assessment: {
      vi: ["Công cụ đánh giá", "Đánh giá mức độ sẵn sàng Smart Factory", "Nhận bộ câu hỏi đánh giá và báo cáo mức độ trưởng thành số qua email."],
      en: ["Readiness Tool", "Smart Factory Maturity Assessment", "Receive our 12-point benchmarking questionnaire and customized maturity report via email."]
    },
    ebook: {
      vi: ["Tài liệu", "Tải cẩm nang truy xuất nguồn gốc", "Để lại thông tin để nhận đường dẫn tải tài liệu PDF qua email."],
      en: ["Technical Guide", "Download the GS1 Traceability Guide", "Enter your contact details below to receive the PDF link by email."]
    }
  },

  caseContent: {
    electronics: {
      vi: ["Case study: Linh kiện ô tô", "MES + OEE cho 12 chuyền lắp ráp", "Kết nối 85 máy, Andon theo thời gian thực và phân tích nguyên nhân dừng máy giúp tăng 18% OEE sau 6 tháng. Để lại thông tin để nhận bản case study đầy đủ."],
      en: ["Case Study: Automotive Components", "MES + OEE for 12 Assembly Lines", "Connected 85 machines with live Andon boards and Pareto downtime analytics, boosting OEE by 18% within 6 months. Leave your details to receive the full PDF case study."]
    },
    fnb: {
      vi: ["Case study: Thực phẩm xuất khẩu", "Truy xuất từ vùng nguyên liệu đến container", "Mã hóa GS1 cho thùng – pallet, liên kết lô nguyên liệu và hồ sơ chế biến; truy xuất một lô dưới 30 giây. Để lại thông tin để nhận bản đầy đủ."],
      en: ["Case Study: Food Export", "Farm-to-Container GS1 Traceability", "Full GS1 carton-to-pallet serialization linking raw material lots and processing logs, enabling <30s lot recalls. Leave your details to receive the full PDF case study."]
    },
    pharma: {
      vi: ["Case study: Dược phẩm GMP", "Hồ sơ lô điện tử (eBR)", "Số hóa 140 biểu mẫu với chữ ký điện tử và audit trail, rút ngắn 60% thời gian duyệt lô. Để lại thông tin để nhận bản đầy đủ."],
      en: ["Case Study: GMP Pharmaceuticals", "Electronic Batch Records (eBR)", "Digitized 140 batch & QC forms with 21 CFR Part 11 e-signatures and audit trails, cutting batch release time by 60%. Leave your details for the full PDF."]
    }
  },

  solExploreModal: {
    vi: {
      titlePrefix: "Nhận tài liệu: ",
      body: "Để lại thông tin để nhận tài liệu giải pháp chi tiết và bảng tính ROI tham khảo."
    },
    en: {
      titlePrefix: "Get Brochure: ",
      body: "Leave your contact details to receive the detailed technical brochure and sample ROI calculator."
    }
  },

  // ==========================================================================
  // PHẦN D: BỘ MÁY CHUYỂN ĐỔI NGÔN NGỮ & NHẬN DIỆN QUỐC GIA TỰ ĐỘNG
  // Quy tắc ưu tiên:
  //   1. Tham số URL (?lang=en | ?lang=vi) hoặc test quốc gia (?country=US | ?country=VN)
  //   2. Lựa chọn thủ công của người dùng khi bấm nút VI | EN (dfs_lang_manual)
  //   3. Quốc gia xác định qua IP (nếu ngoài VN -> tự động vào Tiếng Anh 'en')
  //   4. Nhận diện tức thì 0ms qua Múi giờ hệ thống (nếu ngoài Asia/Ho_Chi_Minh -> 'en')
  // ==========================================================================
  currentLang: "vi",

  isVietnamTimezone: function () {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (tz === "Asia/Ho_Chi_Minh" || tz === "Asia/Saigon" || tz === "Asia/Hanoi") {
        return true;
      }
      // Một số máy tính tại VN cài Windows để múi giờ chung UTC+7 (Asia/Bangkok) kèm ngôn ngữ trình duyệt Tiếng Việt
      const navLang = (navigator.language || navigator.userLanguage || "").toLowerCase();
      if (tz === "Asia/Bangkok" && navLang.indexOf("vi") === 0) {
        return true;
      }
      return false;
    } catch (e) {
      return true;
    }
  },

  getLang: function () {
    try {
      const params = new URLSearchParams(window.location.search);

      // 1. Ưu tiên tham số ?lang=vi hoặc ?lang=en trên URL
      const urlLang = params.get("lang");
      if (urlLang === "en" || urlLang === "vi") return urlLang;

      // Cho phép kiểm thử nhanh bằng ?country=US, ?country=JP, ?country=VN...
      const urlCountry = params.get("country");
      if (urlCountry) {
        return urlCountry.toUpperCase() === "VN" ? "vi" : "en";
      }

      // 2. Nếu người dùng đã chủ động bấm nút chọn ngôn ngữ trên thanh Header
      const manual = localStorage.getItem("dfs_lang_manual");
      if (manual === "en" || manual === "vi") return manual;

      // 3. Nếu đã có kết quả nhận diện quốc gia qua IP trong phiên làm việc
      const cachedCountry = sessionStorage.getItem("dfs_geo_country");
      if (cachedCountry) {
        return cachedCountry.toUpperCase() === "VN" ? "vi" : "en";
      }

      // 4. Nhận diện tức thì (0ms) dựa trên múi giờ: ngoài VN -> vào thẳng Tiếng Anh
      return this.isVietnamTimezone() ? "vi" : "en";
    } catch (e) {}
    return this.defaultLang;
  },

  detectCountryByIP: function () {
    const self = this;
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("lang") || params.get("country")) return;
      if (localStorage.getItem("dfs_lang_manual")) return;
      if (sessionStorage.getItem("dfs_geo_country")) return;
    } catch (e) {}

    function applyCountryCode(countryCode) {
      if (!countryCode || typeof countryCode !== "string") return;
      const code = countryCode.trim().toUpperCase();
      if (code.length !== 2) return;
      try {
        sessionStorage.setItem("dfs_geo_country", code);
      } catch (e) {}
      // Nếu người dùng chưa tự bấm đổi ngôn ngữ trong lúc chờ API trả về
      try {
        if (localStorage.getItem("dfs_lang_manual")) return;
      } catch (e) {}
      const targetLang = code === "VN" ? "vi" : "en";
      if (self.currentLang !== targetLang) {
        self.setLang(targetLang, false);
      }
    }

    // Gọi Geo-IP siêu nhẹ (api.country.is), nếu lỗi mạng tự động fallback sang geojs.io
    fetch("https://api.country.is/", { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("GeoIP primary failed");
        return res.json();
      })
      .then(function (data) {
        if (data && data.country) applyCountryCode(data.country);
      })
      .catch(function () {
        fetch("https://get.geojs.io/v1/ip/country.json", { cache: "no-store" })
          .then(function (res) {
            if (!res.ok) throw new Error("GeoIP fallback failed");
            return res.json();
          })
          .then(function (data) {
            if (data && data.country) applyCountryCode(data.country);
          })
          .catch(function () {});
      });
  },

  setLang: function (lang, isManual) {
    if (lang !== "vi" && lang !== "en") return;
    this.currentLang = lang;
    try {
      localStorage.setItem("dfs_lang", lang);
      if (isManual) {
        localStorage.setItem("dfs_lang_manual", lang);
      }
    } catch (e) {}

    document.documentElement.setAttribute("lang", lang);

    // 1. Cập nhật toàn bộ phần tử gắn data-i18n
    const dict = this.dict;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const entry = dict[key];
      if (!entry || entry[lang] === undefined) return;
      const val = entry[lang];
      if (val.indexOf("<") !== -1 || val.indexOf("&") !== -1) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    // 2. Cập nhật meta description nếu có
    const metaDesc = document.querySelector('meta[name="description"][data-i18n-meta]');
    if (metaDesc) {
      const mKey = metaDesc.getAttribute("data-i18n-meta");
      if (dict[mKey] && dict[mKey][lang]) {
        metaDesc.setAttribute("content", dict[mKey][lang]);
      }
    }

    // 3. Cập nhật trạng thái nút chuyển đổi ngôn ngữ VI | EN
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      const isMatch = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    // 4. Phát sự kiện để các thành phần động (như Tab Giải pháp) tự làm mới
    window.dispatchEvent(new CustomEvent("dfs:langchange", { detail: { lang: lang } }));
  },

  init: function () {
    const self = this;
    const initial = this.getLang();
    this.setLang(initial, false);

    // Kiểm tra thêm bằng IP thực tế để đảm bảo khách ngoài VN luôn vào Tiếng Anh
    this.detectCountryByIP();

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        self.setLang(btn.getAttribute("data-lang-btn"), true);
      });
    });
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", function () {
    window.DFS_I18N.init();
  });
} else {
  window.DFS_I18N.init();
}
