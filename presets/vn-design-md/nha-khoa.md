# DESIGN.md — Ngành Nha Khoa & Thẩm Mỹ Răng (Việt Nam)

> **Mã preset:** `nha-khoa` | **Giấy phép:** MIT (AgentSea · VibeDesign-Harness v4.5)
> **Tôn chỉ:** Sạch y khoa, minh bạch chi phí, ưu tiên hồ sơ bác sĩ thật — **CẤM gradient tím/xanh chói và ảnh stock nụ cười giả**.

## 1. Định Hướng 5 Dòng (Direction Gate)
- **Product:** Website phòng khám nha khoa (niềng răng, trồng Implant, khám tổng quát) cho gia đình & nhân viên văn phòng.
- **Character:** Chuẩn mực y khoa, bình tĩnh, minh bạch, dễ tra cứu.
- **World:** Phòng khám ánh sáng tự nhiên, trắng sứ sạch sẽ và thanh phân chia mảnh như hồ sơ bệnh án số.
- **Palette:** Nền trắng sứ `#F8FAFC`, thẻ `#FFFFFF`, chữ than sâu `#0F172A`, nhấn xanh ngọc lâm sàng `#0F766E`, cảnh báo ấm `#B45309`.
- **Single Focus:** Nút **Đặt lịch khám & chụp phim miễn phí** kèm chọn chi nhánh + khung giờ.

## 2. Hệ Màu Chuẩn (Tránh Tím AI Slop)
- **Canvas Background:** `#F8FAFC`
- **Surface / Card:** `#FFFFFF` (viền `1px solid #E2E8F0`)
- **Primary Accent:** `#0F766E` (tương phản `5.4:1` trên trắng)
- **Secondary Trust Accent:** `#1E3A5F` (header số liệu & tiêu đề bảng giá)
- **Ink Primary / Muted:** `#0F172A` / `#475569`
- **Cấm:** Tím công nghệ, nút nhấp nháy `animate-pulse`, chữ trắng trên nền xanh lơ độ tương phản thấp.

## 3. Typography Tiếng Việt (U+0102–U+1EF9)
- **Font Display:** `Bricolage Grotesque`, `Be Vietnam Pro`, sans-serif
- **Font Body / UI:** `Be Vietnam Pro`, system-ui, sans-serif
- **Font Số Liệu / Bảng Giá:** `JetBrains Mono` + `font-variant-numeric: tabular-nums`
- **Line-height:** Body `1.6`, ghi chú bảo hành `1.5`, cỡ chữ tối thiểu `15px` cho phụ huynh lớn tuổi dễ đọc.

## 4. Kiến Trúc Bố Cục Đặc Thù Nha Khoa Việt
1. **Thanh tin cậy y khoa trên cùng:** Số giấy phép Sở Y Tế, giờ mở cửa (kể cả T7/CN), hotline bấm gọi ngay trên điện thoại.
2. **Đội ngũ bác sĩ thật:** Ảnh chân dung chụp tại phòng khám, số năm kinh nghiệm, chuyên khoa (Implant / Chỉnh nha / Phục hình).
3. **Bảng giá phân theo dịch vụ:** Ghi rõ vật liệu (khí cụ, trụ Implant, bảo hành bao nhiêu năm), hỗ trợ trả góp 0% ghi rõ điều kiện.
4. **Quy tắc 3 Vùng Đỏ:** Không bịa đánh giá bệnh nhân, không tự chẩn đoán y khoa thay bác sĩ.

## 5. Token CSS `@theme`
```css
@theme {
  --color-background: #F8FAFC;
  --color-surface: #FFFFFF;
  --color-border: #E2E8F0;
  --color-primary: #0F766E;
  --color-secondary: #1E3A5F;
  --color-foreground: #0F172A;
  --color-muted: #475569;
  --font-display: "Bricolage Grotesque", "Be Vietnam Pro", sans-serif;
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;
  --radius-base: 8px;
}
```
