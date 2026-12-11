/**
 * DFS — Cấu hình Trung tâm Hình ảnh, Video & Thiết bị Hệ sinh thái 8 Giải pháp
 * --------------------------------------------------------------------------
 * Bạn CHỈ CẦN SỬA TRONG FILE NÀY để thay đổi bất kỳ thông tin nào (không cần sửa index.html):
 *
 * A. DANH MỤC THIẾT BỊ NỔI BẬT (`featuredProducts` - Mảng các thiết bị):
 *    Mỗi thiết bị là một đối tượng `{ ... }` gồm các trường dễ chỉnh sửa:
 *      - `id`: Mã định danh duy nhất (không trùng nhau).
 *      - `image`: Đường dẫn ảnh sản phẩm (`assets/images/products/...`).
 *      - `href`: Đường dẫn trang đích khi bấm xem thiết bị (VD: "Products.html?cat=edge#catalog").
 *      - `solutions`: Mảng ID các giải pháp liên quan từ danh sách 8 giải pháp:
 *          "mes_core" | "oee" | "pdm" | "traceability" | "scada_iiot" | "edge_ai" | "wms_asrs" | "ems"
 *        -> Vừa hiện nhãn giải pháp trên thẻ sản phẩm, vừa tự động chọn thiết bị hiển thị trên 2 cánh vòng 3D!
 *      - `tag`: Nhãn ngắn hiển thị góc trên ảnh khi nổi trên sân khấu 3D (`{ vi: "...", en: "..." }`).
 *      - `title`: Tên thiết bị (`{ vi: "...", en: "..." }`).
 *      - `desc`: Mô tả ngắn hiển thị trên thẻ thiết bị (`{ vi: "...", en: "..." }`).
 *
 * B. CẤU HÌNH 8 GIẢI PHÁP (`modules.<id>`):
 *    - `video` / `poster` / `cardImage` / `detailImage`: Media cho từng giải pháp.
 *    - `spotlights` *(Tùy chọn)*: Ghi rõ `["id_trai", "id_phai"]` nếu muốn ép thứ tự Trái/Phải;
 *      nếu để trống `[]` hoặc bỏ qua, hệ thống sẽ tự lấy 2 thiết bị có gắn ID giải pháp đó trong `featuredProducts[].solutions`.
 */
