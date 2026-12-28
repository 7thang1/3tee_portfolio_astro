/* =============================================
   3tee portfolio — behaviour
   The page is complete without this file; everything here is enhancement.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const motion = root.classList.contains('motion');

    const season = root.dataset.season || '';
    const vi = root.lang === 'vi';

    // ========== Background: constellation, or the season's weather ==========
    // noel: slow snow · newyear: the odd firework · tet: hoa mai petals drifting down
    const canvas = document.getElementById('particles-canvas');
    // Start after the first frame: sizing the canvas reads the viewport, which would
    // force an early layout while the page is still being shown.
    if (canvas && motion) requestAnimationFrame(() => setTimeout(() => {
        const ctx = canvas.getContext('2d');
        const light = () => root.dataset.theme === 'light';
        const rand = (a, b) => a + Math.random() * (b - a);
        let particles = [];
        let sparks = [];

        function spawn(fromTop) {
            const w = canvas.width, h = canvas.height;
            if (season === 'noel') {
                return { x: rand(0, w), y: fromTop ? rand(-40, -5) : rand(0, h), r: rand(0.8, 2.6),
                    vy: rand(0.25, 0.9), sway: rand(0.4, 1.2), phase: rand(0, 6.3), alpha: rand(0.35, 0.85) };
            }
            if (season === 'tet') {
                return { x: rand(0, w), y: fromTop ? rand(-40, -10) : rand(0, h), r: rand(3.2, 6),
                    vy: rand(0.3, 0.75), sway: rand(0.6, 1.6), phase: rand(0, 6.3), rot: rand(0, 6.3), spin: rand(-0.02, 0.02),
                    alpha: rand(0.55, 0.95), petals: Math.random() < 0.25 ? 1 : 5 };
            }
            return { x: rand(0, w), y: rand(0, h), r: rand(0.5, 2), vx: rand(-0.2, 0.2), vy: rand(-0.2, 0.2),
                alpha: rand(0.1, 0.5), rgb: ['0, 229, 255', '179, 136, 255', '255, 122, 182'][Math.floor(Math.random() * 3)] };
        }

        function resize() {
            canvas.width = innerWidth;
            canvas.height = innerHeight;
            const small = innerWidth < 768;
            const density = season === 'tet' ? (small ? 38000 : 26000) : (small ? 20000 : 12000);
            const count = Math.min(Math.floor((canvas.width * canvas.height) / density), small ? 60 : 120);
            particles = Array.from({ length: count }, () => spawn(false));
        }
        resize();
        addEventListener('resize', resize);

        // a firework: a burst of sparks that fall and fade
        function burst(x, y) {
            const colors = ['255, 215, 64', '0, 229, 255', '255, 122, 182', '179, 136, 255'];
            const rgb = colors[Math.floor(Math.random() * colors.length)];
            const n = 46;
            for (let i = 0; i < n; i++) {
                const a = (i / n) * Math.PI * 2 + rand(-0.05, 0.05);
                const v = rand(1.2, 3.2);
                sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, rgb });
            }
        }
        window.__burst = burst; // the new-year countdown uses it at midnight
        if (season === 'newyear') {
            (function next() {
                setTimeout(() => {
                    if (!document.hidden && sparks.length < 400) burst(rand(0.15, 0.85) * canvas.width, rand(0.12, 0.45) * canvas.height);
                    next();
                }, rand(2600, 5200));
            })();
        }

        function drawBlossom(p) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = p.alpha;
            // hoa mai: warm yellow; a deeper gold on the light theme so it doesn't wash out
            ctx.fillStyle = light() ? '#e0a100' : '#f6c343';
            if (p.petals === 1) {
                ctx.beginPath();
                ctx.ellipse(0, 0, p.r * 0.55, p.r * 0.9, 0, 0, Math.PI * 2);
                ctx.fill();
            } else {
                for (let k = 0; k < 5; k++) {
                    ctx.rotate((Math.PI * 2) / 5);
                    ctx.beginPath();
                    ctx.ellipse(0, -p.r * 0.62, p.r * 0.38, p.r * 0.6, 0, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.fillStyle = light() ? '#b4540f' : '#d9731f';
                ctx.beginPath();
                ctx.arc(0, 0, p.r * 0.24, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }

        let t = 0, last = 0;
        function frame(now) {
            requestAnimationFrame(frame);
            // The weather is slow, so ~30 fps is enough and halves the cost on phones.
            // Fireworks get the full frame rate while they are in the air.
            if (!sparks.length && now - last < 30) return;
            const k = last ? Math.min((now - last) / 16.7, 3) : 1; // keep speeds in real time
            last = now;
            t += k;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const w = canvas.width, h = canvas.height;

            if (season === 'noel' || season === 'tet') {
                for (let i = 0; i < particles.length; i++) {
                    const p = particles[i];
                    p.y += p.vy * k;
                    p.x += Math.sin(t * 0.01 + p.phase) * p.sway * 0.35 * k;
                    if (p.y > h + 20) { particles[i] = spawn(true); continue; }
                    if (season === 'noel') {
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                        ctx.fillStyle = light() ? `rgba(85, 110, 150, ${0.25 + p.alpha * 0.55})` : `rgba(235, 242, 255, ${p.alpha})`;
                        ctx.fill();
                    } else {
                        p.rot += p.spin * k;
                        drawBlossom(p);
                    }
                }
            } else {
                for (const p of particles) {
                    p.x += p.vx * k; p.y += p.vy * k;
                    if (p.x < 0 || p.x > w) p.vx *= -1;
                    if (p.y < 0 || p.y > h) p.vy *= -1;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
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
            }

            if (sparks.length) {
                ctx.lineCap = 'round';
                ctx.lineWidth = 1.8;
                for (const s of sparks) {
                    const px = s.x, py = s.y;
                    s.x += s.vx; s.y += s.vy;
                    s.vx *= 0.985; s.vy = s.vy * 0.985 + 0.035;
                    s.life -= 0.012;
                    // a short streak behind each spark reads as motion
                    ctx.beginPath();
                    ctx.moveTo(px - s.vx * 3, py - s.vy * 3);
                    ctx.lineTo(s.x, s.y);
                    ctx.strokeStyle = `rgba(${s.rgb}, ${Math.max(s.life, 0)})`;
                    ctx.stroke();
                }
                sparks = sparks.filter(s => s.life > 0);
            }
        }
        requestAnimationFrame(frame);
    }));

    // ========== Season note under the hero text ==========
    const note = document.getElementById('season-note');
    const newYear = Date.UTC(2027, 0, 1) - 7 * 3600e3; // midnight 1 Jan 2027 in Vietnam
    function countdownText(ms) {
        const s = Math.max(0, Math.floor(ms / 1000));
        const d = Math.floor(s / 86400), hh = Math.floor((s % 86400) / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60;
        const pad = n => String(n).padStart(2, '0');
        return d > 0 ? (vi ? `${d} ngày ${pad(hh)}:${pad(mm)}:${pad(ss)}` : `${d}d ${pad(hh)}:${pad(mm)}:${pad(ss)}`)
            : `${pad(hh)}:${pad(mm)}:${pad(ss)}`;
    }
    if (note && season) {
        const text = note.querySelector('.season-text');
        const notes = JSON.parse(note.dataset.notes || '{}')[season] || [];
        let firstLine = () => notes[0];
        if (season === 'newyear') {
            // the first line is the live countdown, then the jokes
            firstLine = () => {
                const left = newYear - Date.now();
                if (left > 0) return note.dataset.countdown.replace('{t}', countdownText(left));
                if (!note.dataset.done) {
                    note.dataset.done = '1';
                    if (left > -60000 && window.__burst) for (let i = 0; i < 6; i++) setTimeout(() => window.__burst(innerWidth * (0.2 + Math.random() * 0.6), innerHeight * (0.15 + Math.random() * 0.3)), i * 350);
                }
                return note.dataset.newyear;
            };
            notes.unshift('');
        }
        // All lines sit stacked in one grid cell, so the box is always as tall as the
        // longest one and swapping lines never pushes the buttons below.
        // The new-year countdown line is sized by its after-midnight text, the longer one.
        const spans = notes.map((line, i) => {
            const el = document.createElement('span');
            el.textContent = i === 0 && season === 'newyear' ? note.dataset.newyear : line;
            text.appendChild(el);
            return el;
        });
        let index = 0;
        const show = () => {
            spans.forEach((el, i) => el.classList.toggle('is-current', i === index)); // hidden ones are visibility: hidden
            if (index === 0) spans[0].textContent = firstLine();
        };
        show();
        if (season === 'newyear') setInterval(() => { if (index === 0) spans[0].textContent = firstLine(); }, 1000);
        // a new line every few seconds; a quick fade when motion is allowed
        if (notes.length > 1) {
            setInterval(() => {
                if (document.hidden) return;
                const next = () => { index = (index + 1) % notes.length; show(); note.classList.remove('is-swapping'); };
                if (motion) { note.classList.add('is-swapping'); setTimeout(next, 260); } else next();
            }, 6500);
        }
    }

    // ========== Theme ==========
    // The inline script in <head> already applied the saved or OS theme before paint.
    const themeBtn = document.getElementById('theme-toggle');
    const themeColor = { dark: '#0a0e17', light: '#e8ebee' };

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
    // first run after the first frame, so reading offsetTop doesn't force an early layout
    requestAnimationFrame(() => setTimeout(onScroll));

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
            ],
        },
    ];

    const r = s => `<span style="color:#ff6b6b">${s}</span>`;
    const y = s => `<span style="color:#ffd740">${s}</span>`;
    const seasonCommands = {
        noel: [
            {
                cmd: 'oc get pods -n north-pole', output: [
                    dim('NAME                      READY   STATUS    RESTARTS'),
                    `sleigh-dispatcher-7f9c4   1/1     ${g('Running')}   0`,
                    `gift-queue-mq-0           1/1     ${g('Running')}   0`,
                    `reindeer-0 … reindeer-8   9/9     ${g('Running')}   0`,
                    `rudolph-nose-led          1/1     ${g('Running')}   ${y('3 (blinks)')}`,
                    `chimney-ingress-5b8d      0/1     ${y('Pending')}   0`,
                    '',
                    dim(vi ? '# chimney-ingress chờ ống khói, chung cư không có' : '# chimney-ingress is waiting for a chimney'),
                ],
            },
            {
                cmd: 'oc logs deploy/sleigh-dispatcher --tail=6', output: [
                    `${dim('23:58:02')} ${g('INFO')}  route planned: 2,147 homes, Ho Chi Minh City`,
                    `${dim('23:59:40')} ${y('WARN')}  no chimney at apartment block, falling back to balcony`,
                    `${dim('00:00:03')} ${g('INFO')}  cookies consumed: 3 (budget: 2)`,
                    `${dim('00:00:05')} ${y('WARN')}  reindeer-4 asked for a raise`,
                    `${dim('00:00:09')} ${g('INFO')}  gifts delivered: ${g('100%')}, SLA met`,
                    '',
                    vi ? `${r('●')} ${g('●')} ${y('●')}  Giáng sinh an lành!` : `${r('●')} ${g('●')} ${y('●')}  Merry Christmas!`,
                ],
            },
        ],
        newyear: [
            {
                cmd: 'date && uptime --since 2026-01-01', output: [
                    () => new Date().toLocaleString(vi ? 'vi-VN' : 'en-GB', { timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'full', timeStyle: 'medium' }),
                    '',
                    () => {
                        const left = newYear - Date.now();
                        return left > 0
                            ? `${p(vi ? 'Sang 2027 sau:' : 'Until 2027:')}  ${y(countdownText(left))}`
                            : y(vi ? '2027 đã lên. Chúc mừng năm mới!' : '2027 is live. Happy New Year!');
                    },
                    `${p('Uptime 2026:')}  ${g('99.99%')}`,
                    `${p(vi ? 'Sự cố lớn:' : 'Major incidents:')}  ${g('0')}`,
                ],
            },
            {
                cmd: 'crontab -l', output: [
                    dim('# m h  dom mon dow  command'),
                    `0 0  1   1   *    ${y('/usr/local/bin/fireworks --all-nodes')}`,
                    `0 0  1   1   *    /usr/local/bin/reset-uptime-counter`,
                    `5 0  1   1   *    /usr/local/bin/write-resolutions ${dim('--max 3 --realistic')}`,
                    `0 9  2   1   *    /usr/local/bin/back-to-work ${dim('--reluctantly')}`,
                ],
            },
        ],
        tet: [
            {
                cmd: 'cat /etc/motd', output: [
                    y('  ✿  Xuân Đinh Mùi 2027  ✿'),
                    '',
                    vi ? 'Chúc mừng năm mới!' : 'Happy Lunar New Year!',
                    vi ? 'An khang thịnh vượng, vạn sự như ý.' : 'Peace, health and a year that goes to plan.',
                    `${r('Lì xì:')}  ${y(vi ? '0 downtime, 100% Ready' : 'zero downtime, 100% Ready')}`,
                ],
            },
            {
                cmd: 'oc get secret li-xi -n gia-dinh -o yaml', output: [
                    'apiVersion: v1',
                    'kind: Secret',
                    'metadata:',
                    '  name: li-xi',
                    `  annotations: { from: ${y('ông bà')}, opened-before-mung-1: ${r('"false"')} }`,
                    'data:',
                    `  amount: bWF5IG3huq9uIG5ow6kh  ${dim(vi ? '# base64, đừng decode trước mùng 1' : '# base64, no peeking before Tết')}`,
                ],
            },
        ],
    };
    if (seasonCommands[season]) commands.unshift(...seasonCommands[season]);

    const boot = 'boot' in root.dataset;
    const typed = document.getElementById('typed-command');
    const output = document.getElementById('terminal-output');

    function render(lines, stagger) {
        output.innerHTML = '';
        lines.forEach((line, i) => {
            const div = document.createElement('div');
            div.className = 'output-line';
            const value = typeof line === 'function' ? line() : line;
            div.innerHTML = value || '&nbsp;';
            if (stagger) div.style.animationDelay = `${i * 0.06}s`;
            output.appendChild(div);
        });
    }

    if (typed && output) {
        if (!motion) {
            render(commands[0].output, false);
            typed.textContent = commands[0].cmd;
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
            if (boot) {
                // on phones the terminal sits below the first screen: wait until it is seen
                const seen = new IntersectionObserver(([e]) => {
                    if (!e.isIntersecting) return;
                    seen.disconnect();
                    bootLog(run);
                }, { threshold: 0.35 });
                seen.observe(output.closest('.terminal-window'));
            } else setTimeout(run, 600);
        }
    }

    // First visit in this tab: a short systemd-style log, then the usual prompt.
    // It plays inside the terminal only; the rest of the hero is already on screen.
    function bootLog(done) {
        try { sessionStorage.setItem('booted', '1'); } catch (e) { /* private mode */ }
        const ok = `[  ${g('OK')}  ]`;
        const lines = [
            dim('Booting 3tee-portfolio ...'),
            `${ok} Started crio.service`,
            `${ok} Started kubelet.service`,
            `${ok} Reached etcd quorum (3/3)`,
            `${ok} Started kube-apiserver`,
            `${ok} Mounted /var/lib/runbooks`,
            `[ <span style="color:#ffd740">SKIP</span> ] Friday deploys`,
            `${ok} Nodes: 50/50 Ready`,
            `Welcome. ${dim('Login: guest')}`,
        ];
        output.innerHTML = '';
        let i = 0;
        (function next() {
            const div = document.createElement('div');
            div.className = 'output-line is-boot';
            div.innerHTML = lines[i++];
            output.appendChild(div);
            // uneven gaps, like a real boot
            if (i < lines.length) return setTimeout(next, 70 + Math.random() * 160);
            setTimeout(() => { delete root.dataset.boot; done(); }, 900);
        })();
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
        let up = !boot; // load drift and restarts wait until every machine is up
        new IntersectionObserver(([e]) => { visible = up && e.isIntersecting; }).observe(map);

        // Same first visit: machines start powered off and come up when the panel scrolls into view
        if (boot) {
            cells.forEach(c => c.classList.add('off'));
            Object.values(counters).forEach(c => { c.el.textContent = '0'; });
            const powerOn = new IntersectionObserver(([e]) => {
                if (!e.isIntersecting) return;
                powerOn.disconnect();
                const start = performance.now();
                // nodes first, then the VMs they host; each at its own moment
                const at = cells.map((c, i) => (i < 50 ? Math.random() * 700 : 500 + Math.random() * 1100));
                const live = { node: 0, vm: 0 };
                (function tick(now) {
                    cells.forEach((c, i) => {
                        if (at[i] === null || now - start < at[i]) return;
                        at[i] = null;
                        c.classList.remove('off');
                        live[c.parentElement.dataset.kind]++;
                    });
                    counters.node.el.textContent = live.node;
                    counters.vm.el.textContent = live.vm;
                    if (live.node + live.vm < cells.length) return requestAnimationFrame(tick);
                    up = true;
                    visible = true;
                })(start);
            }, { threshold: 0.4 });
            powerOn.observe(map);
        }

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

        // Noel: a few machines blink like fairy lights
        if (season === 'noel') {
            setInterval(() => {
                if (!visible || document.hidden) return;
                for (let k = 0; k < 4; k++) {
                    const cell = cells[Math.floor(Math.random() * cells.length)];
                    cell.classList.add('lit');
                    setTimeout(() => cell.classList.remove('lit'), 900 + Math.random() * 600);
                }
            }, 700);
        }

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

    // ========== Season button in the heatmap: open a present, launch a firework, ask for lì xì ==========
    const seasonBox = document.getElementById('cm-season');
    if (seasonBox && season) {
        const btn = seasonBox.querySelector('.cm-season-btn');
        const msg = seasonBox.querySelector('.cm-season-msg');
        const gifts = (JSON.parse(seasonBox.dataset.gifts || '{}')[season] || []).slice();
        const cells = Array.from(document.querySelectorAll('#cluster-map .cm-grid i'));
        btn.textContent = btn.dataset[season];
        let last = -1, timer = 0;
        btn.addEventListener('click', () => {
            const at = Math.floor(Math.random() * cells.length);
            const cell = cells[at];
            const id = at < 50 ? `node-${String(at + 1).padStart(2, '0')}` : `vm-${String(at - 49).padStart(3, '0')}`;
            let pick;
            do { pick = Math.floor(Math.random() * gifts.length); } while (gifts.length > 1 && pick === last);
            last = pick;
            msg.textContent = gifts[pick].replace('{id}', id);
            cells.forEach(c => c.classList.remove('picked'));
            cell.classList.add('picked');
            clearTimeout(timer);
            timer = setTimeout(() => cell.classList.remove('picked'), 2400);
            if (season === 'newyear' && window.__burst) {
                const r = cell.getBoundingClientRect();
                window.__burst(r.left + r.width / 2, Math.max(r.top - 40, 60));
            }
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
});
