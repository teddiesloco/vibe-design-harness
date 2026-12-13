# DESIGN.md — Ngành Giáo Dục & Khóa Học Thực Chiến (Việt Nam)

> **Mã preset:** `giao-duc-khoa-hoc` | **Giấy phép:** MIT (AgentSea · VibeDesign-Harness v4.5)
> **Tôn chỉ:** Rõ lộ trình học, thấy ngay sản phẩm đầu ra của học viên — **CẤM đồng hồ đếm ngược giả, tím AI slop và câu hô hào làm giàu**.

## 1. Định Hướng 5 Dòng (Direction Gate)
- **Product:** Trang giới thiệu chương trình đào tạo kỹ năng thực chiến (AI, lập trình, thiết kế, kinh doanh) cho người đi làm Việt Nam.
- **Character:** Thẳng thắn, có hệ thống, đáng tin, truyền động lực bằng thực chứng.
- **World:** Sổ giáo trình hiện đại trên giấy sáng, mục lục từng tuần học rõ ràng và bài tập mẫu thật.
- **Palette:** Nền giấy sáng `#FAF9F5`, thẻ `#FFFFFF`, chữ mực sâu `#111827`, nhấn xanh chàm học thuật `#1D4ED8`, phụ cam đất `#C2410C`.
- **Single Focus:** Nút **Đăng ký giữ suất khóa gần nhất** (kèm ngày khai giảng và sĩ số thật).

## 2. Hệ Màu Chuẩn (Tránh Tím AI Slop)
- **Canvas Background:** `#FAF9F5`
- **Surface / Card:** `#FFFFFF` (viền `1px solid #E5E7EB`)
- **Primary Accent:** `#1D4ED8` (xanh chàm mực in, contrast `6.7:1` trên trắng)
- **Secondary Highlight:** `#C2410C` (nhãn lịch khai giảng, điểm nhấn bài thực hành)
- **Ink Primary / Muted:** `#111827` / `#4B5563`
- **Cấm:** Tím phát sáng, dải chữ gradient nhiều màu, nhồi 5 badge rực rỡ trên 1 thẻ học phần.

## 3. Typography Tiếng Việt (U+0102–U+1EF9)
- **Font Display:** `Bricolage Grotesque`, `Be Vietnam Pro`, sans-serif
- **Font Body / Giáo trình:** `Be Vietnam Pro`, system-ui, sans-serif
- **Font Mã Bài / Thời Lượng:** `JetBrains Mono` (`Tuần 01 · 3 buổi · 6 giờ`)
- **Line-height:** Giáo trình & mô tả đầu ra `1.62`, tối đa `68ch` chiều rộng cột chữ.

## 4. Kiến Trúc Bố Cục Đặc Thù Giáo Dục Việt
1. **Khối "Phù hợp với ai / KHÔNG phù hợp với ai":** Nói thẳng trước khi bán để tăng uy tín và giảm hoàn tiền.
2. **Đề cương chi tiết từng buổi (Accordion mở từng tuần):** Mỗi buổi nêu rõ 1 sản phẩm học viên tự làm ra sau giờ học.
3. **Bằng chứng sản phẩm học viên:** Ảnh chụp dự án/đồ án thật kèm nhận xét cụ thể (không trích dẫn chung chung "khóa học rất tuyệt vời").
4. **Quy tắc 3 Vùng Đỏ:** Không bịa tỷ lệ có việc 100%, không tự sửa mức học phí hay chính sách hoàn tiền.

## 5. Token CSS `@theme`
```css
@theme {
  --color-background: #FAF9F5;
  --color-surface: #FFFFFF;
  --color-border: #E5E7EB;
  --color-primary: #1D4ED8;
  --color-accent-warm: #C2410C;
  --color-foreground: #111827;
  --color-muted: #4B5563;
  --font-display: "Bricolage Grotesque", "Be Vietnam Pro", sans-serif;
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;
  --radius-base: 8px;
}
```
