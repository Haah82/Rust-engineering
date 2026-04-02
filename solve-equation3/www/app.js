// Import WASM module
import init, {
    solve_bisection,
    solve_newton_raphson,
    solve_fixed_point,
    generate_plot_points,
} from '../pkg/solve_equation3.js';

// Global state
let functionChart = null;
let convergenceChart = null;
let allResults = [];

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    updateThemeButtons(savedTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update chart colors after theme change
    if (functionChart || convergenceChart) {
        updateChartColors();
    }
}

function updateThemeButtons(activeTheme) {
    document.querySelectorAll('.theme-btn').forEach(btn => {
        const btnTheme = btn.getAttribute('data-theme');
        if (btnTheme === activeTheme) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function getChartColors() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark' || 
                   (document.documentElement.getAttribute('data-theme') === 'auto' && 
                    window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    return {
        gridColor: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.2)',
        textColor: isDark ? '#94a3b8' : '#64748b',
        lineColor: isDark ? 'rgb(96, 165, 250)' : 'rgb(59, 130, 246)',
        fillColor: isDark ? 'rgba(96, 165, 250, 0.1)' : 'rgba(59, 130, 246, 0.1)',
        zeroLineColor: isDark ? 'rgb(239, 68, 68)' : 'rgb(220, 38, 38)',
    };
}

function updateChartColors() {
    if (functionChart) {
        updateFunctionPlot();
    }
    if (convergenceChart && allResults.length > 0) {
        updateConvergencePlot(allResults);
    }
}

// Initialize WASM
async function initialize() {
    await init();
    console.log('✅ WASM module loaded successfully!');
    initTheme();
    setupEventListeners();
    updateFunctionPlot();
}

// Setup event listeners
function setupEventListeners() {
    // Theme switcher
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-theme');
            setTheme(theme);
            updateThemeButtons(theme);
        });
    });

    // Solver buttons
    document.getElementById('solve-bisection').addEventListener('click', () => solveBisection());
    document.getElementById('solve-newton').addEventListener('click', () => solveNewton());
    document.getElementById('solve-fixed').addEventListener('click', () => solveFixed());
    document.getElementById('solve-all').addEventListener('click', () => solveAll());

    // Update plot when coefficients change
    const inputs = ['coef-a', 'coef-b', 'coef-c', 'coef-d', 'x-min', 'x-max'];
    inputs.forEach(id => {
        document.getElementById(id).addEventListener('input', updateFunctionPlot);
    });
}

// Get input values
function getInputs() {
    return {
        a: parseFloat(document.getElementById('coef-a').value),
        b: parseFloat(document.getElementById('coef-b').value),
        c: parseFloat(document.getElementById('coef-c').value),
        d: parseFloat(document.getElementById('coef-d').value),
        xMin: parseFloat(document.getElementById('x-min').value),
        xMax: parseFloat(document.getElementById('x-max').value),
        x0: parseFloat(document.getElementById('x0').value),
        tolerance: parseFloat(document.getElementById('tolerance').value),
    };
}

