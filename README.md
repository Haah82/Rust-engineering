# 🦀 Rust Engineering

Ứng dụng ngôn ngữ lập trình **Rust** cho các bài toán kỹ thuật xây dựng và công trình.

> **Tài liệu tham khảo:** [The Rust Programming Language Book](https://doc.rust-lang.org/book/title-page.html)

---

## 📖 Giới Thiệu

Repository này tập hợp các ví dụ và ứng dụng thực tế sử dụng **Rust** để giải quyết các vấn đề trong lĩnh vực kỹ thuật xây dựng (Civil/Structural Engineering), bao gồm:

- 🧮 **Tính toán số** (Numerical methods)
- 🔢 **Giải phương trình** phi tuyến
- 📊 **Visualization** trực quan kết quả
- 🌐 **WebAssembly** - Chạy Rust trên trình duyệt web
- 🎯 **Performance** - Tốc độ tính toán cao

### Tại sao chọn Rust cho Engineering?

- ⚡ **Performance**: Ngang bằng C/C++, không có Garbage Collector
- 🛡️ **Safety**: Memory safety, không có null pointer, data race
- 🔧 **Modern tooling**: Cargo, rustfmt, clippy
- 🌐 **WebAssembly**: Compile sang WASM để chạy trên web
- 📦 **Ecosystem**: Crates.io với hàng nghìn thư viện

---

## 📂 Cấu Trúc Repository

```
Rust-engineering/
├── guessing-game/          # Ví dụ cơ bản từ Rust Book
├── solve-equation3/        # Giải phương trình bậc 3 với WebAssembly
├── .gitignore
└── README.md
```

---

## 🎯 Các Dự Án

### 1. 🎲 Guessing Game

**Thư mục:** [`guessing-game/`](guessing-game/)

Trò chơi đoán số đơn giản - Ví dụ từ [Chapter 2 của Rust Book](https://doc.rust-lang.org/book/ch02-00-guessing-game-tutorial.html).

**Mục đích:**
- Học cú pháp cơ bản của Rust
- Hiểu về ownership, borrowing
- Input/Output handling
- Error handling với `Result<T, E>`
- Pattern matching

**Tech Stack:**
- `std::io` - Input/output
- `rand` crate - Random number generation
- `std::cmp::Ordering` - So sánh

**Cách chạy:**
```bash
cd guessing-game
cargo run
```

**Screenshot:**
```
Guess the number!
Please input your guess.
50
You guessed: 50
Too small!
Please input your guess.
75
You guessed: 75
Too big!
Please input your guess.
62
You guessed: 62
You win!
```

---

### 2. 🔢 Cubic Equation Solver (Giải Phương Trình Bậc 3)

**Thư mục:** [`solve-equation3/`](solve-equation3/)

Ứng dụng web giải phương trình bậc 3 sử dụng 3 phương pháp số học:
- **Bisection Method** (Phương pháp chia đôi)
- **Newton-Raphson Method**
- **Fixed-Point Iteration** (Phương pháp lặp điểm cố định)

**Mục đích:**
- Áp dụng **numerical methods** trong kỹ thuật xây dựng
- Compile Rust sang **WebAssembly** để chạy trên web
- Visualization với **Chart.js**
- Tìm **tất cả nghiệm thực** trong một khoảng cho trước

**Tech Stack:**
- 🦀 Rust - Core algorithms
- 🌐 WebAssembly (wasm-pack) - Browser execution
- 📊 Chart.js - Interactive charts
- 🎨 HTML/CSS/JavaScript - Modern UI with theme switcher

**Phương trình:**
```
f(x) = ax³ + bx² + cx + d = 0
```

**Features:**
- ✨ Tìm **TẤT CẢ NGHIỆM** trong khoảng [X_min, X_max]
- 📊 Biểu đồ hàm số với marker nghiệm
- 📈 Biểu đồ hội tụ
- 🎨 Light/Dark/Auto themes
- 📱 Responsive design

**Ví dụ:**
```
x³ - 6x² + 11x - 6 = 0
→ Nghiệm: x₁ = 1, x₂ = 2, x₃ = 3
```

**Cách chạy:**
```bash
cd solve-equation3

# Build WASM
wasm-pack build --target web

# Start server
cd www
python3 -m http.server 8080

# Mở browser: http://localhost:8080
```

**Documentation:** [README đầy đủ](solve-equation3/README.md)

---

## 🚀 Getting Started

### Prerequisites

1. **Cài đặt Rust:**
   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
   source $HOME/.cargo/env
   ```

2. **Cài đặt wasm-pack (cho WebAssembly):**
   ```bash
   cargo install wasm-pack
   ```

3. **Kiểm tra cài đặt:**
   ```bash
   rustc --version
   cargo --version
   wasm-pack --version
   ```

### Clone Repository

```bash
git clone https://github.com/Haah82/Rust-engineering.git
cd Rust-engineering
```

---

## 📚 Học Rust

### Tài liệu chính thức:
- 📖 [The Rust Programming Language Book](https://doc.rust-lang.org/book/title-page.html)
- 🎓 [Rust By Example](https://doc.rust-lang.org/rust-by-example/)
- 📘 [The Cargo Book](https://doc.rust-lang.org/cargo/)
- 🌐 [WebAssembly với Rust](https://rustwasm.github.io/docs/book/)

### Chapters cần thiết cho Engineering:
1. **Chapter 2**: [Guessing Game Tutorial](https://doc.rust-lang.org/book/ch02-00-guessing-game-tutorial.html)
2. **Chapter 3**: Common Programming Concepts
3. **Chapter 4**: Ownership (Quan trọng!)
4. **Chapter 10**: Generics, Traits, Lifetimes
5. **Chapter 11**: Testing
6. **WebAssembly Book**: [Rust and WebAssembly](https://rustwasm.github.io/docs/book/)

---

## 🔧 Development Tools

### Cargo Commands:
```bash
cargo new project-name      # Tạo project mới
cargo build                 # Build debug
cargo build --release       # Build optimized
cargo run                   # Build + Run
cargo test                  # Chạy tests
cargo check                 # Kiểm tra compile (nhanh)
cargo fmt                   # Format code
cargo clippy                # Linter
```

### WASM Commands:
```bash
wasm-pack build --target web    # Build WASM cho web
wasm-pack build --target nodejs # Build WASM cho Node.js
wasm-pack test                  # Test WASM
```

---

## 🎯 Roadmap

### Đang phát triển:
- [ ] Thêm numerical integration methods
- [ ] Giải hệ phương trình tuyến tính (Linear system solver)
- [ ] Matrix operations optimized
- [ ] Structural analysis libraries

### Kế hoạch tương lai:
- [ ] Frame analysis (Phân tích khung)
- [ ] Finite Element Method (FEM) cơ bản
- [ ] Optimization algorithms (Genetic Algorithm, PSO)
- [ ] Steel/Concrete design code checks
- [ ] Interactive 3D visualization

---

## 🤝 Contributing

Đóng góp ý tưởng, báo lỗi, hoặc pull requests luôn được chào đón!

1. Fork repository
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

---

## 📝 License

Dự án này được phân phối dưới MIT License - xem file [LICENSE](LICENSE) để biết thêm chi tiết.

---

## 👤 Author

**Haah82**
- GitHub: [@Haah82](https://github.com/Haah82)
- Repository: [Rust-engineering](https://github.com/Haah82/Rust-engineering)

---

## 🙏 Acknowledgments

- [The Rust Programming Language Book](https://doc.rust-lang.org/book/)
- [Rust and WebAssembly Working Group](https://rustwasm.github.io/)
- [wasm-bindgen](https://github.com/rustwasm/wasm-bindgen)
- [Chart.js](https://www.chartjs.org/)

---

**Happy Coding with Rust! 🦀**
