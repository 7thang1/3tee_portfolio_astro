// Two locales: Vietnamese at /, English at /en/.
export const langs = ['vi', 'en'] as const;
export type Lang = (typeof langs)[number];

export const homePath: Record<Lang, string> = { vi: '/', en: '/en/' };

// Content entries live in <collection>/<lang>/<slug>.md
export const inLang = (lang: Lang) => (entry: { id: string }) => entry.id.startsWith(`${lang}/`);

export const email = 'tanthinhthi@gmail.com';

export const ui = {
    vi: {
        meta: {
            title: 'Thi Tan Thinh (3tee), System Administrator tại SACOMBANK',
            description: 'Mình vận hành nền tảng ngân hàng số của SACOMBANK trên Red Hat OpenShift: khoảng 50 node bare-metal và 200 máy ảo.',
        },
        skip: 'Đến nội dung chính',
        nav: {
            label: 'Điều hướng chính',
            home: '3tee, về đầu trang',
            open: 'Mở menu',
            close: 'Đóng menu',
            about: 'Giới thiệu',
            skills: 'Kỹ năng',
            experience: 'Kinh nghiệm',
            projects: 'Dự án',
            certifications: 'Chứng chỉ',
            contact: 'Liên hệ',
            toLight: 'Chuyển sang giao diện sáng',
            toDark: 'Chuyển sang giao diện tối',
            switchLang: 'Read in English',
        },
        hero: {
            role: 'System Administrator tại SACOMBANK',
            lede: 'Mình vận hành nền tảng ngân hàng số của SACOMBANK trên Red Hat OpenShift: khoảng 50 node bare-metal và 200 máy ảo, với SLA uptime 99,99%.',
            email: 'Gửi email',
        },
        cluster: {
            title: 'Hạ tầng mình đang vận hành',
            nodes: 'Node OpenShift (bare-metal)',
            vms: 'Máy ảo',
            ready: 'Ready',
            running: 'Running',
            low: 'Tải thấp',
            high: 'tải cao',
            restarting: 'Đang restart',
            note: 'Số máy là thật, mức tải là minh hoạ.',
            figure: 'Heatmap minh hoạ: 50 node OpenShift bare-metal và 200 máy ảo, mỗi ô là một máy, màu càng nóng thì tải càng cao.',
        },
        about: {
            title: 'Giới thiệu',
            body: [
                'Mình là Thi Tan Thinh, hay được gọi là 3tee. Từ 02/2025 mình làm System Administrator Specialist ở SACOMBANK, phụ trách các cụm Red Hat OpenShift chạy dịch vụ Core Banking.',
                'Trước đó mình làm Unix Specialist cũng ở SACOMBANK và Cloud Engineer ở ACB. Việc hằng ngày là quản lý Kubernetes/OpenShift trên RHEL, dựng CI/CD, xây hệ thống giám sát với Prometheus, Elasticsearch và APM, và chuyển các ứng dụng ngân hàng cũ lên nền tảng mới.',
                'Mình học ngành Mạng máy tính và Truyền thông dữ liệu ở UIT (ĐH Công nghệ Thông tin). Câu mình hay tự nhắc: "Automate everything, monitor everything, and keep production stable."',
            ],
            facts: [
                ['Đang làm', 'SACOMBANK, từ 02/2025'],
                ['Chứng chỉ', '4 chứng chỉ Red Hat'],
                ['Ở', 'TP. Hồ Chí Minh'],
                ['Làm việc', 'Remote hoặc on-site'],
            ],
        },
        skills: {
            title: 'Kỹ năng',
            rows: [
                ['Hệ điều hành', 'RHEL, Ubuntu, CentOS'],
                ['Container', 'OpenShift, Kubernetes, Docker, Helm, OpenShift Service Mesh 3 (Istio)'],
                ['Middleware', 'IBM MQ, Redis Enterprise, JBoss'],
                ['Giám sát', 'Prometheus, Grafana, ELK Stack, APM, OpenTelemetry'],
                ['Tự động hoá', 'Ansible, Terraform'],
                ['CI/CD', 'GitLab CI, GitHub Actions, ArgoCD, Jenkins'],
                ['Mạng và bảo mật', 'Nginx, HAProxy, iptables, nftables'],
                ['Scripting', 'Bash, Python, Go'],
            ],
        },
        experience: { title: 'Kinh nghiệm' },
        projects: {
            title: 'Dự án',
            pipeline: 'Luồng',
            repo: 'Mã nguồn trên GitHub',
            status: { 'Operational': 'Đang chạy', 'In Progress': 'Đang làm', 'Completed': 'Đã xong' },
        },
        certs: { title: 'Chứng chỉ' },
        contact: {
            title: 'Liên hệ',
            text: 'Nếu bạn đang tuyển người cho mảng hạ tầng, platform hoặc SRE, hay chỉ muốn hỏi về OpenShift, cứ gửi email cho mình. Mình thường trả lời trong vòng 24 giờ.',
            copy: 'Sao chép địa chỉ',
            copied: 'Đã sao chép',
        },
        footer: { links: 'Liên kết khác' },
    },
    en: {
        meta: {
            title: 'Thi Tan Thinh (3tee), System Administrator at SACOMBANK',
            description: 'I run SACOMBANK’s digital banking platform on Red Hat OpenShift: about 50 bare-metal nodes and 200 virtual machines.',
        },
        skip: 'Skip to main content',
        nav: {
            label: 'Main navigation',
            home: '3tee, back to top',
            open: 'Open menu',
            close: 'Close menu',
            about: 'About',
            skills: 'Skills',
            experience: 'Experience',
            projects: 'Projects',
            certifications: 'Certifications',
            contact: 'Contact',
            toLight: 'Switch to light theme',
            toDark: 'Switch to dark theme',
            switchLang: 'Đọc bằng tiếng Việt',
        },
        hero: {
            role: 'System Administrator at SACOMBANK',
            lede: 'I run SACOMBANK’s digital banking platform on Red Hat OpenShift: about 50 bare-metal nodes and 200 virtual machines, held to a 99.99% uptime SLA.',
            email: 'Email me',
        },
        cluster: {
            title: 'What I look after',
            nodes: 'OpenShift nodes (bare-metal)',
            vms: 'Virtual machines',
            ready: 'Ready',
            running: 'Running',
            low: 'Low load',
            high: 'high load',
            restarting: 'Restarting',
            note: 'The machine counts are real; the load is illustrative.',
            figure: 'Illustrative heatmap: 50 OpenShift bare-metal nodes and 200 virtual machines, one cell per machine, warmer cells are busier.',
        },
        about: {
            title: 'About',
            body: [
                'I’m Thi Tan Thinh, usually 3tee. Since February 2025 I’ve been a System Administrator Specialist at SACOMBANK, looking after the Red Hat OpenShift clusters that run Core Banking services.',
                'Before that I was a Unix Specialist at SACOMBANK and a Cloud Engineer at ACB. Day to day I manage Kubernetes/OpenShift on RHEL, build CI/CD, run monitoring on Prometheus, Elasticsearch and APM, and move older banking applications onto the new platform.',
                'I studied Computer Networking and Data Communications at UIT (University of Information Technology). The line I keep coming back to: "Automate everything, monitor everything, and keep production stable."',
            ],
            facts: [
                ['Now', 'SACOMBANK, since Feb 2025'],
                ['Certified', '4 Red Hat certifications'],
                ['Based in', 'Ho Chi Minh City'],
                ['Work', 'Remote or on-site'],
            ],
        },
        skills: {
            title: 'Skills',
            rows: [
                ['Operating systems', 'RHEL, Ubuntu, CentOS'],
                ['Containers', 'OpenShift, Kubernetes, Docker, Helm, OpenShift Service Mesh 3 (Istio)'],
                ['Middleware', 'IBM MQ, Redis Enterprise, JBoss'],
                ['Monitoring', 'Prometheus, Grafana, ELK Stack, APM, OpenTelemetry'],
                ['Automation', 'Ansible, Terraform'],
                ['CI/CD', 'GitLab CI, GitHub Actions, ArgoCD, Jenkins'],
                ['Networking and security', 'Nginx, HAProxy, iptables, nftables'],
                ['Scripting', 'Bash, Python, Go'],
            ],
        },
        experience: { title: 'Experience' },
        projects: {
            title: 'Projects',
            pipeline: 'Pipeline',
            repo: 'Source on GitHub',
            status: { 'Operational': 'In production', 'In Progress': 'In progress', 'Completed': 'Completed' },
        },
        certs: { title: 'Certifications' },
        contact: {
            title: 'Contact',
            text: 'If you’re hiring for infrastructure, platform or SRE work, or have an OpenShift question, email me. I usually reply within a day.',
            copy: 'Copy address',
            copied: 'Copied',
        },
        footer: { links: 'Elsewhere' },
    },
} as const;
