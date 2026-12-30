/**
 * DFS — Danh mục Phần mềm & Thiết bị Chính hãng của Các Hãng Đối Tác
 * -------------------------------------------------------------------
 * - Không chứa mã giả lập DFS-HW-*, không bán PLC, không bán phần cứng Andon/Robot.
 * - Tự động lọc theo trạng thái `enabled` của chính sản phẩm VÀ của hãng trong partners.js.
 * - Đánh dấu `featuredOnHome: true` để đưa model lên Khối Đối tác & Thiết bị trên index.html.
 */
(function (global) {
  'use strict';

  var CATEGORIES = /* DFS_CATEGORIES_START */ [
    {
      "id": "software",
      "name": "Phần mềm DFS Smart Factory",
      "shortName": "Phần mềm DFS",
      "desc": "Các phân hệ phần mềm lõi điều hành sản xuất, chất lượng, năng lượng, bảo trì và kho thông minh."
    },
    {
      "id": "edge",
      "name": "Edge Computing & IIoT Gateway",
      "shortName": "Edge & IIoT",
      "desc": "Máy tính công nghiệp không quạt, Edge AI Box và Gateway thu thập – chuẩn hóa dữ liệu từ hiện trường."
    },
    {
      "id": "panel",
      "name": "Màn hình công nghiệp & Panel PC",
      "shortName": "Panel PC / HMI",
      "desc": "Trạm thao tác cảm ứng chuẩn công nghiệp IP65/IP66 gắn trực tiếp tại chuyền cho công nhân và QC."
    },
    {
      "id": "vision",
      "name": "Thị giác máy AI Vision & Đọc mã DPM",
      "shortName": "AI Vision & DPM",
      "desc": "Camera thông minh AI Vision (AOI/OCR) và đầu đọc mã vạch cố định tốc độ cao trên băng tải."
    },
    {
      "id": "aidc",
      "name": "Máy quét mã vạch, PDA & UHF RFID",
      "shortName": "Barcode · PDA · RFID",
      "desc": "Thiết bị quét 2D/DPM cầm tay, máy kiểm kho Android công nghiệp và đầu đọc UHF RFID."
    },
    {
      "id": "printer",
      "name": "Máy in nhãn công nghiệp chuẩn GS1",
      "shortName": "Máy in nhãn GS1",
      "desc": "Máy in tem mã vạch công nghiệp 300/600 DPI, tích hợp kiểm mã tự động và mã hóa thẻ RFID."
    },
    {
      "id": "energy",
      "name": "Đồng hồ & Cảm biến Năng lượng EMS",
      "shortName": "Đo năng lượng EMS",
      "desc": "Đồng hồ đo điện năng 3 pha, cảm biến đo dòng không dây và bộ giám sát tủ điện thông minh."
    },
    {
      "id": "network",
      "name": "Thiết bị Mạng công nghiệp (Network)",
      "shortName": "Network",
      "desc": "Switch Ethernet công nghiệp, Managed OT Switch chuẩn PROFINET / IEC 62443 phân vùng mạng dây chuyền."
    }
  ] /* DFS_CATEGORIES_END */;

  var SOLUTIONS = /* DFS_SOLUTIONS_START */ [
    {
      "id": "production",
      "name": "Sản xuất (MES / SFT / OEE)",
      "shortName": "MES / SFT / OEE"
    },
    {
      "id": "quality_trace",
      "name": "Edge AI & Chất lượng / Truy vết",
      "shortName": "AI / QMS / GS1"
    },
    {
      "id": "ems",
      "name": "Quản lý năng lượng (EMS)",
      "shortName": "EMS / ESG"
    },
    {
      "id": "cmms",
      "name": "Bảo trì & Thiết bị (CMMS / PdM)",
      "shortName": "CMMS / PdM"
    },
    {
      "id": "wms_asrs",
      "name": "Kho thông minh (WMS & ASRS)",
      "shortName": "WMS & ASRS"
    }
  ] /* DFS_SOLUTIONS_END */;

  var ITEMS = /* DFS_ITEMS_START */ [
    {
      "sku": "DFS-SW-MES",
      "slug": "dfs-sw-mes",
      "name": "DFS MES / SFT / OEE Suite",
      "brandId": "dfs",
      "categoryId": "software",
      "solutions": [
        "production"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "CORE SOFTWARE",
      "summary": "Hợp nhất điều hành lệnh sản xuất (MES), theo dõi công đoạn hiện trường (SFT) và giám sát hiệu suất thiết bị OEE thời gian thực, đồng bộ hai chiều với ERP.",
      "specs": [
        {
          "label": "Kiến trúc chuẩn",
          "value": "ISA-95 Level 3 · Web & HMI Touch"
        },
        {
          "label": "Kết nối OT/IT",
          "value": "OPC UA · MQTT · REST API · SAP/Odoo"
        },
        {
          "label": "Triển khai",
          "value": "On-premise tại nhà máy hoặc Private Cloud"
        },
        {
          "label": "Hiệu quả điển hình",
          "value": "+15–25% OEE · -90% thời gian lập báo cáo ca"
        }
      ],
      "applications": [
        "Điều độ lệnh sản xuất (Work Order) & cấp phát đúng định mức BOM",
        "Hiển thị e-SOP, ghi nhận sản lượng OK/NG và WIP tại Panel PC đầu chuyền",
        "Đo tự động Availability – Performance – Quality và phân tích Pareto dừng máy"
      ],
      "dfsIntegration": "Đóng vai trò phần mềm điều hành trung tâm, nhận dữ liệu trực tiếp từ Edge Gateway, Panel PC và hệ thống quét mã của các hãng đối tác.",
      "image": "",
      "datasheetUrl": "index.html?sol=production#solutions",
      "en": {
        "name": "DFS MES / SFT / OEE Suite"
      }
    },
    {
      "sku": "DFS-SW-TRACE",
      "slug": "dfs-sw-trace",
      "name": "DFS Quality & GS1 Traceability",
      "brandId": "dfs",
      "categoryId": "software",
      "solutions": [
        "quality_trace"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "GS1 · 21 CFR",
      "summary": "Quản lý chất lượng IQC/IPQC/OQC, biểu đồ SPC, kiểm soát lỗi ngoại quan bằng Edge AI và phả hệ truy xuất nguồn gốc xuôi/ngược chuẩn GS1 trong dưới 30 giây.",
      "specs": [
        {
          "label": "Chuẩn định danh",
          "value": "GS1-128 · GTIN · SSCC · QR · DataMatrix"
        },
        {
          "label": "Kiểm soát chất lượng",
          "value": "SPC (Cp/Cpk) · NCR · CAPA · 8D · Auto Lot Hold"
        },
        {
          "label": "Tuân thủ xuất khẩu",
          "value": "TCVN 12850 · EU/US/JP · 21 CFR Part 11"
        },
        {
          "label": "Tốc độ khoanh vùng",
          "value": "< 30 giây truy xuất toàn bộ phả hệ lô hàng"
        }
      ],
      "applications": [
        "Liên kết cha–con: Đơn vị → Hộp → Thùng → Pallet (Aggregation)",
        "Thu nhận ảnh & kết quả PASS/FAIL từ camera AI Vision Cognex và đầu đọc DPM",
        "Tổng hợp hồ sơ lô điện tử (eBR/eDHR) phục vụ audit GMP, IATF 16949, HACCP"
      ],
      "dfsIntegration": "Điều khiển trực tiếp lệnh in tem GS1 xuống máy in TSC/Honeywell, đọc phản hồi từ đầu đọc Cognex/Honeywell và khóa lô tự động khi có sai lệch.",
      "image": "",
      "datasheetUrl": "index.html?sol=quality_trace#solutions",
      "en": {
        "name": "DFS Quality & GS1 Traceability"
      }
    },
    {
      "sku": "DFS-SW-EMS",
      "slug": "dfs-sw-ems",
      "name": "DFS Energy Management (EMS / ESG)",
      "brandId": "dfs",
      "categoryId": "software",
      "solutions": [
        "ems"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "ISO 50001 · ESG",
      "summary": "Giám sát phụ tải điện, nước, khí nén, hơi và điện mặt trời áp mái theo từng dây chuyền/lệnh sản xuất; cảnh báo phụ tải đỉnh và xuất báo cáo phát thải CO₂.",
      "specs": [
        {
          "label": "Chỉ số theo dõi",
          "value": "kW · kWh · cosφ · Sóng hài · Peak Demand"
        },
        {
          "label": "Định mức sản phẩm",
          "value": "kWh / đơn vị sản phẩm & kWh / lệnh sản xuất"
        },
        {
          "label": "Chuẩn tích hợp",
          "value": "Modbus TCP/RTU · MQTT · OPC UA"
        },
        {
          "label": "Tiêu chuẩn báo cáo",
          "value": "ISO 50001 · Kiểm kê khí nhà kính Scope 1–2"
        }
      ],
      "applications": [
        "Phát hiện thiết bị chạy không tải, lệch pha và rò rỉ khí nén ngoài giờ",
        "Phân bổ chi phí điện năng thực tế vào giá thành từng lô sản phẩm",
        "Tự động lập báo cáo kiểm kê carbon ESG cho đối tác xuất khẩu"
      ],
      "dfsIntegration": "Thu thập dữ liệu trực tiếp từ đồng hồ đa năng Schneider PowerLogic, Siemens SENTRON và ABB M4M/B23 qua Edge Gateway hoặc Panel Server.",
      "image": "",
      "datasheetUrl": "index.html?sol=ems#solutions",
      "en": {
        "name": "DFS Energy Management (EMS / ESG)"
      }
    },
    {
      "sku": "DFS-SW-CMMS",
      "slug": "dfs-sw-cmms",
      "name": "DFS Maintenance & Reliability (CMMS / PdM)",
      "brandId": "dfs",
      "categoryId": "software",
      "solutions": [
        "cmms"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "PM / PDM",
      "summary": "Quản lý lý lịch thiết bị, lập lịch bảo trì phòng ngừa (PM) theo giờ chạy thực tế của máy và phát phiếu sửa chữa, quản lý vật tư dự phòng trên di động.",
      "specs": [
        {
          "label": "Chiến lược bảo trì",
          "value": "PM theo giờ chạy · PdM cảnh báo bất thường"
        },
        {
          "label": "Chỉ số tin cậy",
          "value": "MTBF · MTTR · Tỷ lệ hoàn thành PM"
        },
        {
          "label": "Biểu mẫu số",
          "value": "Checklist 5S · Nhật ký ca · Chữ ký số"
        },
        {
          "label": "Hiệu quả điển hình",
          "value": "-30% thời gian dừng máy ngoài kế hoạch"
        }
      ],
      "applications": [
        "Tự động kích hoạt phiếu bảo trì khi giờ chạy máy từ Edge đạt ngưỡng",
        "Quét mã QR/RFID tài sản bằng PDA để xem lịch sử sửa chữa tại chỗ",
        "Số hóa toàn bộ biểu mẫu kiểm tra đầu ca thay cho hồ sơ giấy"
      ],
      "dfsIntegration": "Đồng bộ giờ chạy thực tế từ OEE/Edge và cho phép kỹ thuật viên cập nhật phiếu công việc trực tiếp trên Panel PC hoặc Honeywell PDA.",
      "image": "",
      "datasheetUrl": "index.html?sol=cmms#solutions",
      "en": {
        "name": "DFS Maintenance & Reliability (CMMS / PdM)"
      }
    },
    {
      "sku": "DFS-SW-WMS",
      "slug": "dfs-sw-wms",
      "name": "DFS Smart Warehouse (WMS / WCS)",
      "brandId": "dfs",
      "categoryId": "software",
      "solutions": [
        "wms_asrs"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "FIFO / FEFO",
      "summary": "Quản trị kho nguyên liệu, bán thành phẩm và thành phẩm chính xác theo lô, hạn dùng và sơ đồ vị trí kệ; đồng bộ cấp liệu đúng lúc (JIT) cho dây chuyền sản xuất.",
      "specs": [
        {
          "label": "Quy tắc xuất kho",
          "value": "FIFO · FEFO · Chỉ định lô theo trạng thái QC"
        },
        {
          "label": "Định danh kho",
          "value": "Barcode 1D/2D · SSCC Pallet · UHF RFID"
        },
        {
          "label": "Tích hợp hệ thống",
          "value": "ERP ↔ DFS WMS ↔ WCS / Hệ thống kệ tự động"
        },
        {
          "label": "Độ chính xác tồn",
          "value": "99,8% khi quét mã toàn trình nhập–xuất–chuyển"
        }
      ],
      "applications": [
        "Nhập – xuất – kiểm kê kho bằng PDA công nghiệp và cổng UHF RFID",
        "Chia soạn vật tư theo lệnh sản xuất (Kitting) và cấp liệu cho chuyền",
        "Đối soát tồn kho tức thời giữa hiện trường kho và phần mềm ERP"
      ],
      "dfsIntegration": "Chạy ứng dụng kiểm kho trên PDA Honeywell, đọc hàng loạt bằng đầu đọc RFID Honeywell và phát lệnh in nhãn vị trí/SSCC qua máy in TSC.",
      "image": "",
      "datasheetUrl": "index.html?sol=wms_asrs#solutions",
      "en": {
        "name": "DFS Smart Warehouse (WMS / WCS)"
      }
    },
    {
      "sku": "UNO-2484G",
      "slug": "advantech-uno-2484g",
      "name": "Advantech UNO-2484G Industrial Edge IPC",
      "brandId": "advantech",
      "categoryId": "edge",
      "solutions": [
        "production",
        "quality_trace",
        "cmms"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "EDGE IPC",
      "summary": "Máy tính nhúng công nghiệp không quạt hiệu năng cao, chịu nhiệt dải rộng để chạy cục bộ DFS Edge Broker, thu thập dữ liệu đa dây chuyền và lưu đệm không mất dữ liệu.",
      "specs": [
        {
          "label": "Bộ xử lý",
          "value": "Intel Core i5 / i7 công nghiệp không quạt"
        },
        {
          "label": "Cổng kết nối",
          "value": "4× GbE LAN · 4× RS-232/422/485 · 4× USB 3.0"
        },
        {
          "label": "Lưu trữ & Đệm",
          "value": "2× M.2 / 2.5\" SSD hỗ trợ RAID / Store & Forward"
        },
        {
          "label": "Nhiệt độ hoạt động",
          "value": "-20°C đến 60°C · Vỏ nhôm tản nhiệt DIN/Wall"
        }
      ],
      "applications": [
        "Làm máy chủ biên (Edge Server) cho phân xưởng 10–30 máy sản xuất",
        "Lưu đệm dữ liệu sản lượng & chất lượng cục bộ khi rớt mạng nội bộ",
        "Kết nối đồng thời cổng cân điện tử RS-232, máy quét và màn hình HMI"
      ],
      "dfsIntegration": "Chạy trực tiếp DFS Edge Service bằng Docker, thu thập tín hiệu dây chuyền và đồng bộ hai chiều lên máy chủ DFS MES.",
      "image": "",
      "datasheetUrl": "https://www.advantech.com/en/products/gf-5u7v/uno-2484g/mod_1a951811-77a9-45a6-9a35-c3c13c29992b",
      "en": {
        "name": "Advantech UNO-2484G Industrial Edge IPC"
      }
    },
    {
      "sku": "MIC-733-AO",
      "slug": "advantech-mic-733-ao",
      "name": "Advantech MIC-733-AO Edge AI Box (Jetson Orin)",
      "brandId": "advantech",
      "categoryId": "edge",
      "solutions": [
        "quality_trace",
        "cmms"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "EDGE AI · 100 TOPS",
      "summary": "Hệ thống suy luận AI công nghiệp tích hợp NVIDIA Jetson AGX Orin, thiết kế không quạt chống bụi cho bài toán thị giác máy đa camera và giám sát an toàn xưởng theo thời gian thực.",
      "specs": [
        {
          "label": "Nền tảng AI",
          "value": "NVIDIA Jetson AGX Orin (lên tới 200/275 TOPS)"
        },
        {
          "label": "Cổng Camera",
          "value": "Tùy chọn 4–8 cổng PoE GbE / USB3 cho Vision Cam"
        },
        {
          "label": "Vỏ & Nguồn",
          "value": "Fanless nhôm đúc · Nguồn 12–24VDC công nghiệp"
        },
        {
          "label": "Độ trễ suy luận",
          "value": "< 50ms xử lý hoàn toàn tại biên (On-premise)"
        }
      ],
      "applications": [
        "Chạy mô hình AI kiểm tra lỗi bề mặt, đếm thiếu linh kiện trên nhiều góc camera",
        "Giám sát tuân thủ bảo hộ PPE và vùng an toàn khu vực sản xuất",
        "Phân tích chuỗi thời gian phát hiện bất thường thiết bị ngay tại dây chuyền"
      ],
      "dfsIntegration": "Đẩy ảnh lỗi và sự kiện cảnh báo trực tiếp vào phân hệ DFS QMS/NCR và CMMS mà không cần truyền luồng video thô ra ngoài.",
      "image": "",
      "datasheetUrl": "https://www.advantech.com/en/products/edge-ai-systems/mic-733-ao/mod_b1365933-e94e-4313-8c1e-69506a2978d3",
      "en": {
        "name": "Advantech MIC-733-AO Edge AI Box"
      }
    },
    {
      "sku": "ECU-1251",
      "slug": "advantech-ecu-1251",
      "name": "Advantech ECU-1251 IIoT Edge Gateway",
      "brandId": "advantech",
      "categoryId": "edge",
      "solutions": [
        "production",
        "ems",
        "cmms"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "IIOT GATEWAY",
      "summary": "Bộ thu thập dữ liệu IIoT gắn DIN-rail nhỏ gọn, chuyên chuyển đổi các giao thức công nghiệp tại máy và đồng hồ đo sang MQTT/OPC UA về nền tảng DFS.",
      "specs": [
        {
          "label": "Giao thức hỗ trợ",
          "value": "Modbus RTU/TCP · OPC UA · MQTT · BACnet"
        },
        {
          "label": "Cổng truyền thông",
          "value": "2× Ethernet · 4× RS-232/485 cách ly · Khe 4G/LTE"
        },
        {
          "label": "Lưu đệm dữ liệu",
          "value": "SD Card Store & Forward chống mất gói tin"
        },
        {
          "label": "Lắp đặt",
          "value": "Gắn thanh DIN-rail trong tủ điện · Nguồn 10–30VDC"
        }
      ],
      "applications": [
        "Thu thập sản lượng, trạng thái chạy/dừng từ thiết bị máy hiện hữu tại xưởng",
        "Kết nối nhóm đồng hồ điện 3 pha RS-485 đẩy dữ liệu về DFS EMS",
        "Đếm giờ chạy máy thực tế kích hoạt lịch bảo trì trong DFS CMMS"
      ],
      "dfsIntegration": "Cấu hình mẫu kết nối sẵn với DFS Telemetry Collector, tự động đồng bộ lại toàn bộ bản ghi bị gián đoạn khi mạng phục hồi.",
      "image": "",
      "datasheetUrl": "https://www.advantech.com/en/products/1-2mljuj/ecu-1251/mod_95d94d78-4469-4138-9146-c5be3e5a23e7",
      "en": {
        "name": "Advantech ECU-1251 IIoT Edge Gateway"
      }
    },
    {
      "sku": "TPC-1551T",
      "slug": "advantech-tpc-1551t",
      "name": "Advantech TPC-1551T Industrial Panel PC 15\"",
      "brandId": "advantech",
      "categoryId": "panel",
      "solutions": [
        "production",
        "quality_trace",
        "cmms"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "IP66 PANEL PC",
      "summary": "Màn hình cảm ứng công nghiệp 15 inch mặt trước phẳng chuẩn chống bụi nước IP66, dùng làm trạm thao tác MES/SFT và hiển thị hướng dẫn công việc e-SOP tại chuyền.",
      "specs": [
        {
          "label": "Màn hình",
          "value": "15\" XGA/TFT LCD · Cảm ứng điện dung đa điểm"
        },
        {
          "label": "Chuẩn bảo vệ",
          "value": "Mặt trước IP66 chống bụi, dầu mỡ và tia nước"
        },
        {
          "label": "Thiết kế",
          "value": "Không quạt · Khung hợp kim nhôm chống nhiễu"
        },
        {
          "label": "Gắn kết",
          "value": "Âm tủ điện, tay đỡ VESA 100×100 hoặc giá đứng chuyền"
        }
      ],
      "applications": [
        "Trạm công nhân xem e-SOP, xác nhận bắt đầu/kết thúc công đoạn trên DFS MES",
        "Trạm QC nhập kết quả kiểm tra IPQC/OQC và xem biểu đồ SPC trực tiếp",
        "Giao diện phòng sạch thực phẩm, dược phẩm cần vệ sinh lau rửa thường xuyên"
      ],
      "dfsIntegration": "Chạy chế độ Kiosk toàn màn hình giao diện Web/App DFS Operator Station, tích hợp sẵn đầu đọc thẻ nhân viên qua cổng USB/COM.",
      "image": "",
      "datasheetUrl": "https://www.advantech.com/en/products/industrial-panel-pcs/tpc-1551t/mod_3c7f5719-bc39-4fb0-9eb9-f93fc291326a",
      "en": {
        "name": "Advantech TPC-1551T Industrial Panel PC 15\""
      }
    },
    {
      "sku": "EKI-2525",
      "slug": "advantech-eki-2525",
      "name": "Advantech EKI-2525 Industrial Switch",
      "brandId": "advantech",
      "categoryId": "network",
      "solutions": [
        "production",
        "ems",
        "quality_trace"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "SWITCH OT",
      "summary": "Switch mạng Ethernet công nghiệp 5/8 cổng gắn DIN-rail, hỗ trợ nguồn dự phòng kép 12–48VDC và chống nhiễu điện từ trong tủ điện dây chuyền.",
      "specs": [
        {
          "label": "Cấu hình cổng",
          "value": "5–8 cổng Fast/Gigabit Ethernet tự động MDI/MDI-X"
        },
        {
          "label": "Nguồn dự phòng",
          "value": "Kép 12–48VDC · Cảnh báo rơ-le khi mất nguồn"
        },
        {
          "label": "Chống nhiễu & Bền",
          "value": "Vỏ kim loại IP30 · Nhiệt độ -10°C đến 60°C"
        },
        {
          "label": "Bảo vệ cổng",
          "value": "Chống xung sét EFT & ESD chuẩn công nghiệp"
        }
      ],
      "applications": [
        "Kết nối tập trung camera vision, gateway IIoT và trạm Panel PC trong tủ chuyền",
        "Ổn định hạ tầng mạng OT tại khu vực có biến tần, động cơ công suất lớn",
        "Mở rộng nút mạng nhanh khi lắp bổ sung chuyền thí điểm"
      ],
      "dfsIntegration": "Đảm bảo đường truyền OT ổn định liên tục giữa thiết bị hiện trường của đối tác và máy chủ DFS.",
      "image": "",
      "datasheetUrl": "https://www.advantech.com/en/products/gf-5u9b/eki-2525/mod_54a0214c-d8d5-425f-b4a2-246df3c7399c",
      "en": {
        "name": "Advantech EKI-2525 Industrial Switch"
      }
    },
    {
      "sku": "In-Sight 2800",
      "slug": "cognex-in-sight-2800",
      "name": "Cognex In-Sight 2800 AI Vision System",
      "brandId": "cognex",
      "categoryId": "vision",
      "solutions": [
        "quality_trace",
        "production"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "EDGE AI VISION",
      "summary": "Camera thị giác máy tích hợp Edge Learning đào tạo mẫu lỗi OK/NG chỉ với vài hình ảnh, kiểm tra thiếu linh kiện, sai tem nhãn và phân loại lỗi ngay trên băng chuyền.",
      "specs": [
        {
          "label": "Công nghệ AI",
          "value": "Edge Learning tích hợp sẵn trên thân camera"
        },
        {
          "label": "Quang học & Đèn",
          "value": "Ống kính lấy nét tự động & đèn đa màu tích hợp"
        },
        {
          "label": "Giao tiếp xưởng",
          "value": "TCP/IP · PROFINET · EtherNet/IP · I/O kích loại"
        },
        {
          "label": "Chuẩn bảo vệ",
          "value": "IP67 chống bụi và nước · Dễ lắp trên băng tải"
        }
      ],
      "applications": [
        "Kiểm tra đúng/sai nhãn, nắp chai, seal màng co ở tốc độ cao (F&B / Dược)",
        "Phát hiện thiếu linh kiện, ngược chiều lắp ráp trên chuyền điện tử – cơ khí",
        "Gửi tín hiệu loại bỏ sản phẩm lỗi NG tức thì và lưu ảnh bằng chứng vào DFS QMS"
      ],
      "dfsIntegration": "Tự động đẩy kết quả OK/NG, phân loại lỗi và ảnh chụp sản phẩm về DFS Quality Management (QMS) để lập biểu đồ SPC và khóa lô nếu vượt ngưỡng.",
      "image": "",
      "datasheetUrl": "https://www.cognex.com/products/machine-vision/vision-systems/in-sight-2800-series",
      "en": {
        "name": "Cognex In-Sight 2800 AI Vision System"
      }
    },
    {
      "sku": "In-Sight 3800",
      "slug": "cognex-in-sight-3800",
      "name": "Cognex In-Sight 3800 High-Speed Vision",
      "brandId": "cognex",
      "categoryId": "vision",
      "solutions": [
        "quality_trace"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "HIGH-SPEED AOI",
      "summary": "Hệ thống thị giác máy hiệu năng cao kết hợp thuật toán quy tắc chính xác và Edge Learning cho dây chuyền tốc độ cực nhanh, đo kích thước và đọc ký tự OCR.",
      "specs": [
        {
          "label": "Cảm biến ảnh",
          "value": "1.6MP đến 5MP Global Shutter · LED HDR+"
        },
        {
          "label": "Chức năng mạnh",
          "value": "Đo kích thước chuẩn micron · ViRead OCR · Edge AI"
        },
        {
          "label": "Tốc độ xử lý",
          "value": "Lên tới 2× thế hệ trước cho băng tải tốc độ cao"
        },
        {
          "label": "Vỏ bảo vệ",
          "value": "IP67 công nghiệp · Hỗ trợ lưu ảnh FTP/SMB"
        }
      ],
      "applications": [
        "Đọc kiểm tra hạn dùng (Date/Lot OCR) trên bao bì dược phẩm & đồ uống",
        "Đo kiểm kích thước cơ khí chính xác và kiểm tra ngoại quan linh kiện ô tô",
        "Đối chiếu đồng thời OCR hạn dùng và mã DataMatrix trên cùng một trạm"
      ],
      "dfsIntegration": "Đồng bộ chuỗi OCR và mã định danh từng sản phẩm vào hồ sơ lô điện tử eBR/eDHR của DFS Traceability.",
      "image": "",
      "datasheetUrl": "https://www.cognex.com/products/machine-vision/vision-systems/in-sight-3800",
      "en": {
        "name": "Cognex In-Sight 3800 High-Speed Vision"
      }
    },
    {
      "sku": "DataMan 280",
      "slug": "cognex-dataman-280",
      "name": "Cognex DataMan 280 Fixed Barcode Reader",
      "brandId": "cognex",
      "categoryId": "vision",
      "solutions": [
        "quality_trace",
        "wms_asrs",
        "production"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "FIXED DPM SCANNER",
      "summary": "Đầu đọc mã vạch cố định nhỏ gọn đọc chuẩn mọi loại mã 1D, 2D, GS1 và mã khắc laser trực tiếp lên kim loại/nhựa (DPM) ở tốc độ băng tải cao.",
      "specs": [
        {
          "label": "Giải mã",
          "value": "1D · QR · DataMatrix · GS1 · Mã khắc DPM khó đọc"
        },
        {
          "label": "Thuật toán",
          "value": "1DMax · PowerGrid · HDR cho bề mặt bóng/phản xạ"
        },
        {
          "label": "Kết nối",
          "value": "Ethernet TCP/IP · PROFINET · EtherNet/IP · USB-C"
        },
        {
          "label": "Vỏ bảo vệ",
          "value": "Nhôm đúc nhỏ gọn chuẩn IP67 · Cài đặt WebUI"
        }
      ],
      "applications": [
        "Đọc tự động mã serial PCB, chi tiết kim loại dập/khắc laser trên chuyền",
        "Xác nhận mã GS1 trên thùng carton và đối chiếu đúng SKU khi đóng gói",
        "Gắn cố định tại cửa băng tải kho để tự động ghi nhận nhập/xuất WMS"
      ],
      "dfsIntegration": "Truyền thẳng chuỗi serial/GS1 theo thời gian thực qua TCP/IP vào DFS Traceability & WMS để kiểm tra trùng mã và đóng cây phả hệ lô.",
      "image": "",
      "datasheetUrl": "https://www.cognex.com/products/barcode-readers/fixed-mount-barcode-readers/dataman-280-series",
      "en": {
        "name": "Cognex DataMan 280 Fixed Barcode Reader"
      }
    },
    {
      "sku": "Granit XP 1991iXLR",
      "slug": "honeywell-granit-xp-1991ixlr",
      "name": "Honeywell Granit XP 1991iXLR Ultra-Rugged Scanner",
      "brandId": "honeywell",
      "categoryId": "aidc",
      "solutions": [
        "quality_trace",
        "wms_asrs",
        "production"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "DPM / TẦM XA",
      "summary": "Máy quét không dây siêu bền chuẩn IP67 chịu rơi 3m, đọc xuất sắc cả mã gần mật độ cao lẫn mã vạch pallet trên kệ cao tới 24m và phiên bản đọc mã DPM.",
      "specs": [
        {
          "label": "Độ bền công nghiệp",
          "value": "IP67 · Chịu rơi 3m xuống sàn bê tông · -30°C~50°C"
        },
        {
          "label": "Tầm đọc & Loại mã",
          "value": "1D/2D/GS1 · Đọc từ cận cảnh đến pallet kệ cao 24m"
        },
        {
          "label": "Kết nối không dây",
          "value": "Bluetooth Class 1 tầm xa · Pin bền nhiều ca"
        },
        {
          "label": "Biến thể chuyền",
          "value": "Hỗ trợ dòng Granit 1991iXR / SR / DPM chuyên dụng"
        }
      ],
      "applications": [
        "Quét mã thùng và pallet ở vị trí ngồi trên xe nâng trong kho lạnh/kho cao tầng",
        "Quét xác nhận mã vật tư cấp vào chuyền lắp ráp và kiểm kê đầu ca",
        "Hoạt động ổn định trong môi trường bụi, ẩm hoặc kho lạnh âm sâu"
      ],
      "dfsIntegration": "Gửi dữ liệu quét trực tiếp vào giao diện DFS Operator Station (Panel PC) hoặc kết nối Bluetooth với thiết bị di động chạy DFS WMS.",
      "image": "",
      "datasheetUrl": "https://automation.honeywell.com/us/en/products/productivity-solutions/barcode-scanners/industrial-handheld-scanners/granit-xp-199xi-ultra-rugged-area-imaging-scanners",
      "en": {
        "name": "Honeywell Granit XP 1991iXLR Scanner"
      }
    },
    {
      "sku": "CK65",
      "slug": "honeywell-ck65",
      "name": "Honeywell CK65 Industrial Mobile Computer (PDA)",
      "brandId": "honeywell",
      "categoryId": "aidc",
      "solutions": [
        "wms_asrs",
        "quality_trace",
        "cmms"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "ANDROID PDA",
      "summary": "Thiết bị kiểm kho Android công nghiệp có bàn phím cứng và màn hình cảm ứng 4\", pin 7000mAh dùng liên tục 28 giờ cho nhập xuất kho và kiểm kê toàn trình.",
      "specs": [
        {
          "label": "Hệ điều hành",
          "value": "Android Enterprise (nâng cấp dài hạn Mobility Edge)"
        },
        {
          "label": "Pin & Độ bền",
          "value": "Pin 7000mAh (~28h) · IP65/IP68 · Rơi 3m"
        },
        {
          "label": "Động cơ quét",
          "value": "FlexRange đọc gần & xa tới 15m ngay khi đang đi"
        },
        {
          "label": "Bàn phím & Kết nối",
          "value": "Bàn phím số vật lý thao tác được khi đeo găng tay · Wi-Fi"
        }
      ],
      "applications": [
        "Nhập kho, soạn hàng FIFO/FEFO, kiểm kê và đối soát xuất kho DFS WMS",
        "Quét xác nhận cấp phát nguyên vật liệu theo lệnh sản xuất (Kitting)",
        "Quét QR tài sản bảo trì để điền checklist PM/CMMS ngoài hiện trường"
      ],
      "dfsIntegration": "Chạy ứng dụng DFS WMS & CMMS Mobile native, đồng bộ thời gian thực và hỗ trợ chế độ offline khi mất sóng Wi-Fi góc khuất kho.",
      "image": "",
      "datasheetUrl": "https://automation.honeywell.com/us/en/products/productivity-solutions/mobile-computers/handheld-computers/ck65-mobile-computer",
      "en": {
        "name": "Honeywell CK65 Mobile Computer"
      }
    },
    {
      "sku": "PX940",
      "slug": "honeywell-px940",
      "name": "Honeywell PX940 Printer with Integrated Verifier",
      "brandId": "honeywell",
      "categoryId": "printer",
      "solutions": [
        "quality_trace"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "IN + KIỂM MÃ ANSI",
      "summary": "Máy in mã vạch công nghiệp hiệu năng cao tích hợp sẵn bộ kiểm tra chất lượng mã vạch ANSI/ISO tự động loại bỏ tem in mờ/lỗi ngay tức thì không để lọt ra chuyền.",
      "specs": [
        {
          "label": "Tính năng nổi bật",
          "value": "Tích hợp sẵn Verifier chấm điểm mã chuẩn ISO/ANSI"
        },
        {
          "label": "Độ phân giải & Tốc độ",
          "value": "203 / 300 / 600 DPI · Độ chính xác căn tem ±0.2mm"
        },
        {
          "label": "Ngôn ngữ lệnh",
          "value": "Fingerprint · ZSim2 (ZPL) · DSim · XML trực tiếp"
        },
        {
          "label": "Xử lý lỗi tem",
          "value": "Tự động thu hồi & gạch chéo tem không đạt chuẩn quét"
        }
      ],
      "applications": [
        "In tem vi mạch kích thước siêu nhỏ (3×3mm) ngành điện tử – linh kiện",
        "In nhãn dược phẩm GMP, thiết bị y tế UDI và hàng xuất khẩu đòi hỏi hạng mã A/B",
        "Đảm bảo 100% tem dán lên thùng xuất đi đạt chuẩn máy quét tại cảng nhập khẩu"
      ],
      "dfsIntegration": "Nhận lệnh in trực tiếp từ DFS Traceability và ghi nhận điểm chất lượng mã từng tem vào nhật ký kiểm soát lô.",
      "image": "",
      "datasheetUrl": "https://automation.honeywell.com/us/en/products/productivity-solutions/printers/industrial-printers/px940-high-performance-industrial-printer",
      "en": {
        "name": "Honeywell PX940 Industrial Printer"
      }
    },
    {
      "sku": "IH40",
      "slug": "honeywell-ih40",
      "name": "Honeywell IH40 UHF RFID Handheld Reader",
      "brandId": "honeywell",
      "categoryId": "aidc",
      "solutions": [
        "wms_asrs",
        "quality_trace"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "UHF RFID",
      "summary": "Đầu đọc UHF RFID cầm tay kết hợp với máy kiểm kho công nghiệp giúp kiểm đếm hàng trăm thùng hàng, khay WIP hoặc tài sản chỉ trong vài giây không cần nhìn thẳng mã.",
      "specs": [
        {
          "label": "Chuẩn RFID",
          "value": "UHF Gen2 v2 · Đọc nhiều thẻ đồng thời tốc độ cao"
        },
        {
          "label": "Tầm đọc RFID",
          "value": "Lên tới 6m tùy loại thẻ & môi trường vật liệu"
        },
        {
          "label": "Pin & Gắn kết",
          "value": "Pin 4000mAh tháo lắp nhanh · Ghép liền PDA công nghiệp"
        },
        {
          "label": "Độ bền",
          "value": "IP54 · Chịu rơi 1.2m · Tích hợp SDK cho Android"
        }
      ],
      "applications": [
        "Kiểm kê nhanh rổ/khay bán thành phẩm (WIP) và khuôn mẫu gắn thẻ RFID",
        "Kiểm đếm hàng loạt thùng carton/dệt may/bao bì trước khi đóng container",
        "Tìm nhanh vị trí pallet hoặc tài sản bảo trì bị thất lạc trong xưởng"
      ],
      "dfsIntegration": "Tích hợp SDK trực tiếp vào ứng dụng DFS WMS Mobile để đối chiếu tức thời danh sách thẻ đọc được với phiếu xuất/nhập trên ERP.",
      "image": "",
      "datasheetUrl": "https://automation.honeywell.com/us/en/products/productivity-solutions/rfid/rfid-readers/ih40-uhf-rfid-reader",
      "en": {
        "name": "Honeywell IH40 UHF RFID Reader"
      }
    },
    {
      "sku": "MH241T",
      "slug": "tsc-mh241t",
      "name": "TSC MH241T Industrial Label Printer",
      "brandId": "tsc",
      "categoryId": "printer",
      "solutions": [
        "quality_trace",
        "wms_asrs",
        "production"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "GS1 300/600 DPI",
      "summary": "Máy in nhãn công nghiệp khung nhôm đúc chủ lực của TSC, hỗ trợ tốc độ in nhanh, độ phân giải tới 600 DPI và quản trị tình trạng đầu in từ xa SOTI/TSC Console.",
      "specs": [
        {
          "label": "Độ phân giải / Tốc độ",
          "value": "203 DPI (14 ips) · Tùy chọn MH341T 300 / MH641T 600 DPI"
        },
        {
          "label": "Khổ in & Ruy-băng",
          "value": "Rộng 104mm · Cuộn mực dài tới 600m giảm thời gian thay"
        },
        {
          "label": "Màn hình & Kết nối",
          "value": "Cảm ứng màu 3.5\" · LAN · USB · RS-232 · GPIO tùy chọn"
        },
        {
          "label": "Tính năng thông minh",
          "value": "Tự giám sát tuổi thọ đầu in (TPH Care) · TSPL-EZD/ZPL"
        }
      ],
      "applications": [
        "In nhãn serial sản phẩm, tem linh kiện và nhãn truy xuất QR Code tại chuyền",
        "In nhãn thùng GS1-128 và nhãn Pallet SSCC cho dây chuyền đóng gói xuất khẩu",
        "Kết nối GPIO tự động đồng bộ in – bóc nhãn theo tín hiệu băng tải"
      ],
      "dfsIntegration": "DFS Traceability & WMS sinh mẫu tem động chuẩn GS1 và đẩy lệnh in trực tiếp qua LAN/TCP với tốc độ phản hồi dưới 1 giây.",
      "image": "",
      "datasheetUrl": "https://www.tscprinters.com/en/products/mh241-series",
      "en": {
        "name": "TSC MH241T Industrial Label Printer"
      }
    },
    {
      "sku": "MB241T",
      "slug": "tsc-mb241t",
      "name": "TSC MB241T Compact Industrial Printer",
      "brandId": "tsc",
      "categoryId": "printer",
      "solutions": [
        "wms_asrs",
        "quality_trace",
        "production"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "COMPACT GS1",
      "summary": "Máy in nhãn công nghiệp thân gọn khung kim loại tối ưu không gian đặt ngay tại bàn thao tác đóng gói và cửa kho xuất nhập hàng.",
      "specs": [
        {
          "label": "Thiết kế",
          "value": "Thân máy nhỏ gọn vỏ kim loại · Đóng mở tiện thay nhãn"
        },
        {
          "label": "Độ phân giải / Tốc độ",
          "value": "203 DPI (12 ips) · Tùy chọn MB341T 300 DPI"
        },
        {
          "label": "Giao tiếp",
          "value": "Ethernet LAN · USB Host · RS-232 · Wi-Fi/Bluetooth tùy chọn"
        },
        {
          "label": "Ngôn ngữ in",
          "value": "TSPL-EZD tương thích mượt nhiều hệ thống nhãn"
        }
      ],
      "applications": [
        "Đặt ngay tại trạm đóng gói đơn vị, bàn QC và khu vực tiếp nhận kho",
        "In nhãn nhập kho nguyên vật liệu, nhãn vị trí kệ và phiếu giao nhận",
        "Vận hành bền bỉ nhiều ca liên tục với chi phí đầu tư tối ưu"
      ],
      "dfsIntegration": "Công nhân bấm nút \"In tem lô\" ngay trên màn hình Panel PC DFS MES/WMS để ra nhãn tức thời không cần thao tác phần mềm thiết kế nhãn.",
      "image": "",
      "datasheetUrl": "https://www.tscprinters.com/en/products/mb241-series",
      "en": {
        "name": "TSC MB241T Compact Industrial Printer"
      }
    },
    {
      "sku": "T6000e RFID",
      "slug": "tsc-t6000e-rfid",
      "name": "TSC / Printronix T6000e UHF RFID Printer",
      "brandId": "tsc",
      "categoryId": "printer",
      "solutions": [
        "quality_trace",
        "wms_asrs"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "RFID ENCODER",
      "summary": "Máy in công nghiệp vừa in nội dung mã vạch vừa mã hóa chip UHF RFID (kể cả tem gắn trên bề mặt kim loại) với tỷ lệ đọc chính xác cao và tích hợp kiểm chứng ODV.",
      "specs": [
        {
          "label": "Mã hóa RFID",
          "value": "UHF RAIN RFID (EPC Gen2) · Hỗ trợ tem On-metal"
        },
        {
          "label": "Độ phân giải",
          "value": "203 / 300 / 600 DPI · Tốc độ lên tới 14 ips"
        },
        {
          "label": "Tương thích",
          "value": "Printronix / TSC Enterprise PrintNet · ZPL/PGL/TSPL"
        },
        {
          "label": "Xác thực tem",
          "value": "Tự kiểm tra ghi chip thành công, gạch bỏ tem lỗi RFID"
        }
      ],
      "applications": [
        "In & nạp mã EPC duy nhất lên tem RFID dán thùng carton, khay nhựa và pallet",
        "Định danh tài sản nhà máy, khuôn mẫu và thiết bị phục vụ DFS CMMS/WMS",
        "Đáp ứng yêu cầu gắn thẻ RFID bắt buộc của các chuỗi bán lẻ quốc tế"
      ],
      "dfsIntegration": "DFS tự động cấp phát dải số EPC/SGTIN chuẩn GS1 duy nhất cho từng sản phẩm để ghi xuống chip RFID và lưu vết phả hệ lô.",
      "image": "",
      "datasheetUrl": "https://www.tscprinters.com/en/products/t6000e-series",
      "en": {
        "name": "TSC / Printronix T6000e RFID Printer"
      }
    },
    {
      "sku": "SIMATIC IOT2050",
      "slug": "siemens-simatic-iot2050",
      "name": "Siemens SIMATIC IOT2050 Industrial Edge Gateway",
      "brandId": "siemens",
      "categoryId": "edge",
      "solutions": [
        "production",
        "ems",
        "cmms"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "INDUSTRIAL IIOT",
      "summary": "Cầu nối Edge IIoT công nghiệp chuẩn hóa việc thu thập, lọc và tiền xử lý dữ liệu từ mạng điều khiển máy và tủ điện tại xưởng trước khi gửi về hệ thống DFS.",
      "specs": [
        {
          "label": "Bộ xử lý",
          "value": "TI Sitara ARM Quad-Core · Kiến trúc Debian/Docker"
        },
        {
          "label": "Giao thức OT/IT",
          "value": "OPC UA · MQTT · Modbus TCP/RTU · S7 Protocol · REST"
        },
        {
          "label": "Giao tiếp phần cứng",
          "value": "2× GbE LAN tách mạng OT/IT · RS-232/422/485 · Arduino I/O"
        },
        {
          "label": "Độ tin cậy",
          "value": "Gắn DIN-rail không quạt · Nguồn 12–24VDC công nghiệp"
        }
      ],
      "applications": [
        "Phân tách an toàn mạng điều khiển máy (OT) và mạng phần mềm nhà máy (IT)",
        "Thu thập dữ liệu tốc độ cao về sản lượng, trạng thái chạy/dừng và thông số quy trình",
        "Làm bộ đệm lưu trữ cục bộ tự đồng bộ lại về DFS MES/EMS khi gián đoạn mạng"
      ],
      "dfsIntegration": "Cài đặt sẵn bộ thu thập dữ liệu DFS Edge Connector, tự động ánh xạ tag hiện trường lên bộ chỉ số OEE và EMS.",
      "image": "",
      "datasheetUrl": "https://www.siemens.com/global/en/products/automation/pc-based/iot-gateways/simatic-iot2050.html",
      "en": {
        "name": "Siemens SIMATIC IOT2050 Edge Gateway"
      }
    },
    {
      "sku": "SCALANCE XB208",
      "slug": "siemens-scalance-xb208",
      "name": "Siemens SCALANCE XB208 Managed OT Switch",
      "brandId": "siemens",
      "categoryId": "network",
      "solutions": [
        "production",
        "quality_trace",
        "ems"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "MANAGED OT SWITCH",
      "summary": "Switch mạng công nghiệp có quản trị 8 cổng hỗ trợ chuẩn PROFINET/EtherNet/IP, giúp phân vùng VLAN, chẩn đoán lỗi đường truyền và bảo mật tầng xưởng IEC 62443.",
      "specs": [
        {
          "label": "Số cổng & Giao thức",
          "value": "8× RJ45 · PROFINET & EtherNet/IP · VLAN / QoS"
        },
        {
          "label": "Chống vòng lặp",
          "value": "Hỗ trợ MRP Ring redundancy phục hồi đứt cáp nhanh"
        },
        {
          "label": "Chẩn đoán & Quản trị",
          "value": "SNMP · WebUI · LED báo trạng thái & lỗi trực tiếp"
        },
        {
          "label": "Lắp đặt",
          "value": "Gắn thanh DIN-rail gọn nhẹ · Nguồn kép 24VDC"
        }
      ],
      "applications": [
        "Phân tách lưu lượng mạng giữa camera vision, đầu đọc mã và hệ thống máy chủ",
        "Xây dựng mạng Ring dự phòng cho dây chuyền lắp ráp không được phép mất kết nối",
        "Tăng cường an ninh mạng OT theo định hướng IEC 62443"
      ],
      "dfsIntegration": "Giám sát trạng thái kết nối từng nhánh mạng chuyền về bảng cảnh báo hạ tầng của kỹ sư IT/OT trong DFS.",
      "image": "",
      "datasheetUrl": "https://mall.industry.siemens.com/mall/en/WW/Catalog/Products/10256898",
      "en": {
        "name": "Siemens SCALANCE XB208 Managed Switch"
      }
    },
    {
      "sku": "SENTRON PAC3220",
      "slug": "siemens-sentron-pac3220",
      "name": "Siemens SENTRON PAC3220 Power Monitoring Device",
      "brandId": "siemens",
      "categoryId": "energy",
      "solutions": [
        "ems"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "POWER METER EMS",
      "summary": "Đồng hồ đo lường thông số điện năng đa năng lắp mặt tủ phân phối (96×96mm), đo chính xác điện áp, dòng điện, công suất, cosφ và truyền trực tiếp Modbus TCP lên DFS EMS.",
      "specs": [
        {
          "label": "Thông số đo",
          "value": "50+ đại lượng điện 3 pha: U, I, P, Q, S, kWh, PF, THD"
        },
        {
          "label": "Độ chính xác",
          "value": "Cấp chính xác 0.5S (IEC 62053-22) cho điện năng tác dụng"
        },
        {
          "label": "Truyền thông tích hợp",
          "value": "2× Ethernet Modbus TCP (lắp thêm module RS485/PROFINET)"
        },
        {
          "label": "Hiển thị tại tủ",
          "value": "Màn hình đồ họa sắc nét gắn cánh tủ phân phối tổng"
        }
      ],
      "applications": [
        "Giám sát phụ tải trạm biến áp, tủ MSB và từng tủ nhánh phân xưởng",
        "Cảnh báo vượt ngưỡng Peak Demand và hệ số công suất cosφ thấp",
        "Tính chính xác định mức tiêu hao kWh trên từng dây chuyền & đơn vị sản phẩm"
      ],
      "dfsIntegration": "Truyền trực tiếp dữ liệu qua Modbus TCP về DFS EMS mỗi 1–5 giây để vẽ biểu đồ phụ tải và xuất báo cáo ISO 50001/ESG.",
      "image": "",
      "datasheetUrl": "https://www.siemens.com/global/en/products/energy/low-voltage/components/sentron-power-monitoring.html",
      "en": {
        "name": "Siemens SENTRON PAC3220 Power Meter"
      }
    },
    {
      "sku": "PowerLogic PM5560",
      "slug": "schneider-powerlogic-pm5560",
      "name": "Schneider PowerLogic PM5560 Power Meter",
      "brandId": "schneider",
      "categoryId": "energy",
      "solutions": [
        "ems"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "CLASS 0.2S EMS",
      "summary": "Đồng hồ phân tích chất lượng điện năng cấp chính xác 0.2S tích hợp cổng Ethernet kép, Web server và bộ nhớ đệm dữ liệu cho tủ điện tổng nhà máy và máy công suất lớn.",
      "specs": [
        {
          "label": "Độ chính xác & Đo lường",
          "value": "Class 0.2S · Đo đa biểu giá (TOU) · Sóng hài bậc 63"
        },
        {
          "label": "Giao tiếp chuẩn mở",
          "value": "2× Ethernet (Modbus TCP / BACnet/IP) + RS-485 Modbus RTU"
        },
        {
          "label": "Lưu trữ nội bộ",
          "value": "Bộ nhớ log tích hợp & I/O đếm xung nước/khí nén"
        },
        {
          "label": "An toàn đo lường",
          "value": "Hỗ trợ 4 đầu vào dòng (đo dòng trung tính) · IP54 mặt trước"
        }
      ],
      "applications": [
        "Đo đếm đối soát hóa đơn điện lực tại lộ tổng & đo chất lượng điện năng nhà máy",
        "Thu thập đồng thời xung lưu lượng nước/khí nén vào cùng thiết bị tủ điện",
        "Làm dữ liệu nền tin cậy cho báo cáo kiểm kê khí nhà kính Scope 2"
      ],
      "dfsIntegration": "Kết nối thẳng Modbus TCP vào DFS EMS Gateway không cần bộ chuyển đổi ngoài, tự động chia định mức kWh theo giờ làm việc 3 ca.",
      "image": "",
      "datasheetUrl": "https://www.se.com/vn/vi/product/METSEPM5560/",
      "en": {
        "name": "Schneider PowerLogic PM5560 Power Meter"
      }
    },
    {
      "sku": "Panel Server PAS600",
      "slug": "schneider-panel-server-pas600",
      "name": "Schneider EcoStruxure Panel Server PAS600",
      "brandId": "schneider",
      "categoryId": "edge",
      "solutions": [
        "ems"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "EMS GATEWAY",
      "summary": "Bộ tập trung dữ liệu năng lượng đa năng thế hệ mới thu thập đồng thời cảm biến điện không dây PowerTag và đồng hồ Modbus RS-485/TCP đẩy về DFS EMS qua Modbus/MQTT.",
      "specs": [
        {
          "label": "Thu thập thiết bị",
          "value": "Kết nối tới 64 cảm biến không dây PowerTag + 32 thiết bị Modbus"
        },
        {
          "label": "Đầu ra chuẩn mở",
          "value": "Modbus TCP · MQTT · HTTPS REST API về nền tảng DFS"
        },
        {
          "label": "Bảo mật công nghiệp",
          "value": "An ninh mạng đạt chuẩn IEC 62443 SL1"
        },
        {
          "label": "Lắp đặt",
          "value": "Nhỏ gọn gắn DIN-rail trong tủ điện · Nguồn 24VDC hoặc 110–277VAC"
        }
      ],
      "applications": [
        "Gom toàn bộ dữ liệu đồng hồ điện, biến tần và cảm biến trong một tủ phân phối",
        "Triển khai hệ thống giám sát năng lượng mở rộng nhanh mà không cần đi dây mạng phức tạp",
        "Đồng bộ liên tục dữ liệu kWh, nhiệt độ thanh cái tủ điện lên trung tâm điều hành"
      ],
      "dfsIntegration": "Cung cấp luồng dữ liệu chuẩn hóa theo từng lộ tải điện về DFS EMS và phát cảnh báo sớm quá nhiệt/quá tải tủ điện.",
      "image": "",
      "datasheetUrl": "https://www.se.com/vn/vi/product/PAS600/",
      "en": {
        "name": "Schneider Panel Server PAS600"
      }
    },
    {
      "sku": "PowerTag Energy",
      "slug": "schneider-powertag-energy",
      "name": "Schneider PowerTag Energy Wireless Sensor",
      "brandId": "schneider",
      "categoryId": "energy",
      "solutions": [
        "ems",
        "production"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "WIRELESS CT · 0U",
      "summary": "Cảm biến đo điện năng không dây kích thước siêu nhỏ gắn trực tiếp ngay trên CB/MCCB có sẵn trong tủ điện mà không tốn diện tích mặt tủ hay cắt dây đấu nối.",
      "specs": [
        {
          "label": "Lắp đặt nhanh",
          "value": "Gắn trực tiếp lên CB/MCCB (lên tới 630A/2000A tùy dòng)"
        },
        {
          "label": "Truyền thông",
          "value": "Không dây IEEE 802.15.4 truyền về Panel Server PAS600"
        },
        {
          "label": "Đại lượng đo",
          "value": "U, I từng pha, Công suất tác dụng, kWh, Hệ số công suất"
        },
        {
          "label": "Cảnh báo thông minh",
          "value": "Báo tức thời mất điện áp lộ tải hoặc quá tải dòng điện"
        }
      ],
      "applications": [
        "Đo điện năng chi tiết xuống từng máy, từng chuyền trong tủ điện đã chật hẹp",
        "Phát hiện trạng thái máy chạy có tải / chạy không tải / tắt máy để bổ trợ OEE",
        "Lắp đặt nhanh trong giờ nghỉ giữa ca mà không phải cải tạo tủ điện cũ"
      ],
      "dfsIntegration": "Dữ liệu từ từng PowerTag truyền qua Panel Server về DFS EMS giúp tính chính xác điện năng tiêu thụ của từng máy & từng lệnh sản xuất.",
      "image": "",
      "datasheetUrl": "https://www.se.com/vn/vi/work/products/product-launch/powertag/",
      "en": {
        "name": "Schneider PowerTag Energy Wireless Sensor"
      }
    },
    {
      "sku": "M4M 30",
      "slug": "abb-m4m-30",
      "name": "ABB M4M 30 Network Analyzer",
      "brandId": "abb",
      "categoryId": "energy",
      "solutions": [
        "ems"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "POWER ANALYZER",
      "summary": "Bộ phân tích chất lượng điện năng màn hình màu cảm ứng của ABB đo chính xác điện năng tiêu thụ, sóng hài và hỗ trợ giao thức truyền thông Modbus TCP/RTU chuẩn mở.",
      "specs": [
        {
          "label": "Phân tích điện năng",
          "value": "Class 0.5S · Sóng hài bậc 40 · Đo 4 góc phần tư"
        },
        {
          "label": "Truyền thông",
          "value": "Modbus TCP/IP · Modbus RTU · BACnet · Bluetooth cài đặt"
        },
        {
          "label": "Tích hợp tủ điện",
          "value": "Kích thước 96×96mm gắn mặt tủ · Lập trình ngưỡng cảnh báo I/O"
        },
        {
          "label": "Giao diện tại chỗ",
          "value": "Màn hình cảm ứng màu trực quan hiển thị đồ thị sóng hài"
        }
      ],
      "applications": [
        "Giám sát chất lượng điện năng và tổn thất sóng hài tại tủ điện tổng nhà máy",
        "Theo dõi định mức năng lượng phân xưởng cơ khí, ép nhựa, dệt nhuộm tải lớn",
        "Cảnh báo sớm mất cân bằng pha và quá tải công suất phản kháng"
      ],
      "dfsIntegration": "Đồng bộ liên tục toàn bộ thông số kW, kWh, cosφ và THD% qua Modbus TCP vào DFS EMS để tối ưu hóa đơn tiền điện.",
      "image": "",
      "datasheetUrl": "https://new.abb.com/low-voltage/products/system-pro-m/energy-efficiency-devices/network-analyzers-m4m",
      "en": {
        "name": "ABB M4M 30 Network Analyzer"
      }
    },
    {
      "sku": "B23 / B24",
      "slug": "abb-b23-b24",
      "name": "ABB B23 / B24 DIN-Rail Energy Meter",
      "brandId": "abb",
      "categoryId": "energy",
      "solutions": [
        "ems"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "DIN-RAIL MID",
      "summary": "Công tơ điện tử 3 pha gắn thanh DIN-rail nhỏ gọn chuẩn xác quốc tế MID, chuyên dùng đo tách nhánh chi phí điện cho từng dây chuyền, hệ thống HVAC và máy nén khí.",
      "specs": [
        {
          "label": "Kiểu đấu nối",
          "value": "B23 đấu trực tiếp tới 65A · B24 đấu qua biến dòng CT"
        },
        {
          "label": "Độ chính xác",
          "value": "Class 1 / Class B (MID) · Đo điện năng tác dụng & phản kháng"
        },
        {
          "label": "Cổng truyền thông",
          "value": "Tích hợp sẵn Modbus RTU RS-485 & ngõ ra xung"
        },
        {
          "label": "Kích thước tủ",
          "value": "Chỉ chiếm 4 module DIN-rail (70mm), lắp cực gọn"
        }
      ],
      "applications": [
        "Tách riêng đồng hồ đo điện cho từng chuyền sản xuất và khu phụ trợ (Chiller, Khí nén)",
        "Đo đếm sản lượng điện mặt trời áp mái và đối chiếu phụ tải tiêu thụ thực tế",
        "Triển khai số lượng lớn điểm đo EMS với chi phí tối ưu cho mỗi lộ nhánh"
      ],
      "dfsIntegration": "Nối chuỗi RS-485 về Edge Gateway (ECU-1251 / IOT2050) để đẩy đồng thời hàng chục nhánh tải lên dashboard DFS EMS.",
      "image": "",
      "datasheetUrl": "https://new.abb.com/low-voltage/products/system-pro-m/energy-efficiency-devices/energy-meters",
      "en": {
        "name": "ABB B23 / B24 DIN-Rail Energy Meter"
      }
    },
    {
      "sku": "Ekip Com Hub",
      "slug": "abb-ekip-com-hub",
      "name": "ABB Ekip Com Hub Switchboard Gateway",
      "brandId": "abb",
      "categoryId": "energy",
      "solutions": [
        "ems"
      ],
      "enabled": true,
      "featuredOnHome": true,
      "badge": "SMART SWITCHGEAR",
      "summary": "Mô-đun truyền thông thông minh gắn trực tiếp trên máy cắt không khí/tủ phân phối ABB để thu thập trạng thái đóng cắt và dữ liệu năng lượng lộ tổng về DFS EMS.",
      "specs": [
        {
          "label": "Kết nối tủ điện",
          "value": "Gắn trực tiếp vào hệ thống máy cắt Emax 2 / Tmax XT"
        },
        {
          "label": "Giao thức xuất",
          "value": "Ethernet TCP/IP · Modbus TCP · OPC UA · HTTPS"
        },
        {
          "label": "Dữ liệu thu thập",
          "value": "Trạng thái CB · Dòng bảo vệ · Công suất · Cảnh báo sự cố"
        },
        {
          "label": "An toàn OT",
          "value": "Cô lập đọc dữ liệu giám sát, bảo vệ an toàn vận hành tủ tổng"
        }
      ],
      "applications": [
        "Số hóa trực tiếp tủ điện tổng thông minh có sẵn máy cắt ABB tại nhà máy",
        "Giám sát cảnh báo sụt áp, nhảy CB và mức tiêu thụ toàn xưởng theo thời gian thực",
        "Lập báo cáo độ sẵn sàng nguồn điện và kiểm kê năng lượng tập trung"
      ],
      "dfsIntegration": "Truyền dữ liệu từ máy cắt lộ tổng qua Modbus TCP/OPC UA về DFS EMS mà không cần lắp thêm đồng hồ đo phụ bên ngoài.",
      "image": "",
      "datasheetUrl": "https://new.abb.com/low-voltage/products/circuit-breakers/emax2/communication",
      "en": {
        "name": "ABB Ekip Com Hub Switchboard Gateway"
      }
    },
    {
      "sku": "TCW242",
      "slug": "teracom-tcw242",
      "name": "Mô-đun IIoT Ethernet Công nghiệp Teracom TCW242",
      "brandId": "teracom",
      "categoryId": "edge",
      "solutions": [
        "production",
        "ems",
        "cmms"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "HIGH END IIOT",
      "summary": "Mô-đun IIoT Ethernet công nghiệp dòng High-end tích hợp 4 DI, 4 AI, 4 Relay, cổng RS-485 Modbus RTU, bộ ghi dữ liệu 70.000 bản ghi và hỗ trợ Modbus TCP/IP, MQTT 3.1.1, SNMP v2/v3, HTTP API.",
      "specs": [
        {
          "label": "Power Supply",
          "value": "10-28 VDC, 0.35 A @ 12 VDC"
        },
        {
          "label": "I/O Channels",
          "value": "4 DI · 4 AI (0-10V/0-20mA) · 4 SPDT Relay"
        },
        {
          "label": "Interfaces",
          "value": "10/100 Mbps Ethernet · RS-485 Modbus RTU"
        },
        {
          "label": "Data Logging",
          "value": "Up to 70000 records"
        }
      ],
      "specGroups": [
        {
          "group": "Power & Environment",
          "items": [
            {
              "label": "Power Supply",
              "value": "10-28 VDC, 0.35 A @ 12 VDC"
            },
            {
              "label": "Operating Temperature range",
              "value": "-20 to +55 °C"
            },
            {
              "label": "Operating Humidity range",
              "value": "10 to 80 %RH (non-condensing)"
            },
            {
              "label": "Dimensions",
              "value": "145 x 90 x 40 mm"
            },
            {
              "label": "Weight",
              "value": "200 g"
            },
            {
              "label": "Enclosure",
              "value": "DIN rail mountable"
            },
            {
              "label": "Warranty",
              "value": "3 years"
            }
          ]
        },
        {
          "group": "I/O & Hardware",
          "items": [
            {
              "label": "Chipset",
              "value": "240MHz 32-bit chipset"
            },
            {
              "label": "Ethernet",
              "value": "10/100 Mbps with Auto-MDIX"
            },
            {
              "label": "Digital Inputs",
              "value": "4 dry contact, non-isolated, max 5.5 VDC"
            },
            {
              "label": "Analog Inputs",
              "value": "4 single-ended, non-isolated, 0-10 V or 0-20 mA, 12-bit resolution, ±1% accuracy"
            },
            {
              "label": "Relay Outputs",
              "value": "4 SPDT (NO/NC), rated 3 A @ 24 VDC/30 VAC"
            },
            {
              "label": "RS-485 Interface",
              "value": "Non-isolated, supports up to 24 Modbus RTU registers"
            },
            {
              "label": "Data Logging",
              "value": "Up to 70000 records"
            }
          ]
        },
        {
          "group": "Protocols & Services",
          "items": [
            {
              "label": "M2M / Industrial Protocols",
              "value": "MODBUS TCP/IP, MQTT 3.1.1, SNMP v2/v3 (with traps), HTTP/HTTPS API & POST (XML/JSON)"
            },
            {
              "label": "Email & Network",
              "value": "SMTP with TLS 1.0 / 1.1 / 1.2 (STARTTLS), NTP, DynDNS"
            },
            {
              "label": "Alarms & Control",
              "value": "Up to 24 independent alarm conditions, scheduled relay output control, custom logical functions"
            }
          ]
        }
      ],
      "applications": [],
      "dfsIntegration": "",
      "image": "https://media.dfs.vn/products/teracom-tcw242.webp?v=20261229112855",
      "datasheetUrl": "https://www.teracomsystems.com/ethernet/industrial-iot-module-tcw242"
    },
    {
      "sku": "ECU-1051TL-R10ABU",
      "slug": "advantech-ecu-1051tl-r10abu",
      "name": "Cổng kết nối truyền thông thông minh Advantech ECU-1051TL-R10ABU",
      "brandId": "advantech",
      "categoryId": "edge",
      "solutions": [
        "production",
        "ems"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "NEW",
      "summary": "ECU-1051 là cổng kết nối truyền thông công nghiệp dựa trên kiến trúc RISC với bộ xử lý TI Cortex A8, cổng Ethernet kép và phần mềm EdgeLink IoT cho các ứng dụng dựa trên đám mây.",
      "specs": [
        {
          "label": "CPU",
          "value": "TI Cortex A8, 600MHz"
        },
        {
          "label": "RAM",
          "value": "DDR3L 256MB"
        },
        {
          "label": "Serial Ports",
          "value": "2 x RS-232/485 (isolation 3000VDC)"
        },
        {
          "label": "Operating Temperature",
          "value": "-40~70°C"
        }
      ],
      "specGroups": [
        {
          "group": "System",
          "items": [
            {
              "label": "CPU",
              "value": "TI Cortex A8, 600MHz"
            },
            {
              "label": "RAM",
              "value": "DDR3L 256MB"
            },
            {
              "label": "Storage",
              "value": "512MB NAND"
            },
            {
              "label": "SD Slot",
              "value": "1 x Micro-SD"
            },
            {
              "label": "SIM Slot",
              "value": "2 x Nano SIM"
            },
            {
              "label": "LED Indicators",
              "value": "Power, LAN (LINK, ACT), Programmable"
            },
            {
              "label": "Real Time Clock",
              "value": "Yes"
            },
            {
              "label": "Watchdog Timer",
              "value": "Yes"
            },
            {
              "label": "TPM",
              "value": "NA"
            }
          ]
        },
        {
          "group": "I/O Interfaces",
          "items": [
            {
              "label": "Serial Ports",
              "value": "2 x RS-232/485 (isolation 3000VDC), 5-Pin Terminal Block, 50 ~ 115.2kbps"
            },
            {
              "label": "LAN Ports",
              "value": "2 x 10/100 Base-T Ethernet (RJ45)"
            },
            {
              "label": "USB Ports",
              "value": "1 x USB 2.0"
            },
            {
              "label": "Displays",
              "value": "NA"
            },
            {
              "label": "Mini-PCIE",
              "value": "1x Mini-PCIe (Full-size) for Wireless Module Signal: USB 2.0"
            }
          ]
        },
        {
          "group": "EdgeLink",
          "items": [
            {
              "label": "PLC driver support",
              "value": "200+ PLC drivers"
            },
            {
              "label": "Programming Support",
              "value": "IEC 61131-3, Linux C, Python"
            },
            {
              "label": "Configuration Tool",
              "value": "EdgeLink Studio"
            },
            {
              "label": "Data Monitoring",
              "value": "2000 Tags MAX."
            },
            {
              "label": "Cloud Connectivity(MQTT)",
              "value": "EdgeHub, IoTSuite, Azure, AWS, Google Cloud IoT Core and more"
            },
            {
              "label": "Database Transmission",
              "value": "SQL Server, MySQL, ORACLE, FTP Server"
            },
            {
              "label": "VPN",
              "value": "Open VPN"
            }
          ]
        },
        {
          "group": "General",
          "items": [
            {
              "label": "Certification",
              "value": "CE, FCC, UKCA"
            },
            {
              "label": "Dimensions (W x D x H)",
              "value": "93.7 x 92 x 30mm"
            },
            {
              "label": "Form Factor",
              "value": "Small Size"
            },
            {
              "label": "Enclosure",
              "value": "SGCC"
            },
            {
              "label": "Mounting",
              "value": "Wall-Mount/DIN-Rail"
            },
            {
              "label": "Weight(Net)",
              "value": "0.6kg"
            },
            {
              "label": "Power Requirement",
              "value": "10 ~ 30 VDC"
            },
            {
              "label": "Power Consumption",
              "value": "1.2W @ 24VDC"
            },
            {
              "label": "Power Connector",
              "value": "1 x 3-Pin Terminal Block"
            }
          ]
        },
        {
          "group": "Environment",
          "items": [
            {
              "label": "Operating Temperature",
              "value": "-40~70°C"
            },
            {
              "label": "Storage Temparature",
              "value": "-40~85°C"
            },
            {
              "label": "Relative Humidity",
              "value": "95% (non-condensing)"
            },
            {
              "label": "Ingress Protection",
              "value": "IP30"
            },
            {
              "label": "Vibration Protection",
              "value": "2Grms, Random/Sine, 5 ~ 500Hz"
            }
          ]
        }
      ],
      "applications": [],
      "dfsIntegration": "",
      "image": "https://media.dfs.vn/products/advantech-ecu-1051tl-r10abu.webp?v=20261230234336",
      "datasheetUrl": "https://advdownload.advantech.com/productfile/PIS/ECU-1051/file/ECU-1051_DS(031326)20260313112540.pdf?_gl=1*xy41hk*_gcl_au*ODU4NDE1NDUwLjE3OTY2NDIzMzQ.*_ga*MTA5ODQwNTcwOC4xNzk2NjQyMDEz*_ga_CFPK80LF7Y*czE3OTgxMDU0MTAkbzQ2JGcxJHQxNzk4MTA1NDEzJGo1NyRsMCRoOTgxMDU4NTcz"
    },
    {
      "sku": "ECU-1251D",
      "slug": "advantech-ecu-1251d",
      "name": "Cổng kết nối truyền thông thông minh Advantech ECU-1251D",
      "brandId": "advantech",
      "categoryId": "edge",
      "solutions": [
        "production",
        "ems"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "HOT",
      "summary": "ECU-1251D là cổng kết nối truyền thông công nghiệp dựa trên kiến trúc RISC với bộ xử lý Cortex A8, cổng Ethernet kép và tích hợp DI/DO, được thiết kế cho giám sát thiết bị và các ứng dụng IIoT dựa trên đám mây.",
      "specs": [
        {
          "label": "Onboard IO",
          "value": "4DI / 4DO"
        },
        {
          "label": "Operating Temperature",
          "value": "-40~70°C"
        },
        {
          "label": "Serial Port",
          "value": "Serial Port: 2 x RS232/RS485 (isolation optional)"
        },
        {
          "label": "Communication Protocol Drivers",
          "value": "IEC-60870-5-104 Modbus TCP/RTU MQTT FTP/HTTP/DHCP/TCP/IP"
        }
      ],
      "specGroups": [
        {
          "group": "General",
          "items": [
            {
              "label": "Certification",
              "value": "CE, FCC (No RED certification)"
            },
            {
              "label": "Mounting",
              "value": "Wall-Mount/ DIN-Rail"
            },
            {
              "label": "Power consumption (typical)",
              "value": "2.5W @ 24VDC"
            },
            {
              "label": "Power Requirements",
              "value": "10 ~ 30 VDC"
            }
          ]
        },
        {
          "group": "System",
          "items": [
            {
              "label": "CPU",
              "value": "TI Cortex A8, 600MHz"
            },
            {
              "label": "Memory",
              "value": "DDR3L 256MB"
            },
            {
              "label": "Indicators",
              "value": "LEDs for Power, LAN (LINK, ACT), Programmable"
            },
            {
              "label": "Storage",
              "value": "512MB NAND Flash"
            },
            {
              "label": "SD Slot",
              "value": "1 x Micro-SD slot"
            },
            {
              "label": "Watchdog",
              "value": "Yes"
            },
            {
              "label": "Real-time clock",
              "value": "Yes"
            }
          ]
        },
        {
          "group": "Communication",
          "items": [
            {
              "label": "Serial Port",
              "value": "Serial Port: 2 x RS232/RS485 (isolation optional)"
            },
            {
              "label": "USB Port",
              "value": "1 x USB2.0"
            },
            {
              "label": "Serial Port Speed",
              "value": "RS-232/RS-485: 50 ~ 115200 bps"
            },
            {
              "label": "Ethernet Port",
              "value": "2 x 10/100 Base-T RJ-45 ports"
            },
            {
              "label": "Wireless (Optional)",
              "value": "Interface: 1x Mini-PCIe (Full-size) Type: WIFI/Cellular/4G Signal: USB"
            },
            {
              "label": "Communication Protocol Drivers",
              "value": "IEC-60870-5-104 Modbus TCP/RTU MQTT FTP/HTTP/DHCP/TCP/IP"
            },
            {
              "label": "PLC Driver Support",
              "value": "100+ PLC drivers"
            },
            {
              "label": "Data Logger",
              "value": "Real-time datalogger"
            },
            {
              "label": "Database uplink",
              "value": "ODBC/ FTP"
            },
            {
              "label": "Programming support",
              "value": "Linux C, Restful API, Web service API. Event Manager"
            }
          ]
        },
        {
          "group": "Digital Input",
          "items": [
            {
              "label": "Channel",
              "value": "4"
            },
            {
              "label": "Input Type",
              "value": "Wet Contact Logic 0: 0-4V, Logic 1: 11-30V"
            },
            {
              "label": "Isolation",
              "value": "2,000 VDC"
            }
          ]
        },
        {
          "group": "Digital Output",
          "items": [
            {
              "label": "Channel",
              "value": "4"
            },
            {
              "label": "Output Type",
              "value": "Open Collector (Sink)"
            },
            {
              "label": "Rated Voltage",
              "value": "10 ~ 30 VDC, 100 mA per channel"
            },
            {
              "label": "Isolation",
              "value": "2,000 VDC"
            }
          ]
        },
        {
          "group": "Software",
          "items": [
            {
              "label": "OS Support",
              "value": "Linux Kernel 4.9"
            },
            {
              "label": "Configuration Tool",
              "value": "Advantech Edgelink Studio"
            }
          ]
        },
        {
          "group": "Environment",
          "items": [
            {
              "label": "Operating Temperature",
              "value": "-40~70°C"
            },
            {
              "label": "Storage Temperature",
              "value": "-40~85°C"
            },
            {
              "label": "Humidity",
              "value": "5 ~ 95% (non-condensing)"
            }
          ]
        }
      ],
      "applications": [],
      "dfsIntegration": "",
      "image": "assets/images/products/advantech-ecu-1251d.webp?v=20261229101107",
      "datasheetUrl": "https://advdownload.advantech.com/productfile/PIS/ECU-1251D/file/ECU-1251D_DS(031326)20260313112931.pdf?_gl=1*13wgrh7*_gcl_aw*R0NMLjE3OTg1Mzg3MDAuQ2p3S0NBaUEwYzNaQmhBb0Vpd0FZZ3ZCVV8wZTBjUmhzcXR0a0g2OGpkd0c5NkZ5MFpOZk50c0xWWEQtdHlMdXN4Y1ozRG9ZUFNSR25ob0N0dkFRQXZEX0J3RQ..*_gcl_au*ODU4NDE1NDUwLjE3OTY2NDIzMzQ.*_ga*MTA5ODQwNTcwOC4xNzk2NjQyMDEz*_ga_CFPK80LF7Y*czE3OTg1Mzg2OTkkbzU3JGcxJHQxNzk4NTM4NzAwJGo1OSRsMCRoMTk1MDczNDM3Mg.."
    },
    {
      "sku": "T6000e 6\"",
      "slug": "tsc-t6000e-6",
      "name": "Máy in mã vạch công nghiệp TSC Printronix T6000e 6-inch",
      "brandId": "tsc",
      "categoryId": "printer",
      "solutions": [
        "production",
        "quality_trace",
        "wms_asrs"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "",
      "summary": "Mẫu T6000e 6-inch cung cấp khả năng in khối lượng lớn lên đến 10.000 nhãn mỗi ngày với chiều rộng in lớn hơn cho các môi trường công nghiệp khắt khe.",
      "specs": [
        {
          "label": "Max. print speed",
          "value": "12ips @ 203dpi, 10ips @ 300dpi"
        },
        {
          "label": "Max. print width",
          "value": "6.55” (166.4mm)"
        },
        {
          "label": "Standard",
          "value": "Serial RS232, USB, and Ethernet 10/100Base T"
        },
        {
          "label": "Optional",
          "value": "Wi-Fi802.11a/b/g/n/ac, GPIO, Parallel"
        }
      ],
      "specGroups": [
        {
          "group": "Processor System",
          "items": [
            {
              "label": "CPU",
              "value": "High performance ARM Cortex-A9"
            }
          ]
        },
        {
          "group": "Memory",
          "items": [
            {
              "label": "Flash",
              "value": "128 MB Flash"
            },
            {
              "label": "DDR",
              "value": "512 MB DDR"
            },
            {
              "label": "SD memory card",
              "value": "4-32 GB capability"
            }
          ]
        },
        {
          "group": "Printing Characteristics",
          "items": [
            {
              "label": "Resolution",
              "value": "203dpi or 300dpi"
            },
            {
              "label": "Printing method",
              "value": "Direct Thermal and Transfer Thermal"
            },
            {
              "label": "Max. print speed",
              "value": "12ips @ 203dpi, 10ips @ 300dpi"
            },
            {
              "label": "Max. print width",
              "value": "6.55” (166.4mm)"
            }
          ]
        },
        {
          "group": "Media Specifications",
          "items": [
            {
              "label": "Media type",
              "value": "Roll or Fan-Fold Labels, Tags, Paper, Film, Tickets"
            },
            {
              "label": "Media width",
              "value": "Min 2” (50.8mm) / Max 6.8” (172.7mm)"
            },
            {
              "label": "Media length",
              "value": "Min.: Continuous, Tear-Off, Peel-Off, Cutter 1.0” (25.4mm); Max.: 99” (2,515mm)"
            },
            {
              "label": "Media thickness",
              "value": "0.002” (0.06mm) to 0.010” (0.268mm) / RFID On-Metal Tag Max Thickness 0.088” (2.2mm)"
            }
          ]
        },
        {
          "group": "Interface I/O",
          "items": [
            {
              "label": "Standard",
              "value": "Serial RS232, USB, and Ethernet 10/100Base T"
            },
            {
              "label": "Optional",
              "value": "Wi-Fi802.11a/b/g/n/ac, GPIO, Parallel"
            }
          ]
        },
        {
          "group": "Physical Characteristics",
          "items": [
            {
              "label": "Physical dimension (W x H x D)",
              "value": "13.4” (340.4mm) x 13” (330.2mm) x 20.5” (520.7mm)"
            },
            {
              "label": "Weight",
              "value": "40lbs (18.1kg)"
            }
          ]
        }
      ],
      "applications": [],
      "dfsIntegration": "",
      "image": "https://media.dfs.vn/products/tsc-t6000e-6.webp?v=20261230234336",
      "datasheetUrl": "https://fs.tscprinters.com/system/files/t6000e_datasheet_en_web_20230620.pdf"
    },
    {
      "sku": "T6000e 4\"",
      "slug": "tsc-t6000e-4",
      "name": "Máy in mã vạch công nghiệp TSC Printronix T6000e 4-inch",
      "brandId": "tsc",
      "categoryId": "printer",
      "solutions": [
        "production",
        "quality_trace",
        "wms_asrs"
      ],
      "enabled": true,
      "featuredOnHome": false,
      "badge": "",
      "summary": "Dòng máy in công nghiệp T6000e thiết lập tiêu chuẩn về năng suất và tính linh hoạt trong các môi trường tốc độ cao, nơi cần tốc độ, chất lượng in vượt trội và các tính năng tiên tiến như RFID và xác minh mã vạch thời gian thực.",
      "specs": [
        {
          "label": "Max. print speed",
          "value": "14ips @ 203dpi; 12ips @ 300dpi, 6ips @ 600dpi"
        },
        {
          "label": "Max. print width",
          "value": "4.1” (104mm)"
        },
        {
          "label": "Standard",
          "value": "Serial RS232, USB, and Ethernet 10/100Base T"
        },
        {
          "label": "Optional",
          "value": "Wi-Fi802.11a/b/g/n/ac, GPIO, Parallel"
        }
      ],
      "specGroups": [
        {
          "group": "Processor System",
          "items": [
            {
              "label": "CPU",
              "value": "High performance ARM Cortex-A9"
            }
          ]
        },
        {
          "group": "Memory",
          "items": [
            {
              "label": "Flash",
              "value": "128 MB Flash"
            },
            {
              "label": "DDR",
              "value": "512 MB DDR"
            },
            {
              "label": "SD memory card",
              "value": "4-32 GB capability"
            }
          ]
        },
        {
          "group": "Printing Characteristics",
          "items": [
            {
              "label": "Resolution",
              "value": "203dpi, 300dpi or 600dpi"
            },
            {
              "label": "Printing method",
              "value": "Direct Thermal and Transfer Thermal"
            },
            {
              "label": "Max. print speed",
              "value": "14ips @ 203dpi; 12ips @ 300dpi, 6ips @ 600dpi"
            },
            {
              "label": "Max. print width",
              "value": "4.1” (104mm)"
            }
          ]
        },
        {
          "group": "Media Specifications",
          "items": [
            {
              "label": "Media type",
              "value": "Roll or Fan-Fold Labels, Tags, Paper, Film, Tickets"
            },
            {
              "label": "Media width",
              "value": "Min 1” (25.4mm) / Max 4.5” (114.3mm)"
            },
            {
              "label": "Media thickness",
              "value": "0.002” (0.06mm) to 0.010” (0.268mm) / RFID On-Metal Tag Max Thickness 0.088” (2.2mm)"
            },
            {
              "label": "Media length",
              "value": "Min.: Continuous, Tear-Off 0.25” (6.35mm); Min.: Peel-Off , Cutter 1.0” (25.4mm); Max.: 99” (2,515mm)"
            }
          ]
        },
        {
          "group": "Interface I/O",
          "items": [
            {
              "label": "Standard",
              "value": "Serial RS232, USB, and Ethernet 10/100Base T"
            },
            {
              "label": "Optional",
              "value": "Wi-Fi802.11a/b/g/n/ac, GPIO, Parallel"
            }
          ]
        },
        {
          "group": "Physical Characteristics",
          "items": [
            {
              "label": "Physical dimension (W x H x D)",
              "value": "11.7” (297.2mm) x 13” (330.2mm) x 20.5” (520.7mm)"
            },
            {
              "label": "Weight",
              "value": "37lbs (16.7kg)"
            }
          ]
        }
      ],
      "applications": [],
      "dfsIntegration": "",
      "image": "https://media.dfs.vn/products/tsc-t6000e-4.webp?v=20261230234336",
      "datasheetUrl": "https://fs.tscprinters.com/system/files/t6000e_datasheet_en_web_20230620.pdf"
    }
  ] /* DFS_ITEMS_END */;

  // ======================== 4 BỘ GIẢI PHÁP GHÉP SẴN (BUNDLES / TURNKEY KITS) ========================
  var BUNDLES = [
    {
      sku: 'DFS-KIT-TRACE',
      name: 'Trạm Truy xuất Nguồn gốc GS1 Đầu Chuyền',
      badge: 'COMBO TRUY XUẤT',
      solutions: ['quality_trace', 'production'],
      summary: 'Gói triển khai nhanh tại công đoạn đóng gói: sinh mã GS1 từ phần mềm DFS, in nhãn tem sắc nét và đọc đối soát tự động 100% trước khi đóng thùng xuất xưởng.',
      includedSkus: ['DFS-SW-TRACE', 'MH241T', 'DataMan 280', 'Granit XP 1991iXLR'],
      highlights: [
        'Liên kết hoàn chỉnh Đơn vị → Thùng → Pallet (SSCC)',
        'Tự động chặn đóng gói nếu tem mờ, trùng serial hoặc sai mã sản phẩm',
        'Khoanh vùng truy xuất xuôi/ngược bất kỳ lô hàng nào trong dưới 30 giây'
      ]
    },
    {
      sku: 'DFS-KIT-OEE-EMS',
      name: 'Gói Giám sát Hiệu suất OEE & Năng lượng EMS',
      badge: 'COMBO OEE + EMS',
      solutions: ['production', 'ems'],
      summary: 'Kết hợp theo dõi hiệu suất máy OEE thời gian thực với đo đếm điện năng từng chuyền/máy, tìm ngay nguyên nhân dừng máy và tổn thất điện chạy không tải.',
      includedSkus: ['DFS-SW-MES', 'DFS-SW-EMS', 'ECU-1251', 'PowerLogic PM5560', 'M4M 30'],
      highlights: [
        'Thu thập tự động sản lượng, dừng máy và phụ tải kWh theo từng ca sản xuất',
        'Tính chính xác chi phí điện năng tiêu hao trên mỗi đơn vị sản phẩm',
        'Cài đặt nhanh trên máy móc hiện hữu và tủ phân phối sẵn có tại xưởng'
      ]
    },
    {
      sku: 'DFS-KIT-VISION',
      name: 'Trạm Kiểm tra Ngoại quan Edge AI (AOI)',
      badge: 'COMBO AI VISION',
      solutions: ['quality_trace'],
      summary: 'Tự động phát hiện lỗi ngoại quan, sai tem nhãn, thiếu linh kiện và đọc hạn dùng OCR với độ trễ dưới 50ms ngay trên dây chuyền mà dữ liệu không rời khỏi xưởng.',
      includedSkus: ['DFS-SW-TRACE', 'In-Sight 2800', 'MIC-733-AO'],
      highlights: [
        'Chụp – suy luận AI – kích loại sản phẩm NG tức thì trên băng tải',
        'Lưu lại 100% ảnh sản phẩm lỗi gắn kèm mã lô trong DFS QMS',
        'Giảm 40% tỷ lệ phế phẩm lọt ra thị trường và phụ thuộc kiểm tra bằng mắt thường'
      ]
    },
    {
      sku: 'DFS-KIT-GMP',
      name: 'Trạm Thao tác Phòng sạch & Hồ sơ lô điện tử (eBR)',
      badge: 'COMBO PAPERLESS GMP',
      solutions: ['production', 'quality_trace', 'cmms'],
      summary: 'Thay thế toàn bộ sổ tay ghi chép giấy tại phòng sạch dược phẩm/thực phẩm bằng trạm cảm ứng IP66 và đầu đọc mã không dây siêu bền.',
      includedSkus: ['DFS-SW-MES', 'TPC-1551T', 'Granit XP 1991iXLR', 'PX940'],
      highlights: [
        'Hiển thị e-SOP, xác nhận vật tư đúng lô – đúng hạn dùng trước khi phối trộn',
        'Ghi nhận nhật ký chữ ký điện tử & audit trail theo chuẩn 21 CFR Part 11',
        'In và tự kiểm chứng chất lượng tem nhãn đạt chuẩn trước khi xuất xưởng'
      ]
    }
  ];

  global.DFS_CATALOG = {
    categories: CATEGORIES,
    solutions: SOLUTIONS,
    items: ITEMS,
    bundles: BUNDLES
  };

  function isPartnerActive(brandId) {
    if (brandId === 'dfs') return true;
    if (global.DFS_PARTNERS_API && typeof global.DFS_PARTNERS_API.isBrandActive === 'function') {
      return global.DFS_PARTNERS_API.isBrandActive(brandId);
    }
    return true;
  }

  function getCategoryMeta(catId) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === catId) return CATEGORIES[i];
    }
    return null;
  }

  function getSolutionMeta(solId) {
    for (var i = 0; i < SOLUTIONS.length; i++) {
      if (SOLUTIONS[i].id === solId) return SOLUTIONS[i];
    }
    return null;
  }

  function getBrandMeta(brandId) {
    if (brandId === 'dfs') {
      return {
        id: 'dfs',
        name: 'DFS Software',
        shortName: 'DFS',
        tier: 'Core Platform',
        logo: ''
      };
    }
    if (global.DFS_PARTNERS_API && typeof global.DFS_PARTNERS_API.getPartnerById === 'function') {
      return global.DFS_PARTNERS_API.getPartnerById(brandId, false);
    }
    return null;
  }

  function getActiveItems() {
    return ITEMS.filter(function (it) {
      return it && it.enabled !== false && isPartnerActive(it.brandId);
    });
  }

  function getItemBySku(sku) {
    if (!sku) return null;
    var active = getActiveItems();
    var needle = String(sku).trim().toLowerCase();
    for (var i = 0; i < active.length; i++) {
      if (String(active[i].sku).toLowerCase() === needle || String(active[i].slug).toLowerCase() === needle) {
        return active[i];
      }
    }
    return null;
  }

  function getFeaturedHomeItems(brandId) {
    var active = getActiveItems();
    if (!brandId || brandId === 'featured') {
      return active.filter(function (it) {
        return it.featuredOnHome === true && it.brandId !== 'dfs';
      });
    }
    var byBrand = active.filter(function (it) {
      return it.brandId === brandId;
    });
    var featured = byBrand.filter(function (it) { return it.featuredOnHome === true; });
    return featured.length > 0 ? featured : byBrand;
  }

  function getActiveBundles() {
    return BUNDLES.map(function (b) {
      var resolved = (b.includedSkus || []).map(function (sku) {
        return getItemBySku(sku);
      }).filter(Boolean);
      return {
        sku: b.sku,
        name: b.name,
        badge: b.badge,
        solutions: b.solutions || [],
        summary: b.summary,
        highlights: b.highlights || [],
        includedSkus: b.includedSkus || [],
        resolvedItems: resolved
      };
    }).filter(function (b) {
      return b.resolvedItems.length >= 2;
    });
  }

  function renderTechPlaceholderSvg(categoryId, sku) {
    var icons = {
      software: '<rect x="34" y="22" width="132" height="72" rx="4" fill="#FFFFFF" stroke="#026A74" stroke-width="1.8"/><rect x="42" y="30" width="44" height="24" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="92" y="30" width="66" height="24" rx="2" fill="#262626"/><polyline points="98,46 112,38 124,43 148,34" stroke="#1CC0D1" stroke-width="2" fill="none"/><rect x="42" y="60" width="116" height="24" rx="2" fill="#F5F5F5" stroke="#CCE9ED" stroke-width="1.2"/>',
      edge: '<rect x="42" y="32" width="116" height="52" rx="4" fill="#262626" stroke="#026A74" stroke-width="1.8"/><line x1="56" y1="42" x2="56" y2="74" stroke="#0699A8" stroke-width="2"/><line x1="68" y1="42" x2="68" y2="74" stroke="#0699A8" stroke-width="2"/><line x1="80" y1="42" x2="80" y2="74" stroke="#0699A8" stroke-width="2"/><circle cx="132" cy="48" r="5" fill="#1CC0D1"/><circle cx="132" cy="66" r="5" fill="#F5A524"/><rect x="96" y="44" width="22" height="28" rx="2" fill="#3D3D3D" stroke="#1CC0D1" stroke-width="1.2"/>',
      panel: '<rect x="36" y="20" width="128" height="76" rx="4" fill="#262626" stroke="#026A74" stroke-width="1.8"/><rect x="44" y="28" width="112" height="54" rx="2" fill="#E6F4F6"/><rect x="52" y="36" width="42" height="38" rx="2" fill="#FFFFFF" stroke="#026A74" stroke-width="1.3"/><rect x="100" y="36" width="48" height="16" rx="2" fill="#026A74"/><rect x="100" y="58" width="48" height="16" rx="2" fill="#CCE9ED"/><line x1="78" y1="96" x2="122" y2="96" stroke="#026A74" stroke-width="3"/>',
      vision: '<rect x="52" y="30" width="76" height="56" rx="5" fill="#262626" stroke="#026A74" stroke-width="1.8"/><circle cx="138" cy="58" r="18" fill="#E6F4F6" stroke="#026A74" stroke-width="2"/><circle cx="138" cy="58" r="9" fill="#0699A8"/><circle cx="72" cy="48" r="5" fill="#1CC0D1"/><line x1="64" y1="68" x2="108" y2="68" stroke="#F5A524" stroke-width="2.2" stroke-linecap="round"/>',
      aidc: '<path d="M58 26 H86 L80 62 H64 Z" fill="#E6F4F6" stroke="#026A74" stroke-width="1.8"/><rect x="66" y="62" width="12" height="28" rx="2" fill="#262626"/><rect x="106" y="22" width="44" height="70" rx="5" fill="#262626" stroke="#026A74" stroke-width="1.8"/><rect x="112" y="30" width="32" height="34" rx="2" fill="#FFFFFF"/><line x1="115" y1="47" x2="141" y2="47" stroke="#026A74" stroke-width="2.2"/><rect x="116" y="70" width="24" height="12" rx="2" fill="#0699A8"/>',
      printer: '<rect x="46" y="34" width="108" height="54" rx="4" fill="#262626" stroke="#026A74" stroke-width="1.8"/><rect x="60" y="20" width="80" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.4"/><rect x="68" y="66" width="64" height="30" rx="2" fill="#FFFFFF" stroke="#026A74" stroke-width="1.5"/><line x1="76" y1="74" x2="124" y2="74" stroke="#262626" stroke-width="2.2"/><line x1="76" y1="81" x2="114" y2="81" stroke="#026A74" stroke-width="2"/><line x1="76" y1="88" x2="120" y2="88" stroke="#0699A8" stroke-width="2"/>',
      energy: '<rect x="52" y="22" width="96" height="72" rx="4" fill="#FFFFFF" stroke="#026A74" stroke-width="1.8"/><rect x="62" y="30" width="76" height="32" rx="2" fill="#262626"/><polygon points="98,35 89,47 97,47 94,57 107,44 99,44" fill="#F5A524"/><rect x="62" y="68" width="22" height="16" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="89" y="68" width="22" height="16" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="116" y="68" width="22" height="16" rx="2" fill="#026A74"/>',
      network: '<rect x="34" y="34" width="132" height="48" rx="4" fill="#262626" stroke="#026A74" stroke-width="1.8"/><rect x="44" y="44" width="14" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="64" y="44" width="14" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="84" y="44" width="14" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="104" y="44" width="14" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><circle cx="136" cy="51" r="4" fill="#1CC0D1"/><circle cx="150" cy="51" r="4" fill="#F5A524"/><line x1="51" y1="68" x2="149" y2="68" stroke="#0699A8" stroke-width="1.6" stroke-dasharray="4 3"/>'
    };
    var body = icons[categoryId] || icons.edge;
    var safeSku = String(sku || '').replace(/[<>&"]/g, '');
    return '<svg class="dfs-tech-svg" viewBox="0 0 200 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
      + '<rect x="0" y="0" width="200" height="116" fill="transparent"/>'
      + body
      + (safeSku ? '<text x="10" y="109" fill="#5C6661" font-family="IBM Plex Mono, monospace" font-size="8.5" font-weight="600">' + safeSku + '</text>' : '')
      + '</svg>';
  }

  global.DFS_CATALOG_API = {
    getCategories: function () { return CATEGORIES.slice(); },
    getSolutions: function () { return SOLUTIONS.slice(); },
    getCategoryMeta: getCategoryMeta,
    getSolutionMeta: getSolutionMeta,
    getBrandMeta: getBrandMeta,
    getActiveItems: getActiveItems,
    getItemBySku: getItemBySku,
    getFeaturedHomeItems: getFeaturedHomeItems,
    getActiveBundles: getActiveBundles,
    renderTechPlaceholderSvg: renderTechPlaceholderSvg
  };
})(window);
