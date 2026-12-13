# DESIGN.md — Ngành Phòng Khám & Chăm Sóc Sức Khỏe (Việt Nam)

> **Mã preset:** `phong-kham` | **Giấy phép:** MIT (AgentSea · VibeDesign-Harness v4.5)
> **Tôn chỉ:** Dễ đọc cho mọi lứa tuổi, an tâm tuyệt đối, tra cứu chuyên khoa & bác sĩ trong 5 giây — **CẤM tím AI, chữ quá nhỏ <15px và hiệu ứng chuyển động rối mắt**.

## 1. Định Hướng 5 Dòng (Direction Gate)
- **Product:** Cổng thông tin & đặt lịch khám cho phòng khám đa khoa / chuyên khoa (Nhi, Sản, Da liễu, Vật lý trị liệu) tại Việt Nam.
- **Character:** Điềm tĩnh, nhân văn, rõ ràng, chuẩn mực y tế.
- **World:** Nền trắng y tế dịu mắt, thẻ thông tin phân tầng rành mạch và chữ lớn đủ độ tương phản cho người lớn tuổi.
- **Palette:** Nền trắng y tế `#F7FAFA`, thẻ `#FFFFFF`, chữ xanh đen `#0F1D24`, nhấn xanh y khoa `#0E6BA8`, phụ xanh tin cậy `#15803D`.
- **Single Focus:** Nút **Đặt lịch khám trước (không chờ lấy số)** + Hotline tư vấn khẩn hiển thị cố định.

## 2. Hệ Màu Chuẩn (Tránh Tím AI Slop)
- **Canvas Background:** `#F7FAFA`
- **Surface / Card:** `#FFFFFF` (viền `1px solid #D9E6EA`)
- **Primary Accent:** `#0E6BA8` (xanh y khoa trầm, contrast `5.7:1` trên trắng)
- **Secondary Accent:** `#15803D` (trạng thái Đang mở cửa / Chấp nhận BHYT)
- **Emergency / Notice:** `#B91C1C` (chỉ dùng cho cảnh báo y tế hoặc số cấp cứu)
- **Ink Primary / Muted:** `#0F1D24` / `#475B66`
- **Cấm:** Gradient tím-xanh, nền tối khó đọc cho người lớn tuổi, nút màu đỏ cho thao tác đặt lịch bình thường.

## 3. Typography Tiếng Việt (U+0102–U+1EF9)
- **Font Display:** `Plus Jakarta Sans`, `Be Vietnam Pro`, sans-serif
- **Font Body / Hồ sơ bác sĩ:** `Be Vietnam Pro`, system-ui, sans-serif (tối thiểu `16px` cho nội dung chính)
- **Font Số Hotline & Giờ Khám:** `JetBrains Mono` + `tabular-nums`
- **Line-height:** Body `1.65`, chống cắt dấu tiếng Việt tuyệt đối.

## 4. Kiến Trúc Bố Cục Đặc Thù Phòng Khám Việt
1. **Lối vào nhanh 3 nhu cầu:** Chọn chuyên khoa · Tra lịch bác sĩ trực · Đặt gói khám tổng quát.
2. **Thông tin BHYT & bảo lãnh viện phí minh bạch:** Danh sách hãng bảo hiểm liên kết và thủ tục mang theo CCCD/VNeID.
3. **Hồ sơ bác sĩ có nguồn xác thực:** Chức danh, nơi từng công tác, số chứng chỉ hành nghề.
4. **Quy tắc 3 Vùng Đỏ:** Cấm ghi chẩn đoán bệnh hay kê đơn thuốc tự động, cấm lộ hồ sơ bệnh án thật.

## 5. Token CSS `@theme`
```css
@theme {
  --color-background: #F7FAFA;
  --color-surface: #FFFFFF;
  --color-border: #D9E6EA;
  --color-primary: #0E6BA8;
  --color-success: #15803D;
  --color-foreground: #0F1D24;
  --color-muted: #475B66;
  --font-display: "Plus Jakarta Sans", "Be Vietnam Pro", sans-serif;
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;
  --radius-base: 8px;
}
```