// Update function plot
function updateFunctionPlot(roots = null) {
    const { a, b, c, d, xMin, xMax } = getInputs();
    
    const points = generate_plot_points(a, b, c, d, xMin, xMax, 200);
    const xValues = points.map(p => p[0]);
    const yValues = points.map(p => p[1]);

    const ctx = document.getElementById('function-chart').getContext('2d');
    const colors = getChartColors();

    if (functionChart) {
        functionChart.destroy();
    }

    // Base datasets
    const datasets = [{
        label: `f(x) = ${a}x³ + ${b}x² + ${c}x + ${d}`,
        data: yValues,
        borderColor: colors.lineColor,
        backgroundColor: colors.fillColor,
        borderWidth: 2.5,
        pointRadius: 0,
        tension: 0.4,
        fill: true,
    }, {
        label: 'y = 0',
        data: xValues.map(() => 0),
        borderColor: colors.zeroLineColor,
        borderWidth: 2,
        borderDash: [8, 4],
        pointRadius: 0,
    }];
    
    // Add roots markers if provided
    if (roots && roots.length > 0) {
        const rootsData = roots.map(root => ({
            x: root.value,
            y: 0
        }));
        
        datasets.push({
            label: `Nghiệm (${roots.length} điểm)`,
            data: rootsData,
            type: 'scatter',
            backgroundColor: 'rgb(239, 68, 68)',
            borderColor: 'rgb(220, 38, 38)',
            borderWidth: 2,
            pointRadius: 8,
            pointHoverRadius: 10,
            pointStyle: 'circle',
        });
    }

    functionChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: xValues,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 2,
            plugins: {
                legend: {
                    labels: {
                        color: colors.textColor,
                        font: {
                            size: 13,
                            weight: '500'
                        },
                        padding: 15,
                        usePointStyle: true,
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: colors.textColor === '#94a3b8' ? '#1e293b' : '#ffffff',
                    titleColor: colors.textColor === '#94a3b8' ? '#e2e8f0' : '#1e293b',
                    bodyColor: colors.textColor === '#94a3b8' ? '#e2e8f0' : '#1e293b',
                    borderColor: colors.gridColor,
                    borderWidth: 1,
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    title: {
                        display: true,
                        text: 'x',
                        color: colors.textColor,
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    ticks: {
                        color: colors.textColor,
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        color: colors.gridColor,
                        drawBorder: false,
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'f(x)',
                        color: colors.textColor,
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    ticks: {
                        color: colors.textColor,
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        color: colors.gridColor,
                        drawBorder: false,
                    }
                }
            }
        }
    });
}

// Solve using Bisection method
function solveBisection() {
    const { a, b, c, d, xMin, xMax, tolerance } = getInputs();
    
    const btn = document.getElementById('solve-bisection');
    btn.classList.add('loading');
    
    try {
        const result = solve_bisection(a, b, c, d, xMin, xMax, tolerance, 100);
        displaySingleResult(result);
        updateConvergencePlot([result]);
    } catch (error) {
        alert('Error: ' + error.message);
    } finally {
        btn.classList.remove('loading');
    }
}

// Solve using Newton-Raphson method
function solveNewton() {
    const { a, b, c, d, xMin, xMax, x0, tolerance } = getInputs();
    
    const btn = document.getElementById('solve-newton');
    btn.classList.add('loading');
    
    try {
        const result = solve_newton_raphson(a, b, c, d, x0, xMin, xMax, tolerance, 100);
        displaySingleResult(result);
        updateConvergencePlot([result]);
    } catch (error) {
        alert('Error: ' + error.message);
    } finally {
        btn.classList.remove('loading');
    }
}

// Solve using Fixed-Point Iteration method
function solveFixed() {
    const { a, b, c, d, xMin, xMax, x0, tolerance } = getInputs();
    
    const btn = document.getElementById('solve-fixed');
    btn.classList.add('loading');
    
    try {
        const result = solve_fixed_point(a, b, c, d, x0, xMin, xMax, tolerance, 100);
        displaySingleResult(result);
        updateConvergencePlot([result]);
    } catch (error) {
        alert('Error: ' + error.message);
    } finally {
        btn.classList.remove('loading');
    }
}

// Solve using all methods
function solveAll() {
    const { a, b, c, d, xMin, xMax, x0, tolerance } = getInputs();
    
    const btn = document.getElementById('solve-all');
    btn.classList.add('loading');
    
    try {
        const results = [
            solve_bisection(a, b, c, d, xMin, xMax, tolerance, 100),
            solve_newton_raphson(a, b, c, d, x0, xMin, xMax, tolerance, 100),
            solve_fixed_point(a, b, c, d, x0, xMin, xMax, tolerance, 100),
        ];
        
        allResults = results;
        displayAllResults(results);
        updateConvergencePlot(results);
        displayComparisonTable(results);
    } catch (error) {
        alert('Error: ' + error.message);
    } finally {
        btn.classList.remove('loading');
    }
}

