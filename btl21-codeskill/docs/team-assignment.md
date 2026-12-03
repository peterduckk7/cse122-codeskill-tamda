# Phân công công việc nhóm — Nhóm Tam Đa (CSE122)

## Thành viên nhóm
| Mã vai trò | Họ và tên | Mã SV | Nhiệm vụ chính | Trách nhiệm chéo |
|---|---|---|---|---|
| **SV1** | **VU THE DAN** *(Nhóm trưởng)* | `2551260998` | Vai trò **Khách** (3 màn hình) + Vai trò **Sinh viên** phần luyện tập (`student-problem-list`, `student-code-editor`, `student-test-result`) | Thiết kế hệ thống (Design tokens), tô màu cú pháp, responsive CSS |
| **SV2** | **TRAN VAN CUONG** | `2551260995` | Vai trò **Quản trị viên** (3 màn hình) + Vai trò **Sinh viên** phần học & tiến độ (`student-dashboard`, `student-code-explain`, `student-program-quiz`) | Tầng dữ liệu `db.json`, `js/api.js`, `localStorage`, review PR |
| **SV3** | **DINH VAN DUC** | `2551261005` | Vai trò **Giảng viên** (5 màn hình) + Màn hình dùng chung (`index`, `login`, `register`, `404`) | Điều hướng xuyên suốt, biểu đồ năng lực, tích hợp & deploy Demo |

## Quy ước Git & Pull Request
- Nhánh chính: `main` (ổn định), `dev` (tích hợp).
- Nhánh tính năng: `feature/<ten-chuc-nang>` (ví dụ: `feature/student-code-editor`, `feature/teacher-grading`, `feature/admin-users`).
- Quy ước commit (Conventional Commits): `feat:`, `fix:`, `style:`, `docs:`, `refactor:`. Không dùng `update`, `done`, `fix code`.
