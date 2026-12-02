# Bàn giao bản phát hành

- `LMS.js`: tệp độc lập, sinh từ kho nguồn riêng bằng `node scripts/build-bookmarklet.mjs`. Không sửa tay.
- Dấu trang ghim **commit SHA đầy đủ** và mã kiểm tra toàn vẹn sha384. Mỗi lần đổi `LMS.js` phải tạo lại dấu trang với SHA mới.
- Quy trình: build, đưa `LMS.js` cùng ba tài liệu này lên kho, lấy SHA, chạy `build-release.mjs --repo CHỦ/TÊN --sha SHA`, rồi `verify-cdn.mjs` để so từng byte với CDN.
- Không đưa lên kho: ngân hàng lời giải, nhật ký, ảnh học liệu, thông tin đăng nhập, khóa API.
- `.gitattributes` đặt `LMS.js -text` để không đổi kiểu xuống dòng làm sai mã kiểm tra.
