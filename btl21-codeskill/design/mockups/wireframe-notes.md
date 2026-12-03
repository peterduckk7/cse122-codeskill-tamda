# Ghi chú Wireframe & Design System (Phục vụ thuyết trình Mốc 1 & Video OBS Mốc 4)

## 1. Design Tokens đồng bộ giữa Figma và CSS
- **Nền chính (`--bg-base`)**: `#0B0F14` (Dark) / `#F8FAFC` (Light)
- **Nền thẻ (`--bg-surface`)**: `#111820` (Dark) / `#FFFFFF` (Light)
- **Nền nổi (`--bg-elevated`)**: `#1A2332` (Dark) / `#F1F5F9` (Light)
- **Màu nhấn chính (`--primary`)**: `#22D3EE` (Cyan)
- **Màu phụ (`--secondary`)**: `#A78BFA` (Violet)
- **Trạng thái thành công (`--success`)**: `#34D399` (Green)
- **Cảnh báo / Đang chờ (`--warning`)**: `#FBBF24` (Amber)
- **Lỗi / Bị từ chối (`--danger`)**: `#F87171` (Red)
- **Bo góc**: Card `12px`, Button/Input `8px`, Badge `999px`.

## 2. Cấu trúc Layout & 4 trạng thái bắt buộc
- Mỗi trang đều có thanh điều hướng nhất quán ở trên cùng + bộ lọc chuyển vai trò nhanh để giảng viên kiểm tra liền mạch.
- Mỗi màn hình dữ liệu đều bao phủ: **Loading** (skeleton), **Empty** (minh họa + CTA), **Success** (badge + kết quả), **Error** (thông báo rõ + nút thử lại).
