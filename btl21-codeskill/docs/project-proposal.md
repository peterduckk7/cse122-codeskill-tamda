# Đề xuất dự án — BTL-21: CodeSkill

## 1. Ngữ cảnh & Phát biểu vấn đề
Lập trình cơ bản là môn nền tảng của sinh viên CNTT năm 1–2. Thực tế giảng dạy và học tập gặp 4 vướng mắc lớn:
1. **P1**: Sinh viên mới viết code dễ mắc lỗi cú pháp/logic nhưng không biết vị trí sai.
2. **P2**: Thu và chấm bài tập lập trình thủ công tốn thời gian, khó phản hồi chi tiết từng ca test.
3. **P3**: Sinh viên thiếu môi trường luyện tập gọn nhẹ ngay trên trình duyệt (editor + test + phản hồi tức thì).
4. **P4**: Sinh viên thiếu kênh giải thích từng dòng code và mô phỏng biến đổi giá trị theo từng bước chạy.

## 2. Mục tiêu sản phẩm
- **O1**: Xây dựng luồng học–dạy rõ ràng cho đủ 4 vai trò: **Khách**, **Sinh viên**, **Giảng viên**, **Quản trị viên**.
- **O2**: Thể hiện đầy đủ nghiệp vụ CRUD (Tạo/Đọc/Sửa/Lưu trữ hoặc Vô hiệu hóa) cho 8 thực thể dữ liệu qua `db.json` và `localStorage`.
- **O3**: Bao phủ đủ các trạng thái UI bắt buộc: Đang tải (Skeleton), Rỗng (Empty state), Thành công, Lỗi + Thử lại, Vô hiệu hóa, Đang chờ, Bị từ chối, Hoàn thành, Lưu trữ.
- **O4**: Đạt chuẩn HTML5 ngữ nghĩa, CSS tách file (`style.css`, `responsive.css`), tương tác mượt trên desktop (1440px) và mobile (375px).

## 3. Bốn cách truyền đạt kiến thức trực quan (Mục 11)
1. **Trình soạn thảo code tô màu cú pháp** (`pages/student-code-editor.html`): Tô màu từ khóa, chuỗi, số, chú thích; đánh số dòng; tự động đóng ngoặc; giúp người mới tách bạch cấu trúc câu lệnh.
2. **Chạy test từng ca đạt/không đạt** (`pages/student-test-result.html`): Hiển thị từng test-case gồm Input, Expected Output, Actual Output, badge Đạt/Không đạt màu xanh/đỏ để sinh viên sửa lỗi có mục tiêu.
3. **Giải thích từng dòng code** (`pages/student-code-explain.html`): Chú thích ý nghĩa tiếng Việt cho từng dòng đáp án mẫu kèm phân tích độ phức tạp `O(...)`.
4. **Mô phỏng luồng chạy từng bước (Tracing)** (`pages/student-code-explain.html`): Nút *Bước trước / Bước tiếp / Tự động chạy* làm nổi bật dòng đang thực thi và cập nhật bảng giá trị biến theo thời gian thực.
