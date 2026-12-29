/**
 * DFS — Danh mục Các Hãng Đối Tác Phần Cứng Chiến Lược
 * ---------------------------------------------------
 * Cơ chế bật/tắt/đổi hãng tập trung tại một nơi:
 *  - Đổi `enabled: false` trên bất kỳ hãng nào -> tự động ẩn hãng đó và toàn bộ
 *    thiết bị thuộc hãng trên: Hero Dock, Sơ đồ 3D, Khối Đối tác, Products.html.
 *  - Chỉnh `tier`, `logo`, `focus`, `description` trực tiếp tại đây, không cần sửa HTML.
 */
(function (global) {
  'use strict';

  var PARTNERS = /* DFS_PARTNERS_START */ [
    {
      "id": "advantech",
      "name": "Advantech",
      "shortName": "Advantech",
      "enabled": true,
      "order": 1,
      "tier": "Solution Partner",
      "tierNote": "Đối tác Giải pháp IIoT & Edge Computing",
      "logo": "assets/images/partners/advantech.svg",
      "focus": "Edge IPC · Edge AI Box · IIoT Gateway · Panel PC IP66 · Switch OT",
      "description": "Cung cấp máy tính công nghiệp không quạt, Edge AI Jetson, bộ thu thập dữ liệu IIoT Gateway, trạm Panel PC màn hình cảm ứng xưởng và thiết bị mạng công nghiệp.",
      "ecoModules": [
        "mes_core",
        "oee",
        "pdm",
        "scada_iiot",
        "edge_ai",
        "ems",
        "hw_edge",
        "hw_panel",
        "hw_edge_ai",
        "hw_meter",
        "production",
        "quality_trace",
        "cmms"
      ],
      "solutions": [
        "production",
        "quality_trace",
        "cmms",
        "ems"
      ]
    },
    {
      "id": "cognex",
      "name": "Cognex",
      "shortName": "Cognex",
      "enabled": true,
      "order": 2,
      "tier": "System Integrator",
      "tierNote": "Đối tác Tích hợp Thị giác máy & Đọc mã DPM",
      "logo": "assets/images/partners/cognex.svg",
      "focus": "Camera AI Machine Vision · Đầu đọc mã cố định DPM tốc độ cao",
      "description": "Hệ thống camera thông minh Edge AI kiểm tra ngoại quan AOI, OCR ngày sản xuất và đầu đọc mã DataMatrix khắc laser (DPM) trực tiếp trên dây chuyền.",
      "ecoModules": [
        "traceability",
        "edge_ai",
        "hw_edge_ai",
        "hw_aidc",
        "quality_trace"
      ],
      "solutions": [
        "quality_trace"
      ]
    },
    {
      "id": "honeywell",
      "name": "Honeywell",
      "shortName": "Honeywell",
      "enabled": true,
      "order": 3,
      "tier": "Authorized Partner",
      "tierNote": "Đối tác Ủy quyền Thiết bị AIDC & Kho vận",
      "logo": "assets/images/partners/honeywell.svg",
      "focus": "Quét mã 2D/DPM siêu bền · PDA kiểm kho · Máy in kiểm mã · UHF RFID",
      "description": "Thiết bị định danh công nghiệp bền bỉ IP65/IP67 từ súng quét DPM tầm xa, máy kiểm kho Android PDA, đầu đọc RFID đến máy in tích hợp bộ kiểm tra chất lượng mã vạch.",
      "ecoModules": [
        "mes_core",
        "traceability",
        "wms_asrs",
        "hw_aidc",
        "quality_trace",
        "production"
      ],
      "solutions": [
        "quality_trace",
        "wms_asrs",
        "production"
      ]
    },
    {
      "id": "tsc",
      "name": "TSC Auto ID",
      "shortName": "TSC",
      "enabled": true,
      "order": 4,
      "tier": "Authorized Partner",
      "tierNote": "Đối tác Ủy quyền Giải pháp In tem nhãn GS1 & RFID",
      "logo": "assets/images/partners/tsc.svg",
      "focus": "Máy in tem nhãn công nghiệp GS1 300/600 DPI · Máy in mã hóa RFID",
      "description": "Máy in nhãn công nghiệp khung kim loại tốc độ cao in tem Serial vi mạch, nhãn thùng GS1-128, nhãn Pallet SSCC và thẻ RFID đồng bộ trực tiếp từ lệnh MES/WMS.",
      "ecoModules": [
        "traceability",
        "wms_asrs",
        "hw_aidc",
        "quality_trace"
      ],
      "solutions": [
        "quality_trace",
        "wms_asrs"
      ]
    },
    {
      "id": "siemens",
      "name": "Siemens",
      "shortName": "Siemens",
      "enabled": true,
      "order": 5,
      "tier": "Solution Partner",
      "tierNote": "Đối tác Giải pháp Hạ tầng IIoT, Mạng OT & Giám sát điện năng",
      "logo": "assets/images/partners/siemens.svg",
      "focus": "IIoT Gateway SIMATIC IOT2050 · Switch OT SCALANCE · Đồng hồ SENTRON",
      "description": "Cầu nối thu thập dữ liệu Edge IIoT chuẩn công nghiệp, thiết bị chuyển mạch mạng OT an toàn và đồng hồ phân tích năng lượng tủ điện tổng phục vụ MES/EMS.",
      "ecoModules": [
        "mes_core",
        "oee",
        "pdm",
        "scada_iiot",
        "ems",
        "hw_edge",
        "hw_panel",
        "hw_meter",
        "production"
      ],
      "solutions": [
        "production",
        "ems"
      ]
    },
    {
      "id": "schneider",
      "name": "Schneider Electric",
      "shortName": "Schneider",
      "enabled": true,
      "order": 6,
      "tier": "Solution Partner",
      "tierNote": "Đối tác Giải pháp Quản lý Năng lượng EcoStruxure & EMS",
      "logo": "assets/images/partners/schneider.svg",
      "focus": "Đồng hồ điện 3 pha PowerLogic · Gateway EMS Panel Server · PowerTag",
      "description": "Hệ sinh thái đo lường điện năng đa điểm từ lộ tổng đến từng máy bằng cảm biến không dây PowerTag và bộ tập trung Panel Server kết nối thẳng về DFS EMS.",
      "ecoModules": [
        "oee",
        "pdm",
        "scada_iiot",
        "ems"
      ],
      "solutions": [
        "ems"
      ]
    },
    {
      "id": "abb",
      "name": "ABB",
      "shortName": "ABB",
      "enabled": true,
      "order": 7,
      "tier": "Solution Partner",
      "tierNote": "Đối tác Giải pháp Đo lường Năng lượng & Tủ điện Thông minh",
      "logo": "assets/images/partners/abb.svg",
      "focus": "Đồng hồ phân tích điện năng M4M / B23 · Gateway tủ điện Ekip Com Hub",
      "description": "Đồng hồ phân tích chất lượng điện năng, công tơ DIN-rail chuẩn MID và bộ thu thập dữ liệu tủ phân phối thông minh truyền trực tiếp Modbus TCP/OPC UA lên DFS EMS.",
      "ecoModules": [
        "ems",
        "hw_meter"
      ],
      "solutions": [
        "ems"
      ]
    },
    {
      "id": "teracom",
      "name": "Teracom",
      "shortName": "Teracom",
      "enabled": true,
      "order": 8,
      "tier": "Technology Partner",
      "tierNote": "Đối tác Thiết bị Giám sát Từ xa & IIoT Remote I/O",
      "logo": "assets/images/partners/teracom.svg",
      "focus": "Ethernet IIoT Modules · Cellular 4G I/O · Industrial Sensors",
      "description": "Thiết bị giám sát từ xa công nghiệp, mô-đun Ethernet/4G LTE Remote I/O và cảm biến môi trường chuẩn Modbus RTU/TCP & MQTT.",
      "ecoModules": [
        "oee",
        "pdm",
        "scada_iiot",
        "ems"
      ],
      "solutions": [
        "production",
        "ems",
        "cmms"
      ]
    }
  ] /* DFS_PARTNERS_END */;

  global.DFS_PARTNERS = PARTNERS;

  global.DFS_PARTNERS_API = {
    getAllPartners: function () {
      return PARTNERS.slice().sort(function (a, b) {
        return (a.order || 999) - (b.order || 999);
      });
    },
    getActivePartners: function () {
      return this.getAllPartners().filter(function (p) {
        return p && p.enabled !== false;
      });
    },
    getPartnerById: function (id, includeDisabled) {
      if (!id) return null;
      var found = null;
      for (var i = 0; i < PARTNERS.length; i++) {
        if (PARTNERS[i].id === id) {
          found = PARTNERS[i];
          break;
        }
      }
      if (!found) return null;
      if (!includeDisabled && found.enabled === false) return null;
      return found;
    },
    isBrandActive: function (brandId) {
      if (brandId === 'dfs') return true;
      return Boolean(this.getPartnerById(brandId, false));
    },
    getPartnersForEcoModule: function (moduleId) {
      if (!moduleId) return [];
      return this.getActivePartners().filter(function (p) {
        return Array.isArray(p.ecoModules) && p.ecoModules.indexOf(moduleId) !== -1;
      });
    }
  };
})(window);
