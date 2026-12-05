/* =============================================
   3tee portfolio — behaviour
   The page is complete without this file.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const motion = root.classList.contains('motion');

    // ========== Theme ==========
    // The inline script in <head> already applied the saved or OS theme before paint.
    const themeBtn = document.getElementById('theme-toggle');
    const themeColor = { dark: '#1b2128', light: '#e8ebee' };

    function applyTheme(theme, save) {
        root.dataset.theme = theme;
        document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', themeColor[theme]));
        if (themeBtn) themeBtn.setAttribute('aria-label', theme === 'dark' ? themeBtn.dataset.labelLight : themeBtn.dataset.labelDark);
        if (save) { try { localStorage.setItem('theme', theme); } catch (e) { /* private mode */ } }
    }
    applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark', false);
    if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));

    // Follow the OS while the visitor hasn't picked a theme themselves
    matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => {
        let saved = null;
        try { saved = localStorage.getItem('theme'); } catch (err) { /* ignore */ }
        if (!saved) applyTheme(e.matches ? 'light' : 'dark', false);
    });

    // ========== Navigation ==========
    const topbar = document.getElementById('topbar');
    const sections = document.querySelectorAll('main > section');
    const navLinks = document.querySelectorAll('.nav-link');

    function onScroll() {
        topbar.classList.toggle('scrolled', scrollY > 8);
        let current = '';
        sections.forEach(s => { if (scrollY >= s.offsetTop - 120) current = s.id; });
        navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === current));
    }
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-links');
    function setMenu(open) {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? toggle.dataset.labelClose : toggle.dataset.labelOpen);
    }
    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    navLinks.forEach(l => l.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
    });

    // Switching language keeps the section you were reading
    const langLink = document.querySelector('.lang-switch');
    if (langLink) {
        langLink.addEventListener('click', () => {
            const here = document.querySelector('.nav-link.active');
            if (here) langLink.hash = here.getAttribute('href');
        });
    }

    // ========== Cluster heatmap: load wanders, now and then a rolling restart ==========
    const map = document.getElementById('cluster-map');
    if (map && motion) {
        const cells = Array.from(map.querySelectorAll('.cells i'));
        cells.forEach(c => { c.dataset.base = c.dataset.l; });
        const counters = {
            node: { el: map.querySelector('[data-count="node"]'), n: 50 },
            vm: { el: map.querySelector('[data-count="vm"]'), n: 200 },
        };
        let visible = false;
        new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(map);

        setInterval(() => {
            if (!visible || document.hidden) return;
            for (let k = 0; k < 10; k++) {
                const cell = cells[Math.floor(Math.random() * cells.length)];
                if (cell.classList.contains('restarting')) continue;
                // stay near the machine's own baseline instead of drifting to noise
                const base = Number(cell.dataset.base);
                cell.dataset.l = String(base + (Math.random() < 0.5 ? 0 : (base >= 3 ? -1 : 1)));
            }
        }, 1400);

        (function restartLater() {
            setTimeout(() => {
                if (visible && !document.hidden) {
                    const cell = cells[Math.floor(Math.random() * cells.length)];
                    const c = counters[cell.parentElement.dataset.kind];
                    cell.classList.add('restarting');
                    c.el.textContent = --c.n;
                    setTimeout(() => {
                        cell.classList.remove('restarting');
                        cell.dataset.l = '0';
                        c.el.textContent = ++c.n;
                        setTimeout(() => { cell.dataset.l = cell.dataset.base; }, 1400);
                    }, 1600 + Math.random() * 800);
                }
                restartLater();
            }, 2600 + Math.random() * 3000);
        })();
    }

    // ========== Copy the email address ==========
    const copyBtn = document.querySelector('.copy');
    const copyStatus = document.querySelector('.copy-status');
    if (copyBtn && copyStatus) {
        let timer = 0;
        copyBtn.addEventListener('click', async () => {
            const address = copyBtn.dataset.email;
            try {
                await navigator.clipboard.writeText(address);
            } catch (e) {
                const tmp = Object.assign(document.createElement('textarea'), { value: address });
                tmp.setAttribute('readonly', '');
                tmp.style.cssText = 'position:fixed;opacity:0';
                document.body.appendChild(tmp);
                tmp.select();
                document.execCommand('copy');
                tmp.remove();
            }
            copyStatus.textContent = copyBtn.dataset.done;
            clearTimeout(timer);
            timer = setTimeout(() => { copyStatus.textContent = ''; }, 4000);
        });
    }
});
