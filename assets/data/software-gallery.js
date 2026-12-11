/**
 * DFS — Cấu hình Gallery Giao diện Phần mềm (Software Showcase)
 * -------------------------------------------------------------------
 * Khi có ảnh chụp màn hình thật hoặc video phần mềm DFS:
 *  - Đặt file vào thư mục `assets/images/software/`
 *  - Đổi `mediaType` thành `"image"` hoặc `"video"` và điền đường dẫn `src`.
 * Khi `src` rỗng (`""`) hoặc `mediaType: "placeholder"`, hệ thống tự hiển thị khung
 * mô phỏng giao diện kỹ thuật đồng bộ cùng bộ thiết bị đối tác kết nối.
 */
(function (global) {
  'use strict';

  global.DFS_SOFTWARE_GALLERY = [
    {
      id: 'production',
      tabLabel: 'MES / SFT / OEE',
      badge: 'PRODUCTION EXECUTION',
      title: 'Bảng điều hành lệnh sản xuất & Giám sát OEE thời gian thực',
      subtitle: 'Theo dõi sản lượng theo ca, trạng thái chạy/dừng từng máy, phân tích 6 tổn thất lớn và hướng dẫn công việc điện tử e-SOP ngay tại Panel PC chuyền.',
      mediaType: 'placeholder',
      src: '',
      poster: '',
      alt: 'Giao diện phần mềm DFS MES và giám sát OEE thời gian thực',
      highlights: [
        'Cập nhật trực tiếp từ Edge Gateway theo chu kỳ giây, thay thế sổ ghi tay',
        'Hiển thị Pareto nguyên nhân dừng máy & sản lượng đạt/lỗi (OK/NG) theo từng ca',
        'Điều độ Work Order hai chiều từ ERP (SAP, Oracle, Odoo) xuống từng trạm'
      ],
      kpis: ['OEE 86.4%', 'WO 14/16', '-90% Báo cáo giấy'],
      linkedHardwareSkus: ['DFS-SW-MES', 'TPC-1551T', 'UNO-2484G', 'SIMATIC IOT2050']
    },
    {
      id: 'quality_trace',
      tabLabel: 'Edge AI & Truy vết GS1',
      badge: 'QUALITY & GENEALOGY',
      title: 'Phả hệ lô sản phẩm GS1 & Giám sát kiểm lỗi Edge AI (AOI)',
      subtitle: 'Truy xuất xuôi/ngược đầy đủ từng nguyên liệu, ca máy, ảnh kiểm tra ngoại quan từ camera Cognex và lịch sử xuất hàng chỉ trong dưới 30 giây.',
      mediaType: 'placeholder',
      src: '',
      poster: '',
      alt: 'Giao diện phả hệ truy xuất nguồn gốc GS1 và kiểm tra chất lượng AI Vision',
      highlights: [
        'Liên kết cây phả hệ cha–con từ Đơn vị → Hộp → Thùng → Pallet (SSCC)',
        'Lưu ảnh lỗi OK/NG từ camera Cognex In-Sight gắn trực tiếp với số lô',
        'Biểu đồ kiểm soát SPC (Cp/Cpk) & tự động khóa lô (Hold) khi vượt ngưỡng'
      ],
      kpis: ['< 30s Truy vết', '99.4% Yield', '21 CFR Part 11'],
      linkedHardwareSkus: ['DFS-SW-TRACE', 'In-Sight 2800', 'DataMan 280', 'MH241T']
    },
    {
      id: 'ems',
      tabLabel: 'Quản lý Năng lượng (EMS)',
      badge: 'ISO 50001 · ESG',
      title: 'Bản đồ phụ tải điện nhà máy & Định mức năng lượng trên từng lệnh',
      subtitle: 'Hợp nhất dữ liệu từ đồng hồ 3 pha Schneider PowerLogic, Siemens SENTRON và ABB M4M để phát hiện chạy không tải và kiểm kê phát thải CO₂.',
      mediaType: 'placeholder',
      src: '',
      poster: '',
      alt: 'Giao diện quản lý năng lượng EMS và báo cáo ESG trên phần mềm DFS',
      highlights: [
        'Biểu đồ phụ tải tức thời theo phân xưởng, lộ tổng và từng máy công suất lớn',
        'Tính định mức tiêu hao kWh / sản phẩm gắn trực tiếp với lệnh sản xuất MES',
        'Cảnh báo vượt ngưỡng Peak Demand, cosφ thấp và xuất báo cáo Scope 1–2'
      ],
      kpis: ['-12–20% Chi phí điện', 'Cosφ 0.96', 'ISO 50001'],
      linkedHardwareSkus: ['DFS-SW-EMS', 'PowerLogic PM5560', 'M4M 30', 'SENTRON PAC3220']
    },
    {
      id: 'cmms',
      tabLabel: 'Bảo trì & Thiết bị (CMMS)',
      badge: 'PM / ASSET RELIABILITY',
      title: 'Lịch bảo trì theo giờ chạy thực tế & Quản lý sự cố máy',
      subtitle: 'Chuyển từ sửa chữa bị động sang bảo trì phòng ngừa (PM) tự động kích hoạt theo bộ đếm giờ chạy từ Edge Gateway và checklist kỹ thuật không giấy tờ.',
      mediaType: 'placeholder',
      src: '',
      poster: '',
      alt: 'Giao diện quản lý bảo trì CMMS và lịch sử sự cố thiết bị DFS',
      highlights: [
        'Tự động sinh Work Order bảo trì khi đạt ngưỡng giờ chạy máy thực tế',
        'Quét mã thiết bị bằng Honeywell PDA để xem sơ đồ, lịch sử lỗi và vật tư',
        'Theo dõi tự động MTBF, MTTR và chi phí phụ tùng thay thế theo từng dây chuyền'
      ],
      kpis: ['-30% Dừng máy', 'MTBF 420h', '100% Paperless'],
      linkedHardwareSkus: ['DFS-SW-CMMS', 'CK65', 'TPC-1551T', 'ECU-1251']
    },
    {
      id: 'wms_asrs',
      tabLabel: 'Kho thông minh (WMS)',
      badge: 'FIFO / FEFO · RFID',
      title: 'Sơ đồ vị trí kho thời gian thực & Cấp liệu đúng lúc cho chuyền',
      subtitle: 'Kiểm soát chính xác tồn kho nguyên liệu, bán thành phẩm và thành phẩm theo số lô, hạn dùng FEFO qua PDA công nghiệp và máy in tem GS1.',
      mediaType: 'placeholder',
      src: '',
      poster: '',
      alt: 'Giao diện quản lý kho thông minh DFS WMS',
      highlights: [
        'Gợi ý vị trí xuất kho theo FIFO/FEFO và chặn xuất lô đang chờ kiểm tra QC',
        'Điều phối phiếu cấp phát vật tư (Kitting) trực tiếp từ lịch chạy máy MES',
        'Đồng bộ tức thời tồn kho qua quét mã PDA và đầu đọc UHF RFID'
      ],
      kpis: ['99,8% Chính xác tồn', '5× Tốc độ nhập xuất', 'ERP Sync'],
      linkedHardwareSkus: ['DFS-SW-WMS', 'CK65', 'IH40', 'MB241T']
    }
  ];
})(window);
