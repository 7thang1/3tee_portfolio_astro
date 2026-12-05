/* =============================================
   3tee portfolio — behaviour
   The page is complete without this file; everything here is enhancement.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const motion = root.classList.contains('motion');

    // ========== Particle background ==========
    const canvas = document.getElementById('particles-canvas');
    if (canvas && motion) {
        const ctx = canvas.getContext('2d');
        let particles = [];

        function resize() {
            canvas.width = innerWidth;
            canvas.height = innerHeight;
            const small = innerWidth < 768;
            const count = Math.min(Math.floor((canvas.width * canvas.height) / (small ? 20000 : 12000)), small ? 60 : 120);
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 1.5 + 0.5,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                alpha: Math.random() * 0.4 + 0.1,
                rgb: ['0, 229, 255', '179, 136, 255', '255, 122, 182'][Math.floor(Math.random() * 3)],
            }));
        }
        resize();
        addEventListener('resize', resize);

        function frame() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (const p of particles) {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.rgb}, ${p.alpha})`;
                ctx.fill();
            }
            ctx.lineWidth = 0.5;
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const d2 = dx * dx + dy * dy;
                    if (d2 < 14400) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(0, 229, 255, ${0.06 * (1 - Math.sqrt(d2) / 120)})`;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
    }

    // ========== Theme ==========
    // The inline script in <head> already applied the saved or OS theme before paint.
    const themeBtn = document.getElementById('theme-toggle');
    const themeColor = { dark: '#0a0e17', light: '#f5f7fb' };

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
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('main > section');
    const navLinks = document.querySelectorAll('.nav-link');

    function onScroll() {
        navbar.classList.toggle('scrolled', scrollY > 50);
        let current = '';
        sections.forEach(section => {
            if (scrollY >= section.offsetTop - 120) current = section.id;
        });
        navLinks.forEach(link => link.classList.toggle('active', link.dataset.section === current));
    }
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-links');

    function setMenu(open) {
        navToggle.classList.toggle('active', open);
        navMenu.classList.toggle('active', open);
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', open ? navToggle.dataset.labelClose : navToggle.dataset.labelOpen);
    }
    navToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('active')));
    navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) { setMenu(false); navToggle.focus(); }
    });

    // Switching language keeps the section you were reading
    const langLink = document.querySelector('.lang-switch');
    if (langLink) {
        langLink.addEventListener('click', () => {
            const here = document.querySelector('.nav-link.active');
            if (here) langLink.hash = here.getAttribute('href');
        });
    }

    // ========== Hero terminal ==========
    const g = s => `<span style="color:#00e676">${s}</span>`;
    const p = s => `<span style="color:#b388ff">${s}</span>`;
    const dim = s => `<span style="color:#808ba0">${s}</span>`;
    const commands = [
        {
            cmd: 'cat /etc/profile/just3tee', output: [
                `<span style="color:#00e5ff;font-weight:bold">Thi Tan Thinh (3tee)</span>`,
                'System Admin @ SACOMBANK',
                'Ho Chi Minh City, Vietnam',
                '',
                `${p('Platform:')}  Red Hat OpenShift (OCP)`,
                `${p('Certs:')}     ${g('4x Red Hat Certified')}`,
                `${p('Stack:')}     RHEL · IBM MQ · Redis · Prometheus`,
                `${p('Status:')}    ${g('● OPERATIONAL')}`,
            ],
        },
        {
            cmd: 'oc get nodes', output: [
                dim('NAME            STATUS   ROLES          VERSION'),
                `ocp-master-01   ${g('Ready')}    control-plane  v4.15.3`,
                `ocp-master-02   ${g('Ready')}    control-plane  v4.15.3`,
                `ocp-master-03   ${g('Ready')}    control-plane  v4.15.3`,
                `ocp-infra-01    ${g('Ready')}    infra          v4.15.3`,
                `ocp-worker-01   ${g('Ready')}    worker         v4.15.3`,
                `ocp-worker-02   ${g('Ready')}    worker         v4.15.3`,
                dim('… 44 more'),
                '',
                g('All banking services operational ✓'),
            ],
        },
        {
            cmd: 'promtool check rules *.rules', output: [
                dim('Checking alert rules...'),
                `  core-banking.rules     ${g('✓ SUCCESS')}  12 rules`,
                `  payment-gateway.rules  ${g('✓ SUCCESS')}   8 rules`,
                `  ibm-mq.rules           ${g('✓ SUCCESS')}   5 rules`,
                `  redis-cluster.rules    ${g('✓ SUCCESS')}   6 rules`,
                '',
                `${p('Coffee level:')} <span style="color:#ffd740">████████░░ 80%</span>`,
            ],
        },
    ];

    const typed = document.getElementById('typed-command');
    const output = document.getElementById('terminal-output');

    function render(lines, stagger) {
        output.innerHTML = '';
        lines.forEach((line, i) => {
            const div = document.createElement('div');
            div.className = 'output-line';
            div.innerHTML = line || '&nbsp;';
            if (stagger) div.style.animationDelay = `${i * 0.06}s`;
            output.appendChild(div);
        });
    }

    if (typed && output) {
        if (!motion) {
            render(commands[0].output, false);
        } else {
            let index = 0;
            const run = () => {
                const { cmd, output: lines } = commands[index];
                typed.textContent = '';
                output.innerHTML = '';
                let i = 0;
                (function type() {
                    if (i < cmd.length) {
                        typed.textContent += cmd[i++];
                        setTimeout(type, 30 + Math.random() * 50);
                    } else {
                        setTimeout(() => {
                            render(lines, true);
                            index = (index + 1) % commands.length;
                            setTimeout(run, lines.length * 60 + 4200);
                        }, 300);
                    }
                })();
            };
            setTimeout(run, 600);
        }
    }

    // ========== Hero stats count up (values are already in the HTML) ==========
    const stats = document.querySelectorAll('.stat-number');
    if (motion && stats.length && 'IntersectionObserver' in window) {
        stats.forEach(s => { s.textContent = '0'; });
        const io = new IntersectionObserver(entries => {
            if (!entries.some(e => e.isIntersecting)) return;
            io.disconnect();
            stats.forEach(stat => {
                const target = parseFloat(stat.dataset.target);
                const decimals = (stat.dataset.target.split('.')[1] || '').length;
                const start = performance.now();
                (function tick(now) {
                    const t = Math.min((now - start) / 1600, 1);
                    stat.textContent = (target * (1 - Math.pow(1 - t, 3))).toFixed(decimals);
                    if (t < 1) requestAnimationFrame(tick);
                })(start);
            });
        }, { threshold: 0.3 });
        io.observe(document.querySelector('.hero-stats'));
    }

    // ========== Scroll reveal ==========
    if (motion && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const delay = parseInt(entry.target.dataset.aosDelay || '0', 10);
                setTimeout(() => entry.target.classList.add('aos-animate'), delay);
                io.unobserve(entry.target);
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
        document.querySelectorAll('[data-aos]').forEach(el => io.observe(el));
    } else {
        document.querySelectorAll('[data-aos]').forEach(el => el.classList.add('aos-animate'));
    }

    // ========== Cluster heatmap: load drifts, now and then a rolling restart ==========
    const map = document.getElementById('cluster-map');
    if (map && motion) {
        const cells = Array.from(map.querySelectorAll('.cm-grid i'));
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
                // wander around the machine's own baseline instead of drifting to noise
                const base = Number(cell.dataset.base);
                const l = base + (Math.random() < 0.5 ? 0 : (base >= 3 ? -1 : 1));
                cell.dataset.l = String(Math.max(0, Math.min(4, l)));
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
                        setTimeout(() => { cell.dataset.l = cell.dataset.base; }, 1400);
                        c.el.textContent = ++c.n;
                    }, 1600 + Math.random() * 800);
                }
                restartLater();
            }, 2600 + Math.random() * 3000);
        })();
    }

    // ========== Contact form → prefilled email ==========
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const data = new FormData(form);
            const subject = `[Portfolio] ${data.get('subject')} — ${data.get('name')}`;
            const body = `${data.get('message')}\n\n— ${data.get('name')}`;
            location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        });
    }

    // Fallback for devices without a mail app: copy the address
    const copyBtn = document.querySelector('.copy-email');
    const copyStatus = document.querySelector('.copy-status');
    if (copyBtn && copyStatus) {
        let timer = 0;
        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.dataset.email;
            try {
                await navigator.clipboard.writeText(email);
            } catch (e) {
                const tmp = Object.assign(document.createElement('textarea'), { value: email });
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

    // ========== Cursor spotlight on cards ==========
    if (matchMedia('(pointer: fine)').matches) {
        document.querySelectorAll('.project-card, .skill-category, .cert-card, .timeline-content, .stat-item, .highlight-item, a.contact-item')
            .forEach(card => {
                card.classList.add('spotlight');
                card.addEventListener('pointermove', e => {
                    const r = card.getBoundingClientRect();
                    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
                    card.style.setProperty('--my', `${e.clientY - r.top}px`);
                });
            });
    }
});
