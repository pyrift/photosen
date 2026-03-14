// WebP Fallback - HTML uses .webp by default, fall back to .jpg if not supported
(function() {
    var supportsWebP = document.documentElement.classList.contains('webp');

    if (!supportsWebP) {
        // Browser doesn't support WebP - downgrade to JPG
        document.querySelectorAll('img[src$=".webp"]').forEach(function(img) {
            img.src = img.src.replace(/\.webp$/i, '.jpg');
        });
        document.querySelectorAll('[style*="background"]').forEach(function(el) {
            var style = el.getAttribute('style');
            if (style && style.includes('.webp')) {
                el.setAttribute('style', style.replace(/\.webp/gi, '.jpg'));
            }
        });
        document.querySelectorAll('a[href$=".webp"]').forEach(function(a) {
            a.href = a.href.replace(/\.webp$/i, '.jpg');
        });
    }
})();

// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    easing: 'slide',
    once: true
});

// Mobile menu - vanilla JS
(function() {
    'use strict';

    function initMobileMenu() {
        // Clone navigation to mobile menu
        var mobileMenuBody = document.querySelector('.site-mobile-menu-body');
        if (!mobileMenuBody) return;

        document.querySelectorAll('.js-clone-nav').forEach(function(nav) {
            var clone = nav.cloneNode(true);
            clone.className = 'site-nav-wrap';
            mobileMenuBody.appendChild(clone);
        });

        // Setup collapsible submenus after a brief delay
        setTimeout(function() {
            var counter = 0;
            document.querySelectorAll('.site-mobile-menu .has-children').forEach(function(item) {
                // Create and prepend arrow toggle
                var arrow = document.createElement('span');
                arrow.className = 'arrow-collapse collapsed';
                arrow.setAttribute('data-bs-toggle', 'collapse');
                arrow.setAttribute('data-bs-target', '#collapseItem' + counter);
                item.insertBefore(arrow, item.firstChild);

                // Setup the submenu ul as collapsible
                var submenu = item.querySelector(':scope > ul');
                if (submenu) {
                    submenu.className = 'collapse';
                    submenu.id = 'collapseItem' + counter;
                }

                counter++;
            });
        }, 1000);

        // Arrow collapse click handler
        document.body.addEventListener('click', function(e) {
            if (e.target.classList.contains('arrow-collapse')) {
                e.preventDefault();
                var li = e.target.closest('li');
                var collapse = li ? li.querySelector('.collapse') : null;
                if (collapse && collapse.classList.contains('show')) {
                    e.target.classList.remove('active');
                } else {
                    e.target.classList.add('active');
                }
            }
        });

        // Menu toggle click handler
        document.body.addEventListener('click', function(e) {
            var toggle = e.target.closest('.js-menu-toggle');
            if (toggle) {
                e.preventDefault();
                if (document.body.classList.contains('offcanvas-menu')) {
                    document.body.classList.remove('offcanvas-menu');
                    toggle.classList.remove('active');
                } else {
                    document.body.classList.add('offcanvas-menu');
                    toggle.classList.add('active');
                }
            }
        });

        // Close menu on window resize above 768px
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                if (document.body.classList.contains('offcanvas-menu')) {
                    document.body.classList.remove('offcanvas-menu');
                }
            }
        });

        // Click outside mobile menu to close
        document.addEventListener('mouseup', function(e) {
            var mobileMenu = document.querySelector('.site-mobile-menu');
            if (mobileMenu && !mobileMenu.contains(e.target)) {
                if (document.body.classList.contains('offcanvas-menu')) {
                    document.body.classList.remove('offcanvas-menu');
                }
            }
        });
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMobileMenu);
    } else {
        initMobileMenu();
    }
})();
