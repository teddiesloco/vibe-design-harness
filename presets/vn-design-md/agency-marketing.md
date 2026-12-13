# DESIGN.md — Ngành Agency Marketing & Creative Studio (Việt Nam)

> **Mã preset:** `agency-marketing` | **Giấy phép:** MIT (AgentSea · VibeDesign-Harness v4.5)
> **Tôn chỉ:** Gu thẩm mỹ có lập trường, chứng minh bằng case study đo lường được — **CẤM tím cyberpunk AI, khẩu hiệu sáo kiểu "kiến tạo giá trị đột phá" và logo đối tác ảo**.

## 1. Định Hướng 5 Dòng (Direction Gate)
- **Product:** Website giới thiệu năng lực, case study và nhận brief dự án cho Agency Performance / Branding / Creative tại Việt Nam.
- **Character:** Sắc sảo, dứt khoát, biên tập, có cá tính riêng.
- **World:** Xưởng in ấn hiện đại trên giấy kem xám, lưới 12 cột bất đối xứng, typography cỡ lớn và bảng số liệu chiến dịch rõ ràng.
- **Palette:** Nền giấy biên tập `#F4F3EE`, thẻ `#FFFFFF`, chữ than đậm `#141413`, nhấn đỏ son `#C83E2B`, viền kẻ `#D9D6CC`.
- **Single Focus:** Nút **Gửi Brief & Nhận Đề Xuất 48 Giờ** (biểu mẫu 4 câu rõ mục tiêu + ngân sách dự kiến).

## 2. Hệ Màu Chuẩn (Tránh Tím AI Slop)
- **Canvas Background:** `#F4F3EE`
- **Surface / Card:** `#FFFFFF` (viền kẻ `1px solid #D9D6CC`, không đổ bóng mờ)
- **Primary Accent:** `#C83E2B` (đỏ son biên tập, contrast `5.1:1` trên trắng)
- **Ink Primary / Muted:** `#141413` / `#57554F`
- **Cấm:** Tím-hồng AI, nền sao vũ trụ, 10 thẻ dịch vụ giống hệt nhau kèm icon màu mè.

## 3. Typography Tiếng Việt (U+0102–U+1EF9)
- **Font Display:** `Bricolage Grotesque`, `Be Vietnam Pro`, sans-serif (tracking `-0.03em`)
- **Font Body:** `Be Vietnam Pro`, system-ui, sans-serif
- **Font KPI Chiến Dịch:** `JetBrains Mono` + `tabular-nums` (`ROAS 3.8x · CPL -41% · 90 ngày`)
- **Line-height:** Tiêu đề lớn `1.08`, thân bài phân tích case study `1.6`.

## 4. Kiến Trúc Bố Cục Đặc Thù Agency Việt
1. **Case Study theo công thức 3 dòng (Bài toán -> Cách làm -> Số đo thật):** Không chỉ khoe ảnh đẹp mà thiếu hiệu quả kinh doanh.
2. **Quy trình làm việc theo tuần:** Minh bạch các mốc bàn giao, báo cáo tuần và đầu mối phụ trách.
3. **Phạm vi phù hợp (Best For / Not For):** Nêu rõ mức ngân sách tối thiểu và ngành thế mạnh để lọc khách chất lượng.
4. **Quy tắc 3 Vùng Đỏ:** Cấm bịa ROAS/doanh số khách hàng, cấm công khai số liệu nội bộ khi chưa có sự đồng ý của nhãn hàng.

## 5. Token CSS `@theme`
```css
@theme {
  --color-background: #F4F3EE;
  --color-surface: #FFFFFF;
  --color-border: #D9D6CC;
  --color-primary: #C83E2B;
  --color-foreground: #141413;
  --color-muted: #57554F;
  --font-display: "Bricolage Grotesque", "Be Vietnam Pro", sans-serif;
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  --radius-base: 4px;
}
```
