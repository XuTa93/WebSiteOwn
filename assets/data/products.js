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
    },
    {
      "id": "remote_io",
      "name": "Remote I/O & DAQ",
      "shortName": "Remote I/O & DAQ",
      "desc": "Mô-đun Remote I/O Ethernet/RS-485, bộ thu thập dữ liệu tín hiệu DI/DO/AI/AO (DAQ) và giám sát trạng thái máy tại hiện trường."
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
      network: '<rect x="34" y="34" width="132" height="48" rx="4" fill="#262626" stroke="#026A74" stroke-width="1.8"/><rect x="44" y="44" width="14" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="64" y="44" width="14" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="84" y="44" width="14" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><rect x="104" y="44" width="14" height="14" rx="2" fill="#E6F4F6" stroke="#0699A8" stroke-width="1.2"/><circle cx="136" cy="51" r="4" fill="#1CC0D1"/><circle cx="150" cy="51" r="4" fill="#F5A524"/><line x1="51" y1="68" x2="149" y2="68" stroke="#0699A8" stroke-width="1.6" stroke-dasharray="4 3"/>',
      remote_io: '<rect x="48" y="20" width="104" height="76" rx="4" fill="#262626" stroke="#026A74" stroke-width="1.8"/><rect x="58" y="30" width="84" height="16" rx="2" fill="#026A74"/><rect x="64" y="35" width="8" height="6" rx="1" fill="#1CC0D1"/><rect x="78" y="35" width="8" height="6" rx="1" fill="#1CC0D1"/><rect x="92" y="35" width="8" height="6" rx="1" fill="#F5A524"/><rect x="106" y="35" width="8" height="6" rx="1" fill="#E6F4F6"/><rect x="120" y="35" width="14" height="6" rx="1" fill="#0699A8"/><rect x="58" y="56" width="84" height="28" rx="2" fill="#3D3D3D" stroke="#0699A8" stroke-width="1.2"/><circle cx="69" cy="70" r="3.5" fill="#1CC0D1"/><circle cx="84" cy="70" r="3.5" fill="#1CC0D1"/><circle cx="99" cy="70" r="3.5" fill="#F5A524"/><circle cx="114" cy="70" r="3.5" fill="#0699A8"/><circle cx="129" cy="70" r="3.5" fill="#E6F4F6"/>'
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