// Display single result
function displaySingleResult(result) {
    const container = document.getElementById('results-container');
    const content = document.getElementById('results-content');
    
    const { a, b, c, d, xMin, xMax } = getInputs();
    const actualFx = a * Math.pow(result.root, 3) + b * Math.pow(result.root, 2) + 
                     c * result.root + d;
    
    // Create all roots display
    let allRootsHTML = '';
    if (result.all_roots && result.all_roots.length > 0) {
        allRootsHTML = `
            <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid var(--border-color);">
                <strong>Tất cả nghiệm trong khoảng [${xMin}, ${xMax}]:</strong>
                <div style="margin-top: 10px;">
                    ${result.all_roots.map((root, idx) => {
                        const fx = a * Math.pow(root.value, 3) + b * Math.pow(root.value, 2) + 
                                   c * root.value + d;
                        return `
                            <div style="margin: 8px 0; padding: 8px; background: var(--card-hover-bg); border-radius: 6px;">
                                <strong>x<sub>${idx + 1}</sub> = ${root.value.toFixed(6)}</strong> 
                                (f(x) = ${fx.toExponential(4)})
                                ${root.converged ? '✅' : '⚠️'}
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }
    
    content.innerHTML = `
        <div class="result-item">
            <h3>${result.method_name}</h3>
            <div class="result-detail">
                <div><strong>Nghiệm chính (x):</strong> ${result.root.toFixed(6)}</div>
                <div><strong>f(x):</strong> ${actualFx.toExponential(4)}</div>
                <div><strong>Số vòng lặp:</strong> ${result.iterations}</div>
                <div><strong>Hội tụ:</strong> 
                    <span class="${result.converged ? 'converged-yes' : 'converged-no'}">
                        ${result.converged ? '✅ Có' : '❌ Không'}
                    </span>
                </div>
                ${allRootsHTML}
            </div>
        </div>
    `;
    
    container.style.display = 'block';
    document.getElementById('comparison-container').style.display = 'none';
    
    // Update function plot with all roots
    if (result.all_roots && result.all_roots.length > 0) {
        updateFunctionPlot(result.all_roots);
    }
}

