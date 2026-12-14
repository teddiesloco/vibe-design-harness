# Pigment Color Mixing (Kubelka-Munk Theory · Anti-Muddy Gradients)

> **Mục tiêu:** Tránh dải màu chuyển sắc bị xỉn xám (muddy midpoint) khi nội suy RGB tuyến tính (ví dụ xanh lam pha vàng ra xám thay vì xanh lá tự nhiên). Áp dụng mô hình quang phổ Kubelka-Munk (MIT reference: `spectral.js`, zero external telemetry) kết hợp OKLCH cho hệ màu biên tập, poster, và gradient bề mặt tinh tế.

## 1. Khi nào chọn OKLCH vs Kubelka-Munk Pigment Mixing

| Nhu cầu thiết kế | Phương pháp khuyến nghị | Lý do kỹ thuật |
|---|---|---|
| Hệ token UI chuẩn (nền, viền, chữ, trạng thái WCAG) | **CSS `oklch()` / `color-mix(in oklch, ...)`** | Độ sáng cảm nhận (`L`) đồng đều tuyệt đối, dễ khóa tỷ lệ tương phản 4.5:1 / 7:1 trên web/mobile mà không cần JS runtime. |
| Gradient nghệ thuật, trộn sắc sơn/mực tự nhiên (hero editorial, data heatmap, brand illustration) | **Kubelka-Munk (`spectral.js` MIT)** | Mô phỏng đường cong phản xạ quang phổ 38 bước sóng (`380nm..750nm`), chuyển lam ↔ vàng đi qua sắc lục tươi thay vì xám đục. |
| Shading theo chiều sâu ánh sáng trên canvas/WebGL | **Shader Kubelka-Munk (GLSL)** | Có sẵn hàm phản xạ quang phổ gọn nhẹ, chạy 60fps trên GPU. |

## 2. Mẫu tích hợp sạch (Zero Tracking · MIT)

```bash
npm install spectral.js
```

```js
import spectral from 'spectral.js';

// Trộn 2 sắc thương hiệu theo tỷ lệ tự nhiên (không xỉn xám)
const blue = new spectral.Color('#002185');
const yellow = new spectral.Color('#FCD300');
const naturalGreen = spectral.mix([blue, 0.5], [yellow, 0.5]);

// Tạo dải 5 bậc màu mượt cho hero hoặc biểu đồ dữ liệu
const ramp = spectral.palette(blue, yellow, 5).map((c) => c.toString());
```

## 3. Ràng buộc chống AI Slop khi sinh Gradient
1. Không trộn tím neon (`#6366f1` / `#a855f7`) với nền tối làm gradient hero đại trà.
2. Mọi chữ đặt lên nền trộn sắc vẫn phải qua cổng tương phản tối thiểu **4.5:1** (`floor` rule).
3. Nếu không cần trộn sắc động trên client, tính trước dải hex/OKLCH lúc build và xuất ra biến CSS tĩnh để giữ runtime zero-JS.
