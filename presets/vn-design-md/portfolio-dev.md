# DESIGN.md — Ngành Portfolio Lập Trình Viên & Kỹ Sư Sản Phẩm (Việt Nam)

> **Mã preset:** `portfolio-dev` | **Giấy phép:** MIT (AgentSea · VibeDesign-Harness v4.5)
> **Tôn chỉ:** Tốc độ tải tức thì, chứng cứ sản phẩm chạy thật (GitHub/Demo/Kiến trúc) — **CẤM thanh kỹ năng 95% React ảo, tím loang glow nền đen và câu giới thiệu "đam mê công nghệ"**.

## 1. Định Hướng 5 Dòng (Direction Gate)
- **Product:** Trang hồ sơ kỹ thuật cá nhân của lập trình viên / Indie Hacker / Kỹ sư AI tại Việt Nam giới thiệu dự án, bài viết kỹ thuật và kênh liên hệ.
- **Character:** Chính xác, tiết chế, kỹ nghệ, không thừa một pixel.
- **World:** Phòng máy tối sạch chuẩn mực như trình soạn thảo code, đường kẻ 1px và nhật ký dự án theo mốc thời gian.
- **Palette:** Nền than sâu `#0C0D10`, bề mặt `#14161B`, viền `#232730`, chữ ngà `#F4F4F5`, nhấn xanh lục terminal `#22C55E`.
- **Single Focus:** Khối **Dự Án Đã Vận Hành (Live Demo + Mã Nguồn)** và nút **Liên hệ hợp tác / Tải CV**.

## 2. Hệ Màu Chuẩn (Tránh Tím AI Slop)
- **Canvas Background:** `#0C0D10` (hoặc bản sáng `#FAFAFA` tùy sở thích)
- **Surface / Card:** `#14161B` (viền `1px solid #232730`)
- **Primary Accent:** `#22C55E` (xanh terminal chuẩn mực, contrast `8.8:1` trên `#0C0D10`)
- **Ink Primary / Muted:** `#F4F4F5` / `#A1A1AA`
- **Cấm:** `bg-gray-800`, `from-purple-600 to-blue-600`, thanh progress bar tự chấm điểm "TypeScript 90%".

## 3. Typography Tiếng Việt (U+0102–U+1EF9)
- **Font Display:** `Mona Sans` (OFL-1.1 · Google Fonts đủ subset `vietnamese`), `Bricolage Grotesque`, `Be Vietnam Pro`, sans-serif
- **Font Body / Bài Viết Kỹ Thuật:** `Be Vietnam Pro`, `Mona Sans`, system-ui, sans-serif
- **Font Code / Commit / Ngày:** `JetBrains Mono` (hoặc cài cục bộ `Maple Mono` cho IDE/code block) + `tabular-nums`
- **Line-height:** Đoạn mô tả kiến trúc `1.62`, khối code `1.5`.
- **Tài nguyên mở rộng sạch (MIT):** Hệ màu giấy–mực ấm tại `references/design-systems/tokens-warm-ink.css` và danh mục component/icon sạch telemetry tại `references/curated-component-registries.md`.

## 4. Kiến Trúc Bố Cục Đặc Thù Portfolio Dev Việt
1. **Dòng mở đầu 1 câu nói thẳng làm được gì:** Ví dụ "Xây dựng hệ thống backend Node.js/Rust và công cụ AI chạy thực tế cho SME."
2. **Danh sách 3–5 dự án chọn lọc có số đo thật:** Bài toán gốc, quyết định kiến trúc, độ trễ/tải xử lý, link GitHub & demo sống.
3. **Ghi chú kỹ thuật (Engineering Notes):** 3 bài viết ngắn giải quyết lỗi thật từng gặp, có sẵn JSON-LD `Person` + `/llms.txt`.
4. **Quy tắc 3 Vùng Đỏ:** Không lộ API key, token cá nhân, hay mã nguồn dự án NDA của công ty cũ.

## 5. Token CSS `@theme`
```css
@theme {
  --color-background: #0C0D10;
  --color-surface: #14161B;
  --color-border: #232730;
  --color-primary: #22C55E;
  --color-foreground: #F4F4F5;
  --color-muted: #A1A1AA;
  --font-display: "Bricolage Grotesque", "Be Vietnam Pro", sans-serif;
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  --radius-base: 8px;
}
```
