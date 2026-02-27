document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculate-btn');
    const weightInput = document.getElementById('weight');
    const heightInput = document.getElementById('height');
    const resultContainer = document.getElementById('size-result-container');
    const sizeOutput = document.getElementById('size-output');
    const errorOutput = document.getElementById('size-error');

    calculateBtn.addEventListener('click', () => {
        const weight = parseFloat(weightInput.value);
        const height = parseFloat(heightInput.value);

        // Reset display
        resultContainer.classList.add('hidden');
        errorOutput.classList.add('hidden');
        sizeOutput.textContent = '';

        // Validation
        if (isNaN(weight) || isNaN(height)) {
            showError('Please enter both weight and height.');
            return;
        }

        if (weight < 30 || weight > 200) {
            showError('Weight must be between 30kg and 200kg.');
            return;
        }

        if (height < 100 || height > 200) {
            showError('Height must be between 100cm and 200cm.');
            return;
        }

        // Logic Implementation
        let recommendedSize = '';

        if (weight < 45) {
            recommendedSize = 'XS (Kids/Adult)';
        } else if (weight >= 46 && weight <= 60) {
            recommendedSize = height > 170 ? 'S (Slim Fit)' : 'S / M';
        } else if (weight >= 61 && weight <= 80) {
            recommendedSize = height > 180 ? 'L (Tall)' : 'L';
        } else if (weight >= 81 && weight <= 100) {
            recommendedSize = height < 170 ? 'XL (Plus)' : 'XL';
        } else if (weight >= 101 && weight <= 130) {
            recommendedSize = '2XL / 3XL';
        } else if (weight >= 131 && weight <= 160) {
            recommendedSize = '4XL / 5XL';
        } else if (weight > 160) {
            recommendedSize = '6XL - 8XL (Special Sizes)';
        } else {
            // Fallback for any edge case (like 45.5 which isn't explicitly in 46-60)
            // Using standard rounding for gaps
            if (weight >= 45 && weight < 46) recommendedSize = height > 170 ? 'S (Slim Fit)' : 'S / M';
            else recommendedSize = 'M';
        }

        // Display Result
        showResult(recommendedSize);
    });

    function showResult(size) {
        sizeOutput.textContent = size;
        resultContainer.classList.remove('hidden');
        resultContainer.classList.remove('animate-result');
        void resultContainer.offsetWidth; // Trigger reflow for animation
        resultContainer.classList.add('animate-result');

        // Scroll to result on mobile
        if (window.innerWidth < 768) {
            resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    function showError(message) {
        errorOutput.textContent = message;
        errorOutput.classList.remove('hidden');
        resultContainer.classList.remove('hidden');
        sizeOutput.textContent = '---';
    }
});
