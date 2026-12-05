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
            else {
                fleet.classList.remove('booting');
                startLiveness(hosts, counters);
            }
        }
        requestAnimationFrame(step);
    }

    // After boot the cluster keeps living: now and then a host does a rolling
    // restart (counter dips, host goes red, comes back), and hosts near the
    // pointer lift up.
    function startLiveness(hosts, counters) {
        function restartOne() {
            if (document.hidden) return schedule();
            const host = hosts[Math.floor(Math.random() * hosts.length)];
            const kind = host.classList.contains('host-node') ? 'node' : 'vm';
            const c = counters[kind];
            host.classList.add('restarting');
            if (c.el) c.el.textContent = --c.n;
            setTimeout(() => {
                host.classList.remove('restarting');
                if (c.el) c.el.textContent = ++c.n;
                schedule();
            }, 900 + Math.random() * 700);
        }
        function schedule() { setTimeout(restartOne, 1800 + Math.random() * 2600); }
        schedule();

        const svg = fleet.querySelector('svg');
        const pos = hosts.map(h => [parseFloat(h.getAttribute('cx')), parseFloat(h.getAttribute('cy'))]);
        let frame = 0;
        svg.addEventListener('pointermove', e => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                const pt = svg.createSVGPoint();
                pt.x = e.clientX; pt.y = e.clientY;
                const p = pt.matrixTransform(svg.getScreenCTM().inverse());
                hosts.forEach((h, i) => {
                    const dx = pos[i][0] - p.x, dy = pos[i][1] - p.y;
                    h.classList.toggle('near', dx * dx + dy * dy < 34 * 34);
                });
            });
        });
        svg.addEventListener('pointerleave', () => hosts.forEach(h => h.classList.remove('near')));
    }

    // ========== Plotter reveals ==========
    const motion = document.documentElement.classList.contains('motion');
    if (motion && 'IntersectionObserver' in window) {
        // Clipped elements never report an intersection, so watch the parent instead.
        const targets = new Map();
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                (targets.get(entry.target) || []).forEach(el => el.classList.add('in'));
                io.unobserve(entry.target);
            });
        }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
        document.querySelectorAll('.reveal').forEach(el => {
            const watch = el.classList.contains('section-title') ? el.parentElement : el;
            if (!targets.has(watch)) targets.set(watch, []);
            targets.get(watch).push(el);
            io.observe(watch);
        });
    } else {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    }

    // Timeline datum line grows with scroll; each role "arrives" as the line reaches it
    const timeline = document.getElementById('timeline');
    const jobs = timeline ? Array.from(timeline.querySelectorAll('.job')) : [];
    function updateTimeline() {
        if (!timeline) return;
        if (!motion) { jobs.forEach(j => j.classList.add('reached')); return; }
        const r = timeline.getBoundingClientRect();
        const pen = window.innerHeight * 0.62; // where the "pen" sits on screen
        const p = Math.min(Math.max((pen - r.top) / r.height, 0), 1);
        timeline.style.setProperty('--progress', p.toFixed(3));
        jobs.forEach(j => j.classList.toggle('reached', j.getBoundingClientRect().top + 14 < pen));
    }
    window.addEventListener('scroll', updateTimeline, { passive: true });
    window.addEventListener('resize', updateTimeline);
    updateTimeline();

    // ========== Drafting crosshair ==========
    const cross = document.querySelector('.crosshair');
    if (cross && motion && matchMedia('(pointer: fine)').matches) {
        const label = cross.querySelector('.ch-label');
        let raf = 0, mx = 0, my = 0;
        document.addEventListener('pointermove', e => {
            mx = e.clientX; my = e.clientY;
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                cross.style.setProperty('--x', mx + 'px');
                cross.style.setProperty('--y', my + 'px');
                // page coordinates in millimetres at 96 dpi, like a drafting readout
                label.textContent = `x ${Math.round((mx + scrollX) * 0.2646)}  y ${Math.round((my + scrollY) * 0.2646)} mm`;
                cross.classList.add('on');
            });
        }, { passive: true });
        document.addEventListener('pointerleave', () => cross.classList.remove('on'));
        document.addEventListener('mouseout', e => { if (!e.relatedTarget) cross.classList.remove('on'); });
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
        toggle.setAttribute('aria-label', open ? toggle.dataset.labelClose : toggle.dataset.labelOpen);
    }

    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

    // ========== Theme ==========
    // The inline script in <head> already applied the saved or OS theme before paint.
    const root = document.documentElement;
    const themeBtn = document.getElementById('theme-toggle');
    const themeColor = { dark: '#0f2a4a', light: '#f4f1e8' };

    function applyTheme(theme, save) {
        root.dataset.theme = theme;
        document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', themeColor[theme]));
        if (themeBtn) themeBtn.setAttribute('aria-label', theme === 'dark' ? themeBtn.dataset.labelLight : themeBtn.dataset.labelDark);
        if (save) { try { localStorage.setItem('theme', theme); } catch (e) {} }
    }
    applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark', false);
    if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));

    // Follow the OS while the visitor hasn't picked a theme themselves
    matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => {
        let saved = null;
        try { saved = localStorage.getItem('theme'); } catch (err) {}
        if (!saved) applyTheme(e.matches ? 'light' : 'dark', false);
    });

    // ========== Language switch keeps your place ==========
    const langLink = document.querySelector('.lang-switch');
    if (langLink) {
        langLink.addEventListener('click', () => {
            const here = document.querySelector('.nav-link.active');
            if (here) langLink.hash = here.getAttribute('href');
        });
    }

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

    // Fallback for devices without a mail client: copy the address
    const copyBtn = document.querySelector('.copy-email');
    const copyStatus = document.querySelector('.copy-status');
    if (copyBtn && copyStatus) {
        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.dataset.email;
            try {
                await navigator.clipboard.writeText(email);
            } catch (e) {
                // older browsers / insecure context: select a temporary field and copy
                const tmp = Object.assign(document.createElement('textarea'), { value: email });
                tmp.setAttribute('readonly', '');
                tmp.style.position = 'fixed'; tmp.style.opacity = '0';
                document.body.appendChild(tmp); tmp.select();
                document.execCommand('copy');
                tmp.remove();
            }
            copyStatus.textContent = copyBtn.dataset.done;
            clearTimeout(copyBtn._t);
            copyBtn._t = setTimeout(() => { copyStatus.textContent = ''; }, 4000);
        });
    }
});
