use wasm_bindgen::prelude::*;
use serde::{Deserialize, Serialize};

// Cấu trúc kết quả iteration để vẽ biểu đồ
#[derive(Serialize, Deserialize)]
pub struct IterationStep {
    pub iteration: usize,
    pub x: f64,
    pub fx: f64,
    pub error: f64,
}

// Cấu trúc thông tin một nghiệm
#[derive(Serialize, Deserialize, Clone)]
pub struct RootInfo {
    pub value: f64,
    pub iterations: usize,
    pub converged: bool,
}

// Cấu trúc kết quả giải phương trình
#[derive(Serialize, Deserialize)]
pub struct SolverResult {
    pub root: f64,
    pub iterations: usize,
    pub converged: bool,
    pub steps: Vec<IterationStep>,
    pub method_name: String,
    pub all_roots: Vec<RootInfo>,  // Tất cả nghiệm tìm được
}

// Phương trình bậc 3: f(x) = a*x^3 + b*x^2 + c*x + d
struct CubicEquation {
    a: f64,
    b: f64,
    c: f64,
    d: f64,
}

impl CubicEquation {
    fn new(a: f64, b: f64, c: f64, d: f64) -> Self {
        CubicEquation { a, b, c, d }
    }

    // Tính giá trị f(x)
    fn f(&self, x: f64) -> f64 {
        self.a * x.powi(3) + self.b * x.powi(2) + self.c * x + self.d
    }

    // Tính đạo hàm f'(x) = 3*a*x^2 + 2*b*x + c
    fn df(&self, x: f64) -> f64 {
        3.0 * self.a * x.powi(2) + 2.0 * self.b * x + self.c
    }

    // Tìm khoảng chứa nghiệm bằng cách quét
    fn find_interval(&self, start: f64, end: f64, step: f64) -> Option<(f64, f64)> {
        let mut x = start;
        while x < end {
            let next_x = x + step;
            if self.f(x) * self.f(next_x) < 0.0 {
                return Some((x, next_x));
            }
            x = next_x;
        }
        None
    }

    // Tìm TẤT CẢ các khoảng chứa nghiệm
    fn find_all_intervals(&self, start: f64, end: f64, step: f64) -> Vec<(f64, f64)> {
        let mut intervals = Vec::new();
        let mut x = start;
        
        while x < end {
            let next_x = (x + step).min(end);
            if self.f(x) * self.f(next_x) < 0.0 {
                intervals.push((x, next_x));
            }
            x = next_x;
        }
        
        intervals
    }
}

// 1. PHƯƠNG PHÁP CHIA ĐÔI (BISECTION METHOD)
fn bisection_method(
    eq: &CubicEquation,
    mut a: f64,
    mut b: f64,
    tolerance: f64,
    max_iter: usize,
) -> SolverResult {
    let mut steps = Vec::new();
    let mut iteration = 0;
    let mut root = 0.0;
    let mut converged = false;

    // Kiểm tra điều kiện ban đầu
    if eq.f(a) * eq.f(b) >= 0.0 {
        return SolverResult {
            root: 0.0,
            iterations: 0,
            converged: false,
            steps,
            method_name: "Bisection".to_string(),
            all_roots: Vec::new(),
        };
    }

    while iteration < max_iter {
        let c = (a + b) / 2.0;
        let fc = eq.f(c);
        let error = (b - a).abs() / 2.0;

        steps.push(IterationStep {
            iteration,
            x: c,
            fx: fc,
            error,
        });

        if fc.abs() < tolerance || error < tolerance {
            root = c;
            converged = true;
            break;
        }

        if eq.f(a) * fc < 0.0 {
            b = c;
        } else {
            a = c;
        }

        iteration += 1;
    }

    SolverResult {
        root,
        iterations: iteration,
        converged,
        steps,
        method_name: "Bisection".to_string(),
        all_roots: Vec::new(),
    }
}

