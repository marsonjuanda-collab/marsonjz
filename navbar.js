
document.addEventListener('DOMContentLoaded', function() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    function closeMobileMenu() {
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            navbarToggler.click();
        }
    }
    
    // Tutup menu saat klik link
    document.querySelectorAll('.navbar-nav .nav-link, .dropdown-item').forEach(link => {
        link.addEventListener('click', function() {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                closeMobileMenu();
            }
        });
    });
    
    // Tutup menu saat resize ke desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 992 && navbarCollapse && navbarCollapse.classList.contains('show')) {
            navbarCollapse.classList.remove('show');
        }
    });
    
    // Scroll offset untuk anchor link
    function getNavbarHeight() {
        const navbar = document.querySelector('.navbar');
        if (navbar) return navbar.offsetHeight;
        return window.innerWidth <= 991 ? 70 : 90;
    }
    
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#/' || href === '#0') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const top = target.getBoundingClientRect().top + window.pageYOffset - getNavbarHeight();
                window.scrollTo({ top, behavior: 'smooth' });
                history.pushState(null, null, href);
            }
        });
    });
    
    if (window.location.hash) {
        setTimeout(() => {
            const target = document.querySelector(window.location.hash);
            if (target) {
                const top = target.getBoundingClientRect().top + window.pageYOffset - getNavbarHeight();
                window.scrollTo({ top, behavior: 'smooth' });
            }
        }, 100);
    }
});