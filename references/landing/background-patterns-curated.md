# 20 Curated Anti-Slop CSS Background Patterns (MIT · Zero-JS)

> **Nguồn gốc đã kiểm toán:** Chắt lọc từ 288 mẫu CSS nền MIT, đã lọc bỏ hoàn toàn 66 mẫu tím/indigo/neon AI slop, bỏ toàn bộ boilerplate Next.js, quảng cáo và script theo dõi; chuẩn hóa vùng chứa bằng `min-h-dvh` thay cho `min-h-screen`.

## Nguyên tắc sử dụng chống Slop
1. Chỉ dùng **1 mẫu nền duy nhất** cho mỗi section chủ đạo (thường là Hero hoặc dải CTA cuối trang), tuyệt đối không xếp chồng nhiều lưới gây rối mắt.
2. Lớp nền luôn đặt `pointer-events: none; z-index: 0;` và nội dung chính nằm ở lớp `position: relative; z-index: 1;`.
3. Luôn giữ tương phản chữ trên nền `>= 4.5:1` (`floor` rule).

## Danh sách 20 mẫu CSS thuần sẵn dùng

### 01. Azure Depths (`azure-depths` · `decorative`)
```css
.bg-pattern-azure-depths {
  min-height: 100dvh;
  position: relative;
  background: #000000;
  background-image: radial-gradient(125% 125% at 50% 100%, #000000 40%, #010133 100%);
  background-size: 100% 100%;
}
```

### 02. Beach (`beach` · `effects`)
```css
.bg-pattern-beach {
  min-height: 100dvh;
  position: relative;
  background: #E7DFD3;
  background-image: radial-gradient(circle at 50% 50%, transparent 75%, rgba(255,244,190,0.5) 100%), linear-gradient(180deg, rgba(205, 235, 250, 1) 0%, rgba(255, 244, 224, 1) 35%, rgba(255, 226, 194, 1) 70%, rgba(255, 198, 142, 1) 80%, rgba(245, 145, 115, 1) 90%, rgba(190, 91, 91, 1) 100% );
}
```

### 03. Bottom Fade Grid (`bottom-fade-grid` · `geometric`)
```css
.bg-pattern-bottom-fade-grid {
  min-height: 100dvh;
  position: relative;
  background: #f8fafc;
  background-image: linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px);
  background-size: 20px 30px;
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 100%, #000 60%, transparent 100%);
  mask-image: radial-gradient(ellipse 70% 60% at 50% 100%, #000 60%, transparent 100%);
}
```

### 04. Dark Horizon Glow (`dark-horizon-glow` · `decorative`)
```css
.bg-pattern-dark-horizon-glow {
  min-height: 100dvh;
  position: relative;
  background: #000000;
  background-image: radial-gradient(125% 125% at 50% 90%, #000000 40%, #0d1a36 100%);
  background-size: 100% 100%;
}
```

### 05. Diagonal Fade Center Grid (`diagonal-fade-center-grid` · `geometric`)
```css
.bg-pattern-diagonal-fade-center-grid {
  min-height: 100dvh;
  position: relative;
  background: #f9fafb;
  background-image: linear-gradient(to right, #d1d5db 1px, transparent 1px), linear-gradient(to bottom, #d1d5db 1px, transparent 1px);
  background-size: 32px 32px;
  -webkit-mask-image: radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 70%);
  mask-image: radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 70%);
}
```

### 06. Diagonal Fade Grid Left (`diagonal-fade-grid-left` · `geometric`)
```css
.bg-pattern-diagonal-fade-grid-left {
  min-height: 100dvh;
  position: relative;
  background: #f9fafb;
  background-image: linear-gradient(to right, #d1d5db 1px, transparent 1px), linear-gradient(to bottom, #d1d5db 1px, transparent 1px);
  background-size: 32px 32px;
  -webkit-mask-image: radial-gradient(ellipse 80% 80% at 0% 0%, #000 50%, transparent 90%);
  mask-image: radial-gradient(ellipse 80% 80% at 0% 0%, #000 50%, transparent 90%);
}
```

