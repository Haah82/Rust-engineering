# 🔢 Cubic Equation Solver - Numerical Methods

Ứng dụng giải phương trình bậc 3 sử dụng 3 phương pháp số học:
- **Bisection Method** (Phương pháp chia đôi)
- **Newton-Raphson Method** (Phương pháp Newton-Raphson)
- **Fixed-Point Iteration** (Phương pháp lặp điểm cố định)

**Tech Stack:**
- 🦀 **Rust** - Core algorithms
- 🌐 **WebAssembly (WASM)** - High-performance computation in browser
- 📊 **Chart.js** - Interactive visualization
- 🎨 **Modern CSS** - Responsive UI with Light/Dark themes

---

## 📋 Mô Tả

Giải phương trình dạng:

```
f(x) = ax³ + bx² + cx + d = 0
```

Với 3 phương pháp số học khác nhau và visualize quá trình hội tụ.

### Ví dụ:
```
x³ - 6x² + 11x - 6 = 0
→ Nghiệm: x = 1, x = 2, x = 3
```

---

## ✨ Tính Năng Nổi Bật

### 🔍 Tìm Tất Cả Nghiệm
- **Tự động phát hiện**: Tìm tất cả nghiệm thực trong khoảng [X_min, X_max]
- **Hiển thị đầy đủ**: Phương trình bậc 3 có tối đa 3 nghiệm thực, ứng dụng tìm và hiển thị tất cả
- **Visualize trực quan**: 
  - Đánh dấu tất cả nghiệm bằng **điểm đỏ** trên biểu đồ hàm số
  - Danh sách chi tiết với giá trị chính xác
  - Kiểm tra f(x) tại từng nghiệm

### 🎨 Giao Diện
- **3 Theme**: Light (mặc định), Dark, Auto (theo hệ thống)
- **Responsive**: Tối ưu cho desktop, tablet, mobile
- **2-column layout**: Input panel (trái) + Charts (phải)

### 📊 Visualization
- Biểu đồ hàm số f(x) với marker nghiệm
- Biểu đồ hội tụ của từng phương pháp
- Bảng so sánh hiệu suất 3 phương pháp

---

## 🚀 Cài Đặt & Chạy

### Prerequisites

1. **Cài đặt Rust** (nếu chưa có):
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env
```

2. **Cài đặt wasm-pack**:
```bash
cargo install wasm-pack
```

3. **Cài đặt Python** (để chạy local server):
```bash
# Python thường có sẵn trên Ubuntu
python3 --version
```

### Build & Run

**Step 1: Build WASM module**
```bash
cd /home/hha/work/Rust/solve-equation3
wasm-pack build --target web
```

**Step 2: Start local server**
```bash
# Sử dụng Python HTTP server
cd www
python3 -m http.server 8080
```

**Step 3: Mở trình duyệt**
```
http://localhost:8080
```

---

## 📊 Cách Sử Dụng

### 0. Chọn Theme
- Click icon **☀️** cho Light mode (mặc định - nền trắng)
- Click icon **🌙** cho Dark mode (nền tối)
- Click icon **💻** cho System default (theo hệ thống)
- Theme được lưu tự động, giữ nguyên khi refresh

### 1. Nhập Phương Trình
- Nhập 4 hệ số: **a**, **b**, **c**, **d**
- Điều chỉnh khoảng giá trị x (x_min, x_max) để vẽ đồ thị
- Đặt giá trị ban đầu **x₀** cho Newton-Raphson và Fixed-Point
- Chọn tolerance (ε) - độ chính xác mong muốn

### 2. Chọn Phương Pháp Giải

**🔄 Bisection:**
- Tự động tìm khoảng chứa nghiệm
- Hội tụ chậm nhưng chắc chắn
- Yêu cầu: f(a)·f(b) < 0

**📐 Newton-Raphson:**
- Hội tụ nhanh (quadratic convergence)
- Yêu cầu đạo hàm f'(x) ≠ 0
- Nhạy cảm với điểm xuất phát x₀

**🎯 Fixed-Point Iteration:**
- Đơn giản, dễ implement
- Hội tụ phụ thuộc vào hàm g(x)
- Có thể phân kỳ nếu chọn sai g(x)

**⚡ Giải Tất Cả:**
- So sánh cả 3 phương pháp cùng lúc
- Hiển thị bảng so sánh và đồ thị hội tụ

### 3. Xem Kết Quả

**📊 Đồ Thị Hàm Số:**
- Visualize f(x) và trục y=0
- Xác định vị trí nghiệm (giao điểm)
- **🔴 Điểm đỏ**: Đánh dấu TẤT CẢ nghiệm tìm được trong khoảng [X_min, X_max]

**✅ Kết Quả Chi Tiết:**
- **Nghiệm chính**: Nghiệm đầu tiên tìm được bởi phương pháp đã chọn
- **Tất cả nghiệm**: Danh sách đầy đủ các nghiệm trong khoảng
  - x₁, x₂, x₃ (nếu có) với giá trị f(x) tại mỗi nghiệm
  - Trạng thái hội tụ của từng nghiệm ✅/⚠️
- Số vòng lặp
- Trạng thái hội tụ tổng thể

**📈 Quá Trình Hội Tụ:**
- Đồ thị log₁₀(error) theo iteration
- So sánh tốc độ hội tụ giữa các phương pháp

**📋 Bảng So Sánh:**
- So sánh chi tiết cả 3 phương pháp

---

## 🧮 Chi Tiết Các Phương Pháp

### 1. Bisection Method (Chia Đôi)

**Nguyên lý:**
- Tìm khoảng [a, b] sao cho f(a)·f(b) < 0
- Chia đôi khoảng và chọn nửa chứa nghiệm
- Lặp lại cho đến khi đạt tolerance

**Công thức:**
```
c = (a + b) / 2
if f(a)·f(c) < 0 then b = c
else a = c
```

**Ưu điểm:**
- Luôn hội tụ nếu tìm được khoảng ban đầu
- Đơn giản, ổn định

**Nhược điểm:**
- Hội tụ chậm (linear convergence)
- Chỉ tìm được 1 nghiệm

### 2. Newton-Raphson Method

**Nguyên lý:**
- Sử dụng tiếp tuyến tại điểm x để xấp xỉ nghiệm
- Cần tính đạo hàm f'(x)

**Công thức:**
```
x_(n+1) = x_n - f(x_n) / f'(x_n)
```

Với f'(x) = 3ax² + 2bx + c

**Ưu điểm:**
- Hội tụ rất nhanh (quadratic convergence)
- Chính xác cao

**Nhược điểm:**
- Có thể phân kỳ nếu chọn sai x₀
- Yêu cầu f'(x) ≠ 0
- Cần tính đạo hàm

### 3. Fixed-Point Iteration (Lặp Điểm Cố Định)

**Nguyên lý:**
- Biến đổi f(x) = 0 thành x = g(x)
- Lặp: x_(n+1) = g(x_n)

**Công thức:**
```
Từ: ax³ + bx² + cx + d = 0
→ x = g(x) = -(ax³ + bx² + d) / c  (nếu c ≠ 0)
```

**Điều kiện hội tụ:**
- |g'(x)| < 1 tại lân cận nghiệm

**Ưu điểm:**
- Đơn giản, không cần đạo hàm
- Linh hoạt (nhiều cách chọn g(x))

**Nhược điểm:**
- Hội tụ chậm
- Có thể phân kỳ dễ dàng
- Phụ thuộc vào cách chọn g(x)

---

## 📁 Cấu Trúc Project

```
solve-equation3/
├── Cargo.toml              # Rust dependencies
├── README.md               # Documentation
├── src/
│   └── lib.rs             # Rust implementation (3 methods)
├── www/
│   ├── index.html         # UI
│   ├── app.js             # JavaScript + WASM integration
│   └── style.css          # Styling
└── pkg/                   # WASM output (generated)
    ├── solve_equation3.js
    ├── solve_equation3_bg.wasm
    └── ...