// Display all results
function displayAllResults(results) {
    const container = document.getElementById('results-container');
    const content = document.getElementById('results-content');
    
    const { a, b, c, d, xMin, xMax } = getInputs();
    
    const methodResults = results.map(result => {
        const actualFx = a * Math.pow(result.root, 3) + b * Math.pow(result.root, 2) + 
                         c * result.root + d;
        
        return `
            <div class="result-item">
                <h3>${result.method_name}</h3>
                <div class="result-detail">
                    <div><strong>Nghiệm chính (x):</strong> ${result.root.toFixed(6)}</div>
                    <div><strong>f(x):</strong> ${actualFx.toExponential(4)}</div>
                    <div><strong>Số vòng lặp:</strong> ${result.iterations}</div>
                    <div><strong>Hội tụ:</strong> 
                        <span class="${result.converged ? 'converged-yes' : 'converged-no'}">
                            ${result.converged ? '✅ Có' : '❌ Không'}
                        </span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // Display all unique roots found in the interval
    let allRootsHTML = '';
    if (results.length > 0 && results[0].all_roots && results[0].all_roots.length > 0) {
        allRootsHTML = `
            <div class="result-item" style="background: linear-gradient(135deg, var(--card-bg), var(--card-hover-bg)); border: 2px solid var(--primary-color);">
                <h3>📊 Tất cả nghiệm trong khoảng [${xMin}, ${xMax}]</h3>
                <div class="result-detail">
                    <div style="margin-bottom: 10px;">
                        <strong>Tổng số nghiệm tìm được:</strong> ${results[0].all_roots.length}
                    </div>
                    ${results[0].all_roots.map((root, idx) => {
                        const fx = a * Math.pow(root.value, 3) + b * Math.pow(root.value, 2) + 
                                   c * root.value + d;
                        return `
                            <div style="margin: 10px 0; padding: 12px; background: var(--bg-color); border-radius: 8px; border-left: 4px solid var(--primary-color);">
                                <div style="display: flex; justify-content: space-between; align-items: center;">
                                    <div>
                                        <strong style="font-size: 1.1em;">x<sub>${idx + 1}</sub> = ${root.value.toFixed(8)}</strong>
                                    </div>
                                    <div>${root.converged ? '✅' : '⚠️'}</div>
                                </div>
                                <div style="margin-top: 5px; color: var(--text-secondary);">
                                    f(x) = ${fx.toExponential(6)}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }
    
    content.innerHTML = methodResults + allRootsHTML;
    container.style.display = 'block';
    
    // Update function plot with all roots
    if (results.length > 0 && results[0].all_roots && results[0].all_roots.length > 0) {
        updateFunctionPlot(results[0].all_roots);
    }
}

// Update convergence plot
function updateConvergencePlot(results) {
    const container = document.getElementById('convergence-container');
    const ctx = document.getElementById('convergence-chart').getContext('2d');
    
    if (convergenceChart) {
        convergenceChart.destroy();
    }
    
    const colors = getChartColors();
    const methodColors = [
        'rgb(59, 130, 246)',   // Blue - Bisection
        'rgb(16, 185, 129)',   // Green - Newton
        'rgb(245, 158, 11)',   // Orange - Fixed-Point
    ];
    
    const datasets = results.map((result, index) => ({
        label: result.method_name + ' - Error',
        data: result.steps.map(step => ({ x: step.iteration, y: Math.log10(step.error + 1e-15) })),
        borderColor: methodColors[index],
        backgroundColor: methodColors[index],
        borderWidth: 2.5,
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.3,
    }));
    
    convergenceChart = new Chart(ctx, {
        type: 'line',
        data: { datasets },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 2,
            plugins: {
                legend: {
                    labels: {
                        color: colors.textColor,
                        font: { 
                            size: 13,
                            weight: '500'
                        },
                        padding: 15,
                        usePointStyle: true,
                    }
                },
                tooltip: {
                    backgroundColor: colors.textColor === '#94a3b8' ? '#1e293b' : '#ffffff',
                    titleColor: colors.textColor === '#94a3b8' ? '#e2e8f0' : '#1e293b',
                    bodyColor: colors.textColor === '#94a3b8' ? '#e2e8f0' : '#1e293b',
                    borderColor: colors.gridColor,
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: 10^${context.parsed.y.toFixed(2)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    title: {
                        display: true,
                        text: 'Iteration',
                        color: colors.textColor,
                        font: { 
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    ticks: { 
                        color: colors.textColor,
                        font: {
                            size: 11
                        }
                    },
                    grid: { 
                        color: colors.gridColor,
                        drawBorder: false,
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'log₁₀(Error)',
                        color: colors.textColor,
                        font: { 
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    ticks: { 
                        color: colors.textColor,
                        font: {
                            size: 11
                        }
                    },
                    grid: { 
                        color: colors.gridColor,
                        drawBorder: false,
                    }
                }
            }
        }
    });
    
    container.style.display = 'block';
}

// Display comparison table
function displayComparisonTable(results) {
    const container = document.getElementById('comparison-container');
    const tbody = document.getElementById('comparison-tbody');
    
    const { a, b, c, d } = getInputs();
    
    tbody.innerHTML = results.map(result => {
        const actualFx = a * Math.pow(result.root, 3) + b * Math.pow(result.root, 2) + 
                         c * result.root + d;
        
        return `
            <tr>
                <td><strong>${result.method_name}</strong></td>
                <td>${result.root.toFixed(8)}</td>
                <td>${actualFx.toExponential(4)}</td>
                <td>${result.iterations}</td>
                <td class="${result.converged ? 'converged-yes' : 'converged-no'}">
                    ${result.converged ? '✅ Có' : '❌ Không'}
                </td>
            </tr>
        `;
    }).join('');
    
    container.style.display = 'block';
}

// Start the application
initialize().catch(err => {
    console.error('Failed to initialize:', err);
    alert('Failed to load WASM module. Please check the console for details.');
});
