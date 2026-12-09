# NGÀY 3 BỮA - Student Meal Planner (Nhóm 108 - Lớp FLF1007 - ULIS)

Website **Student Meal Planner - Trợ lý ăn uống dành cho sinh viên** của dự án **NGÀY 3 BỮA** (*Nhóm 108 - Lớp FLF1007 - Trường Đại học Ngoại ngữ, ĐHQGHN*).

## Tính năng chính
- **Trang chủ & Hôm nay ăn gì?:** Giới thiệu dự án cùng 3 gợi ý Sáng / Trưa / Tối gần gũi sinh viên và 4 giá trị cốt lõi.
- **Thực đơn 30 ngày tương tác:** Xem theo Tuần 1-4 và từng ngày (T2-CN), đổi món cho từng bữa và lưu tùy chỉnh vào `localStorage` mà không cần đăng nhập.
- **Tìm kiếm món ăn thông minh & Công thức:** Lọc theo nguyên liệu có sẵn, thời gian nấu, ngân sách mỗi bữa, lưu món yêu thích (`localStorage`), xem công thức 3 bước nhanh và công cụ dự trù chi phí tuần.
- **Danh sách mua sắm tự động:** Tự tổng hợp nguyên liệu theo Ngày đang chọn hoặc Cả tuần, cho phép tick chọn, thêm món cần mua và sao chép danh sách.
- **Kiến thức dinh dưỡng, Workshop & Phản hồi:** Tổng hợp kiến thức ATTP kèm checklist lưu trên trình duyệt, form giữ chỗ Workshop, biểu mẫu phản hồi trải nghiệm và thông tin Nhóm 108.

## Bảng màu & Font chữ
- **Bảng màu thương hiệu:** `#285C40` (Xanh lá đậm) · `#88B68B` (Xanh lá dịu) · `#FFF6E8` (Kem ấm) · `#F5AD52` (Cam ấm) · `#FFFFFF` (Trắng), hỗ trợ chuyển đổi chế độ Sáng / Tối.
- **Font chữ:** `Be Vietnam Pro` tự đóng gói qua `@fontsource/be-vietnam-pro`.

## Chạy thử và Build Deploy (Vercel)

```bash
npm install
npm run dev      # Chạy thử trên máy cá nhân
npm run build    # Đóng gói bản sản xuất vào thư mục dist/
```

Dự án đã cấu hình sẵn `base: "./"` trong `vite.config.ts` để bạn tự deploy trực tiếp lên **Vercel**, **Netlify** hoặc **GitHub Pages**.

## Cấu hình link Google Forms & Google Analytics 4
Mở `src/config/siteConfig.ts` để cập nhật:
- `gaMeasurementId`: Mã GA4 (`G-XXXXXXXXXX`) theo dõi lượt truy cập và tương tác.
- `googleFormWorkshopUrl`, `fanpageUrl`, `tiktokUrl`, `contactEmail`: Đường dẫn chính thức của nhóm.
