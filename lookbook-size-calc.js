/**
 * Lookbook Size Calculator - Professional Fit Engine
 * Handles complex logic, smooth transitions, and ergonomic interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
    const widget = document.getElementById('lb-main-widget');
    const backdrop = document.getElementById('lb-backdrop');
    const closeBtn = document.getElementById('lb-widget-close');
    const calcBtn = document.getElementById('lb-run-calc');
    const wInput = document.getElementById('lb-w-input');
    const hInput = document.getElementById('lb-h-input');
    const resultArea = document.getElementById('lb-final-result');
    const sizeValue = document.getElementById('lb-size-val');
    const loader = document.getElementById('lb-loader');

    if (!widget || !backdrop) return;

    // --- State Management (Expansion) ---
    const toggleWidget = (expand) => {
        if (expand) {
            widget.classList.add('expanded');
            backdrop.classList.add('active');

            // Automatic Focus for better UX
            setTimeout(() => {
                wInput.focus();
            }, 300);
        } else {
            widget.classList.remove('expanded');
            backdrop.classList.remove('active');

            // Reset state
            resultArea.classList.remove('active');
            sizeValue.classList.remove('pulse');
        }
    };

    widget.addEventListener('click', (e) => {
        if (!widget.classList.contains('expanded')) {
            toggleWidget(true);
        }
    });

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWidget(false);
    });

    // Close on clicking the blurred backdrop (Click-outside requirement)
    backdrop.addEventListener('click', () => {
        toggleWidget(false);
    });

    // --- Core Calculation Logic ---
    const calculateFit = () => {
        const w = parseFloat(wInput.value);
        const h = parseFloat(hInput.value);

        // Validation & Error Feedback
        if (isNaN(w) || isNaN(h)) return;

        if (w < 30 || w > 200 || h < 100 || h > 200) {
            wInput.style.borderColor = 'rgba(255, 100, 100, 0.4)';
            setTimeout(() => wInput.style.borderColor = '', 1500);
            return;
        }

        // Elegant Loading Simulation
        resultArea.classList.remove('active');
        loader.style.display = 'block';
        calcBtn.innerText = 'Calculating...';
        calcBtn.style.opacity = '0.7';

        setTimeout(() => {
            let s = '';

            // User Specific Conditions
            if (w <= 45) {
                s = 'XS Kids/Adult';
            } else if (w <= 60) {
                s = h > 170 ? 'S-Slim' : 'S/M';
            } else if (w <= 80) {
                s = h > 180 ? 'L-Tall' : 'L';
            } else if (w <= 100) {
                s = h < 170 ? 'XL-Plus' : 'XL';
            } else if (w <= 130) {
                s = '2XL/3XL';
            } else {
                s = '4XL to 8XL';
            }

            // Results Reveal
            loader.style.display = 'none';
            sizeValue.textContent = s;
            resultArea.classList.add('active');
            sizeValue.classList.add('pulse');

            calcBtn.innerText = 'Analyze Fit';
            calcBtn.style.opacity = '1';

        }, 800); // 800ms loading for premium 'weight' to the result
    };

    calcBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        calculateFit();
    });

    // Key Listeners
    [wInput, hInput].forEach(el => {
        el.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') calculateFit();
        });
        // Stop bubbling so clicks inside form don't close widget
        el.addEventListener('click', (e) => e.stopPropagation());
    });
});
