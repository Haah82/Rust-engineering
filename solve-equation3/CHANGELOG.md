# Changelog

All notable changes to this project will be documented in this file.

## [1.2.0] - 2026-04-02

### 🎯 Added - Find All Roots Feature
- **Multiple Roots Detection**: Automatically finds all real roots in the interval [X_min, X_max]
- **Comprehensive Root Display**: Shows all roots (up to 3 for cubic equations) with detailed information
- **Visual Root Markers**: Red circular markers on function plot at each root location
- **Root List Card**: Dedicated section displaying all roots with:
  - Precise root values (8 decimal places)
  - Function value f(x) at each root (verification)
  - Convergence status for each root ✅/⚠️
  - Total count of roots found
- **Enhanced Algorithms**: 
  - New `find_all_intervals()` function to detect all sign changes
  - New `find_all_roots()` function with duplicate filtering
  - Automatic root sorting in ascending order

### 🔧 Changed
- **WASM Functions Updated**: 
  - `solve_bisection()`, `solve_newton_raphson()`, `solve_fixed_point()` now accept `x_min` and `x_max` parameters
  - All solver functions return `all_roots` array in result
- **Result Display**:
  - Primary root labeled as "Nghiệm chính"
  - All roots section with styled cards showing complete information
  - Function plot automatically updates with root markers
- **Rust Data Structures**:
  - New `RootInfo` struct for individual root information
  - `SolverResult` now includes `all_roots: Vec<RootInfo>` field

### 📊 Improved
- **Better Accuracy**: Scan interval reduced to 0.01 for finer root detection
- **Duplicate Prevention**: Roots closer than `tolerance * 10.0` are merged
- **Documentation**: Updated README with:
  - New "Tính Năng Nổi Bật" section
  - Expanded examples showing multiple roots
  - Updated usage instructions

### 🎨 UI Enhancements
- Added `--card-hover-bg` CSS variable for all themes
- Styled root display cards with gradient backgrounds
- Left border accent on individual root items
- Improved typography for root values

## [1.1.0] - 2026-04-02

### ✨ Added
- **Theme Switcher**: Light, Dark, and System Default modes
- **Light Theme**: Clean white background as default
- **Two-Column Layout**: Input panel on left, charts on right
- **Theme Persistence**: Automatically saves and remembers theme preference
- **Improved Charts**: Dynamic colors that adapt to theme
- **Better Responsive Design**: Optimized for tablets and mobile devices

### 🎨 Changed
- **Default Theme**: Changed from dark to light theme
- **Layout**: Reorganized from single column to sidebar + main content
- **Header**: Added theme switcher buttons in header
- **Input Section**: Now sticky sidebar on the left
- **Charts**: Now stacked vertically on the right side
- **Colors**: Adaptive color scheme based on selected theme
- **Styling**: More modern shadows, borders, and hover effects

### 🐛 Fixed
- Chart colors now properly update when switching themes
- Improved contrast in both light and dark modes
- Better visibility of text and borders across themes

### 📱 Improved
- Better mobile responsiveness with breakpoints at 1200px, 968px, 640px
- Sidebar collapses to top on mobile devices
- Theme switcher centers on mobile for easier access
- Optimized touch targets for mobile users

## [1.0.0] - 2026-04-02

### Initial Release
- ✅ Bisection Method implementation
- ✅ Newton-Raphson Method implementation
- ✅ Fixed-Point Iteration implementation
- ✅ WebAssembly compilation from Rust
- ✅ Interactive function plot
- ✅ Convergence analysis visualization
- ✅ Method comparison table
- ✅ Full documentation
- ✅ Local HTTP server setup
