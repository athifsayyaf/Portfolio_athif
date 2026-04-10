/* ============================================================
   Athif Sayyaf Portfolio — JavaScript
   ============================================================ */

// ========== MOBILE MENU ==========
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
if (navToggle && navMenu) {
    navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navMenu.classList.toggle('active');
    });
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navMenu.classList.remove('active'));
    });
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 60,
                behavior: 'smooth'
            });
        }
    });
});

// ========== SKILL BAR ANIMATION ==========
const skillBars = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });
skillBars.forEach(bar => skillObserver.observe(bar));

// ========== REVEAL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.08,
    rootMargin: '0px 0px -60px 0px'
};
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .portfolio-item, .blog-card, .timeline-row, .stat-item, .client-item').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${Math.min(i * 0.05, 0.3)}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${Math.min(i * 0.05, 0.3)}s`;
    revealObserver.observe(el);
});

// ========== COUNTER ANIMATION ==========
const statNums = document.querySelectorAll('.stat-item h1');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const text = el.textContent;
            const match = text.match(/(\d+)(\+?)/);
            if (match) {
                const target = parseInt(match[1]);
                const suffix = match[2];
                let current = 0;
                const step = target / 40;
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        el.textContent = target + suffix;
                        clearInterval(timer);
                    } else {
                        el.textContent = Math.floor(current) + suffix;
                    }
                }, 30);
            }
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });
statNums.forEach(num => counterObserver.observe(num));

// ========== CONTACT FORM ==========
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = 'Message Sent! <i class="bx bx-check"></i>';
        btn.style.background = '#10b981';
        btn.style.color = 'white';
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.style.color = '';
            contactForm.reset();
        }, 3000);
    });
}

console.log('%cAthif Sayyaf — Portfolio', 'color:#5540af;font-size:14px;font-weight:700;');
console.log('%cGeospatial Researcher · InSAR · Remote Sensing · ML', 'color:#ffd632;font-size:11px;');