window.DFS_ECO_MEDIA = {
  background: "assets/images/solutions/factory-cutaway-bg.jpg?v=20261225",
  featuredProducts: [
    {
      id: "panel",
      image: "assets/images/products/panel-pc-hmi.jpg",
      href: "Products.html?cat=panel#catalog",
      solutions: ["mes_core", "oee", "edge_ai"],
      tag: { vi: "TRẠM VẬN HÀNH", en: "OPERATOR HMI" },
      title: { vi: "Industrial Panel PC / HMI", en: "Industrial Panel PC / HMI" },
      desc: {
        vi: "Trạm thao tác cảm ứng công nghiệp gắn đầu chuyền cho điều độ MES, e-SOP và hiển thị OEE.",
        en: "Line-side rugged industrial touchscreen terminals for MES dispatching, e-SOPs, and live OEE."
      }
    },
    {
      id: "vision",
      image: "assets/images/products/edge-ai-vision.jpg",
      href: "Products.html?cat=vision#catalog",
      solutions: ["edge_ai"],
      tag: { vi: "EDGE AI · VISION", en: "EDGE AI · VISION" },
      title: { vi: "Edge AI IPC / Machine Vision Camera", en: "Edge AI IPC / Machine Vision Camera" },
      desc: {
        vi: "Máy tính biên tích hợp GPU và camera công nghiệp kiểm lỗi ngoại quan & suy luận AI tại biên.",
        en: "GPU-accelerated Edge IPCs paired with industrial vision cameras for inline defect inspection."
      }
    },
    {
      id: "gateway",
      image: "assets/images/products/ecu-1051-gateway.jpg",
      href: "Products.html?cat=edge#catalog",
      solutions: ["mes_core", "scada_iiot", "pdm", "ems"],
      tag: { vi: "ADVANTECH ECU-1051", en: "ADVANTECH ECU-1051" },
      title: { vi: "Advantech ECU-1051 IIoT Gateway", en: "Advantech ECU-1051 IIoT Gateway" },
      desc: {
        vi: "Cổng kết nối IIoT DIN-rail Advantech ECU-1051 thu thập dữ liệu PLC, Modbus, OPC UA, MQTT.",
        en: "DIN-rail Advantech ECU-1051 IIoT gateway collecting live PLC, Modbus, OPC UA, and MQTT telemetry."
      }
    },
    {
      id: "printer",
      image: "assets/images/products/honeywell-barcode-printer.jpg",
      href: "Products.html?cat=printer#catalog",
      solutions: ["wms_asrs"],
      tag: { vi: "HONEYWELL PRINTER", en: "HONEYWELL PRINTER" },
      title: { vi: "Máy in Barcode công nghiệp Honeywell", en: "Honeywell Industrial Barcode Printer" },
      desc: {
        vi: "Máy in tem mã vạch công nghiệp Honeywell tốc độ cao cho định danh GS1 và nhãn kho vận.",
        en: "High-speed Honeywell industrial barcode label printers for GS1 traceability and warehouse labels."
      }
    },
    {
      id: "remote_io",
      image: "assets/images/products/advantech-remote-io.jpg",
      href: "Products.html?cat=edge#catalog",
      solutions: ["oee", "pdm", "scada_iiot"],
      tag: { vi: "ADVANTECH REMOTE I/O", en: "ADVANTECH REMOTE I/O" },
      title: { vi: "Remote I/O công nghiệp Advantech (ADAM)", en: "Advantech Industrial Remote I/O (ADAM)" },
      desc: {
        vi: "Mô-đun Advantech ADAM thu thập tín hiệu chạy/dừng máy, cảm biến đếm OEE và cảnh báo Andon.",
        en: "Advantech ADAM Ethernet Remote I/O capturing machine run/stop status, OEE counts, and Andon."
      }
    },
    {
      id: "ems",
      image: "assets/images/products/selec-meter-ilec-ct.jpg",
      href: "Products.html?cat=energy#catalog",
      solutions: ["ems"],
      tag: { vi: "SELEC · CT ILEC", en: "SELEC · ILEC CT" },
      title: { vi: "Đồng hồ Selec & Biến dòng CT ILEC", en: "Selec Power Meter & ILEC CT" },
      desc: {
        vi: "Đồng hồ đa năng Selec kết hợp biến dòng CT ILEC giám sát điện năng phục vụ tối ưu EMS & ESG.",
        en: "Selec multifunction meters paired with ILEC current transformers for line-level EMS & ESG."
      }
    },
    {
      id: "scanner",
      image: "assets/images/products/barcode-scanner.jpg",
      href: "Products.html?cat=aidc#catalog",
      solutions: ["traceability", "wms_asrs"],
      tag: { vi: "BARCODE SCANNER", en: "BARCODE SCANNER" },
      title: { vi: "Đầu đọc Barcode công nghiệp", en: "Industrial Barcode Scanner" },
      desc: {
        vi: "Đầu đọc 1D/2D/DPM cầm tay và cố định trên băng tải phục vụ truy xuất nguồn gốc & kiểm kho.",
        en: "Rugged handheld and conveyor fixed 1D/2D/DPM barcode scanners for traceability and WMS dispatch."
      }
    },
    {
      id: "laser",
      image: "assets/images/products/laser-marking-machine.jpg",
      href: "Products.html?cat=vision#catalog",
      solutions: ["traceability"],
      tag: { vi: "FIBER LASER", en: "FIBER LASER" },
      title: { vi: "Máy khắc Laser công nghiệp", en: "Industrial Laser Marking System" },
      desc: {
        vi: "Hệ thống khắc Laser trực tiếp mã DataMatrix/QR trên kim loại & vỏ hộp số đồng bộ PO từ ERP.",
        en: "Inline fiber laser marking engraving permanent DataMatrix/QR codes synced with ERP orders."
      }
    }
  ],
  modules: {
    mes_core: {
      cardImage: "assets/images/solutions/modules/mes_core.svg?v=20261225",
      video: "assets/videos/solutions/01-mes-core.mp4",
      poster: "assets/images/solutions/factory-cutaway-bg.jpg?v=20261225",
      detailImage: ""
    },
    oee: {
      cardImage: "assets/images/solutions/modules/oee.svg?v=20261225",
      video: "assets/videos/solutions/02-oee.mp4",
      poster: "assets/images/solutions/factory-cutaway-bg.jpg?v=20261225",
      detailImage: ""
    },
    pdm: {
      cardImage: "assets/images/solutions/modules/pdm.svg?v=20261227",
      video: "assets/videos/solutions/03-pdm.mp4",
      poster: "assets/images/solutions/factory-cutaway-bg.jpg?v=20261225",
      detailImage: "",
      spotlights: ["remote_io", "gateway"]
    },
    traceability: {
      cardImage: "assets/images/solutions/modules/traceability.svg?v=20261225",
      video: "assets/videos/solutions/04-traceability.mp4",
      poster: "assets/images/solutions/factory-cutaway-bg.jpg?v=20261225",
      detailImage: "",
      spotlights: ["laser", "scanner"]
    },
    scada_iiot: {
      cardImage: "assets/images/solutions/modules/scada_iiot.svg?v=20261225",
      video: "assets/videos/solutions/05-scada-iiot.mp4",
      poster: "assets/images/solutions/factory-cutaway-bg.jpg?v=20261225",
      detailImage: ""
    },
    edge_ai: {
      cardImage: "assets/images/solutions/modules/edge_ai.svg?v=20261225",
      video: "assets/videos/solutions/06-edge-ai.mp4",
      poster: "assets/images/solutions/factory-cutaway-bg.jpg?v=20261225",
      detailImage: "",
      spotlights: ["vision", "panel"]
    },
    wms_asrs: {
      cardImage: "assets/images/solutions/modules/wms_asrs.svg?v=20261225",
      video: "assets/videos/solutions/07-wms-asrs.mp4",
      poster: "assets/images/solutions/factory-cutaway-bg.jpg?v=20261225",
      detailImage: ""
    },
    ems: {
      cardImage: "assets/images/solutions/modules/ems.svg?v=20261225",
      video: "assets/videos/solutions/08-ems.mp4",
      poster: "assets/images/solutions/factory-cutaway-bg.jpg?v=20261225",
      detailImage: "",
      spotlights: ["ems", "gateway"]
    }
  }
};
