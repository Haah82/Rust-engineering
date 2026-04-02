# 🎉 Update v1.2.0 - Find All Roots Feature

## 📅 Ngày: 2 Tháng 4, 2026

---

## 🆕 Tính Năng Mới

### 🔍 TÌM TẤT CẢ NGHIỆM TRONG KHOẢNG

Ứng dụng giờ đây có khả năng **tự động tìm tất cả các nghiệm thực** của phương trình bậc 3 trong khoảng [X_min, X_max] mà bạn chỉ định!

#### ✨ Điểm nổi bật:

1. **Automatic Root Detection**
   - Quét toàn bộ khoảng với bước nhỏ (0.01)
   - Phát hiện tất cả khoảng đổi dấu
   - Tìm nghiệm trong mỗi khoảng bằng Bisection Method

2. **Multiple Roots Display**
   - Hiển thị tối đa 3 nghiệm cho phương trình bậc 3
   - Mỗi nghiệm có thông tin chi tiết:
     - Giá trị x chính xác (8 chữ số thập phân)
     - Giá trị f(x) để kiểm tra
     - Trạng thái hội tụ ✅/⚠️
   - Tổng số nghiệm tìm được

3. **Visual Markers**
   - **Điểm đỏ tròn** đánh dấu vị trí nghiệm trên đồ thị
   - Dễ dàng nhận biết giao điểm với trục x
   - Hover để xem thông tin chi tiết

4. **Duplicate Prevention**
   - Tự động loại bỏ nghiệm trùng lặp
   - Nghiệm cách nhau < tolerance×10 được merge
   - Sắp xếp nghiệm theo thứ tự tăng dần

---

## 📊 Thay Đổi Kỹ Thuật

### Rust Core (lib.rs)
```rust
// Cấu trúc mới
pub struct RootInfo {
    pub value: f64,
    pub iterations: usize,
    pub converged: bool,
}

// Hàm mới
fn find_all_intervals(&self, start, end, step) -> Vec<(f64, f64)>
fn find_all_roots(...) -> Vec<RootInfo>
```

### WASM Bindings
- Thêm tham số `x_min`, `x_max` cho tất cả hàm solve
- Trả về field `all_roots` trong `SolverResult`

### JavaScript (app.js)
- `updateFunctionPlot(roots)` - Vẽ marker cho nghiệm
- `displaySingleResult()` - Hiển thị all roots section
- `displayAllResults()` - Card đặc biệt cho tất cả nghiệm

### CSS (style.css)
- Thêm `--card-hover-bg` cho tất cả themes
- Styling cho root display cards

---

## 🎯 Ví Dụ Thực Tế

### Test Case 1: Ba nghiệm phân biệt
```
Phương trình: x³ - 6x² + 11x - 6 = 0
Input:
  a = 1
  b = -6
  c = 11
  d = -6
  X_min = -2
  X_max = 5

Kết quả:
  ✅ x₁ = 1.00000000
  ✅ x₂ = 2.00000000
  ✅ x₃ = 3.00000000
```

### Test Case 2: Một nghiệm thực
```
Phương trình: x³ - 2x - 5 = 0
Input:
  a = 1
  b = 0
  c = -2
  d = -5
  X_min = -5
  X_max = 5

Kết quả:
  ✅ x ≈ 2.09455148
  (2 nghiệm phức không hiển thị)
```

### Test Case 3: Ba nghiệm khác nhau
```
Phương trình: x³ - 3x + 1 = 0
Input:
  a = 1
  b = 0
  c = -3
  d = 1
  X_min = -3
  X_max = 3

Kết quả:
  ✅ x₁ ≈ -1.87938524
  ✅ x₂ ≈ 0.34729636
  ✅ x₃ ≈ 1.53208888
```

---

## 🚀 Cách Sử Dụng

1. **Nhập phương trình** như bình thường
2. **Chọn khoảng tìm kiếm**: X_min và X_max
3. **Chọn phương pháp** hoặc "Giải Tất Cả"
4. **Xem kết quả**:
   - Biểu đồ có **điểm đỏ** đánh dấu nghiệm
   - Section "Tất cả nghiệm" hiển thị danh sách đầy đủ
   - Bảng so sánh (nếu chọn "Giải Tất Cả")

---

## 📝 Notes

- Server đang chạy: **http://localhost:8080**
- Refresh trình duyệt (Ctrl+F5) để reload WASM mới
- Phương trình bậc 3 có **tối đa 3 nghiệm thực**
- Nghiệm phức không được hiển thị (chỉ nghiệm thực)

---

## 🔗 Files Changed

- ✅ `/src/lib.rs` - Core algorithms
- ✅ `/www/app.js` - UI logic
- ✅ `/www/style.css` - Theming
- ✅ `/README.md` - Documentation
- ✅ `/CHANGELOG.md` - Version history
- ✅ `/pkg/*` - WASM compiled output

---

**Happy Solving! 🎉**
