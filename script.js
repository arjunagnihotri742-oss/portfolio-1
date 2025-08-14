// Theme Toggle
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

body.classList.add('light'); // Default theme

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('light');
    body.classList.toggle('dark');
    toggleBtn.textContent = body.classList.contains('dark') ? '☀ Light Mode' : '🌙 Dark Mode';
});

// Scroll Animation
const fadeElements = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.classList.add('visible');
        }
    });
});