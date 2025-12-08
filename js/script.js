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

    // Copy phone number and show temporary notification
    const phoneLink = document.getElementById('copy-phone');
    const phoneNotif = document.getElementById('phone-copy-notif');
    if (phoneLink) {
        phoneLink.addEventListener('click', async function (e) {
            e.preventDefault();
            const phone = phoneLink.dataset.phone || phoneLink.textContent.trim();
            try {
                await navigator.clipboard.writeText(phone);
            } catch (err) {
                const ta = document.createElement('textarea');
                ta.value = phone;
                ta.style.position = 'fixed';
                ta.style.left = '-9999px';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }
            if (phoneNotif) {
                phoneNotif.classList.remove('opacity-0');
                phoneNotif.classList.add('opacity-100');
                setTimeout(() => {
                    phoneNotif.classList.remove('opacity-100');
                    phoneNotif.classList.add('opacity-0');
                }, 1800);
            }
        });
    }
});
