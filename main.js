// ===========================
// MAIN.JS — SerruriePro Cogolin
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initScrollFade();
    initActiveLink();
    initCounters();
});

// ---- NAV SCROLL + BURGER ----
function initNav() {
    const header = document.querySelector('header');
    const burger = document.querySelector('.burger');
    const mobileMenu = document.querySelector('.mobile-menu');

    // Scroll shadow
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 40);
    });

    // Burger
    if (burger && mobileMenu) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('open');
            mobileMenu.classList.toggle('open');
            document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
        });

        // Fermer en cliquant un lien mobile
        mobileMenu.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                burger.classList.remove('open');
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }
}

// ---- FADE IN AU SCROLL ----
function initScrollFade() {
    const els = document.querySelectorAll('.fade-up');
    if (!els.length) return;

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });

    els.forEach((el, i) => {
        el.style.transitionDelay = `${(i % 4) * 0.1}s`;
        obs.observe(el);
    });
}

// ---- LIEN ACTIF ----
function initActiveLink() {
    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
        const href = a.getAttribute('href');
        if (href === page || (page === '' && href === 'index.html')) {
            a.classList.add('active');
        }
    });
}

// ---- COMPTEURS ANIMÉS ----
function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            const el = e.target;
            const target = parseInt(el.dataset.count);
            const suffix = el.dataset.suffix || '';
            const duration = 1600;
            const start = performance.now();
            obs.unobserve(el);

            const tick = (now) => {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.round(eased * target) + suffix;
                if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
    }, { threshold: 0.5 });

    counters.forEach(c => obs.observe(c));
}

// ---- FORMULAIRE DE CONTACT (contact.html) ----
const form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        btn.textContent = 'Envoi en cours…';
        btn.disabled = true;

        // Simulation d'envoi
        setTimeout(() => {
            form.innerHTML = `
        <div class="form-success">
          <span class="form-success-icon">✓</span>
          <h3>Message envoyé !</h3>
          <p>Nous vous rappelons dans les plus brefs délais.<br>Pour une urgence, appelez directement le <a href="tel:0612345678">06 12 34 56 78</a>.</p>
        </div>
      `;
        }, 1200);
    });
}