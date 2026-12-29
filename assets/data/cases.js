/**
 * DFS — Toàn văn Dự án Tiêu biểu (Case Studies)
 * -----------------------------------------------
 * Mỗi dự án thể hiện rõ: Bài toán -> Phần mềm DFS -> Thiết bị đối tác đã lắp -> KPI đo được.
 * Các mã SKU trong `hardwareUsed` tự động liên kết thẳng sang Products.html?sku=...
 */
(function (global) {
  'use strict';

  global.DFS_CASES = {
    electronics: {
      id: 'electronics',
      category: 'Linh kiện cơ điện tử',
      title: 'MES + OEE & Kiểm lỗi Edge AI cho 12 chuyền lắp ráp linh kiện ô tô',
      clientProfile: 'Nhà máy FDI sản xuất cụm linh kiện cơ điện tử (quy mô 85 thiết bị lắp ráp & kiểm tra)',
      timeline: '10 tuần (Thí điểm 2 chuyền trong 4 tuần → Mở rộng 12 chuyền)',
      challenge: 'Sản lượng và thời gian dừng máy trước đây được công nhân ghi tay cuối ca rồi nhập lại Excel khiến báo cáo trễ 1–2 ngày. Các lỗi dừng ngắn dưới 3 phút và lỗi thiếu chi tiết lắp ráp không được phát hiện sớm trước công đoạn đóng gói.',
      solution: 'Triển khai DFS MES / SFT / OEE Suite làm trung tâm điều hành cấp xưởng, kết nối đồng bộ máy hiện hữu qua Advantech UNO-2484G và mạng Siemens SCALANCE; đặt trạm thao tác cảm ứng Advantech TPC-1551T tại chuyền và tích hợp camera Cognex In-Sight 2800 bắt lỗi ngoại quan.',
      hardwareUsed: [
        { sku: 'DFS-SW-MES', role: 'Điều độ Work Order, đo OEE thời gian thực & phân tích Pareto dừng máy' },
        { sku: 'UNO-2484G', role: 'Máy chủ biên Edge IPC thu thập tín hiệu dây chuyền & lưu đệm cục bộ' },
        { sku: 'TPC-1551T', role: 'Trạm Panel PC IP66 hiển thị e-SOP và xác nhận sản lượng từng công đoạn' },
        { sku: 'In-Sight 2800', role: 'Camera Edge AI kiểm tra thiếu chi tiết & lưu ảnh đối chứng vào DFS QMS' },
        { sku: 'SCALANCE XB208', role: 'Switch công nghiệp phân vùng mạng OT an toàn giữa chuyền và máy chủ' }
      ],
      kpis: [
        { value: '+18%', label: 'Cải thiện OEE trung bình sau 6 tháng' },
        { value: '-35%', label: 'Thời gian dừng máy ngoài kế hoạch' },
        { value: '100%', label: 'Xóa bỏ báo cáo giấy tại 12 chuyền' }
      ]
    },
    fnb: {
      id: 'fnb',
      category: 'Thực phẩm xuất khẩu',
      title: 'Truy xuất nguồn gốc chuẩn GS1 từ lô nguyên liệu đến container xuất khẩu',
      clientProfile: 'Nhà máy chế biến & đóng gói thực phẩm xuất khẩu thị trường EU, Mỹ, Nhật Bản',
      timeline: '8 tuần (Số hóa tiếp nhận nguyên liệu, đóng gói GS1 & quản lý kho FEFO)',
      challenge: 'Mỗi khi có yêu cầu kiểm tra từ đối tác nhập khẩu hoặc cần truy vết lô hàng, đội QA phải mất 4–6 giờ đối chiếu nhiều tập hồ sơ giấy từ kho lạnh, khu chế biến đến bộ phận đóng gói.',
      solution: 'Áp dụng DFS Quality & GS1 Traceability kết hợp DFS WMS để định danh xuyên suốt từ nguyên liệu đầu vào đến thùng carton và pallet SSCC. Sử dụng máy in công nghiệp TSC MH241T tại chuyền đóng gói, đầu đọc cố định Cognex DataMan 280 trên băng tải và máy kiểm kho Honeywell CK65 tại kho.',
      hardwareUsed: [
        { sku: 'DFS-SW-TRACE', role: 'Sinh mã GS1, đóng cây phả hệ Đơn vị–Thùng–Pallet & khóa lô tự động' },
        { sku: 'DFS-SW-WMS', role: 'Quản lý tồn kho theo lô – hạn dùng FEFO và đối soát xuất container' },
        { sku: 'MH241T', role: 'In nhãn thùng GS1-128 và nhãn Pallet SSCC đồng bộ từ lệnh MES' },
        { sku: 'DataMan 280', role: 'Đầu đọc cố định tự động quét kiểm mã 100% thùng đi qua băng tải' },
        { sku: 'CK65', role: 'PDA công nghiệp kiểm kê kho lạnh và xác nhận xuất lô FEFO' }
      ],
      kpis: [
        { value: '< 30s', label: 'Khoanh vùng chính xác toàn bộ phả hệ một lô hàng' },
        { value: '-70%', label: 'Thời gian chuẩn bị hồ sơ audit xuất khẩu' },
        { value: '99,8%', label: 'Độ chính xác tồn kho nguyên liệu & thành phẩm' }
      ]
    },
    pharma: {
      id: 'pharma',
      category: 'Dược phẩm GMP',
      title: 'Hồ sơ lô điện tử (eBR) & Quản lý năng lượng phòng sạch chuẩn GMP',
      clientProfile: 'Nhà máy sản xuất dược phẩm đạt chuẩn EU-GMP / WHO-GMP',
      timeline: '12 tuần (Số hóa 140 biểu mẫu sản xuất – QC và giám sát phụ tải phòng sạch)',
      challenge: 'Hồ sơ lô giấy dày hàng trăm trang tốn nhiều tuần kiểm tra chéo (QA Review) trước khi duyệt xuất xưởng, đồng thời dễ phát sinh sai sót ghi chép tay và khó theo dõi tiêu hao điện năng hệ thống HVAC phòng sạch.',
      solution: 'Triển khai DFS MES + Quality tích hợp chữ ký điện tử & audit trail theo 21 CFR Part 11 trên trạm Panel PC mặt phẳng IP66 dễ vệ sinh, máy quét Honeywell Granit XP xác nhận đúng lô nguyên liệu, máy in tích hợp kiểm mã Honeywell PX940 và đồng hồ ABB M4M 30 / Schneider PM5560 kết nối DFS EMS.',
      hardwareUsed: [
        { sku: 'DFS-SW-MES', role: 'Hồ sơ lô điện tử (eBR), phân quyền chữ ký số & audit trail GMP' },
        { sku: 'DFS-SW-EMS', role: 'Giám sát điện năng hệ thống HVAC phòng sạch & tủ phân phối' },
        { sku: 'TPC-1551T', role: 'Trạm Panel PC mặt phẳng IP66 chống hóa chất tẩy rửa phòng sạch' },
        { sku: 'Granit XP 1991iXLR', role: 'Quét xác nhận đúng lô – đúng hạn dùng trước khi cân chia nguyên liệu' },
        { sku: 'PX940', role: 'In tem dược phẩm kèm kiểm tra tự động chất lượng mã ANSI ngay tại chỗ' },
        { sku: 'M4M 30', role: 'Phân tích chất lượng điện năng tủ cấp nguồn khu vực phòng sạch' }
      ],
      kpis: [
        { value: '-60%', label: 'Thời gian QA duyệt xuất xưởng một lô thuốc' },
        { value: '0', label: 'Lỗi ghi chép tay hoặc thiếu chữ ký kiểm tra' },
        { value: '-15%', label: 'Tiêu hao điện năng hệ thống HVAC ngoài giờ sản xuất' }
      ]
    },
    gearbox: {
      id: 'gearbox',
      category: 'Cơ khí chính xác',
      title: 'Truy xuất nguồn gốc vỏ hộp số động cơ: Nhận PO từ ERP → Khắc Laser → Barcode → Đo kiểm → Xuất hàng',
      clientProfile: 'Nhà máy gia công & lắp ráp vỏ hộp số động cơ ô tô – xe máy (công đoạn CNC, khắc Laser, đo kiểm CMM/Leak test)',
      timeline: '8 tuần (Tích hợp ERP PO, trạm khắc Laser Fiber, đầu đọc Barcode cố định & trạm đo kiểm cuối chuyền)',
      challenge: 'Vỏ hộp số nhôm đúc sau gia công CNC dễ bị nhầm lẫn mã hàng khi đổi model, dữ liệu đo kiểm độ kín/dung sai trước đây lưu rời rạc trên máy đo và không gắn liền với số seri từng phôi khi giao cho OEM.',
      solution: 'DFS Traceability nhận trực tiếp lệnh sản xuất (PO) từ ERP, tự động sinh chuỗi định danh duy nhất gửi xuống đầu khắc Laser Fiber để khắc mã DataMatrix trực tiếp lên vỏ hộp số. Đầu đọc Barcode cố định Cognex DataMan 280 đọc xác nhận chất lượng mã khắc (Grade A/B), liên kết dữ liệu đo kiểm tại trạm kiểm tra rồi đối soát quét xuất hàng theo đúng PO.',
      hardwareUsed: [
        { sku: 'DFS-SW-TRACE', role: 'Nhận PO từ ERP, cấp phát mã seri, khóa phả hệ Khắc Laser – Đo kiểm – Xuất hàng' },
        { sku: 'DFS-SW-MES', role: 'Điều độ lệnh gia công CNC, chặn công đoạn (Interlock) khi vỏ chưa đạt QC' },
        { sku: 'UNO-2484G', role: 'Edge IPC điều phối giao tiếp giữa ERP/MES, bộ điều khiển khắc Laser & trạm đo' },
        { sku: 'DataMan 280', role: 'Đầu đọc Barcode/DataMatrix cố định đọc mã khắc trực tiếp trên kim loại (DPM)' },
        { sku: 'Granit XP 1991iXLR', role: 'Máy quét cầm tay công nghiệp xác nhận vỏ hộp số lên pallet & xuất kho theo PO' }
      ],
      kpis: [
        { value: '100%', label: 'Vỏ hộp số được định danh & gắn kết quả đo kiểm' },
        { value: '< 1.2s', label: 'Thời gian khắc Laser & đọc xác thực mã DPM' },
        { value: '0', label: 'Sự cố giao nhầm mã hàng hoặc thiếu dữ liệu QC khi xuất OEM' }
      ]
    },
    ems_beer: {
      id: 'ems_beer',
      category: 'Ngành Bia · EMS',
      title: 'Giải pháp quản lý năng lượng (EMS) cho dây chuyền nấu & chiết rót Bia',
      clientProfile: 'Nhà máy sản xuất Bia & Đồ uống (khu vực nhà nấu, lên men lạnh, máy nén khí & chuyền chiết lon/chai)',
      timeline: '6 tuần (Lắp đặt đồng hồ đa năng, cảm biến lưu lượng hơi/nước lạnh & triển khai DFS EMS)',
      challenge: 'Chi phí điện năng cho hệ thống làm lạnh Glycol, máy nén khí và hơi nóng nhà nấu chiếm tỷ trọng lớn nhưng nhà máy chỉ có tổng công tơ tháng, không tách được định mức kWh/hl bia theo từng ca hay từng mẻ.',
      solution: 'Triển khai DFS EMS kết nối mạng đồng hồ Schneider PM5560 / ABB M4M 30 tại các tủ phân phối động lực, cụm chiller và dây chuyền chiết rót. Hệ thống tự động quy đổi cường độ năng lượng (SEC) theo sản lượng từ DFS MES, cảnh báo ngay khi thiết bị chạy không tải và lập báo cáo ISO 50001.',
      hardwareUsed: [
        { sku: 'DFS-SW-EMS', role: 'Theo dõi điện – hơi – nước lạnh theo mẻ nấu, cảnh báo vượt ngưỡng & báo cáo ESG' },
        { sku: 'DFS-SW-MES', role: 'Đồng bộ sản lượng chiết rót thực tế để tính suất tiêu hao năng lượng kWh/hl' },
        { sku: 'PowerLogic PM5560', role: 'Đồng hồ đo điện năng 3 pha đa chức năng tại trạm biến áp & khu vực Chiller' },
        { sku: 'M4M 30', role: 'Giám sát chất lượng điện năng, sóng hài và hệ số công suất động cơ công suất lớn' },
        { sku: 'UNO-2484G', role: 'Gateway Modbus TCP/RTU thu thập liên tục thông số năng lượng toàn nhà máy' }
      ],
      kpis: [
        { value: '-18%', label: 'Giảm tiêu hao điện & hơi trên mỗi hectolit bia' },
        { value: '24/7', label: 'Giám sát trực tuyến từng lộ phụ tải trọng yếu' },
        { value: 'ISO 50001', label: 'Tự động tổng hợp báo cáo kiểm toán năng lượng' }
      ]
    },
    tobacco: {
      id: 'tobacco',
      category: 'Ngành Thuốc lá',
      title: 'Giám sát tốc độ cao, truy xuất mã bao – cây – thùng & EMS ngành Thuốc lá',
      clientProfile: 'Nhà máy chế biến sợi & đóng gói thuốc lá tốc độ cao (cụm máy vấn, đóng bao cứng, đóng cây & đóng thùng)',
      timeline: '8 tuần (Kết nối PLC chuyền tốc độ cao, camera ngoại quan, đọc mã cây–thùng & EMS xưởng)',
      challenge: 'Dây chuyền đóng bao chạy tốc độ cao khiến việc đếm sản lượng, kiểm soát phế phẩm và liên kết mã tem/barcode từ bao sang cây và thùng carton dễ bị sai lệch, đồng thời hệ thống điều hòa duy trì độ ẩm xưởng tiêu tốn nhiều điện năng.',
      solution: 'DFS MES + Traceability kết nối trực tiếp PLC chuyền vấn – đóng bao để đo OEE theo phút, dùng camera Cognex In-Sight 2800 loại bỏ bao lỗi và đầu đọc DataMan 280 đọc đồng loạt mã liên kết Cây → Thùng. Song song, DFS EMS giám sát phụ tải AHU điều hòa giữ ẩm ổn định.',
      hardwareUsed: [
        { sku: 'DFS-SW-MES', role: 'Đo OEE dây chuyền tốc độ cao, theo dõi phế phẩm & vật tư bao bì theo ca' },
        { sku: 'DFS-SW-TRACE', role: 'Đóng cây phả hệ Bao – Cây – Thùng & đối soát mã định danh xuất kho' },
        { sku: 'DFS-SW-EMS', role: 'Giám sát tiêu thụ điện hệ thống AHU kiểm soát nhiệt ẩm nhà xưởng' },
        { sku: 'In-Sight 2800', role: 'Camera AI kiểm tra ngoại quan bao thuốc, tem niêm phong tốc độ cao' },
        { sku: 'DataMan 280', role: 'Đọc barcode tốc độ cao liên kết mã cây vào mã thùng carton' },
        { sku: 'TPC-1551T', role: 'Màn hình vận hành tại đầu chuyền hiển thị sản lượng & cảnh báo dừng máy' }
      ],
      kpis: [
        { value: '+14%', label: 'Tăng hiệu suất tổng thể (OEE) chuyền đóng bao' },
        { value: '100%', label: 'Độ chính xác liên kết phả hệ Cây – Thùng' },
        { value: '-12%', label: 'Tiết kiệm điện năng hệ thống điều hòa xưởng' }
      ]
    }
  };
})(window);
