/**
 * DFS — Cấu hình Hình ảnh Hệ sinh thái Nhà máy Thông minh (10 Mô-đun)
 * -------------------------------------------------------------------
 * Muốn thay đổi hình ảnh, bạn KHÔNG cần sửa index.html — chỉ cần đổi đường dẫn bên dưới:
 *
 * 1. `background`: Ảnh nền nhà máy tổng thể (khuyên dùng ảnh sạch 16:9, không dính chữ hay khung sẵn, >= 1920x1080).
 * 2. `modules.<id>.cardImage`: Hình đại diện hiển thị ngay trên Sơ đồ Tổng quan 2 tầng
 *    (hỗ trợ .svg, .png nền trong suốt, .webp, .jpg).
 * 3. `modules.<id>.detailImage`: (Tùy chọn) Ảnh thiết kế riêng cho Chế độ Chi tiết (Detail View).
 *    - Nếu để chuỗi rỗng `""`: hệ thống tự giữ nguyên hình minh họa vector động mặc định.
 *    - Nếu điền đường dẫn (VD: "assets/images/solutions/detail/ems.webp"): tự động thay thế bằng ảnh của bạn.
 */
window.DFS_ECO_MEDIA = {
  background: "assets/images/solutions/factory-clean-bg.jpg?v=20261210",
  modules: {
    // Tầng trên · 5 Trụ cột Giải pháp
    production:    { cardImage: "assets/images/solutions/modules/production.svg?v=20261207",    detailImage: "" },
    quality_trace: { cardImage: "assets/images/solutions/modules/quality_trace.svg?v=20261207", detailImage: "" },
    ems:           { cardImage: "assets/images/solutions/modules/ems.svg?v=20261207",           detailImage: "" },
    cmms:          { cardImage: "assets/images/solutions/modules/cmms.svg?v=20261207",          detailImage: "" },
    wms_asrs:      { cardImage: "assets/images/solutions/modules/wms_asrs.svg?v=20261207",      detailImage: "" },

    // Tầng nền · 5 Khối Thiết bị & Tự động hóa
    hw_plc:        { cardImage: "assets/images/solutions/modules/hw_plc.svg?v=20261207",        detailImage: "" },
    hw_edge:       { cardImage: "assets/images/solutions/modules/hw_edge.svg?v=20261207",       detailImage: "" },
    hw_edge_ai:    { cardImage: "assets/images/solutions/modules/hw_edge_ai.svg?v=20261207",    detailImage: "" },
    hw_aidc:       { cardImage: "assets/images/solutions/modules/hw_aidc.svg?v=20261207",       detailImage: "" },
    hw_robot:      { cardImage: "assets/images/solutions/modules/hw_robot.svg?v=20261207",      detailImage: "" }
  }
};
