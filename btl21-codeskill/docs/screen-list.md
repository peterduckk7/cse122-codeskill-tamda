# Bảng kiểm kê màn hình (Screen List) — CodeSkill BTL-21

## A. Màn hình theo 4 vai trò chính (16 màn hình)

| # | Vai trò | Tên màn hình | Tệp HTML | CRUD / Trạng thái bao phủ | Phụ trách |
|---|---|---|---|---|---|
| 1 | Khách | Tổng quan thư viện bài tập | `pages/visitor-problem-overview.html` | `R` · Tải, Rỗng, Thành công | SV1 |
| 2 | Khách | Đề bài mẫu | `pages/visitor-problem-statements.html` | `R` · Thành công, Rỗng | SV1 |
| 3 | Khách | Góp ý chủ đề | `pages/visitor-topic-feedback.html` | `C/R` · Validation, Thành công, Lỗi | SV1 |
| 4 | Sinh viên | Bảng điều khiển tiến độ | `pages/student-dashboard.html` | `R` · XP, Streak, Tiến độ | SV2 |
| 5 | Sinh viên | Danh sách bài tập | `pages/student-problem-list.html` | `R` · Lọc độ khó/chủ đề, Rỗng | SV1 |
| 6 | Sinh viên | Trình soạn thảo & nộp bài | `pages/student-code-editor.html` | `C/R/U` · Đang chờ, Thành công, Lỗi | SV1 |
| 7 | Sinh viên | Kết quả chạy test | `pages/student-test-result.html` | `R` · Đạt / Không đạt / Lỗi | SV1 |
| 8 | Sinh viên | Giải thích code & Tracing | `pages/student-code-explain.html` | `R` · Đang tải, Tracing từng bước | SV2 |
| 9 | Sinh viên | Trắc nghiệm thuật toán | `pages/student-program-quiz.html` | `C/R` · Hoàn thành, Giải thích | SV2 |
| 10 | Giảng viên | Tổng quan lớp học | `pages/teacher-dashboard.html` | `R` · Thống kê nhanh | SV3 |
| 11 | Giảng viên | Quản lý bài tập | `pages/teacher-problem-manage.html` | `C/R/U/D(Lưu trữ)` · Rỗng, Lưu trữ | SV3 |
| 12 | Giảng viên | Cấu hình bộ test | `pages/teacher-test-case-build.html` | `C/R/U` · Đang chờ, Validation | SV3 |
| 13 | Giảng viên | Chấm bài nộp | `pages/teacher-grading.html` | `C/R/U` · Đang chờ, Duyệt, Bị từ chối | SV3 |
| 14 | Giảng viên | Phân tích năng lực | `pages/teacher-analysis.html` | `R` · Biểu đồ theo chủ đề | SV3 |
| 15 | Quản trị viên | Tổng quan hệ thống | `pages/admin-dashboard.html` | `R` · Trạng thái hệ thống | SV2 |
| 16 | Quản trị viên | Quản lý người dùng | `pages/admin-user-management.html` | `C/R/U/D(Vô hiệu hóa)` | SV2 |
| 17 | Quản trị viên | Cấu hình ngôn ngữ & chủ đề | `pages/admin-problem-config.html` | `C/R/U` · Hoạt động / Lưu trữ | SV2 |

## B. Màn hình dùng chung (4 màn hình)
| # | Tên màn hình | Tệp HTML | Mục đích | Phụ trách |
|---|---|---|---|---|
| 18 | Trang chủ điều hướng | `pages/index.html` | Hero, 4 cách truyền đạt trực quan, cổng chọn vai trò | SV3 |
| 19 | Đăng nhập | `pages/login.html` | Đăng nhập tài khoản mẫu theo 4 vai trò + validation | SV3 |
| 20 | Đăng ký | `pages/register.html` | Đăng ký tài khoản mới + kiểm tra hợp lệ | SV3 |
| 21 | Không tìm thấy trang | `pages/404.html` | Xử lý đường dẫn lỗi thân thiện | SV3 |
