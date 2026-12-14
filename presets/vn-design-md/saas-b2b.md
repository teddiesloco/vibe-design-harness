# DESIGN.md — Ngành SaaS B2B & Phần Mềm Quản Trị (Việt Nam)

> **Mã preset:** `saas-b2b` | **Giấy phép:** MIT (AgentSea · VibeDesign-Harness v4.5)
> **Tôn chỉ:** Hiện giao diện sản phẩm thật ngay màn đầu, rõ quy trình tiết kiệm thời gian cho SME Việt — **CẤM tím indigo loang, thẻ 3 cột sáo ngữ và số liệu ảo 10,000+**.

## 1. Định Hướng 5 Dòng (Direction Gate)
- **Product:** Phần mềm SaaS B2B quản lý bán hàng, kế toán, hóa đơn điện tử hoặc tự động hóa vận hành cho SME Việt Nam.
- **Character:** Gãy gọn, kỹ thuật, tin cậy, thực chiến.
- **World:** Bảng điều khiển tinh gọn trên nền trắng xám chuẩn mực, đường kẻ 1px rõ ràng và giao diện thật chạy mẫu.
- **Palette:** Nền giấy sáng `#F6F6F2`, bề mặt `#FFFFFF`, chữ mực `#0E1116`, nhấn xanh rêu kỹ thuật `#1F6F3D`, phụ xanh thép `#1E40AF`.
- **Single Focus:** Nút **Dùng thử miễn phí 14 ngày** (không yêu cầu thẻ tín dụng) + nút phụ **Đặt lịch demo 15 phút**.

## 2. Hệ Màu Chuẩn (Tránh Tím AI Slop)
- **Canvas Background:** `#F6F6F2`
- **Surface / Card:** `#FFFFFF` (viền `1px solid #E2E2DA`)
- **Primary Accent:** `#1F6F3D` (xanh tín hiệu AgentSea, contrast `6.1:1` trên trắng)
- **Ink Primary / Muted:** `#0E1116` / `#4B5563`
- **Dark Code / Metric Block:** `#111317` với chữ `#F4F4F5`
- **Cấm:** `from-purple-600 to-blue-600`, `bg-gray-800`, card bóng đổ dày lặp 6 lần.

## 3. Typography Tiếng Việt (U+0102–U+1EF9)
- **Font Display:** `Mona Sans` (OFL-1.1 · Google Fonts hỗ trợ đầy đủ `vietnamese` + `latin-ext`), `Bricolage Grotesque`, `Be Vietnam Pro`, sans-serif
- **Font Body / UI:** `Be Vietnam Pro`, `Mona Sans`, system-ui, sans-serif
- **Font Dữ Liệu / API / Giá VNĐ:** `JetBrains Mono` + `tabular-nums`
- **Line-height:** Tiêu đề `1.14`, mô tả tính năng `1.58`.
- **Tài nguyên mở rộng sạch (MIT):** Bảng màu giấy–mực ấm dự phòng tại `references/design-systems/tokens-warm-ink.css` và 20 lưới nền CSS sạch slop tại `references/landing/background-patterns-curated.md`.

## 4. Kiến Trúc Bố Cục Đặc Thù SaaS B2B Việt
1. **Hero + Ảnh màn hình thật (không vẽ hình minh họa trừu tượng):** Hiển thị luồng xuất hóa đơn, đối soát VietQR, đồng bộ Zalo OA.
2. **Tích hợp bản địa rõ ràng:** VietQR, Zalo OA, Shopee/TikTok Shop, hóa đơn điện tử chuẩn Thông tư 78.
3. **Bảng giá 3 gói rõ ràng bằng VNĐ/tháng:** Nổi bật 1 gói khuyên dùng, có công tắc Tháng/Năm và ghi rõ giới hạn số nhân sự.
4. **Quy tắc 3 Vùng Đỏ:** Không bịa logo khách hàng doanh nghiệp chưa hợp tác, không tự tạo mã giảm giá ngoài bảng giá công bố.

## 5. Token CSS `@theme`
```css
@theme {
  --color-background: #F6F6F2;
  --color-surface: #FFFFFF;
  --color-border: #E2E2DA;
  --color-primary: #1F6F3D;
  --color-foreground: #0E1116;
  --color-muted: #4B5563;
  --font-display: "Bricolage Grotesque", "Be Vietnam Pro", sans-serif;
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  --radius-base: 8px;
}
```
