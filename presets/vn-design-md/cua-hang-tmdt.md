# DESIGN.md — Ngành Cửa Hàng TMĐT & Bán Lẻ (Việt Nam)

> **Mã preset:** `cua-hang-tmdt` | **Giấy phép:** MIT (AgentSea · VibeDesign-Harness v4.5)
> **Tôn chỉ:** Mua nhanh 2 chạm, ảnh sản phẩm rõ, phí giao hàng & chính sách đổi trả minh bạch — **CẤM tím AI slop, flash-sale đếm ngược giả và nút đỏ nhấp nháy khắp màn hình**.

## 1. Định Hướng 5 Dòng (Direction Gate)
- **Product:** Cửa hàng bán lẻ trực tuyến (đồ gia dụng, phụ kiện, nông sản đặc sản, mỹ phẩm chính hãng) tối ưu di động Việt Nam.
- **Character:** Gọn gàng, nhanh nhạy, trung thực, dễ chọn mua.
- **World:** Kệ trưng bày ánh sáng trắng đều, thẻ sản phẩm sạch sẽ với nút thêm giỏ hàng cố định rõ nét.
- **Palette:** Nền trắng sạch `#FFFFFF`, bề mặt phụ `#F7F7F5`, chữ mực `#18181B`, nhấn cam đất trầm `#C2410C`, xác nhận xanh lá `#15803D`.
- **Single Focus:** Nút **Thêm vào giỏ / Đặt hàng nhanh (COD & VietQR)** luôn nằm trong tầm ngón cái trên di động.

## 2. Hệ Màu Chuẩn (Tránh Tím AI Slop)
- **Canvas Background:** `#FFFFFF`
- **Surface / Card:** `#F7F7F5` (viền `1px solid #E4E4E7`)
- **Primary Accent:** `#C2410C` (cam đất trầm, contrast `5.2:1` trên trắng)
- **Success / Stock Badge:** `#15803D` (Còn hàng · Giao trong 2h)
- **Ink Primary / Muted:** `#18181B` / `#52525B`
- **Cấm:** Gradient tím-hồng, popup "Vừa có người ở Hà Nội mua 3 giây trước" bịa đặt, banner chữ nhỏ khó đọc trên ảnh rối.

## 3. Typography Tiếng Việt (U+0102–U+1EF9)
- **Font Display:** `Plus Jakarta Sans`, `Be Vietnam Pro`, sans-serif
- **Font Body / Thẻ Sản Phẩm:** `Be Vietnam Pro`, system-ui, sans-serif
- **Font Giá & Khuyến Mãi:** `JetBrains Mono` + `tabular-nums` (`349.000đ`, bỏ kiểu `.00` ngoại lai)
- **Line-height:** Tên sản phẩm 2 dòng `line-clamp-2` với `line-height: 1.45` không cắt dấu mũ/nặng.

## 4. Kiến Trúc Bố Cục Đặc Thù TMĐT Việt
1. **Thanh tìm kiếm & bộ lọc 1 chạm:** Lọc theo mức giá VNĐ, tình trạng còn hàng, danh mục ngay đầu trang.
2. **Thẻ sản phẩm kỷ luật:** Tối đa 4 thông tin (Ảnh `1:1`, Tên sản phẩm, Giá bán rõ, 1 nút Mua) — không dán 5 tem chồng lên ảnh.
3. **Trang chi tiết hỗ trợ niềm tin thật:** Chính sách kiểm hàng trước khi thanh toán (COD), chuyển khoản VietQR, bảo hành đổi trả rõ số ngày.
4. **Quy tắc 3 Vùng Đỏ:** Cấm sửa đơn hàng/tồn kho production, cấm tự bịa mã giảm giá hay freeship không có trong cấu hình shop.

## 5. Token CSS `@theme`
```css
@theme {
  --color-background: #FFFFFF;
  --color-surface: #F7F7F5;
  --color-border: #E4E4E7;
  --color-primary: #C2410C;
  --color-success: #15803D;
  --color-foreground: #18181B;
  --color-muted: #52525B;
  --font-display: "Plus Jakarta Sans", "Be Vietnam Pro", sans-serif;
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;
  --radius-base: 8px;
}
```
