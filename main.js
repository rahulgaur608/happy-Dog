document.addEventListener('DOMContentLoaded', () => {
    // Comparison Slider Logic
    const slider = document.getElementById('comparisonSlider');
    const overlay = document.getElementById('realImageOverlay');
    const handle = document.getElementById('sliderHandle');

    if (slider && overlay && handle) {
        let isDragging = false;

        // Initial State
        overlay.style.width = '50%';
        handle.style.left = '50%';

        const onMove = (clientX) => {
            const sliderRect = slider.getBoundingClientRect();
            let x = clientX - sliderRect.left;

            // Boundaries
            if (x < 0) x = 0;
            if (x > sliderRect.width) x = sliderRect.width;

            const percentage = (x / sliderRect.width) * 100;

            overlay.style.width = `${percentage}%`;
            handle.style.left = `${percentage}%`;
        };

        // Mouse Events
        handle.addEventListener('mousedown', (e) => {
            isDragging = true;
            e.preventDefault(); // Prevent selection
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            onMove(e.clientX);
        });

        // Touch Events (Mobile)
        handle.addEventListener('touchstart', () => {
            isDragging = true;
        });

        document.addEventListener('touchend', () => {
            isDragging = false;
        });

        document.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            onMove(e.touches[0].clientX);
        });

        // Allow clicking anywhere on slider to jump
        slider.addEventListener('click', (e) => {
            onMove(e.clientX);
        });
    }
});