```

---

## 🎯 Ví Dụ Sử Dụng

### Ví dụ 1: Ba nghiệm phân biệt ⭐
```
Phương trình: x³ - 6x² + 11x - 6 = 0
Hệ số: a=1, b=-6, c=11, d=-6
Khoảng tìm kiếm: [-2, 5]
```
**Kết quả:**
- ✅ x₁ = 1.000000
- ✅ x₂ = 2.000000
- ✅ x₃ = 3.000000

_Kiểm tra: (x-1)(x-2)(x-3) = x³ - 6x² + 11x - 6_

---

### Ví dụ 2: Một nghiệm thực
```
Phương trình: x³ - 2x - 5 = 0
Hệ số: a=1, b=0, c=-2, d=-5
Khoảng tìm kiếm: [-5, 5]
```
**Kết quả:**
- ✅ x ≈ 2.094551

_Có 2 nghiệm phức không hiển thị_

---

### Ví dụ 3: Hai nghiệm (một nghiệm bội)
```
Phương trình: x³ + x² - x - 1 = 0
Hệ số: a=1, b=1, c=-1, d=-1
Khoảng tìm kiếm: [-5, 5]
```
**Kết quả:**
- ✅ x₁ = -1.000000
- ✅ x₂ = 1.000000

_Kiểm tra: (x+1)²(x-1) = x³ + x² - x - 1_

---

### Ví dụ 4: Nghiệm gần 0
```
Phương trình: x³ - 3x + 1 = 0
Hệ số: a=1, b=0, c=-3, d=1
Khoảng tìm kiếm: [-3, 3]
```
**Kết quả:**
- ✅ x₁ ≈ -1.879385
- ✅ x₂ ≈ 0.347296
- ✅ x₃ ≈ 1.532089

---

## 🔧 Troubleshooting

**Lỗi: "WASM module not found"**
```bash
# Rebuild WASM
wasm-pack build --target web
```

**Lỗi: "CORS policy"**
```bash
# Phải chạy qua HTTP server, không mở file:// trực tiếp
cd www
python3 -m http.server 8080
```

**Phương pháp không hội tụ:**
- Thử điều chỉnh x₀ (giá trị ban đầu)
- Kiểm tra hệ số có đúng không
- Một số phương pháp có thể phân kỳ với phương trình cụ thể

**Bisection không tìm được nghiệm:**
- Mở rộng khoảng [x_min, x_max]
- Đảm bảo có nghiệm trong khoảng

---

## 📚 Tài Liệu Tham Khảo

- [Numerical Analysis (Burden & Faires)](https://faculty.ksu.edu.sa/sites/default/files/numerical_analysis_9th.pdf)
- [Rust + WebAssembly Book](https://rustwasm.github.io/docs/book/)
- [wasm-bindgen Guide](https://rustwasm.github.io/wasm-bindgen/)
- [Chart.js Documentation](https://www.chartjs.org/docs/latest/)

---

## 🤝 Contributing

Feel free to improve:
- Thêm phương pháp khác (Secant, Regula Falsi, ...)
- Giải phương trình bậc cao hơn
- Tối ưu UI/UX
- Thêm export results (CSV, PDF)

---

## 📝 License

MIT License - Free to use and modify

---

## 👨‍💻 Author

HHA - Structural Engineer & Developer

**Contact:**
- Web: [hydrostructai](https://hydrostructai.com)
- Email: ha.nguyen@hydrostructai.com

---

🎉 **Enjoy solving cubic equations with Rust + WASM!** 🦀✨
