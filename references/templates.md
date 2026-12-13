# Thư viện Template Giao Diện Chuẩn Chống Slop

Tổng số template đạt chuẩn MIT: **22** mẫu lõi đơn tệp (chấm theo 6 tiêu chí: bố cục, hệ màu, typography scale, khoảng cách, chi tiết bề mặt, chuyển động — thang điểm 30).

> **Cách dùng nhanh qua CLI & MCP:**
> - Xem danh sách: `npx vibe-design-harness templates list [--category <loai>] [--json]` (MCP: `list_ui_templates`)
> - Xem chi tiết & mã nguồn: `npx vibe-design-harness templates get landing-atmospheric-dark` (MCP: `get_ui_template`)
> - Xuất sang dự án mới: `npx vibe-design-harness templates copy landing-atmospheric-dark ./my-landing [--overwrite]`

---

## Bộ 22 Template Lõi Chống Slop (MIT · HTML / CSS Tokens)

| slug | loại | stack | điểm | mô tả một dòng |
|---|---|---|---:|---|
| `landing-atmospheric-dark` | landing | html-css-js | 29/30 | Trang đích tối phong cách atmospheric OKLCH, thanh điều hướng nổi mờ, lịch mở cửa 7 ngày và biểu mẫu đăng ký có kiểm lệ. |
| `landing-editorial-ledger` | landing | html-css-js | 29/30 | Trang đích biên tập nền giấy ngà ấm, lưới 12 cột, bảng sổ cái cố định, nền sợi giấy SVG và dải đặt hàng tương phản cao. |
| `landing-overprint-poster` | landing | html-css-js | 29/30 | Trang đích poster in chồng hai lớp màu OKLCH multiply, chữ tiêu đề kéo giãn biến thiên, lịch sự kiện và khung vé tương phản mạnh. |
| `landing-saas-workflow` | landing | html-css-js | 29/30 | Trang đích SaaS tối giản hiện đại với bản xem trước ứng dụng co giãn container-query cqi, luồng hỏi đáp và dải giá nền mực. |
| `mobile-calorie-showcase` | mobile-app | html-tailwind-v4 | 29/30 | Mẫu trình diễn 3 màn hình theo dõi dinh dưỡng trên nền kem ấm, quầng màu đầu màn kiểm soát tương phản và tấm nội dung bo 36px. |
| `mobile-immersive-audio` | mobile-app | html-tailwind-v4 | 29/30 | Mẫu ứng dụng di động thiền và sách nói nền xanh đêm force-dark, trình phát thu nhỏ, cover player trượt đáy và đầy đủ giảm chuyển động. |
| `mobile-playful-learning` | mobile-app | html-tailwind-v4 | 29/30 | Mẫu ứng dụng học ngôn ngữ phong cách playful dùng font Nunito, nút bấm gờ đáy 4px không giật bố cục và hiệu ứng nhấn phản hồi. |
| `app-kanban-board` | web-app | html-tailwind-v4 | 28/30 | Bảng công việc Kanban Tailwind v4 cuộn ngang chạm mép, viền hai bậc, thanh cuộn tự ẩn 4px và bộ token ngữ nghĩa sạch. |
| `kit-paper-instrument` | design-system | css-oklch | 28/30 | Bộ CSS linh kiện cảm hứng phần cứng gồm nút mũi tên biến hình, tab, công tắc trượt đèn LED, dải chọn phân đoạn, hạt giấy SVG và vùng chạm mobile. |
| `mobile-finance-clean` | mobile-app | html-tailwind-v4 | 28/30 | Mẫu ứng dụng di động quản lý chi tiêu đa màn hình với thẻ số dư tối, safe-area inset, bottom sheet và chuyển màn giảm tốc. |
| `mobile-fnb-order` | mobile-app | html-tailwind-v4 | 28/30 | Mẫu ứng dụng đặt món di động nhiều màn hình gồm thẻ thành viên, cuống ưu đãi, tuỳ chọn món và thanh giỏ hàng nổi. |
| `mobile-homestay-photo` | mobile-app | html-tailwind-v4 | 28/30 | Mẫu ứng dụng đặt homestay lấy ảnh làm trọng tâm với màu nhấn cam đất đạt chuẩn tương phản 5.18:1 và luồng chọn phòng trọn vẹn. |
| `mobile-tabbar-patterns` | mobile-component | html-tailwind-v4 | 28/30 | Bộ 6 mẫu thanh điều hướng đáy cho di động tương tác trực tiếp gồm Float, Center, Pill, Glass, Dark và Docked. |
| `showcase-editorial-sheet` | design-system | css | 28/30 | Bộ stylesheet hoàn chỉnh cho trang giới thiệu sản phẩm gồm token màu/chữ/khoảng cách, bộ so sánh kéo trượt, hộp thoại và vòng quay 3D. |
| `mobile-curved-charts` | mobile-component | html-tailwind-v4 | 27/30 | Bộ 4 biểu đồ cong SVG thuần không thư viện cho di động gồm vòng mục tiêu, cung chia khúc, chuỗi 7 ngày và donut khe nền tối. |
| `tokens-nocturnal-oklch` | design-system | css-oklch | 27/30 | Bộ token CSS dark-mode OKLCH xanh đêm và ánh hổ phách, thang chữ fluid clamp, bóng bề mặt kim loại gia công và đường cong chuyển động. |
| `tokens-paper-instrument` | design-system | css-oklch | 27/30 | Hệ token OKLCH ba lớp bề mặt giấy/xám/bảng điều khiển tối, sắc nhấn vàng và patina đạt chuẩn WCAG, bóng nhiều tầng và thang chữ đầy đủ. |
| `pricing-saas-3col` | pricing | html-tailwind-v3 | 25/30 | Bảng giá SaaS 3 cột tiếng Việt nổi bật cột giữa 1.12fr, cấu trúc token đổi thương hiệu tập trung và phân cấp tính năng dễ quét. |
| `app-settings-clean` | web-app | html-css | 24/30 | Khung trang cài đặt workspace có thanh bên 260px phân nhóm, thẻ cấu hình 2 cột và danh sách trạng thái chính sách rõ ràng. |
| `landing-telemetry-clean` | landing | html-css | 24/30 | Trang đích SaaS quan sát hệ thống sạch nhiễu, hero 2 cột kèm thẻ chỉ số nền tối và lưới 3 tính năng nền sáng. |
| `tokens-dual-theme-tw4` | design-system | css-tailwind-v4 | 24/30 | Bộ token CSS song theme sáng/tối cho Tailwind v4 có khóa vùng force-light/force-dark, thang màu phân loại, viền hai bậc và thanh cuộn tự ẩn. |
| `pricing-tiers-clean` | pricing | html-css | 22/30 | Trang bảng giá SaaS 3 gói tối giản nhấn gói trung tâm bằng viền xanh mòng két và dải cam kết dịch vụ phía dưới. |
