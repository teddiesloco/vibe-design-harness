# DESIGN.md — Ngành Du Lịch, Resort & Homestay (Việt Nam)

> **Mã preset:** `du-lich-homestay` | **Giấy phép:** MIT (AgentSea · VibeDesign-Harness v4.5)
> **Tôn chỉ:** Gợi cảm giác nắng gió bản địa, hiện giá phòng/đêm và tình trạng còn phòng rõ ràng — **CẤM nền tím công nghệ và câu quảng cáo sáo kiểu "thiên đường nghỉ dưỡng giữa lòng..."**.

## 1. Định Hướng 5 Dòng (Direction Gate)
- **Product:** Website đặt phòng trực tiếp cho Homestay / Boutique Resort (Đà Lạt, Phú Quốc, Hội An, Ninh Bình, Tây Bắc).
- **Character:** Thoáng đãng, bản địa, chân thực, dễ đặt phòng trực tiếp.
- **World:** Cát sáng, gỗ mộc, sắc đất nung và xanh biển sâu cùng bộ ảnh ánh sáng tự nhiên theo từng hạng phòng.
- **Palette:** Nền cát sáng `#FBF8F3`, thẻ `#FFFFFF`, chữ gỗ tối `#1C1917`, nhấn đất nung `#B45309`, phụ xanh biển sâu `#0E4D64`.
- **Single Focus:** Thanh chọn **Ngày nhận – Ngày trả phòng & Giữ phòng trực tiếp (0% phí trung gian)**.

## 2. Hệ Màu Chuẩn (Tránh Tím AI Slop)
- **Canvas Background:** `#FBF8F3`
- **Surface / Card:** `#FFFFFF` (viền `1px solid #E7DFD3`)
- **Primary Accent:** `#B45309` (đất nung ấm, contrast `5.0:1` trên trắng)
- **Secondary Accent:** `#0E4D64` (xanh vịnh sâu cho nút phụ & bản đồ chỉ đường)
- **Ink Primary / Muted:** `#1C1917` / `#57534E`
- **Cấm:** Tím gradient, màu xanh điện tử neon, kính mờ dày che ảnh phòng.

## 3. Typography Tiếng Việt (U+0102–U+1EF9)
- **Font Display:** `Fraunces`, Georgia, serif (tên khu nghỉ dưỡng, hạng phòng)
- **Font Body / Tiện ích:** `Be Vietnam Pro`, system-ui, sans-serif
- **Font Giá/Đêm & Lịch:** `JetBrains Mono` + `tabular-nums` (`1.450.000đ / đêm`)
- **Line-height:** Mô tả đường đi & nội quy `1.62`.

## 4. Kiến Trúc Bố Cục Đặc Thù Du Lịch & Homestay Việt
1. **Ảnh thật theo đúng từng phòng:** Phòng ngủ, phòng tắm, ban công, khoảng cách tới trung tâm/bãi biển (tính bằng phút đi xe).
2. **Giá minh bạch ngày thường vs cuối tuần / lễ:** Tránh gây hụt hẫng khi khách nhắn Zalo hỏi giá.
3. **Chính sách nhận/trả phòng & phụ thu rõ ràng:** Giờ check-in 14:00, check-out 12:00, chính sách trẻ em, thú cưng và cọc VietQR.
4. **Quy tắc 3 Vùng Đỏ:** Không tự xác nhận còn phòng hoặc tự hoàn cọc khi chưa đối chiếu lịch phòng thật.

## 5. Token CSS `@theme`
```css
@theme {
  --color-background: #FBF8F3;
  --color-surface: #FFFFFF;
  --color-border: #E7DFD3;
  --color-primary: #B45309;
  --color-secondary: #0E4D64;
  --color-foreground: #1C1917;
  --color-muted: #57534E;
  --font-display: "Fraunces", Georgia, serif;
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;
  --radius-base: 10px;
}
```
