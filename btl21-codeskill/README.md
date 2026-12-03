# CodeSkill — Hệ thống hỗ trợ giảng dạy và học tập môn Lập trình cơ bản (BTL-21 · CSE122)

> Học phần: **Phát triển ứng dụng Web cơ bản (CSE122-67TTNT01)**
> Nhóm thực hiện: **Nhóm Tam Đa** (`VU THE DAN` · `TRAN VAN CUONG` · `DINH VAN DUC`)

## 1. Tóm tắt sản phẩm
**CodeSkill** giúp giảng viên xây dựng bài tập lập trình, cấu hình bộ test đầu vào/đầu ra và chấm bài trực quan; đồng thời giúp sinh viên học từ gốc qua trình soạn thảo code có tô màu cú pháp, chạy test từng ca đạt/không đạt, xem giải thích từng dòng code kèm mô phỏng chạy từng bước (tracing) và làm trắc nghiệm thuật toán.

## 2. Liên kết thiết kế & Triển khai
- **FigJam Sitemap & User Flow (4 vai trò)**: https://www.figma.com/board/17kuLHvhBhXbLDWAq4jDEB
- **Figma Design (Design System & Mockups)**: https://www.figma.com/design/TEOBel0M5mg0HNUOJOSzu6
- Chi tiết xem tại [`design/figma-link.txt`](design/figma-link.txt)

## 3. Cấu trúc thư mục
```text
btl21-codeskill/
├── README.md
├── db.json                  # Mock API (8 entities: users, problems, testCases, submissions, languages, topics, submissionResults, quizQuestions)
├── design/
│   ├── figma-link.txt
│   └── mockups/wireframe-notes.md
├── docs/
│   ├── project-proposal.md
│   ├── team-assignment.md
│   ├── screen-list.md
│   └── ai-usage-report.md
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── api.js
│   └── modules/
│       ├── editor.js
│       ├── explain.js
│       ├── quiz.js
│       ├── dashboard.js
│       ├── teacher.js
│       └── admin.js
└── pages/                   # Toàn bộ giao diện Khách, Sinh viên, Giảng viên, Quản trị viên & Dùng chung
```

## 4. Cách chạy dự án cục bộ
### Cách 1 (Khuyên dùng — chạy qua HTTP Server để đọc trực tiếp `db.json`):
```bash
cd btl21-codeskill
python -m http.server 5500
```
Sau đó mở trình duyệt tại `http://localhost:5500/pages/index.html` (hoặc dùng extension **Live Server** trong VS Code).

### Cách 2 (Mở trực tiếp file HTML):
Mở `pages/index.html`. Hệ thống có cơ chế dự phòng tự nạp dữ liệu khởi tạo vào `localStorage` nếu trình duyệt chặn `fetch()` qua giao thức `file://`.

## 5. Tiến độ theo 4 Mốc LMS
- **Mốc 1 (06/12/2026)**: Đề tài, phân công, bảng kiểm kê 16+ màn hình, Sitemap FigJam & Figma Design.
- **Mốc 2 (20/12/2026)**: Giao diện HTML5 ngữ nghĩa + CSS Design System (`#0B0F14`, `#22D3EE`, `#A78BFA`, `#34D399`) + Responsive 375px–1440px.
- **Mốc 3 (03/01/2027)**: Tương tác JS, `db.json` + `localStorage` CRUD đầy đủ và 4 cách truyền đạt kiến thức trực quan.
- **Mốc 4 (15/01/2027)**: Video OBS giảng giải từng màn hình, báo cáo AI (`docs/ai-usage-report.md`), merge `main` & deploy Demo.
