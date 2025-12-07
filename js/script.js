// Toggle mobile menu visibility
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    if (!menu) return;
    menu.classList.toggle('hidden');
}

// Close menu when Escape is pressed
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        const menu = document.getElementById('mobileMenu');
        if (menu && !menu.classList.contains('hidden')) menu.classList.add('hidden');
    }
});

// Attach click listener to toggle button via ID instead of inline onclick
document.addEventListener('DOMContentLoaded', function () {
    const toggleBtn = document.getElementById('mobileToggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function (e) {
            e.preventDefault();
            toggleMenu();
        });
    }

    // Close menu when clicking any link inside mobileMenu
    const menu = document.getElementById('mobileMenu');
    if (menu) {
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function () {
                // Zaroluje menu (skryje)
                menu.classList.add('hidden');
            });
        });
    }
});