// 2. PHƯƠNG PHÁP NEWTON-RAPHSON
fn newton_raphson_method(
    eq: &CubicEquation,
    mut x0: f64,
    tolerance: f64,
    max_iter: usize,
) -> SolverResult {
    let mut steps = Vec::new();
    let mut iteration = 0;
    let mut converged = false;

    let mut x = x0;

    while iteration < max_iter {
        let fx = eq.f(x);
        let dfx = eq.df(x);

        // Kiểm tra đạo hàm = 0 (chia cho 0)
        if dfx.abs() < 1e-10 {
            break;
        }

        let x_new = x - fx / dfx;
        let error = (x_new - x).abs();

        steps.push(IterationStep {
            iteration,
            x,
            fx,
            error,
        });

        if error < tolerance || fx.abs() < tolerance {
            converged = true;
            x = x_new;
            break;
        }

        x = x_new;
        iteration += 1;
    }

    SolverResult {
        root: x,
        iterations: iteration,
        converged,
        steps,
        method_name: "Newton-Raphson".to_string(),
        all_roots: Vec::new(),
    }
}

// 3. PHƯƠNG PHÁP LẶP ĐIỂM CỐ ĐỊNH (FIXED-POINT ITERATION)
// Biến đổi: x^3 + b/a*x^2 + c/a*x + d/a = 0
//        => x = g(x) = -b/a*x^2 - c/a*x - d/a (chia cho x^3 term)
// Hoặc:  => x = g(x) = -(a*x^3 + b*x^2 + d) / c (nếu c != 0)
fn fixed_point_iteration(
    eq: &CubicEquation,
    mut x0: f64,
    tolerance: f64,
    max_iter: usize,
) -> SolverResult {
    let mut steps = Vec::new();
    let mut iteration = 0;
    let mut converged = false;
    let mut x = x0;

    // Hàm g(x) - có nhiều cách chọn, ở đây dùng:
    // x = -(a*x^3 + b*x^2 + d) / c (nếu c != 0)
    let g = |x: f64| -> f64 {
        if eq.c.abs() > 1e-10 {
            -(eq.a * x.powi(3) + eq.b * x.powi(2) + eq.d) / eq.c
        } else {
            // Fallback: x = cubic_root(-b*x^2 - c*x - d) / a
            let val = -eq.b * x.powi(2) - eq.c * x - eq.d;
            (val / eq.a).cbrt()
        }
    };

    while iteration < max_iter {
        let x_new = g(x);
        let fx = eq.f(x);
        let error = (x_new - x).abs();

        steps.push(IterationStep {
            iteration,
            x,
            fx,
            error,
        });

        if error < tolerance || fx.abs() < tolerance {
            converged = true;
            x = x_new;
            break;
        }

        // Kiểm tra phân kỳ
        if x_new.is_nan() || x_new.is_infinite() {
            break;
        }

        x = x_new;
        iteration += 1;
    }

    SolverResult {
        root: x,
        iterations: iteration,
        converged,
        steps,
        method_name: "Fixed-Point Iteration".to_string(),
        all_roots: Vec::new(),
    }
}

// Hàm tìm TẤT CẢ nghiệm trong khoảng [x_min, x_max]
fn find_all_roots(
    eq: &CubicEquation,
    x_min: f64,
    x_max: f64,
    tolerance: f64,
    max_iter: usize,
) -> Vec<RootInfo> {
    let mut roots = Vec::new();
    
    // Tìm tất cả khoảng chứa nghiệm với bước scan nhỏ
    let intervals = eq.find_all_intervals(x_min, x_max, 0.01);
    
    for (a, b) in intervals {
        let result = bisection_method(eq, a, b, tolerance, max_iter);
        if result.converged {
            // Kiểm tra xem nghiệm này đã có chưa (tránh trùng)
            let is_duplicate = roots.iter().any(|r: &RootInfo| {
                (r.value - result.root).abs() < tolerance * 10.0
            });
            
            if !is_duplicate {
                roots.push(RootInfo {
                    value: result.root,
                    iterations: result.iterations,
                    converged: result.converged,
                });
            }
        }
    }
    
    // Sắp xếp nghiệm theo thứ tự tăng dần
    roots.sort_by(|a, b| a.value.partial_cmp(&b.value).unwrap());
    
    roots
}