### 07. Dual Gradient Overlay (`dual-gradient-overlay-strong` · `geometric`)
```css
.bg-pattern-dual-gradient-overlay-strong {
  min-height: 100dvh;
  position: relative;
  background: #ffffff;
  background-image: linear-gradient(to right, rgba(229,231,235,0.8) 1px, transparent 1px), linear-gradient(to bottom, rgba(229,231,235,0.8) 1px, transparent 1px), radial-gradient(circle 500px at 20% 80%, rgba(20, 184, 166,0.3), transparent), radial-gradient(circle 500px at 80% 20%, rgba(30, 64, 175,0.3), transparent);
  background-size: 48px 48px, 48px 48px, 100% 100%, 100% 100%;
}
```

### 08. Dual Gradient Overlay (Top) (`dual-gradient-overlay-top` · `geometric`)
```css
.bg-pattern-dual-gradient-overlay-top {
  min-height: 100dvh;
  position: relative;
  background: #ffffff;
  background-image: linear-gradient(to right, rgba(229,231,235,0.8) 1px, transparent 1px), linear-gradient(to bottom, rgba(229,231,235,0.8) 1px, transparent 1px), radial-gradient(circle 500px at 0% 20%, rgba(20, 184, 166,0.3), transparent), radial-gradient(circle 500px at 100% 0%, rgba(30, 64, 175,0.3), transparent);
  background-size: 48px 48px, 48px 48px, 100% 100%, 100% 100%;
}
```

### 09. Emerald Void (`emerald-void` · `decorative`)
```css
.bg-pattern-emerald-void {
  min-height: 100dvh;
  position: relative;
  background: #000000;
  background-image: radial-gradient(125% 125% at 50% 90%, #000000 40%, #072607 100%);
  background-size: 100% 100%;
}
```

### 10. Top Amber Glow (`top-amber-glow` · `decorative`)
```css
.bg-pattern-top-amber-glow {
  min-height: 100dvh;
  position: relative;
  background: #ffffff;
  background-image: radial-gradient(125% 125% at 50% 10%, #ffffff 40%, #f59e0b 100%);
  background-size: 100% 100%;
}
```

### 11. Top Emerald Glow (`top-emerald-glow` · `decorative`)
```css
.bg-pattern-top-emerald-glow {
  min-height: 100dvh;
  position: relative;
  background: #ffffff;
  background-image: radial-gradient(125% 125% at 50% 10%, #ffffff 40%, #10b981 100%);
  background-size: 100% 100%;
}
```

### 12. Top Fade Grid (`top-fade-grid` · `geometric`)
```css
.bg-pattern-top-fade-grid {
  min-height: 100dvh;
  position: relative;
  background: #f8fafc;
  background-image: linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px);
  background-size: 20px 30px;
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%);
  mask-image: radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%);
}
```

### 13. Top Slate Radial (`top-slate-radial` · `decorative`)
```css
.bg-pattern-top-slate-radial {
  min-height: 100dvh;
  position: relative;
  background: radial-gradient(125% 125% at 50% 10%, #fff 40%, #475569 100%);
}
```

### 14. Top Teal Glow (`top-teal-glow` · `decorative`)
```css
.bg-pattern-top-teal-glow {
  min-height: 100dvh;
  position: relative;
  background: #ffffff;
  background-image: radial-gradient(125% 125% at 50% 10%, #ffffff 40%, #14b8a6 100%);
  background-size: 100% 100%;
}
```

