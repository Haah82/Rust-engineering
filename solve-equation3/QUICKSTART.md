# 🚀 Quick Start Guide

## Chạy Ứng Dụng Ngay (Server đã chạy sẵn!)

### ✅ Server đang chạy tại:
```
http://localhost:8080
```

**Mở trình duyệt và truy cập URL trên để sử dụng ứng dụng!**

---

## 🎯 Hướng Dẫn Sử Dụng Nhanh

### 1. Thử Ví Dụ Mặc Định
Phương trình mặc định: **x³ - 6x² + 11x - 6 = 0**

Nghiệm: x = 1, x = 2, x = 3

**Các bước:**
1. Mở http://localhost:8080
2. Click nút **"⚡ Giải Tất Cả"**
3. Xem kết quả so sánh 3 phương pháp!

### 2. Thử Phương Trình Khác

**Ví dụ 2:** x³ - 2x - 5 = 0
- a = 1
- b = 0
- c = -2
- d = -5
- Nghiệm: x ≈ 2.0946

**Ví dụ 3:** x³ + x² - x - 1 = 0
- a = 1
- b = 1
- c = -1
- d = -1
- Nghiệm: x = -1, x = 1

---

## 🛠️ Lệnh Hữu Ích

### Dừng Server
```bash
pkill -f "http.server"
```

### Khởi Động Lại Server
```bash
cd /home/hha/work/Rust/solve-equation3/www
python3 -m http.server 8080 &
```

### Build Lại WASM (sau khi sửa code Rust)
```bash
cd /home/hha/work/Rust/solve-equation3
wasm-pack build --target web
cp -r pkg www/
```

### Kiểm Tra Server Có Chạy Không
```bash
ss -tuln | grep 8080
# Hoặc
curl http://localhost:8080
```

---

## 📊 Các Tính Năng

### ✨ Đã Hoàn Thành
- ✅ 3 phương pháp giải: Bisection, Newton-Raphson, Fixed-Point
- ✅ Vẽ đồ thị hàm số f(x) real-time
- ✅ Visualize quá trình hội tụ (log scale)
- ✅ Bảng so sánh hiệu năng các phương pháp
- ✅ UI responsive, dark theme hiện đại
- ✅ Tính toán siêu nhanh với WASM (compiled from Rust)

### 🎨 Giao Diện
- **Dark theme** tối giản, chuyên nghiệp
- **Charts tương tác** với Chart.js
- **Responsive** - hoạt động tốt trên mobile/tablet
- **Real-time updates** khi thay đổi hệ số

---

## 🧮 Chi Tiết 3 Phương Pháp

### 1. 🔄 Bisection (Chia Đôi)
**Ưu điểm:**
- Luôn hội tụ nếu tìm được khoảng
- Đơn giản, ổn định

**Nhược điểm:**
- Hội tụ chậm

**Sử dụng khi:**
- Không biết điểm xuất phát tốt
- Cần đảm bảo tìm được nghiệm

### 2. 📐 Newton-Raphson
**Ưu điểm:**
- Hội tụ rất nhanh (quadratic)
- Chính xác cao

**Nhược điểm:**
- Cần đạo hàm
- Nhạy cảm với x₀

**Sử dụng khi:**
- Biết điểm xuất phát gần nghiệm
- Cần tốc độ cao

### 3. 🎯 Fixed-Point Iteration
**Ưu điểm:**
- Đơn giản nhất
- Không cần đạo hàm

**Nhược điểm:**
- Dễ phân kỳ
- Hội tụ chậm

**Sử dụng khi:**
- Học thuật, demo
- Không tính được đạo hàm

---

## 📁 File Structure

```
solve-equation3/
├── src/lib.rs           # Rust code - 3 algorithms
├── www/
│   ├── index.html       # UI
│   ├── app.js           # JavaScript + WASM integration
│   ├── style.css        # Styling
│   └── pkg/             # WASM compiled output
├── README.md            # Full documentation
└── QUICKSTART.md        # This file
```

---

## 🐛 Troubleshooting

**Lỗi: Cannot load WASM module**
```bash
# Rebuild WASM
cd /home/hha/work/Rust/solve-equation3
wasm-pack build --target web
cp -r pkg www/
```

**Lỗi: Port 8080 đã được sử dụng**
```bash
# Kill process
pkill -f "http.server"
# Hoặc đổi port khác
python3 -m http.server 8888 &
```

**Phương pháp không hội tụ:**
- Thử điều chỉnh x₀ (Newton/Fixed-Point)
- Mở rộng khoảng x_min, x_max (Bisection)
- Kiểm tra hệ số có đúng không

---

## 🎓 Learn More

- **Rust + WASM Tutorial:** https://rustwasm.github.io/docs/book/
- **Numerical Analysis:** Burden & Faires textbook
- **Chart.js Docs:** https://www.chartjs.org/

---

## 🙏 Credits

**Technology Stack:**
- 🦀 **Rust** - Systems programming language
- 🌐 **WebAssembly** - High-performance web computation
- 📊 **Chart.js** - Beautiful charts
- 🎨 **CSS3** - Modern styling

**Author:** HHA - Structural Engineer & Developer

---

**🎉 Enjoy solving cubic equations with blazing-fast Rust + WASM! 🚀**