// === WASM BINDINGS ===

#[wasm_bindgen]
pub fn init_panic_hook() {
    #[cfg(feature = "console_error_panic_hook")]
    console_error_panic_hook::set_once();
}

#[wasm_bindgen]
pub fn solve_bisection(
    a: f64,
    b: f64,
    c: f64,
    d: f64,
    x_min: f64,
    x_max: f64,
    tolerance: f64,
    max_iter: usize,
) -> JsValue {
    let eq = CubicEquation::new(a, b, c, d);
    
    // Tìm TẤT CẢ nghiệm trong khoảng
    let all_roots = find_all_roots(&eq, x_min, x_max, tolerance, max_iter);
    
    // Tìm khoảng chứa nghiệm đầu tiên để hiển thị chi tiết
    let interval = eq.find_interval(x_min, x_max, 0.1);
    
    let mut result = match interval {
        Some((left, right)) => bisection_method(&eq, left, right, tolerance, max_iter),
        None => SolverResult {
            root: 0.0,
            iterations: 0,
            converged: false,
            steps: Vec::new(),
            method_name: "Bisection".to_string(),
            all_roots: Vec::new(),
        },
    };
    
    result.all_roots = all_roots;

    serde_wasm_bindgen::to_value(&result).unwrap()
}

#[wasm_bindgen]
pub fn solve_newton_raphson(
    a: f64,
    b: f64,
    c: f64,
    d: f64,
    x0: f64,
    x_min: f64,
    x_max: f64,
    tolerance: f64,
    max_iter: usize,
) -> JsValue {
    let eq = CubicEquation::new(a, b, c, d);
    let mut result = newton_raphson_method(&eq, x0, tolerance, max_iter);
    
    // Tìm tất cả nghiệm
    result.all_roots = find_all_roots(&eq, x_min, x_max, tolerance, max_iter);
    
    serde_wasm_bindgen::to_value(&result).unwrap()
}

#[wasm_bindgen]
pub fn solve_fixed_point(
    a: f64,
    b: f64,
    c: f64,
    d: f64,
    x0: f64,
    x_min: f64,
    x_max: f64,
    tolerance: f64,
    max_iter: usize,
) -> JsValue {
    let eq = CubicEquation::new(a, b, c, d);
    let mut result = fixed_point_iteration(&eq, x0, tolerance, max_iter);
    
    // Tìm tất cả nghiệm
    result.all_roots = find_all_roots(&eq, x_min, x_max, tolerance, max_iter);
    
    serde_wasm_bindgen::to_value(&result).unwrap()
}

// Hàm tính giá trị f(x) cho vẽ đồ thị
#[wasm_bindgen]
pub fn evaluate_function(a: f64, b: f64, c: f64, d: f64, x: f64) -> f64 {
    let eq = CubicEquation::new(a, b, c, d);
    eq.f(x)
}

// Tính nhiều điểm để vẽ đồ thị
#[wasm_bindgen]
pub fn generate_plot_points(
    a: f64,
    b: f64,
    c: f64,
    d: f64,
    x_min: f64,
    x_max: f64,
    num_points: usize,
) -> JsValue {
    let eq = CubicEquation::new(a, b, c, d);
    let step = (x_max - x_min) / (num_points as f64);
    
    let mut points = Vec::new();
    let mut x = x_min;
    
    for _ in 0..num_points {
        points.push((x, eq.f(x)));
        x += step;
    }
    
    serde_wasm_bindgen::to_value(&points).unwrap()
}
