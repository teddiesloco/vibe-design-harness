# DESIGN.md — Ngành F&B, Nhà Hàng & Cà Phê (Việt Nam)

> **Mã preset:** `fnb-nha-hang` | **Giấy phép:** MIT (AgentSea · VibeDesign-Harness v4.5)
> **Tôn chỉ:** Ngon mắt bằng ảnh thật món ăn, thực đơn mở ra là thấy giá & gọi món ngay — **CẤM nền tím SaaS và mô tả sáo rỗng kiểu "bản giao hưởng hương vị"**.

## 1. Định Hướng 5 Dòng (Direction Gate)
- **Product:** Trang web nhà hàng / tiệm cà phê đặc sản Việt Nam phục vụ xem thực đơn, đặt bàn và đặt mang về.
- **Character:** Ấm nồng, mộc mạc, gần gũi, ngon miệng.
- **World:** Thực đơn in trên giấy kraft kem, ánh đèn vàng bàn ăn và ảnh chụp cận món ăn tự nhiên.
- **Palette:** Nền giấy ấm `#F7F2E8`, thẻ `#FFFDF9`, chữ nâu rang `#261812`, nhấn đỏ gốm đất `#9F2B1D`, phụ xanh lá thảo mộc `#2D5A3D`.
- **Single Focus:** Nút **Đặt bàn giữ chỗ** hoặc **Xem thực đơn & giá hôm nay**.

## 2. Hệ Màu Chuẩn (Tránh Tím AI Slop)
- **Canvas Background:** `#F7F2E8`
- **Surface / Card:** `#FFFDF9` (viền `1px solid #E5DAC8`)
- **Primary Accent:** `#9F2B1D` (đỏ đất nung, kích thích vị giác nhưng trầm tinh tế, contrast `6.9:1`)
- **Secondary Accent:** `#2D5A3D` (nhãn món chay / nguyên liệu tươi)
- **Ink Primary / Muted:** `#261812` / `#66554B`
- **Cấm:** Xanh neon, tím gradient, nền đen bóng kiểu phần mềm công nghệ.

## 3. Typography Tiếng Việt (U+0102–U+1EF9)
- **Font Display:** `Fraunces`, Georgia, serif (tên nhà hàng, nhóm món chính)
- **Font Body / Thực đơn:** `Be Vietnam Pro`, system-ui, sans-serif
- **Font Giá Món:** `JetBrains Mono` / `tabular-nums` (căn phải thẳng hàng, ví dụ `65.000đ`)
- **Line-height:** Mô tả món ăn 1–2 dòng ngắn (`<= 18 từ`), `line-height: 1.55`.

## 4. Kiến Trúc Bố Cục Đặc Thù F&B Việt
1. **Thông tin thực dụng ngay màn đầu:** Địa chỉ có link Google Maps, giờ mở cửa, chỗ đậu xe ô tô/xe máy, nút đặt bàn.
2. **Thực đơn phân nhóm sạch (Món nổi bật / Đồ uống / Combo nhóm):** Không bắt khách tải file PDF nặng trên điện thoại.
3. **Đặt bàn 3 trường tối giản:** Ngày giờ, số người, SĐT/Zalo — xác nhận trong 1 màn.
4. **Quy tắc 3 Vùng Đỏ:** Giá món và phí VAT/phí phục vụ phải lấy từ bảng thực đơn thật của quán.

## 5. Token CSS `@theme`
```css
@theme {
  --color-background: #F7F2E8;
  --color-surface: #FFFDF9;
  --color-border: #E5DAC8;
  --color-primary: #9F2B1D;
  --color-secondary: #2D5A3D;
  --color-foreground: #261812;
  --color-muted: #66554B;
  --font-display: "Fraunces", Georgia, serif;
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;
  --radius-base: 8px;
}
```
