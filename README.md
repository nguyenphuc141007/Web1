# ngày 3 bữa - Student Meal Planner (Nhóm 108 - Lớp FLF1007 - ULIS)

Website **Student Meal Planner - Trợ lý ăn uống dành cho sinh viên** của dự án **NGÀY 3 BỮA** (*Nhóm 108 - Lớp FLF1007 - Trường Đại học Ngoại ngữ, ĐHQGHN*).

## Phong cách thiết kế (sweetgreen - Style Reference)
- Nền kem tự nhiên `#f4f3e7` luân phiên với các dải màu phẳng `#d8e5d6` (Sage Mist), `#e8dcc6` (Warm Sand) và chân trang xanh rừng đậm `#00473c` (Deep Forest), kết hợp nút viên thuốc `#e6ff55` (Lime Glow) và thẻ ảnh món ăn không viền bo góc `20px`.
- Font chữ tự đóng gói hỗ trợ đầy đủ tiếng Việt: **Be Vietnam Pro** (tiêu đề weight 400 cỡ lớn và chữ giao diện) cùng **Cormorant Garamond** (nhấn nhẹ weight 300).

## Tính năng chính
- **Trang chủ & Hôm nay ăn gì?:** Ảnh món ăn toàn màn hình, thẻ gợi ý Sáng / Trưa / Tối không khung viền.
- **Thực đơn 30 ngày tương tác:** Tab Tuần 1-4 tối giản, chọn ngày T2-CN, đổi món từng bữa và lưu tùy chỉnh vào `localStorage` mà không cần đăng nhập.
- **Tìm kiếm công thức & Dự trù ngân sách:** Lọc theo nguyên liệu có sẵn, thời gian nấu, chi phí mỗi bữa, lưu món yêu thích (`localStorage`) và dự trù chi phí tuần.
- **Danh sách mua sắm tự động:** Tự tổng hợp nguyên liệu theo Ngày đang chọn hoặc Cả tuần, tick đánh dấu, thêm món và sao chép danh sách.
- **Kiến thức dinh dưỡng, Workshop & Phản hồi:** Checklist dinh dưỡng/ATTP, form giữ chỗ Workshop, biểu mẫu đánh giá trải nghiệm và thông tin Nhóm 108.

## Chạy thử và Build Deploy (Vercel)

```bash
npm install
npm run dev      # Chạy thử trên máy cá nhân
npm run build    # Đóng gói bản sản xuất vào thư mục dist/
```

Dự án cấu hình sẵn `vercel.json` và `base: "./"` trong `vite.config.ts` để deploy trực tiếp lên **Vercel**.
