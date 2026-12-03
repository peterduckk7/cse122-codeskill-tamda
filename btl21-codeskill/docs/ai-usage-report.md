# Báo cáo sử dụng công cụ AI (AI Usage Disclosure — Mốc 4)

> Tài liệu minh bạch quá trình sử dụng AI của **Nhóm Tam Đa** (CSE122-67TTNT01) cho đề tài **BTL-21: CodeSkill**.

## 1. Công cụ đã sử dụng
- **Google Antigravity / Gemini**: Hỗ trợ phân tích yêu cầu đề tài, tạo sơ đồ FigJam, thiết kế khung HTML/CSS chuẩn ngữ nghĩa, mock data `db.json` và giải thích cấu trúc JavaScript.

## 2. Các prompt chính đã dùng
1. **Phân tích hệ thống & Bảng kiểm kê**: *"Tóm tắt các vai trò, bảng kiểm kê màn hình và 4 cách truyền đạt kiến thức trực quan cho BTL-21 CodeSkill theo cấu trúc thư mục HTML/CSS/JS thuần."*
2. **Thiết kế giao diện**: *"Xây dựng Design System nền tối (#0B0F14, #111820, #22D3EE, #A78BFA, #34D399) dùng lại qua CSS variables, hỗ trợ chuyển Dark/Light và responsive từ 375px đến 1440px."*
3. **Tính năng truyền đạt trực quan**: *"Viết module JavaScript tô màu cú pháp, chạy kiểm thử từng ca input/expected/actual và mô phỏng từng bước thay đổi giá trị biến (tracing)."*

## 3. Phần AI hỗ trợ vs. Phần nhóm tự kiểm chứng & chỉnh sửa
- **AI sinh khung ban đầu**: Bộ khung các trang HTML theo bảng kiểm kê, `css/style.css`, `db.json` 8 thực thể và các module JS nền tảng.
- **Nhóm tự kiểm chứng & sửa đổi**:
  - Rà soát từng màn hình trên kích thước 375px và 1440px để không bị tràn ngang.
  - Kiểm tra thao tác CRUD thêm bài tập, thêm test case, chấm bài và vô hiệu hóa tài khoản lưu bền vững vào `localStorage`.
  - Thực hành giải thích từng dòng HTML/CSS/JS và sửa trực tiếp các thay đổi nhỏ trong video OBS của từng thành viên (`SV1-01-...mp4`, `SV2-...`, `SV3-...`).

## 4. Tính năng Mock vs. Thật
- **Chạy thực tế trên trình duyệt**: Tô màu cú pháp, đếm dòng, chạy code JavaScript sandbox so khớp test case, mô phỏng tracing biến từng bước, làm quiz tính điểm, lọc/tìm kiếm và CRUD lưu `localStorage`.
- **Mô phỏng dữ liệu backend**: Đọc khởi tạo từ `db.json` (8 entities) kết hợp `localStorage` thay cho server CSDL thật; chấm bài Python/C++ mô phỏng qua bộ test định sẵn.
