# DESIGN.md — Ngành Thời Trang & Local Brand (Việt Nam)

> **Mã preset:** `thoi-trang` | **Giấy phép:** MIT (AgentSea · VibeDesign-Harness v4.5)
> **Tôn chỉ:** Để ảnh lookbook và phom dáng vải kể chuyện, giao diện lùi về nền giấy trung tính — **CẤM bo góc quá tròn kiểu đồ chơi, tím neon và bóng đổ nặng**.

## 1. Định Hướng 5 Dòng (Direction Gate)
- **Product:** Website thương hiệu thời trang Việt (Local Brand, Linen, May đo) kết hợp Lookbook bộ sưu tập và mua trực tuyến.
- **Character:** Biên tập, sắc sảo, tối giản, giàu chất liệu vải.
- **World:** Tạp chí thời trang in trên giấy mỹ thuật ngà, khung ảnh `3:4` viền sắc gọn và bảng size chuẩn chiều cao/cân nặng người Việt.
- **Palette:** Nền giấy ngà `#F9F8F6`, bề mặt `#FFFFFF`, chữ đen mực `#111111`, nhấn đỏ rượu trầm `#7F1D1D`, viền khói `#E5E2DC`.
- **Single Focus:** Chọn **Size S/M/L + Thêm vào túi hàng** trực tiếp ngay trên trang sản phẩm kèm bảng đo người Việt.

## 2. Hệ Màu Chuẩn (Tránh Tím AI Slop)
- **Canvas Background:** `#F9F8F6`
- **Surface / Card:** `#FFFFFF` (viền mảnh `1px solid #E5E2DC`, bán kính góc `0px` hoặc `2px`)
- **Primary CTA:** `#111111` chữ `#FFFFFF` (tương phản `18.8:1`)
- **Seasonal Accent:** `#7F1D1D` (chỉ dùng cho nhãn Bộ sưu tập mới / Hết size)
- **Ink Primary / Muted:** `#111111` / `#57534E`
- **Cấm:** Tím AI, màu pastel kẹo loãng thiếu tương phản, thẻ bo `rounded-3xl` làm mất dáng ảnh lookbook.

## 3. Typography Tiếng Việt (U+0102–U+1EF9)
- **Font Display:** `Fraunces`, Georgia, serif (tên bộ sưu tập, câu chuyện chất liệu)
- **Font Body / Bảng Size:** `Be Vietnam Pro`, system-ui, sans-serif
- **Font Mã SKU & Số Đo:** `JetBrains Mono` (`Ngực 88cm · Dài áo 62cm`)
- **Line-height:** Tiêu đề editorial `1.12`, mô tả chất liệu `1.6`.

## 4. Kiến Trúc Bố Cục Đặc Thù Thời Trang Việt
1. **Lookbook tỉ lệ ảnh thống nhất `3:4`:** Không cắt đầu mẫu, có ảnh cận chất vải và ảnh mặc thực tế kèm chiều cao/cân nặng của người mẫu.
2. **Bảng hướng dẫn chọn size theo thể trạng Việt:** Ghi rõ cm vòng ngực/eo/mông và cân nặng gợi ý (45–52kg, 53–60kg...) để giảm tỷ lệ hoàn hàng.
3. **Đổi size linh hoạt:** Ghi rõ phí ship đổi size và thời hạn đổi tại cửa hàng hoặc qua bưu cục.
4. **Quy tắc 3 Vùng Đỏ:** Không bịa thành phần vải (vd 100% linen/cotton nếu là vải pha), giữ nguyên bảng giá bộ sưu tập thật.

## 5. Token CSS `@theme`
```css
@theme {
  --color-background: #F9F8F6;
  --color-surface: #FFFFFF;
  --color-border: #E5E2DC;
  --color-primary: #111111;
  --color-accent: #7F1D1D;
  --color-foreground: #111111;
  --color-muted: #57534E;
  --font-display: "Fraunces", Georgia, serif;
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;
  --radius-base: 2px;
}
```
