/**
 * DFS — Cấu hình Thông tin Công ty & Kênh Tiếp nhận Yêu cầu (Single Source)
 * -------------------------------------------------------------------------
 * Mọi cập nhật Hotline, Email, Địa chỉ, Zalo OA và Endpoint nhận Lead tại đây
 * sẽ tự động đồng bộ lên toàn bộ index.html, Products.html và Giỏ báo giá RFQ.
 */
(function (global) {
  'use strict';

  global.DFS_SITE_CONFIG = {
    company: {
      brand: 'DFS',
      legalName: 'Công ty Cổ phần Giải pháp Nhà máy Số DFS (Digital Factory Solutions)',
      tagline: 'Phần mềm MES & Tích hợp thiết bị nhà máy thông minh',
      address: 'Tòa nhà Tech Hub, Quận Cầu Giấy, Hà Nội / TP. Hồ Chí Minh (Cập nhật địa chỉ văn phòng)',
      hotlineDisplay: '(+84) 000 000 000',
      hotlineTel: '+84000000000',
      email: 'hello@dfs.vn',
      zaloUrl: 'https://zalo.me/',
      linkedinUrl: '',
      workingHours: 'Thứ 2 – Thứ 6: 08:00 – 17:30'
    },
    leadCapture: {
      /**
       * mode:
       *  - "auto": tự động dùng endpointUrl nếu đã điền; nếu chưa điền sẽ mở hộp thoại gửi qua Email/Zalo
       *  - "endpoint": gửi JSON POST tới Formspree / Web3Forms
       *  - "gas": gửi text/plain POST tới Google Apps Script Web App
       *  - "mailto": chỉ mở Email / sao chép gửi Zalo
       */
      mode: 'auto',
      endpointUrl: '',
      accessKey: '', // Dùng khi sử dụng Web3Forms
      fallbackEmail: 'hello@dfs.vn'
    }
  };
})(window);
