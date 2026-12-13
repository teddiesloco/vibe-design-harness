# DESIGN.md — Ngành Bất Động Sản & Dự Án (Việt Nam)

> **Mã preset:** `bat-dong-san` | **Giấy phép:** MIT (AgentSea · VibeDesign-Harness v4.5)
> **Tôn chỉ:** Chính xác pháp lý, bảng diện tích/giá rõ ràng, kiến trúc đẳng cấp tĩnh tại — **CẤM vàng chói rẻ tiền, chữ nhảy nhót và ngôn từ thổi phồng**.

## 1. Định Hướng 5 Dòng (Direction Gate)
- **Product:** Trang giới thiệu dự án căn hộ / nhà phố và bảng hàng minh bạch cho người mua ở thực & nhà đầu tư.
- **Character:** Đĩnh đạc, kiến trúc, minh bạch, có trọng lượng.
- **World:** Ấn phẩm hồ sơ kiến trúc in trên nền đá vôi ấm, đường kẻ bản vẽ 1px sắc nét và bản đồ vị trí thực.
- **Palette:** Nền đá vôi `#F5F4F0`, thẻ `#FFFFFF`, chữ đá đậm `#141816`, nhấn lục bảo trầm `#164E3F`, phụ vàng đồng mờ `#A17C3B`.
- **Single Focus:** Nút **Nhận bảng hàng & hồ sơ pháp lý (PDF/Zalo)**.

## 2. Hệ Màu Chuẩn (Tránh Tím AI Slop)
- **Canvas Background:** `#F5F4F0`
- **Surface / Card:** `#FFFFFF` (viền `1px solid #DFDDD4`)
- **Primary Accent:** `#164E3F` (lục bảo trầm, contrast `9.3:1` trên trắng)
- **Secondary Accent:** `#A17C3B` (chỉ dùng cho số thứ tự phân khu, đường kẻ nhỏ)
- **Ink Primary / Muted:** `#141816` / `#555E5A`
- **Cấm:** Gradient tím-xanh, vàng neon trên nền đen nhám, popup đếm ngược giả mạo "chỉ còn 2 căn".

## 3. Typography Tiếng Việt (U+0102–U+1EF9)
- **Font Display:** `Fraunces`, Georgia, serif (tên dự án, phân khu)
- **Font Body / UI:** `Be Vietnam Pro`, system-ui, sans-serif
- **Font Thông Số Diện Tích / Giá:** `JetBrains Mono` + `tabular-nums` (`78,5 m²`, `4,2 tỷ`)
- **Line-height:** Tiêu đề `1.18`, thân bài pháp lý/tiến độ `1.62`.

## 4. Kiến Trúc Bố Cục Đặc Thù Bất Động Sản Việt
1. **Dải chỉ số thực ngay dưới Hero:** Tổng diện tích, mật độ xây dựng, tình trạng pháp lý (sổ hồng/GPXD), mốc bàn giao dự kiến.
2. **Mặt bằng căn hộ dễ lọc:** Tab 1PN / 2PN / 3PN / Shophouse hiển thị rõ diện tích tim tường, thông thủy và hướng ban công.
3. **Bảng tiến độ thanh toán chuẩn:** Chia đợt theo tháng/mốc xây dựng, không giấu lãi suất ngân hàng.
4. **Quy tắc 3 Vùng Đỏ:** Cấm bịa cam kết sinh lời X%/năm hoặc chiết khấu ngoài chính sách chủ đầu tư.

## 5. Token CSS `@theme`
```css
@theme {
  --color-background: #F5F4F0;
  --color-surface: #FFFFFF;
  --color-border: #DFDDD4;
  --color-primary: #164E3F;
  --color-accent-brass: #A17C3B;
  --color-foreground: #141816;
  --color-muted: #555E5A;
  --font-display: "Fraunces", Georgia, serif;
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;
  --radius-base: 6px;
}
```
