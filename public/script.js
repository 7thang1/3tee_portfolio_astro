/* =============================================
   3tee portfolio — behaviour
   The only ambient motion is the fleet coming up in the hero.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ========== Fleet boot sequence ==========
    // Hosts are rendered "Ready" so the page is complete without JS.
    // Here they are reset to outlines and brought up from the centre outwards
    // while the counters below the drawing climb.
    const fleet = document.getElementById('fleet');
    if (fleet && !reduceMotion) {
        const hosts = Array.from(fleet.querySelectorAll('.host'));
        const counters = {
            node: { el: document.getElementById('count-node'), n: 0 },
            vm: { el: document.getElementById('count-vm'), n: 0 },
        };
        Object.values(counters).forEach(c => { if (c.el) c.el.textContent = '0'; });
        fleet.classList.add('booting');

        const duration = 2600;
        const delay = 500;
        let start = null;
        let lit = 0;

        function step(now) {
            if (start === null) start = now;
            const t = Math.min(Math.max(now - start - delay, 0) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 2);
            const target = Math.round(eased * hosts.length);

            while (lit < target) {
                const host = hosts[lit++];
                host.classList.add('on');
                const kind = host.classList.contains('host-node') ? 'node' : 'vm';
                const c = counters[kind];
                c.n++;
                if (c.el) c.el.textContent = c.n;
            }

            if (t < 1) requestAnimationFrame(step);
            else fleet.classList.remove('booting');
        }
        requestAnimationFrame(step);
    }

    // ========== Navigation ==========
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main > section, main > header');

    function onScroll() {
        navbar.classList.toggle('scrolled', window.scrollY > 40);

        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 120) current = section.id;
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === current);
        });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-links');

    function setMenu(open) {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    }

    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

    // ========== Contact form → prefilled email ==========
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const data = new FormData(form);
            const subject = `[Portfolio] ${data.get('subject')} — ${data.get('name')}`;
            const body = `${data.get('message')}\n\n— ${data.get('name')}`;
            window.location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        });
    }
});
