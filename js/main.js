/* PoliAI 2040 — interactivity */

// Animated number counter on scroll
(function () {
    const numbers = document.querySelectorAll('.number-value[data-target]');
    if (!numbers.length) return;

    const formatNumber = (n) => {
        if (n >= 1000) return n.toLocaleString('it-IT');
        return n.toString();
    };

    const animate = (el) => {
        const target = parseInt(el.dataset.target, 10);
        const duration = 1600;
        const start = performance.now();

        const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(target * eased);
            el.textContent = formatNumber(current);
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = formatNumber(target);
        };
        requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animate(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    numbers.forEach((n) => observer.observe(n));
})();

// FAQ accordion
(function () {
    const items = document.querySelectorAll('.faq-item');
    items.forEach((item) => {
        const q = item.querySelector('.faq-q');
        if (!q) return;
        q.addEventListener('click', () => {
            item.classList.toggle('open');
        });
    });
})();

// Smooth reveal on scroll for cards
(function () {
    const cards = document.querySelectorAll('.feature-card, .news-card, .info-card, .how-card, .number-card');
    if (!('IntersectionObserver' in window)) return;

    cards.forEach((c) => {
        c.style.opacity = '0';
        c.style.transform = 'translateY(20px)';
        c.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    cards.forEach((c) => obs.observe(c));
})();

// Parallax orbs in hero (subtle)
(function () {
    const orbs = document.querySelectorAll('.orb');
    if (!orbs.length) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const y = window.scrollY;
            orbs.forEach((orb, i) => {
                const speed = (i + 1) * 0.08;
                orb.style.transform = `translate(0, ${y * speed}px)`;
            });
            ticking = false;
        });
    });
})();

// Live "AI typing" indicator inside neural card (decorative)
(function () {
    const status = document.querySelector('.neural-status');
    if (!status) return;
    const phrases = [
        'Online',
        'Analizzando…',
        'Online',
        'Sincronizzato',
        'Online',
    ];
    let i = 0;
    setInterval(() => {
        i = (i + 1) % phrases.length;
        const txt = status.childNodes[status.childNodes.length - 1];
        if (txt && txt.nodeType === Node.TEXT_NODE) {
            txt.textContent = ' ' + phrases[i];
        }
    }, 3500);
})();

// Header glass effect on scroll
(function () {
    const header = document.querySelector('.site-header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.style.background = 'rgba(6, 8, 24, 0.92)';
            header.style.borderBottomColor = 'rgba(139, 92, 246, 0.25)';
        } else {
            header.style.background = '';
            header.style.borderBottomColor = '';
        }
    });
})();
