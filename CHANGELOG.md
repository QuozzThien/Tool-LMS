# Thay đổi

## 2.0.0-beta.3 · 06/12/2026
- Đọc câu hỏi OCR chính xác hơn trên nhiều ảnh: chấp nhận dạng heading bị OCR đọc sai (Clu/Cáu/Cau thay vì Câu), chuẩn hóa gạch chân bị rút ngắn và khoảng trắng bị mất khi tra ngân hàng. Vẫn chỉ gợi ý khi đúng một mục ngân hàng khớp cả thân câu lẫn bốn lựa chọn.
- Kiểm chứng trên 5 ảnh thật: 3 ảnh câu hỏi (Câu 1 ×2, Câu 2 ×1) đều ra cấu trúc và tra được ngân hàng; 2 ảnh màn hình mục lục không có câu, đúng như mong đợi.

## 2.0.0-beta.2 · 06/12/2026
- OCR ngay trên điện thoại: mục TRA CỨU có nút "OCR ảnh trên máy", nhận ảnh người dùng chọn và đọc cấu trúc câu hỏi bằng tesseract.js WASM tải từ jsDelivr. Không cần laptop.
- Ảnh được thu về tối đa 1600 px để giới hạn bộ nhớ; worker OCR đóng khi tắt công cụ.
- Đã kiểm chứng trên OPPO A58 / Brave: đọc đúng Câu 1 từ ảnh chụp màn hình thật và tra ngân hàng cục bộ ra lời giải.

## 2.0.0-beta.1 · 02/12/2026
- Bản đầu của tệp `LMS.js` độc lập: bảng điều khiển, hàng đợi có dừng/khôi phục, đọc danh mục khóa học, tra ngân hàng cục bộ, giao diện terminal.
- Dấu trang tải bản ghim commit và kiểm tra sha384; có bản nhúng dự phòng.