### 15. Dual Gradient Overlay Swapped (`dual-gradient-overlay-strong-swapped` · `geometric`)
```css
.bg-pattern-dual-gradient-overlay-strong-swapped {
  min-height: 100dvh;
  position: relative;
  background: #ffffff;
  background-image: linear-gradient(to right, rgba(229,231,235,0.8) 1px, transparent 1px), linear-gradient(to bottom, rgba(229,231,235,0.8) 1px, transparent 1px), radial-gradient(circle 500px at 20% 20%, rgba(20, 184, 166,0.3), transparent), radial-gradient(circle 500px at 80% 80%, rgba(30, 64, 175,0.3), transparent);
  background-size: 48px 48px, 48px 48px, 100% 100%, 100% 100%;
}
```

### 16. Dual Gradient Overlay (Bottom) (`dual-gradient-overlay-bottom` · `geometric`)
```css
.bg-pattern-dual-gradient-overlay-bottom {
  min-height: 100dvh;
  position: relative;
  background: #ffffff;
  background-image: linear-gradient(to right, rgba(229,231,235,0.8) 1px, transparent 1px), linear-gradient(to bottom, rgba(229,231,235,0.8) 1px, transparent 1px), radial-gradient(circle 500px at 20% 100%, rgba(20, 184, 166,0.3), transparent), radial-gradient(circle 500px at 100% 80%, rgba(30, 64, 175,0.3), transparent);
  background-size: 48px 48px, 48px 48px, 100% 100%, 100% 100%;
}
```

### 17. Diagonal Fade Grid Right (`diagonal-fade-grid-right` · `geometric`)
```css
.bg-pattern-diagonal-fade-grid-right {
  min-height: 100dvh;
  position: relative;
  background: #f9fafb;
  background-image: linear-gradient(to right, #d1d5db 1px, transparent 1px), linear-gradient(to bottom, #d1d5db 1px, transparent 1px);
  background-size: 32px 32px;
  -webkit-mask-image: radial-gradient(ellipse 80% 80% at 100% 0%, #000 50%, transparent 90%);
  mask-image: radial-gradient(ellipse 80% 80% at 100% 0%, #000 50%, transparent 90%);
}
```

### 18. Diagonal Fade Bottom Grid Left (`diagonal-fade-bottom-grid-Left` · `geometric`)
```css
.bg-pattern-diagonal-fade-bottom-grid-Left {
  min-height: 100dvh;
  position: relative;
  background: #f9fafb;
  background-image: linear-gradient(to right, #d1d5db 1px, transparent 1px), linear-gradient(to bottom, #d1d5db 1px, transparent 1px);
  background-size: 32px 32px;
  -webkit-mask-image: radial-gradient(ellipse 80% 80% at 0% 100%, #000 50%, transparent 90%);
  mask-image: radial-gradient(ellipse 80% 80% at 0% 100%, #000 50%, transparent 90%);
}
```

### 19. Diagonal Fade Bottom Grid Right (`diagonal-fade-bottom-grid-right` · `geometric`)
```css
.bg-pattern-diagonal-fade-bottom-grid-right {
  min-height: 100dvh;
  position: relative;
  background: #f9fafb;
  background-image: linear-gradient(to right, #d1d5db 1px, transparent 1px), linear-gradient(to bottom, #d1d5db 1px, transparent 1px);
  background-size: 32px 32px;
  -webkit-mask-image: radial-gradient(ellipse 80% 80% at 100% 100%, #000 50%, transparent 90%);
  mask-image: radial-gradient(ellipse 80% 80% at 100% 100%, #000 50%, transparent 90%);
}
```

### 20. Diagonal Cross Grid (`diagonal-cross-grid` · `geometric`)
```css
.bg-pattern-diagonal-cross-grid {
  min-height: 100dvh;
  position: relative;
  background: white;
  background-image: linear-gradient(45deg, transparent 49%, #e5e7eb 49%, #e5e7eb 51%, transparent 51%), linear-gradient(-45deg, transparent 49%, #e5e7eb 49%, #e5e7eb 51%, transparent 51%);
  background-size: 40px 40px;
}
```
