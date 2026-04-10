/* ============================================================
   Athif Sayyaf Portfolio — JavaScript
   ============================================================ */

// Navbar scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile menu
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// Reveal on scroll
const observerOptions = {
    threshold: 0.08,
    rootMargin: '0px 0px -60px 0px'
};
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.tile, .timeline-row, .pub-row, .skill-card, .stat, .section-header, .about-para').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${Math.min(i * 0.03, 0.3)}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${Math.min(i * 0.03, 0.3)}s`;
    revealObserver.observe(el);
});

// Tile tilt effect
const tiles = document.querySelectorAll('.tile');
tiles.forEach(tile => {
    tile.addEventListener('mousemove', (e) => {
        const rect = tile.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotX = ((y - centerY) / centerY) * -2;
        const rotY = ((x - centerX) / centerX) * 2;
        tile.style.transform = `translateY(-6px) perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });
    tile.addEventListener('mouseleave', () => {
        tile.style.transform = '';
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Footer brand parallax
const footerBrand = document.querySelector('.footer-brand h1');
if (footerBrand) {
    window.addEventListener('scroll', () => {
        const rect = footerBrand.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const progress = 1 - (rect.top / window.innerHeight);
            footerBrand.style.transform = `translateY(${progress * -20}px)`;
        }
    });
}

console.log('%cAthif Sayyaf — Portfolio', 'color:#1e5f3e;font-size:14px;font-weight:700;');
console.log('%cGeospatial Researcher · InSAR · Remote Sensing · ML', 'color:#6b6b6b;font-size:11px;');
