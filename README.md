# NGÀY 3 BỮA - Student Meal Planner (Nhóm 108 - Lớp FLF1007 - ULIS)

Website lập kế hoạch ăn uống hằng ngày dành cho sinh viên Đại học Ngoại ngữ - ĐHQGHN (ULIS), xây dựng theo ngôn ngữ thiết kế **Pa'lais (Botanical sketchbook dipped in honey)** với nền Cream Paper `#fbf9f6`, điểm nhấn Deep Indigo `#234386`, Burnt Orange `#ed7328`, Honey Gold `#ffc400`, Mint Sage `#a2d3a6`, và Sky Blue `#6aa8dc`, kết hợp bộ font tiếng Việt **Oswald** (display condensed), **Be Vietnam Pro** (body/UI), và **Dancing Script** (script cảm xúc).

## Tính năng chính
- **Trang chủ & Hôm nay ăn gì?:** Giới thiệu dự án cùng 3 bộ gợi ý sáng - trưa - tối luân phiên (*Bánh mì trứng*, *Cơm thịt kho trứng*, *Canh chua cá + cơm*...).
- **Thực đơn 30 ngày:** Lịch 4 tuần (Ngày 1-30), đổi món trực tiếp cho từng bữa sáng/trưa/tối và tự lưu qua `localStorage`.
- **Tìm kiếm thông minh & Công thức:** Lọc 24 món Việt theo từ khóa, thời gian nấu (`<= 10/15/25 phút`), ngân sách (`<= 15k/22k/28k`), chip nguyên liệu và danh sách món yêu thích, kèm công cụ dự trù chi phí tuần.
- **Danh sách mua sắm tự động:** Tổng hợp và khử trùng lặp nguyên liệu theo Ngày hoặc Tuần, hỗ trợ đánh dấu, thêm mục riêng và sao chép nhanh.
- **Kiến thức dinh dưỡng, Workshop & Phản hồi:** Cẩm nang 3 chủ đề kèm checklist tương tác, form đăng ký Workshop ULIS, lộ trình 5 tháng và đánh giá 1-5 sao lưu trên trình duyệt.

## Chạy cục bộ & Deploy Vercel
```bash
npm install
npm run dev
npm run build
```
- Cấu hình deploy Vercel nằm sẵn trong `vercel.json` (`framework: "vite"`, `outputDirectory: "dist"`).
