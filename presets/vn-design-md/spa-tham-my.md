# DESIGN.md — Ngành Spa & Thẩm Mỹ (Việt Nam)

> **Mã preset:** `spa-tham-my` | **Giấy phép:** MIT (AgentSea · VibeDesign-Harness v4.5)
> **Tôn chỉ:** Ấm áp, tinh khiết, tin cậy lâm sàng — **CẤM tuyệt đối tím-hồng neon AI slop và hứa hẹn phóng đại**.

## 1. Định Hướng 5 Dòng (Direction Gate)
- **Product:** Trang đặt lịch liệu trình chăm sóc da & trị liệu tại spa Việt Nam cho khách nữ 24–48 tuổi.
- **Character:** Thư thái, tinh tế, sạch sẽ, không phô trương.
- **World:** Giấy lụa ấm, ánh sáng ban mai, khoảng thở rộng và ảnh thật phòng trị liệu.
- **Palette:** Nền kem lụa `#FAF6F0`, thẻ `#FFFFFF`, chữ nâu mực `#1F1A17`, nhấn xanh rêu ngọc `#2F5D50`, phụ đồng cát `#B68D5C`.
- **Single Focus:** Nút **Đặt lịch soi da / giữ chỗ qua Zalo** hiển thị rõ khung giờ trống thật.

## 2. Hệ Màu Chuẩn (Tránh Tím AI Slop)
- **Canvas Background:** `#FAF6F0`
- **Surface / Card:** `#FFFFFF` (viền mảnh `1px solid #E7DFD3`)
- **Primary Accent:** `#2F5D50` (tương phản `7.4:1` trên nền trắng, an toàn WCAG AAA)
- **Secondary Warm Accent:** `#B68D5C` (dùng cho đường kẻ nhấn, thẻ hạng liệu trình)
- **Ink Primary / Muted:** `#1F1A17` / `#625850`
- **Cấm:** `from-purple-*`, `from-pink-*`, nền tối loang neon, khung kính mờ đè chữ bảng giá.

## 3. Typography Tiếng Việt (U+0102–U+1EF9)
- **Font Display:** `Fraunces`, Georgia, serif (tựa đề mềm mại, có trọng lượng quang học đẹp)
- **Font Body / UI:** `Be Vietnam Pro`, system-ui, sans-serif (hiển thị chuẩn dấu chồng tiếng Việt)
- **Font Giá & Giờ:** `JetBrains Mono` / `tabular-nums` (căn thẳng cột bảng giá VNĐ)
- **Line-height:** Tiêu đề `1.2`, đoạn văn `1.65`, tối đa `38–45 từ/đoạn` trên điện thoại.

## 4. Kiến Trúc Bố Cục Đặc Thù Ngành Spa Việt
1. **Hero 2 cột bất đối xứng:** Trái là 1 câu giá trị cụ thể + giờ mở cửa + 1 nút đặt lịch Zalo; phải là ảnh thật phòng trị liệu tỉ lệ `4:5` (0 bóng mờ màu tím).
2. **Bảng liệu trình minh bạch (dạng sổ ngang):** Tên gói, thời lượng phút, giá niêm yết VNĐ rõ ràng — không giấu giá kiểu "Inbox để biết giá".
3. **Chứng cứ thật:** Ảnh trước/sau có chú thích số buổi, chứng chỉ chuyên viên, đánh giá Google Maps thật.
4. **Quy tắc 3 Vùng Đỏ:** Không tự bịa giá khuyến mãi, không cam kết "hết nám 100% sau 1 lần", mọi xác nhận cọc qua VietQR cần chủ spa duyệt.

## 5. Token CSS `@theme`
```css
@theme {
  --color-background: #FAF6F0;
  --color-surface: #FFFFFF;
  --color-border: #E7DFD3;
  --color-primary: #2F5D50;
  --color-accent-warm: #B68D5C;
  --color-foreground: #1F1A17;
  --color-muted: #625850;
  --font-display: "Fraunces", Georgia, serif;
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;
  --radius-base: 10px;
}
```
