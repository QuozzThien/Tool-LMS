# Tool LMS

Dấu trang giúp người học điều khiển trang học liệu vnEdu trong Brave trên Android: xem danh mục khóa đã đăng ký, tạo hàng đợi học liệu, đọc câu hỏi đang hiển thị và tra lời giải trong ngân hàng do chính bạn nhập.

**Công cụ không** chọn đáp án, nộp bài, gửi tiến độ hay thay đổi thời gian học. Bạn tự trả lời và tự nộp. Tiến độ chỉ do LMS ghi nhận.

## Cài đặt

1. Tạo một dấu trang mới trong Brave, đặt tên `LMS`.
2. Dán nội dung tệp `bookmarklet-loader.txt` (người phát hành cung cấp) vào ô địa chỉ của dấu trang.
3. Đăng nhập vnEdu bằng cách thông thường, mở trang học liệu.
4. Gõ `LMS` vào thanh địa chỉ và chọn dấu trang. Bấm lần nữa để mở hoặc thu gọn bảng.

Nếu trang chặn tệp từ CDN, dấu trang báo lỗi. Khi đó dùng bản nhúng nguyên tệp (`bookmarklet-inline.txt`).

## Giới hạn

- Chỉ chạy trên trang vnEdu của trường đã cấu hình trong tệp. Trang khác không hiện gì.
- Câu hỏi trong khung cô lập của trình phát không đọc được: dán câu vào mục TRA CỨU.
- Ngân hàng lời giải nằm trong bộ nhớ trình duyệt của bạn, nhập từ tệp JSON. Không có ngân hàng đi kèm.
- Không có khóa AI hay máy chủ riêng. Chỉ có một lời gọi mạng: đọc danh mục khóa học của chính phiên đăng nhập.

## Trạng thái kiểm chứng (02/12/2026)

Đạt trên trang mẫu bằng Chromium (Windows, Linux). **Chưa kiểm chứng** trên Brave Android thật, chưa đo chính sách CSP của vnEdu với bản tải từ CDN.
