# Curated MIT/OFL Registries, Typography & License Guard

> **Mục đích:** Danh mục tài nguyên frontend/mobile/3D đã qua kiểm toán giấy phép và kiểm tra telemetry/key của AgentSea (cập nhật 2026-12-15). Dùng làm allowlist khi AI agent dựng sản phẩm React/Next.js/Tailwind/Mobile mà không phình repo hay dính bẫy copyleft.

## 1. Component & Icon Registries (MIT · Cài lẻ theo nhu cầu, KHÔNG clone cả monorepo)

| Tài nguyên | Giấy phép | Cách cài chuẩn trong dự án đích | Cảnh báo sạch telemetry (`FACT`) |
|---|---|---|---|
| **UI Layouts** (`ui-layouts/uilayouts`) | MIT | Chép lẻ đúng component cần dùng hoặc qua CLI registry | Bản docs monorepo có `@vercel/analytics`, `gtag`, `posthog` → **CHỈ lấy mã component thuần**, cấm copy layout/analytics của docs. |
| **SmoothUI** (`educlopez/smoothui`) | MIT | `npx shadcn@latest add @smoothui/<component>` | Bản docs có `@vercel/analytics` & `@vercel/speed-insights` → chỉ kéo component Tailwind + Motion sạch. |
| **Morphicons** (`guillermolg00/morphicons`) | MIT | `npm install morphicons` (~7 KB gzip, zero runtime deps) | Dùng cho chuyển trạng thái stroke-icon mượt bằng spring physics (tương thích Lucide/Phosphor). |
| **ThreeUI Community** (`MengTo/threeui`) | MIT (Community) | Trích shader/WebGL component sạch (không copy `public/` và `gtag`) | Bắt buộc kiểm `ASSET-LICENSES.md` và `FONT-LICENSES.md` trước khi dùng asset 3D vào dự án thương mại. |

## 2. Typography Pairing Chuẩn Tiếng Việt & Kỹ Thuật (OFL-1.1 / MIT · Dùng qua Google Fonts / Local Install)

| Font | Giấy phép | Hỗ trợ dấu tiếng Việt | Vai trò khuyến nghị |
|---|---|---|---|
| **Mona Sans** (`github/mona-sans`) | OFL-1.1 | **Đạt chuẩn (`FACT`)** — Google Fonts cấp đủ subset `vietnamese` + `latin-ext` | Tiêu đề & UI cho SaaS B2B, Portfolio kỹ thuật, Agency (`https://fonts.googleapis.com/css2?family=Mona+Sans:wght@400;600;700`). |
| **Maple Mono** (`subframe7536/maple-font`) | OFL-1.1 | `UNVERIFIED` cho văn xuôi VN (cần kiểm glyph trước khi viết body VN) | Rất tốt cho Terminal/IDE, code block kỹ thuật, video Code-Cinema (cài cục bộ, không commit file `.ttf`/`.woff2` vào git). |
| **Departure Mono** (`rektdeckard/departure-mono`) | MIT | `UNVERIFIED` cho dấu tiếng Việt | Chỉ dùng cho nhãn số liệu, timestamp, badge kỹ thuật ASCII/English trong giao diện `landing-telemetry-clean`. |

## 3. Luồng Xuất Ảnh Marketing App Store & Google Play (Cho 9 Mobile Faces)
- Khi hoàn thiện giao diện iOS/Android/Flutter qua 9 Mobile Faces của `vibe-design-harness`, nối sang skill vault `app-store-screenshots` (MIT, đã làm sạch) để dựng bộ ảnh giới thiệu App Store / Google Play tự động theo đúng khung thiết bị thật.
- Kho emoji đồ họa 3D/Flat (`microsoft/fluentui-emoji`, MIT): không clone toàn bộ 135 MB vào dự án; chỉ lấy lẻ đúng SVG cần dùng kèm ghi chú MIT.

## 4. Ranh Giới Bản Quyền Cứng (K2 License Guard — Cấm Nhúng Source Vào Sản Phẩm MIT / Đóng)

| Nhóm giấy phép | Quy tắc bắt buộc | Ví dụ đã kiểm toán (`FACT`) |
|---|---|---|
| **MIT + Commons Clause v1.0** | **Cấm đóng gói/bán/phân phối lại** dạng bộ kit, harness hay bản port. Chỉ được dùng như dependency bên trong 1 ứng dụng/website cuối cụ thể. | `DavidHDev/canvas-ui` |
| **AGPL-3.0** | **Cấm gộp mã nguồn** vào repo MIT/Apache-2.0 hoặc SaaS đóng. Chỉ được phép chạy như phần mềm độc lập cục bộ ngoài pipeline (tương tự Blender). | `HaD0Yun/CozyClay` |
| **GPL-3.0** | **Cấm nhúng mã nguồn** vào repo MIT/Apache-2.0 hoặc sản phẩm đóng. Chỉ dùng đúng dưới dạng plugin chính chủ trên Figma Community. | `bernaferrari/FigmaToCode` |
| **Ngừng bảo trì + AGPL/Enterprise** | **Loại bỏ hoàn toàn**, không dùng và không nạp. | `superdesigndev/superdesign` (đồng thời phát hiện chuỗi giống OpenAI key trong source cũ) |
