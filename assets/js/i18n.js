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
    "nav.partners": {
      vi: "Đối tác",
      en: "Partners"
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
      vi: "Danh mục giải pháp & thiết bị",
      en: "Software & Partner Hardware Categories"
    },
    "mega.prod.cat_desc": {
      vi: "Phần mềm DFS kết hợp thiết bị chính hãng của 8 đối tác công nghiệp",
      en: "DFS software paired with authentic hardware from 8 industrial partners"
    },
    "mega.prod.c1": { vi: "Phần mềm DFS Smart Factory", en: "DFS Smart Factory Software" },
    "mega.prod.c2": { vi: "Edge Computing & IIoT Gateway", en: "Edge Computing & IIoT Gateways" },
    "mega.prod.c3": { vi: "Màn hình công nghiệp & Panel PC", en: "Industrial Displays & Panel PCs" },
    "mega.prod.c4": { vi: "Thị giác máy AI Vision & Đọc mã DPM", en: "AI Machine Vision & Fixed DPM" },
    "mega.prod.c5": { vi: "Máy quét mã vạch, PDA & UHF RFID", en: "Barcode Scanners, PDAs & UHF RFID" },
    "mega.prod.c6": { vi: "Máy in nhãn công nghiệp chuẩn GS1", en: "GS1 Industrial Label Printers" },
    "mega.prod.c7": { vi: "Đồng hồ năng lượng EMS, Cảm biến & Mạng OT", en: "EMS Energy Meters, Sensors & OT Network" },
    "mega.prod.c8": { vi: "Thiết bị Mạng công nghiệp (Network)", en: "Industrial OT Network Devices" },
    "mega.prod.c9": { vi: "Remote I/O & DAQ", en: "Remote I/O & DAQ" },

    "mega.prod.col_title": {
      vi: "Combo Giải pháp ghép sẵn",
      en: "Turnkey Solution Kits"
    },
    "mega.prod.col_desc": {
      vi: "Các bộ giải pháp ghép sẵn Phần mềm DFS + Thiết bị đối tác theo bài toán thực tế",
      en: "Pre-engineered DFS Software + Partner Hardware kits for common plant goals"
    },
    "mega.prod.b1": { vi: "Trạm Truy xuất Nguồn gốc GS1 Đầu Chuyền", en: "Line-End GS1 Traceability Station" },
    "mega.prod.b2": { vi: "Gói Giám sát Hiệu suất OEE & Năng lượng EMS", en: "OEE & EMS Energy Monitoring Kit" },
    "mega.prod.b3": { vi: "Trạm Kiểm tra Ngoại quan Edge AI (AOI)", en: "Edge AI Visual Inspection Station" },
    "mega.prod.b4": { vi: "Trạm Thao tác Phòng sạch & Hồ sơ lô eBR", en: "Cleanroom Paperless & eBR Station" },

    "mega.prod.s1_title": { vi: "Thiết bị 8 Hãng Đối tác", en: "8 Hardware Partners" },
    "mega.prod.s1_desc": { vi: "Advantech, Cognex, Honeywell, TSC, Siemens, Schneider, ABB & Teracom", en: "Advantech, Cognex, Honeywell, TSC, Siemens, Schneider, ABB & Teracom" },
    "mega.prod.s2_title": { vi: "Combo Phần mềm + Thiết bị", en: "Software + Hardware Kits" },
    "mega.prod.s2_desc": { vi: "Cấu hình chuẩn hóa giúp thí điểm nhanh trong 4–6 tuần", en: "Pre-validated bundles for 4–6 week line pilots" },
    "mega.prod.s3_title": { vi: "Xem Dự án Thực tế", en: "Proven Factory Results" },
    "mega.prod.s3_desc": { vi: "Phần mềm DFS kết hợp thiết bị đối tác tại nhà máy VN", en: "Real deployments across electronics, F&B, and GMP pharma" },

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
    "mega.sol.m1": { vi: "Quản lý Lệnh & Điều độ (MES Core / WIP)", en: "Production Dispatch & WIP (MES Core)" },
    "mega.sol.m2": { vi: "Giám sát Hiệu suất Thiết bị (OEE)", en: "Equipment Performance (OEE)" },
    "mega.sol.m3": { vi: "Bảo trì tiên đoán (Predictive Maintenance)", en: "Predictive Maintenance (PdM)" },
    "mega.sol.m4": { vi: "Truy xuất Nguồn gốc (Traceability)", en: "Product Traceability (Barcode / RFID)" },
    "mega.sol.m5": { vi: "Giám sát & Kết nối (SCADA / IIoT)", en: "Monitoring & Connectivity (SCADA / IIoT)" },
    "mega.sol.m6": { vi: "Giải pháp Edge AI (Vision · HSE)", en: "Edge AI Solutions (Vision · HSE)" },
    "mega.sol.m7": { vi: "Kho thông minh (WMS & ASRS)", en: "Smart Warehouse (WMS & ASRS)" },
    "mega.sol.m8": { vi: "Quản lý Năng lượng (EMS / ESG)", en: "Energy Management (EMS / ESG)" },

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
    "mega.sol.s2_title": { vi: "Hệ sinh thái 8 Đối tác", en: "8 Hardware Partners" },
    "mega.sol.s2_desc": { vi: "Advantech, Cognex, Honeywell, TSC, Siemens, Schneider, ABB & Teracom", en: "Advantech, Cognex, Honeywell, TSC, Siemens, Schneider, ABB & Teracom" },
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
    // 2. BA PHỄU CHUYỂN ĐỔI TRỰC TIẾP (PROMO STRIP)
    // ------------------------------------------------------------------------
    "promo.1.tag": { vi: "Demo trực tiếp 1-1", en: "1-on-1 Live Demo" },
    "promo.1.title": {
      vi: "Đặt lịch Demo phần mềm DFS theo ngành sản xuất của bạn",
      en: "Schedule a 1-on-1 DFS Software Demo for Your Industry"
    },
    "promo.1.desc": {
      vi: "Xem trực tiếp luồng điều độ MES, đo OEE, kiểm lỗi Edge AI và truy xuất phả hệ GS1 chạy với kịch bản dây chuyền thực tế trong 45 phút.",
      en: "Walk through MES dispatching, live OEE, Edge AI inspection, and GS1 genealogy tailored to your line scenarios in 45 minutes."
    },
    "promo.1.cta": { vi: "Đặt lịch Demo 45 phút →", en: "Schedule 45-Min Demo →" },

    "promo.2.tag": { vi: "Khảo sát hiện trường", en: "On-Site Factory Audit" },
    "promo.2.title": {
      vi: "Khảo sát hiện trạng nhà máy & phương án kết nối miễn phí",
      en: "Free On-Site Plant Walkthrough & Connectivity Assessment"
    },
    "promo.2.desc": {
      vi: "Kỹ sư IT/OT của DFS đánh giá trực tiếp dây chuyền, máy móc sẵn có và đề xuất danh mục phần mềm + thiết bị đối tác tối ưu chi phí.",
      en: "DFS IT/OT engineers review your lines and existing machinery to recommend the optimal software and partner hardware roadmap."
    },
    "promo.2.cta": { vi: "Đăng ký khảo sát miễn phí →", en: "Book Free Walkthrough →" },

    "promo.3.tag": { vi: "Giải pháp trọn gói", en: "Turnkey Bundles" },
    "promo.3.title": {
      vi: "Nhận báo giá Combo Phần mềm DFS + Thiết bị đối tác",
      en: "Request a Quote for Turnkey Software + Partner Hardware Kits"
    },
    "promo.3.desc": {
      vi: "Chọn nhanh bộ giải pháp ghép sẵn (Truy xuất GS1, OEE + EMS, Edge AI Vision, Phòng sạch GMP) hoặc từng model Advantech, Cognex, Honeywell, ABB...",
      en: "Explore pre-validated Turnkey Kits or pick individual models from Advantech, Cognex, Honeywell, TSC, Siemens, Schneider & ABB."
    },
    "promo.3.cta": { vi: "Xem Combo & Thiết bị →", en: "Explore Kits & Hardware →" },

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
      vi: "Hệ sinh thái 8 Giải pháp Nhà máy Thông minh & Lớp Hạ tầng OT",
      en: "8 Smart Factory Solutions & Shared OT Infrastructure Ecosystem"
    },
    "eco.subtitle": {
      vi: "Chọn 1 trong 8 trụ cột giải pháp trên vòng xoay 3D hoặc hạ tầng OT nền tảng bên dưới để xem chi tiết kiến trúc",
      en: "Select any of the 8 core solutions on the 3D orbit or the shared OT infrastructure bar below to inspect"
    },
    "eco.auto_tour": { vi: "▶ Trình chiếu tự động", en: "▶ Auto Tour" },
    "eco.stop_tour": { vi: "❚❚ Dừng trình chiếu", en: "❚❚ Stop Tour" },
    "eco.tour_kicker": {
      vi: "GIÁ TRỊ CỐT LÕI",
      en: "CORE VALUE"
    },
    "eco.value_label": {
      vi: "Giá trị cốt lõi",
      en: "Core Value"
    },
    "eco.hardware_label": {
      vi: "Thiết bị / Phần cứng đi kèm",
      en: "Accompanying Hardware & Devices"
    },
    "ot.kicker": {
      vi: "Lớp Hạ tầng Nền dùng chung · OT Infrastructure Layer",
      en: "Shared Foundation · OT Infrastructure Layer"
    },
    "ot.sub": {
      vi: "Hạ tầng vật lý, kết nối và bảo mật công nghiệp vận hành đồng bộ bên dưới cả 8 giải pháp",
      en: "Unified industrial physical, networking, and security foundation powering all 8 solutions"
    },
    "ot.1.title": { vi: "Máy chủ & Lưu trữ", en: "Server & Storage" },
    "ot.1.sub": { vi: "On-premise Server / Edge Server", en: "On-premise Server / Edge Server" },
    "ot.1.desc": {
      vi: "Chạy hệ thống MES, SCADA, WMS, EMS và lưu trữ cơ sở dữ liệu tập trung.",
      en: "Hosts MES, SCADA, WMS, and EMS platforms with centralized industrial database storage."
    },
    "ot.1.cta": { vi: "Tư vấn kiến trúc Server →", en: "Consult Server Architecture →" },
    "ot.2.title": { vi: "Hạ tầng Mạng & Bảo mật OT", en: "OT Network & Security" },
    "ot.2.sub": { vi: "Industrial Switch · Wi-Fi · Firewall OT", en: "Industrial Switch · Wi-Fi · OT Firewall" },
    "ot.2.desc": {
      vi: "Switch công nghiệp (Managed Industrial Switch), Wi-Fi công nghiệp, Tường lửa OT (Industrial Firewall).",
      en: "Managed Industrial Switches, rugged industrial Wi-Fi, and OT Industrial Firewalls."
    },
    "ot.2.cta": { vi: "Xem thiết bị Network OT →", en: "Explore OT Network Devices →" },
    "ot.3.title": { vi: "Nguồn dự phòng & Tủ điện", en: "Backup Power & Enclosures" },
    "ot.3.sub": { vi: "UPS công nghiệp · Tủ điều khiển / Tủ Rack", en: "Industrial UPS · Control / Rack Cabinets" },
    "ot.3.desc": {
      vi: "Bộ lưu điện (UPS) cho Server/Gateway và tủ điều khiển/tủ rack công nghiệp.",
      en: "Uninterruptible Power Supply (UPS) for Servers/Gateways and industrial control/rack enclosures."
    },
    "ot.3.cta": { vi: "Tư vấn tủ điện & UPS →", en: "Consult Enclosures & UPS →" },
    "fp.kicker": {
      vi: "Hình ảnh các sản phẩm nổi bật · Smart Factory Hardware",
      en: "Featured Hardware Showcase · Smart Factory Devices"
    },
    "fp.sub": {
      vi: "Danh mục thiết bị phần cứng đồng bộ trực tiếp với 8 giải pháp Nhà máy Thông minh DFS",
      en: "Core industrial hardware engineered to connect seamlessly with all 8 DFS Smart Factory solutions"
    },
    "fp.strip_note": {
      vi: "Các thiết bị nổi bật khác trong hệ sinh thái (2 thiết bị đang trình chiếu trên vòng 3D được tự động ẩn khỏi danh sách này)",
      en: "Other featured ecosystem hardware (the 2 devices spotlighted on the 3D stage above are automatically hidden here)"
    },
    "fp.cta": { vi: "Xem dòng sản phẩm →", en: "Explore Product Line →" },
    "fp.1.title": { vi: "Industrial Panel PC / HMI", en: "Industrial Panel PC / HMI" },
    "fp.1.desc": {
      vi: "Trạm thao tác cảm ứng công nghiệp gắn đầu chuyền cho điều độ MES, e-SOP và theo dõi tiến độ sản xuất.",
      en: "Line-side rugged industrial touchscreen terminals built for MES dispatching, digital e-SOPs, and WIP tracking."
    },
    "fp.2.title": { vi: "Edge AI IPC / Machine Vision Camera", en: "Edge AI IPC / Machine Vision Camera" },
    "fp.2.desc": {
      vi: "Máy tính biên tích hợp GPU và camera công nghiệp phục vụ kiểm lỗi ngoại quan, đọc mã và suy luận AI tại biên.",
      en: "GPU-accelerated Edge IPCs paired with precision industrial cameras for inline defect inspection and edge AI inference."
    },
    "fp.3.title": { vi: "Advantech ECU-1051 IIoT Gateway", en: "Advantech ECU-1051 IIoT Gateway" },
    "fp.3.desc": {
      vi: "Cổng kết nối IIoT DIN-rail Advantech ECU-1051 đa giao thức (Modbus, OPC UA, MQTT) thu thập dữ liệu máy móc thời gian thực.",
      en: "DIN-rail Advantech ECU-1051 multi-protocol IIoT gateway (Modbus, OPC UA, MQTT) for real-time shop-floor telemetry."
    },
    "fp.4.title": { vi: "Máy in Barcode công nghiệp Honeywell", en: "Honeywell Industrial Barcode Printer" },
    "fp.4.desc": {
      vi: "Máy in tem mã vạch công nghiệp Honeywell tốc độ cao cho định danh GS1, truy xuất nguồn gốc và nhãn kho vận.",
      en: "High-speed Honeywell industrial thermal barcode label printers for GS1 traceability and warehouse labeling."
    },
    "fp.5.title": { vi: "Remote I/O công nghiệp Advantech (ADAM)", en: "Advantech Industrial Remote I/O (ADAM)" },
    "fp.5.desc": {
      vi: "Mô-đun Remote I/O Ethernet Advantech ADAM thu thập tín hiệu chạy/dừng máy, cảm biến đếm sản lượng OEE và cảnh báo Andon.",
      en: "Advantech ADAM Ethernet Remote I/O modules capturing live machine run/stop signals, OEE counters, and Andon triggers."
    },
    "fp.6.title": { vi: "Đồng hồ Selec & Biến dòng CT ILEC", en: "Selec Power Meter & ILEC CT" },
    "fp.6.desc": {
      vi: "Đồng hồ đo điện đa năng Selec kết hợp biến dòng CT ILEC giám sát điện năng theo khu vực/dây chuyền phục vụ tối ưu EMS & ESG.",
      en: "Selec multifunction power meters paired with ILEC current transformers for line-level EMS monitoring and ESG reporting."
    },
    "fp.7.title": { vi: "Đầu đọc Barcode công nghiệp", en: "Industrial Barcode Scanner" },
    "fp.7.desc": {
      vi: "Đầu đọc mã vạch 1D/2D/DPM cầm tay và cố định trên băng tải phục vụ truy xuất nguồn gốc và xuất nhập kho tốc độ cao.",
      en: "Rugged handheld and conveyor-mounted fixed 1D/2D/DPM barcode scanners for traceability and high-speed logistics."
    },
    "fp.8.title": { vi: "Máy khắc Laser công nghiệp", en: "Industrial Laser Marking System" },
    "fp.8.desc": {
      vi: "Hệ thống khắc Laser Fiber trực tiếp mã DataMatrix/QR trên vỏ hộp số, kim loại và linh kiện cơ khí đồng bộ lệnh PO từ ERP.",
      en: "Inline fiber laser marking systems engraving permanent DataMatrix/QR codes on metal housings synced with ERP production orders."
    },
    "eco.tour_open": {
      vi: "Xem chi tiết mô-đun →",
      en: "Inspect module →"
    },
    "eco.spot_cta": {
      vi: "Xem thiết bị →",
      en: "View Hardware →"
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
    "cases.title": { vi: "Đồng hành cùng đối tác tại nhà máy", en: "Partnering with Manufacturers on the Shop Floor" },
    "cases.filter.all": { vi: "Tất cả", en: "All" },
    "cases.filter.elec": { vi: "Điện tử & Cơ khí", en: "Electronics & Automotive" },
    "cases.filter.fnb": { vi: "Thực phẩm & Đồ uống", en: "Food & Beverage" },
    "cases.filter.pharma": { vi: "Dược & Mỹ phẩm", en: "Pharma & Cosmetics" },
    "cases.filter.tobacco": { vi: "Thuốc lá", en: "Tobacco" },
    "cases.filter.beer": { vi: "Bia", en: "Brewery" },

    "cases.1.cat": { vi: "Linh kiện cơ điện tử", en: "Automotive & Mechatronics" },
    "cases.1.title": {
      vi: "MES + OEE cho 12 chuyền lắp ráp linh kiện ô tô",
      en: "MES + OEE across 12 automotive component assembly lines"
    },
    "cases.1.desc": {
      vi: "Kết nối 85 máy qua OPC UA & Advantech Edge IPC, thay thế báo cáo giấy bằng trạm Panel PC IP66 và phân tích nguyên nhân dừng máy theo Pareto.",
      en: "Connected 85 machines via OPC UA & Advantech Edge IPCs, replaced paper logs with IP66 Panel PCs, and analyzed downtime via Pareto charts."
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

    "cases.4.cat": { vi: "Cơ khí chính xác", en: "Precision Mechanical" },
    "cases.4.title": {
      vi: "Truy xuất nguồn gốc vỏ hộp số động cơ (Laser & Barcode)",
      en: "Motor Gearbox Housing Traceability (Laser Marking & Barcode)"
    },
    "cases.4.desc": {
      vi: "Nhận PO từ ERP xuống trạm khắc Laser mã định danh, đầu đọc Barcode xác thực tự động, đo kiểm kích thước đến xuất hàng.",
      en: "End-to-end flow from ERP PO intake to fiber laser DPM marking, automated barcode verification, QC inspection, and shipping."
    },
    "cases.4.kpi1": { vi: "<b>100%</b>Định danh vỏ", en: "<b>100%</b>Part ID" },
    "cases.4.kpi2": { vi: "<b>&lt; 1.2s</b>Khắc &amp; đọc mã", en: "<b>&lt; 1.2s</b>Mark &amp; Read" },
    "cases.4.kpi3": { vi: "<b>0</b>Nhầm lô xuất", en: "<b>0</b>Shipping Errors" },

    "cases.5.cat": { vi: "Ngành Bia · EMS", en: "Brewery · EMS" },
    "cases.5.title": {
      vi: "Giải pháp quản lý năng lượng (EMS) cho nhà máy Bia",
      en: "Energy Management System (EMS) for Brewery Lines"
    },
    "cases.5.desc": {
      vi: "Giám sát điện, hơi, nước lạnh theo từng mẻ nấu & ca chiết rót, phát hiện chạy không tải và tối ưu định mức kWh/hl.",
      en: "Real-time electricity, steam, and chiller monitoring per brew batch & bottling shift, cutting idle load and optimizing kWh/hl."
    },
    "cases.5.kpi1": { vi: "<b>-18%</b>Điện &amp; hơi/hl", en: "<b>-18%</b>Energy / hl" },
    "cases.5.kpi2": { vi: "<b>24/7</b>Giám sát lộ điện", en: "<b>24/7</b>Load Tracking" },
    "cases.5.kpi3": { vi: "<b>ISO 50001</b>Báo cáo tự động", en: "<b>ISO 50001</b>Auto Reports" },

    "cases.6.cat": { vi: "Ngành Thuốc lá", en: "Tobacco Industry" },
    "cases.6.title": {
      vi: "Giám sát OEE tốc độ cao & truy xuất cây – thùng ngành Thuốc lá",
      en: "High-Speed OEE & Carton-Case Traceability for Tobacco"
    },
    "cases.6.desc": {
      vi: "Kết nối PLC chuyền đóng bao tốc độ cao, camera ngoại quan, đọc mã liên kết cây – thùng và EMS điều hòa xưởng.",
      en: "Connected high-speed packing PLCs, vision inspection, carton-to-case barcode aggregation, and plant HVAC energy monitoring."
    },
    "cases.6.kpi1": { vi: "<b>+14%</b>Hiệu suất chuyền", en: "<b>+14%</b>Line OEE" },
    "cases.6.kpi2": { vi: "<b>100%</b>Khớp cây–thùng", en: "<b>100%</b>Aggregation" },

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
    "footer.col1": { vi: "Phần mềm & Thiết bị", en: "Software & Hardware" },
    "footer.c1.l1": { vi: "Phần mềm DFS MES / Trace / EMS", en: "DFS MES / Traceability / EMS" },
    "footer.c1.l2": { vi: "Edge Computing & IIoT Gateway", en: "Edge Computing & IIoT Gateways" },
    "footer.c1.l3": { vi: "Màn hình công nghiệp & Panel PC", en: "Industrial Displays & Panel PCs" },
    "footer.c1.l4": { vi: "AI Vision, Máy quét PDA & In GS1", en: "AI Vision, PDAs & GS1 Printers" },
    "footer.c1.l5": { vi: "Đồng hồ năng lượng EMS & Mạng OT", en: "EMS Energy Meters & OT Network" },
    "footer.c1.l6": { vi: "Thiết bị Mạng công nghiệp (Network)", en: "Industrial OT Network Devices" },
    "footer.c1.l7": { vi: "Remote I/O & DAQ", en: "Remote I/O & DAQ" },

    "footer.col2": { vi: "Giải pháp & Ngành", en: "Solutions & Industries" },
    "footer.c2.l1": { vi: "Nhà máy không giấy tờ", en: "Paperless Manufacturing" },
    "footer.c2.l2": { vi: "Điện tử & Cơ khí", en: "Electronics & Machining" },
    "footer.c2.l3": { vi: "Thực phẩm & Đồ uống", en: "Food & Beverage" },
    "footer.c2.l4": { vi: "Dược phẩm GMP", en: "GMP Pharmaceuticals" },
    "footer.c2.l5": { vi: "Quản lý năng lượng (EMS)", en: "Energy Management (EMS)" },
    "footer.c2.l6": { vi: "Combo Phần mềm + Thiết bị", en: "Turnkey Software + Hardware" },

    "footer.col3": { vi: "Khám phá", en: "Explore" },
    "footer.c3.l1": { vi: "Case study thực tế", en: "Case Studies" },
    "footer.c3.l2": { vi: "Giao diện phần mềm DFS", en: "DFS Software Gallery" },
    "footer.c3.l3": { vi: "Đặt lịch Demo 1-1", en: "Schedule 1-on-1 Demo" },
    "footer.c3.l4": { vi: "Phương pháp triển khai", en: "Deployment Methodology" },

    "footer.col4": { vi: "Công ty & Đối tác", en: "Company & Partners" },
    "footer.c4.l1": { vi: "Về DFS", en: "About DFS" },
    "footer.c4.l2": { vi: "Hệ thống nhận diện (Brand Guide)", en: "Brand Identity & Design System" },
    "footer.c4.l3": { vi: "Hệ sinh thái 8 Đối tác", en: "8 Hardware Partners" },
    "footer.c4.l4": { vi: "Mở Giỏ báo giá RFQ", en: "Open RFQ Quote Cart" },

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
  // PHẦN B2: HỆ SINH THÁI 8 GIẢI PHÁP NHÀ MÁY THÔNG MINH
  // ==========================================================================
  ecosystemData: {
    mes_core: {
      vi: {
        shortName: "MES Core / WIP",
        code: "01 · MES CORE / WIP",
        mapTitle: "MES CORE / WIP",
        mapSub: "",
        hudTitle: "QUẢN LÝ LỆNH & ĐIỀU ĐỘ SẢN XUẤT",
        hudChannel: "MES CORE · WIP",
        hudTelemetry: "WO LIVE · e-SOP SYNC",
        title: "Quản lý Lệnh & Điều độ Sản xuất (MES Core / WIP)",
        summary: "Lập kế hoạch và điều độ chuyền; quản lý lệnh sản xuất (WO); theo dõi bán thành phẩm (WIP); hướng dẫn thao tác điện tử (e-SOP).",
        metricVal: "Minh bạch WIP",
        metricCap: "Minh bạch tiến độ sản xuất theo thời gian thực, giảm thời gian chờ và tồn kho trên chuyền.",
        tourValue: "Minh bạch tiến độ sản xuất theo thời gian thực, giảm thời gian chờ và tồn kho bán thành phẩm (WIP) trên chuyền.",
        specs: { isa: "Level 3 – MES Core", pilot: "4–6 tuần", infra: "On-premise / Private Cloud" },
        features: [
          "Lập kế hoạch và điều độ chuyền theo năng lực thực tế từng dây chuyền.",
          "Quản lý lệnh sản xuất (Work Order) đồng bộ từ ERP xuống từng công đoạn.",
          "Theo dõi bán thành phẩm (WIP) xuyên suốt công đoạn gia công và lắp ráp.",
          "Hướng dẫn thao tác điện tử (e-SOP) trực quan ngay tại trạm vận hành."
        ],
        hardwareTags: ["Panel PC / HMI", "Rugged Tablet", "Large Display / TV"],
        hardware: [
          "Máy tính bảng công nghiệp (Industrial Panel PC / HMI) gắn tại trạm.",
          "Máy tính bảng di động (Rugged Tablet) cho tổ trưởng / điều độ.",
          "Màn hình hiển thị tiến độ (Large Display / Smart TV) tại xưởng."
        ],
        hardwareCta: "Xem Panel PC & Trạm vận hành →",
        protocols: ["ISA-95 Level 3", "Work Order Dispatch", "WIP Tracking", "Digital e-SOP"]
      },
      en: {
        shortName: "MES Core / WIP",
        code: "01 · MES CORE / WIP",
        mapTitle: "MES CORE / WIP",
        mapSub: "",
        hudTitle: "PRODUCTION DISPATCH & WIP (MES CORE)",
        hudChannel: "MES CORE · WIP",
        hudTelemetry: "WO LIVE · e-SOP SYNC",
        title: "Production Order & Dispatch Management (MES Core / WIP)",
        summary: "Plan and schedule lines; manage production work orders (WO); track work-in-process (WIP); deliver digital standard operating instructions (e-SOP).",
        metricVal: "Real-Time WIP",
        metricCap: "Real-time production visibility reducing idle wait times and line-side WIP.",
        tourValue: "Deliver real-time shop-floor visibility while cutting waiting queues and work-in-process (WIP) inventory across production lines.",
        specs: { isa: "Level 3 – MES Core", pilot: "4–6 weeks", infra: "On-premise / Private Cloud" },
        features: [
          "Line planning and dynamic scheduling synchronized with actual capacity.",
          "End-to-end Work Order (WO) execution synchronized with ERP systems.",
          "Real-time Work-In-Process (WIP) tracking across workstations and stages.",
          "Interactive digital e-SOP work instructions at every shop-floor station."
        ],
        hardwareTags: ["Panel PC / HMI", "Rugged Tablet", "Large Display / TV"],
        hardware: [
          "Industrial Panel PC / HMI mounted directly at operator stations.",
          "Rugged mobile Tablets for line supervisors and production dispatchers.",
          "Shop-floor progress monitors (Large Display / Smart TV) in production halls."
        ],
        hardwareCta: "Explore Panel PC & Operator HMIs →",
        protocols: ["ISA-95 Level 3", "Work Order Dispatch", "WIP Tracking", "Digital e-SOP"]
      }
    },
    oee: {
      vi: {
        shortName: "Giám sát OEE",
        code: "02 · GIÁM SÁT OEE",
        mapTitle: "GIÁM SÁT OEE",
        mapSub: "",
        hudTitle: "GIÁM SÁT HIỆU SUẤT THIẾT BỊ (OEE)",
        hudChannel: "OEE · ANDON LIVE",
        hudTelemetry: "RUN / STOP / ERROR",
        title: "Giám sát Hiệu suất Thiết bị (OEE)",
        summary: "Thu thập trạng thái máy (chạy/dừng/lỗi), đếm sản lượng tự động, phân tích nguyên nhân dừng máy (Downtime), hiển thị bảng Andon.",
        metricVal: "Giảm Downtime",
        metricCap: "Nâng cao hiệu suất sử dụng máy móc, nhận diện nhanh điểm nghẽn (bottleneck) trên dây chuyền.",
        tourValue: "Nâng cao hiệu suất sử dụng máy móc, nhận diện nhanh điểm nghẽn (bottleneck) và phân tích nguyên nhân dừng máy trên chuyền.",
        specs: { isa: "Level 2–3 – OEE", pilot: "2–4 tuần", infra: "Remote I/O & Edge" },
        features: [
          "Thu thập tự động trạng thái máy (chạy / dừng / lỗi) theo thời gian thực.",
          "Đếm sản lượng tự động chính xác theo từng chu kỳ và ca sản xuất.",
          "Phân tích nguyên nhân dừng máy (Downtime) theo biểu đồ Pareto.",
          "Hiển thị bảng Andon trực quan giúp phản ứng tức thời khi có sự cố."
        ],
        hardwareTags: ["Remote I/O · Gateway", "Cảm biến đếm / dòng", "Stack Light · Andon"],
        hardware: [
          "Bộ thu thập tín hiệu I/O công nghiệp (Remote I/O, Edge Gateway).",
          "Cảm biến đếm sản phẩm (quang, tiệm cận), cảm biến dòng / trạng thái máy.",
          "Đèn tháp tín hiệu (Stack Light), nút nhấn báo lỗi và bảng LED Andon."
        ],
        hardwareCta: "Xem Remote I/O & Edge Gateway →",
        protocols: ["Remote I/O Telemetry", "Auto Count Pulse", "Downtime Pareto", "LED Andon Alert"]
      },
      en: {
        shortName: "OEE Monitoring",
        code: "02 · OEE PERFORMANCE",
        mapTitle: "OEE MONITORING",
        mapSub: "",
        hudTitle: "OVERALL EQUIPMENT EFFECTIVENESS (OEE)",
        hudChannel: "OEE · ANDON LIVE",
        hudTelemetry: "RUN / STOP / ERROR",
        title: "Equipment Performance Monitoring (OEE)",
        summary: "Capture live machine states (run/stop/fault), automate output counting, analyze downtime root causes, and drive Andon displays.",
        metricVal: "Cut Downtime",
        metricCap: "Boost machine utilization and quickly pinpoint bottlenecks across the production line.",
        tourValue: "Improve asset utilization, pinpoint production bottlenecks rapidly, and visualize live machine status on factory Andon boards.",
        specs: { isa: "Level 2–3 – OEE", pilot: "2–4 weeks", infra: "Remote I/O & Edge" },
        features: [
          "Real-time machine state collection (running / idle / faulted) directly from equipment.",
          "Automated unit counting per cycle, machine, and shift.",
          "Downtime root-cause classification and Pareto bottleneck analytics.",
          "Visual shop-floor Andon boards for instant escalation and response."
        ],
        hardwareTags: ["Remote I/O · Gateway", "Optical / Current Sensor", "Stack Light · Andon"],
        hardware: [
          "Industrial I/O acquisition units (Remote I/O, Edge Gateway).",
          "Product counting sensors (photoelectric, proximity) and machine current/state sensors.",
          "Signal Stack Lights, error push-buttons, and shop-floor LED Andon boards."
        ],
        hardwareCta: "Explore Remote I/O & Gateways →",
        protocols: ["Remote I/O Telemetry", "Auto Count Pulse", "Downtime Pareto", "LED Andon Alert"]
      }
    },
    pdm: {
      vi: {
        shortName: "Bảo trì tiên đoán",
        code: "03 · PREDICTIVE MAINT.",
        mapTitle: "BẢO TRÌ TIÊN ĐOÁN",
        mapSub: "",
        hudTitle: "BẢO TRÌ TIÊN ĐOÁN (PREDICTIVE MAINT.)",
        hudChannel: "PDM · VIBRATION & TEMP",
        hudTelemetry: "RMS 1.4mm/s · NORMAL",
        title: "Predictive Maintenance (\"Bảo trì tiên đoán\")",
        summary: "Thu thập dữ liệu rung động, nhiệt độ, dòng điện và trạng thái vận hành máy; phát hiện sớm dấu hiệu bất thường; cảnh báo và lập kế hoạch bảo trì trước khi hỏng hóc.",
        metricVal: "Ngăn dừng đột xuất",
        metricCap: "Giảm dừng máy đột xuất ngoài kế hoạch, kéo dài tuổi thọ thiết bị và tối ưu chi phí vật tư bảo trì.",
        tourValue: "Giảm dừng máy đột xuất ngoài kế hoạch, kéo dài tuổi thọ thiết bị và tối ưu chi phí vật tư bảo trì nhờ phát hiện sớm bất thường.",
        specs: { isa: "Level 2–3 – PdM", pilot: "2–4 tuần", infra: "Wireless Sensor + Edge" },
        features: [
          "Thu thập liên tục dữ liệu rung động, nhiệt độ, dòng điện và trạng thái vận hành máy.",
          "Phân tích xu hướng để phát hiện sớm dấu hiệu hao mòn hoặc bất thường cơ khí.",
          "Cảnh báo tức thời khi thông số vượt ngưỡng an toàn theo từng thiết bị.",
          "Lập kế hoạch bảo trì chủ động trước khi xảy ra sự cố dừng chuyền."
        ],
        hardwareTags: ["Cảm biến Rung / Nhiệt", "Đo Dòng / Áp suất", "Edge Gateway / IIoT"],
        hardware: [
          "Cảm biến rung động và nhiệt độ không dây (Wireless Vibration/Temp Sensor).",
          "Đồng hồ / cảm biến đo dòng điện, cảm biến áp suất / lưu lượng.",
          "Bộ thu thập dữ liệu biên / Edge Gateway."
        ],
        hardwareCta: "Xem Cảm biến & Edge Gateway →",
        protocols: ["Wireless Vibration / Temp", "Current & Pressure Telemetry", "Early Anomaly Alert", "Predictive Schedule"]
      },
      en: {
        shortName: "Predictive Maint.",
        code: "03 · PREDICTIVE MAINT.",
        mapTitle: "PREDICTIVE MAINT.",
        mapSub: "",
        hudTitle: "PREDICTIVE MAINTENANCE (PDM)",
        hudChannel: "PDM · VIBRATION & TEMP",
        hudTelemetry: "RMS 1.4mm/s · NORMAL",
        title: "Predictive Maintenance",
        summary: "Collect machine vibration, temperature, electrical current, and operational telemetry; detect early anomalies; trigger alerts and schedule maintenance before failures.",
        metricVal: "Prevent Breakdowns",
        metricCap: "Reduce unplanned downtime, extend equipment lifespan, and optimize spare-parts maintenance spend.",
        tourValue: "Eliminate unplanned breakdowns, extend asset life, and optimize spare-parts spend via early vibration and thermal anomaly detection.",
        specs: { isa: "Level 2–3 – PdM", pilot: "2–4 weeks", infra: "Wireless Sensor + Edge" },
        features: [
          "Continuous capture of machine vibration, temperature, motor current, and operating state.",
          "Early detection of bearing wear, imbalance, and thermal drift before breakdown.",
          "Instant threshold alerts routed directly to maintenance teams by asset.",
          "Proactive maintenance scheduling optimizing spare parts and technician time."
        ],
        hardwareTags: ["Wireless Vib/Temp Sensor", "Current / Flow Sensor", "Edge Gateway"],
        hardware: [
          "Wireless Vibration and Temperature Sensors mounted on critical motors and spindles.",
          "Power/current meters and industrial pressure or flow sensors.",
          "Edge data acquisition units / Industrial Edge Gateways."
        ],
        hardwareCta: "Explore Sensors & Edge Gateways →",
        protocols: ["Wireless Vibration / Temp", "Current & Pressure Telemetry", "Early Anomaly Alert", "Predictive Schedule"]
      }
    },
    traceability: {
      vi: {
        shortName: "Truy xuất Nguồn gốc",
        code: "04 · TRACEABILITY",
        mapTitle: "TRUY XUẤT NGUỒN GỐC",
        mapSub: "",
        hudTitle: "TRUY XUẤT NGUỒN GỐC (TRACEABILITY)",
        hudChannel: "BARCODE · QR · RFID",
        hudTelemetry: "LOT / SERIAL GENEALOGY",
        title: "Truy xuất Nguồn gốc (Traceability)",
        summary: "Định danh nguyên liệu – bán thành phẩm – thành phẩm bằng Barcode/QR/RFID; lưu vết lịch sử gia công theo từng lô hoặc số serial.",
        metricVal: "Truy vết tức thì",
        metricCap: "Truy ngược nguồn gốc lỗi trong vài giây, khoanh vùng thu hồi chính xác và đáp ứng yêu cầu xuất khẩu.",
        tourValue: "Truy ngược nguồn gốc lỗi trong vài giây, khoanh vùng thu hồi chính xác theo từng lô/serial và đáp ứng tiêu chuẩn xuất khẩu.",
        specs: { isa: "Level 2–3 – AIDC", pilot: "3–5 tuần", infra: "Printer / Scanner / RFID" },
        features: [
          "Định danh nguyên liệu – bán thành phẩm – thành phẩm bằng Barcode/QR/RFID.",
          "Lưu vết lịch sử gia công, thông số máy và thao tác theo từng lô hoặc số serial.",
          "Liên kết phả hệ sản phẩm hai chiều xuôi/ngược (Forward & Backward Genealogy).",
          "Khoanh vùng chính xác phạm vi ảnh hưởng phục vụ kiểm toán và thu hồi."
        ],
        hardwareTags: ["Máy in tem GS1", "Scanner cầm tay / cố định", "Fixed RFID Portal"],
        hardware: [
          "Máy in tem mã vạch công nghiệp / máy in – dán nhãn tự động (Print & Apply).",
          "Đầu đọc mã vạch cầm tay & cố định (Fixed/Handheld Barcode Scanner).",
          "Đầu đọc RFID cố định (Fixed Reader/Portal), ăng-ten và thẻ/tem RFID."
        ],
        hardwareCta: "Xem Máy in GS1, Scanner & RFID →",
        protocols: ["Barcode / QR / GS1", "UHF RFID Portal", "Print & Apply Sync", "Lot / Serial Genealogy"]
      },
      en: {
        shortName: "Traceability",
        code: "04 · TRACEABILITY",
        mapTitle: "TRACEABILITY",
        mapSub: "",
        hudTitle: "PRODUCT TRACEABILITY (BARCODE / RFID)",
        hudChannel: "BARCODE · QR · RFID",
        hudTelemetry: "LOT / SERIAL GENEALOGY",
        title: "End-to-End Traceability",
        summary: "Serialize raw materials, WIP, and finished goods using Barcode/QR/RFID; record full processing history by production lot or serial number.",
        metricVal: "Instant Trace",
        metricCap: "Trace defect origins in seconds, isolate recalls accurately, and satisfy export audit mandates.",
        tourValue: "Pinpoint defect origins in seconds, isolate recall batches accurately by lot/serial, and satisfy international export compliance.",
        specs: { isa: "Level 2–3 – AIDC", pilot: "3–5 weeks", infra: "Printer / Scanner / RFID" },
        features: [
          "Identify raw materials, WIP, and finished goods via Barcode, QR, and RFID.",
          "Record complete manufacturing steps and machine parameters per lot or serial.",
          "Bidirectional forward/backward product genealogy across packaging levels.",
          "Rapid audit lookup and surgical containment for recall readiness."
        ],
        hardwareTags: ["Industrial GS1 Printer", "Fixed/Handheld Scanner", "Fixed RFID Portal"],
        hardware: [
          "Industrial barcode label printers and automated Print & Apply applicators.",
          "Handheld and fixed industrial Barcode Scanners (1D/2D/DPM).",
          "Fixed RFID Readers / Portals, industrial antennas, and RFID smart labels."
        ],
        hardwareCta: "Explore GS1 Printers, Scanners & RFID →",
        protocols: ["Barcode / QR / GS1", "UHF RFID Portal", "Print & Apply Sync", "Lot / Serial Genealogy"]
      }
    },
    scada_iiot: {
      vi: {
        shortName: "SCADA / IIoT",
        code: "05 · SCADA / IIOT",
        mapTitle: "SCADA / IIOT",
        mapSub: "",
        hudTitle: "GIÁM SÁT & KẾT NỐI (SCADA / IIOT)",
        hudChannel: "PLC · OPC UA · MQTT",
        hudTelemetry: "GATEWAY TELEMETRY",
        title: "Giám sát & Kết nối (SCADA / IIoT)",
        summary: "Kết nối đa giao thức với PLC, cảm biến, máy móc qua Gateway; giám sát thông số vận hành tập trung; cảnh báo sự cố tức thời.",
        metricVal: "Chuẩn hóa OT",
        metricCap: "Kết nối đồng bộ các máy móc rời rạc tại xưởng, tạo nguồn dữ liệu tập trung và chuẩn hóa cho toàn bộ hệ thống quản lý phía trên.",
        tourValue: "Kết nối đồng bộ các máy móc rời rạc tại xưởng, tạo nguồn dữ liệu tập trung và chuẩn hóa cho toàn bộ hệ thống quản lý phía trên.",
        specs: { isa: "Level 1–2 – SCADA/IIoT", pilot: "2–4 tuần", infra: "IIoT Gateway & Box IPC" },
        features: [
          "Kết nối đa giao thức công nghiệp (Modbus, OPC UA, MQTT...) với PLC, cảm biến và máy móc qua Gateway.",
          "Giám sát thông số vận hành dây chuyền tập trung theo thời gian thực.",
          "Cảnh báo sự cố kỹ thuật và vượt ngưỡng vận hành tức thời.",
          "Chuẩn hóa dữ liệu hiện trường để cấp phát đồng bộ cho MES, OEE, QMS, EMS."
        ],
        hardwareTags: ["IIoT Gateway", "Fanless Box IPC", "Serial-to-ETH · Switch"],
        hardware: [
          "Industrial IIoT Gateway / Protocol Converter (Modbus, OPC UA, MQTT...).",
          "Máy tính công nghiệp không quạt (Fanless Box IPC) thu thập dữ liệu biên.",
          "Bộ chuyển đổi tín hiệu (Serial-to-Ethernet) & Switch mạng công nghiệp."
        ],
        hardwareCta: "Xem IIoT Gateway & Box IPC →",
        protocols: ["OPC UA / Modbus / MQTT", "Serial-to-Ethernet", "Store & Forward", "Central SCADA Alarm"]
      },
      en: {
        shortName: "SCADA / IIoT",
        code: "05 · SCADA / IIOT",
        mapTitle: "SCADA / IIOT",
        mapSub: "",
        hudTitle: "MONITORING & CONNECTIVITY (SCADA / IIOT)",
        hudChannel: "PLC · OPC UA · MQTT",
        hudTelemetry: "GATEWAY TELEMETRY",
        title: "Monitoring & Connectivity (SCADA / IIoT)",
        summary: "Multi-protocol connectivity to PLCs, sensors, and machines via Gateways; centralized operational monitoring and instant anomaly alerts.",
        metricVal: "Unified OT Data",
        metricCap: "Unify siloed shop-floor machinery into a standardized data backbone feeding upper plant management layers.",
        tourValue: "Unify isolated factory equipment over multi-protocol IIoT gateways, creating one standardized telemetry feed for upper-layer systems.",
        specs: { isa: "Level 1–2 – SCADA/IIoT", pilot: "2–4 weeks", infra: "IIoT Gateway & Box IPC" },
        features: [
          "Multi-protocol acquisition from PLCs, sensors, and controllers (Modbus, OPC UA, MQTT...).",
          "Centralized SCADA operational telemetry and machine health visualization.",
          "Instant threshold alarms and connectivity diagnostics across production areas.",
          "Data normalization layer feeding MES, OEE, QMS, and EMS reliably."
        ],
        hardwareTags: ["IIoT Gateway", "Fanless Box IPC", "Serial-to-ETH · Switch"],
        hardware: [
          "Industrial IIoT Gateways / Protocol Converters (Modbus, OPC UA, MQTT...).",
          "Fanless Industrial Box IPCs for rugged edge data acquisition.",
          "Serial-to-Ethernet converters and managed industrial Ethernet switches."
        ],
        hardwareCta: "Explore IIoT Gateways & Box IPCs →",
        protocols: ["OPC UA / Modbus / MQTT", "Serial-to-Ethernet", "Store & Forward", "Central SCADA Alarm"]
      }
    },
    edge_ai: {
      vi: {
        shortName: "Giải pháp Edge AI",
        code: "06 · EDGE AI",
        mapTitle: "GIẢI PHÁP EDGE AI",
        mapSub: "",
        hudTitle: "GIẢI PHÁP EDGE AI (AI VISION · HSE)",
        hudChannel: "EDGE GPU · AI VISION",
        hudTelemetry: "QC AOI · HSE SAFETY · EDGE",
        title: "Giải pháp Edge AI",
        summary: "Thị giác máy tính kiểm lỗi sản phẩm (AI Vision/QC); giám sát an toàn lao động (HSE); phân tích mô hình AI tại biên.",
        metricVal: "Xử lý tại biên",
        metricCap: "Tự động hóa các khâu kiểm tra phức tạp với độ trễ thấp, xử lý dữ liệu trực tiếp tại biên (Edge).",
        tourValue: "Tự động hóa các khâu kiểm tra ngoại quan (AI Vision/QC) và an toàn lao động (HSE) với độ trễ thấp nhờ phân tích mô hình AI tại biên.",
        specs: { isa: "Level 2 – Edge AI", pilot: "3–6 tuần", infra: "Edge AI IPC + Vision Cam" },
        features: [
          "Thị giác máy tính kiểm lỗi ngoại quan sản phẩm tự động (AI Vision / QC).",
          "Giám sát tuân thủ an toàn lao động & vùng nguy hiểm tại xưởng (HSE).",
          "Phân tích mô hình AI thời gian thực trực tiếp tại biên không phụ thuộc Cloud.",
          "Xuất tín hiệu kích loại sản phẩm lỗi ngay trên băng chuyền tốc độ cao."
        ],
        hardwareTags: ["Edge AI IPC (GPU)", "Vision Camera & Đèn", "Camera IP/AI (HSE)"],
        hardware: [
          "Máy tính biên tích hợp GPU (Edge AI IPC / AI Inference Box).",
          "Camera công nghiệp (Machine Vision Camera), ống kính & bộ đèn chuyên dụng (cho QC).",
          "Camera IP/AI chuyên dụng cho giám sát an toàn lao động (HSE)."
        ],
        hardwareCta: "Xem Edge AI IPC & Vision Camera →",
        protocols: ["Machine Vision AOI", "HSE Safety Analytics", "On-Edge AI Models", "Local GPU Inference"]
      },
      en: {
        shortName: "Edge AI",
        code: "06 · EDGE AI",
        mapTitle: "EDGE AI",
        mapSub: "",
        hudTitle: "EDGE AI (AI VISION · HSE ANALYTICS)",
        hudChannel: "EDGE GPU · AI VISION",
        hudTelemetry: "QC AOI · HSE SAFETY · EDGE",
        title: "Edge AI Solutions",
        summary: "Computer vision defect inspection (AI Vision/QC); workplace safety monitoring (HSE); real-time AI model inference directly at the edge.",
        metricVal: "On-Edge Latency",
        metricCap: "Automate complex visual inspections with ultra-low latency by running AI inference directly at the edge.",
        tourValue: "Automate complex visual QC inspection and workplace HSE monitoring with ultra-low latency by running AI models directly at the edge.",
        specs: { isa: "Level 2 – Edge AI", pilot: "3–6 weeks", infra: "Edge AI IPC + Vision Cam" },
        features: [
          "Automated Machine Vision surface and assembly inspection (AI Vision / QC).",
          "Real-time workplace safety and PPE compliance monitoring (HSE).",
          "On-edge AI model inference eliminating cloud round-trip delays and privacy risk.",
          "Direct reject I/O signaling on high-speed automated conveyor lines."
        ],
        hardwareTags: ["Edge AI IPC (GPU)", "Vision Cam & Lighting", "HSE IP/AI Camera"],
        hardware: [
          "GPU-accelerated Edge AI IPC / AI Inference Box deployed line-side.",
          "Industrial Machine Vision Cameras, precision lenses & lighting rigs (for QC).",
          "Dedicated IP/AI safety monitoring cameras for workplace HSE compliance."
        ],
        hardwareCta: "Explore Edge AI Boxes & Vision Cams →",
        protocols: ["Machine Vision AOI", "HSE Safety Analytics", "On-Edge AI Models", "Local GPU Inference"]
      }
    },
    wms_asrs: {
      vi: {
        shortName: "Kho WMS & ASRS",
        code: "07 · WMS & ASRS",
        mapTitle: "KHO WMS & ASRS",
        mapSub: "",
        hudTitle: "KHO THÔNG MINH (WMS & ASRS)",
        hudChannel: "WMS · WCS · AGV/AMR",
        hudTelemetry: "FIFO / FEFO · RFID GATE",
        title: "Kho thông minh (WMS & ASRS)",
        summary: "Quản lý nhập – xuất – tồn theo vị trí (FIFO/FEFO); tích hợp thiết bị AIDC/RFID; điều khiển hệ thống kho tự động (ASRS) và xe tự hành (AGV/AMR).",
        metricVal: "Tối ưu FIFO/ASRS",
        metricCap: "Tối ưu không gian lưu trữ, giảm sai sót kiểm kê và tăng tốc độ cấp phát vật tư cho sản xuất.",
        tourValue: "Tối ưu không gian lưu trữ theo chiều cao, giảm sai sót kiểm kê và tăng tốc độ cấp phát vật tư kịp thời cho sản xuất.",
        specs: { isa: "Level 2–3 – WMS/WCS", pilot: "6–10 tuần", infra: "PDA / RFID / ASRS & AMR" },
        features: [
          "Quản lý nhập – xuất – tồn theo sơ đồ vị trí, số lô và nguyên tắc FIFO / FEFO.",
          "Tích hợp thiết bị AIDC và cổng RFID kiểm soát xuất nhập tự động không dừng.",
          "Điều phối hệ thống kho tự động ASRS (Stacker Crane, Shuttle, Conveyor).",
          "Kết nối điều khiển đội xe tự hành AGV/AMR cấp phát vật tư cho chuyền sản xuất."
        ],
        hardwareTags: ["PDA / Xe nâng Terminal", "Cổng RFID Gate", "ASRS & AGV / AMR"],
        hardware: [
          "Thiết bị kiểm kho di động (PDA / Mobile Computer) & máy tính gắn xe nâng (Vehicle-Mount Terminal).",
          "Cổng đọc RFID (RFID Gate) tại cửa xuất/nhập kho & máy in tem nhãn.",
          "Hệ thống cơ khí – điều khiển ASRS (Crane, Shuttle, Conveyor) & xe tự hành AGV/AMR."
        ],
        hardwareCta: "Xem PDA, Cổng RFID & In nhãn →",
        protocols: ["FIFO / FEFO Bin Control", "RFID Dock Gate", "ASRS WCS Interface", "AGV / AMR Fleet Sync"]
      },
      en: {
        shortName: "WMS & ASRS",
        code: "07 · WMS & ASRS",
        mapTitle: "WMS & ASRS",
        mapSub: "",
        hudTitle: "SMART WAREHOUSE (WMS & ASRS)",
        hudChannel: "WMS · WCS · AGV/AMR",
        hudTelemetry: "FIFO / FEFO · RFID GATE",
        title: "Smart Warehouse (WMS & ASRS)",
        summary: "Manage location-based receiving, putaway, and picking (FIFO/FEFO); integrate AIDC/RFID hardware; orchestrate ASRS cranes and AGV/AMR fleets.",
        metricVal: "FIFO & ASRS Flow",
        metricCap: "Maximize storage density, reduce inventory counting errors, and accelerate material feeding to production.",
        tourValue: "Maximize warehouse density, eliminate manual inventory discrepancies, and accelerate just-in-time line feeding.",
        specs: { isa: "Level 2–3 – WMS/WCS", pilot: "6–10 weeks", infra: "PDA / RFID / ASRS & AMR" },
        features: [
          "Location-level inventory tracking enforcing strict FIFO / FEFO and lot rules.",
          "Seamless integration with rugged PDAs, label printers, and automated RFID dock portals.",
          "Real-time WCS orchestration of ASRS stacker cranes, shuttles, and conveyors.",
          "Automated AGV / AMR material dispatch between storage zones and production lines."
        ],
        hardwareTags: ["PDA / Vehicle Terminal", "RFID Dock Gate", "ASRS & AGV / AMR"],
        hardware: [
          "Rugged mobile PDAs and forklift Vehicle-Mount Terminals.",
          "Warehouse RFID Dock Gates and industrial barcode/RFID label printers.",
          "ASRS automated storage machinery (Cranes, Shuttles, Conveyors) & AGV/AMR vehicles."
        ],
        hardwareCta: "Explore Warehouse PDAs & RFID →",
        protocols: ["FIFO / FEFO Bin Control", "RFID Dock Gate", "ASRS WCS Interface", "AGV / AMR Fleet Sync"]
      }
    },
    ems: {
      vi: {
        shortName: "Năng lượng EMS",
        code: "08 · NĂNG LƯỢNG EMS",
        mapTitle: "NĂNG LƯỢNG EMS",
        mapSub: "",
        hudTitle: "QUẢN LÝ NĂNG LƯỢNG (EMS / ESG)",
        hudChannel: "EMS · UTILITY · ESG",
        hudTelemetry: "ELECTRIC · AIR · WATER · STEAM",
        title: "Quản lý Năng lượng (EMS)",
        summary: "Giám sát tiêu thụ điện, nước, khí nén, hơi theo từng khu vực/dây chuyền; cảnh báo quá tải và bất thường; xuất báo cáo tiêu chuẩn ESG.",
        metricVal: "Chuẩn báo cáo ESG",
        metricCap: "Tối ưu hóa chi phí năng lượng, giảm phát thải và hỗ trợ kiểm kê khí nhà kính.",
        tourValue: "Tối ưu hóa chi phí điện – nước – khí nén – hơi, giảm phát thải và tự động hóa số liệu kiểm kê khí nhà kính chuẩn ESG.",
        specs: { isa: "Level 2–3 – EMS/ESG", pilot: "3–4 tuần", infra: "Power & Flow Meters" },
        features: [
          "Giám sát tiêu thụ điện, nước, khí nén, hơi theo từng khu vực và dây chuyền.",
          "Phát hiện tải bất thường, chạy không tải và cảnh báo ngưỡng quá tải tức thời.",
          "Phân tích định mức năng lượng trên từng đơn vị sản phẩm hoặc lô sản xuất.",
          "Xuất báo cáo tiêu chuẩn ESG hỗ trợ kiểm kê khí nhà kính nhà máy."
        ],
        hardwareTags: ["Power Meter · CT", "Flow Meter", "Energy Gateway"],
        hardware: [
          "Đồng hồ đo điện đa năng (Power Meter) & biến dòng (CT kẹp/đúc).",
          "Lưu lượng kế (Flow Meter) cho nước, khí nén, hơi, gas.",
          "Bộ tập trung dữ liệu năng lượng (Energy Gateway / Data Logger)."
        ],
        hardwareCta: "Xem Đồng hồ điện & Gateway EMS →",
        protocols: ["Power & Utility Metering", "Overload & Leak Alerts", "Energy per Unit KPI", "ESG / GHG Reporting"]
      },
      en: {
        shortName: "Energy EMS",
        code: "08 · ENERGY EMS",
        mapTitle: "ENERGY EMS",
        mapSub: "",
        hudTitle: "ENERGY MANAGEMENT (EMS / ESG)",
        hudChannel: "EMS · UTILITY · ESG",
        hudTelemetry: "ELECTRIC · AIR · WATER · STEAM",
        title: "Energy Management System (EMS)",
        summary: "Monitor electricity, water, compressed air, and steam by zone or line; trigger overload and anomaly alerts; export ESG-ready reports.",
        metricVal: "ESG Audit Ready",
        metricCap: "Optimize utility costs, cut emissions, and support plant-wide greenhouse gas accounting.",
        tourValue: "Optimize electricity, water, compressed air, and steam spend while cutting emissions and automating ESG greenhouse-gas reports.",
        specs: { isa: "Level 2–3 – EMS/ESG", pilot: "3–4 weeks", infra: "Power & Flow Meters" },
        features: [
          "Meter electricity, water, compressed air, steam, and gas per area or production line.",
          "Real-time alerts for peak overload, idle-load waste, and abnormal consumption spikes.",
          "Calculate specific utility intensity per unit produced or manufacturing batch.",
          "Export audit-ready ESG reports supporting plant-wide GHG emissions accounting."
        ],
        hardwareTags: ["Power Meter & CT", "Utility Flow Meter", "Energy Data Logger"],
        hardware: [
          "Multifunction Power Meters and split-core / solid-core Current Transformers (CT).",
          "Industrial Flow Meters for water, compressed air, steam, and gas utilities.",
          "Energy data concentrators (Energy Gateway / Industrial Data Logger)."
        ],
        hardwareCta: "Explore EMS Power Meters & Loggers →",
        protocols: ["Power & Utility Metering", "Overload & Leak Alerts", "Energy per Unit KPI", "ESG / GHG Reporting"]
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
      vi: ["Case study: Linh kiện ô tô", "MES + OEE cho 12 chuyền lắp ráp", "Kết nối 85 máy qua Advantech UNO-2484G, trạm Panel PC TPC-1551T và camera Cognex In-Sight 2800 giúp tăng 18% OEE sau 6 tháng."],
      en: ["Case Study: Automotive Components", "MES + OEE for 12 Assembly Lines", "Connected 85 machines via Advantech UNO-2484G, Panel PC TPC-1551T, and Cognex In-Sight 2800 vision cameras, boosting OEE by 18% within 6 months."]
    },
    fnb: {
      vi: ["Case study: Thực phẩm xuất khẩu", "Truy xuất từ vùng nguyên liệu đến container", "Mã hóa GS1 qua máy in TSC MH241T, đầu đọc Cognex DataMan 280 và PDA Honeywell CK65; truy xuất một lô dưới 30 giây."],
      en: ["Case Study: Food Export", "Farm-to-Container GS1 Traceability", "Full GS1 serialization with TSC MH241T printers, Cognex DataMan 280 readers, and Honeywell CK65 PDAs, enabling <30s lot lookups."]
    },
    pharma: {
      vi: ["Case study: Dược phẩm GMP", "Hồ sơ lô điện tử (eBR)", "Số hóa 140 biểu mẫu trên trạm IP66 Advantech TPC-1551T, máy in Honeywell PX940 và đồng hồ ABB M4M 30, rút ngắn 60% thời gian duyệt lô."],
      en: ["Case Study: GMP Pharmaceuticals", "Electronic Batch Records (eBR)", "Digitized 140 batch & QC forms on IP66 Advantech TPC-1551T stations with Honeywell PX940 printers and ABB M4M 30 power meters, cutting batch release time by 60%."]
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

      // 1.5. Nếu trang được render SSR với ngôn ngữ cố định (data-ssr-lang), giữ đúng ngôn ngữ SSR
      // (đảm bảo Googlebot IP/múi giờ nước ngoài không bị đổi trang tiếng Việt sang tiếng Anh)
      const ssrLang = document.documentElement && document.documentElement.getAttribute("data-ssr-lang");
      if (ssrLang === "vi" || ssrLang === "en") return ssrLang;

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
      if (document.documentElement && document.documentElement.hasAttribute("data-ssr-lang")) return;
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

    function fetchWithTimeout(url, ms) {
      if (typeof AbortController !== "function") {
        return fetch(url, { cache: "no-store" });
      }
      const ctrl = new AbortController();
      const timer = setTimeout(function () { ctrl.abort(); }, ms || 2500);
      return fetch(url, { cache: "no-store", signal: ctrl.signal }).finally(function () {
        clearTimeout(timer);
      });
    }

    // Gọi Geo-IP siêu nhẹ (api.country.is), timeout 2.5s, lỗi tự fallback sang geojs.io
    fetchWithTimeout("https://api.country.is/", 2500)
      .then(function (res) {
        if (!res.ok) throw new Error("GeoIP primary failed");
        return res.json();
      })
      .then(function (data) {
        if (data && data.country) applyCountryCode(data.country);
      })
      .catch(function () {
        fetchWithTimeout("https://get.geojs.io/v1/ip/country.json", 2500)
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
