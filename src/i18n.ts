// Two locales: Vietnamese at /, English at /en/.
export const langs = ['vi', 'en'] as const;
export type Lang = (typeof langs)[number];

export const homePath: Record<Lang, string> = { vi: '/', en: '/en/' };

// Content entries live in <collection>/<lang>/<slug>.md
export const inLang = (lang: Lang) => (entry: { id: string }) => entry.id.startsWith(`${lang}/`);

export const ui = {
    vi: {
        title: 'Thi Tan Thinh (3tee) — System Admin & Platform Engineer Portfolio',
        description: 'Portfolio của Thi Tan Thinh (3tee), System Administrator tại SACOMBANK. Vận hành digital banking trên OpenShift, Kubernetes và RHEL, cùng mảng observability.',
        skip: 'Bỏ qua phần mở đầu',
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
            lede: 'Mình giữ cho nền tảng ngân hàng số của SACOMBANK chạy êm trên Red Hat OpenShift, với khoảng 50 node bare-metal và 200 máy ảo.',
            contact: 'Liên hệ với mình',
            projects: 'Xem dự án',
            vms: 'Máy ảo',
            stats: [
                ['Uptime SLA', '99,99%'],
                ['Kinh nghiệm', '3+ năm'],
                ['Chứng chỉ Red Hat', '4'],
                ['Ngân hàng đã làm', 'SACOMBANK, ACB'],
            ],
        },
        fleet: {
            title: 'Bản vẽ đội máy: khoảng 50 node OpenShift bare-metal quanh control plane và khoảng 200 máy ảo bên ngoài',
            nodes: '~50 node bare-metal',
            vms: '~200 máy ảo',
        },
        footer: { sign: 'Thi Tan Thinh, TP. Hồ Chí Minh', links: 'Liên kết', note: 'Mọi hệ thống đang chạy bình thường.' },
    },
    en: {
        title: 'Thi Tan Thinh (3tee) — System Admin & Platform Engineer Portfolio',
        description: 'Portfolio of Thi Tan Thinh (3tee), System Administrator at SACOMBANK. Running digital banking on OpenShift, Kubernetes and RHEL, plus the observability around it.',
        skip: 'Skip the intro',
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
            lede: 'I keep SACOMBANK’s digital banking platform running smoothly on Red Hat OpenShift, across about 50 bare-metal nodes and 200 virtual machines.',
            contact: 'Get in touch',
            projects: 'See projects',
            vms: 'Virtual machines',
            stats: [
                ['Uptime SLA', '99.99%'],
                ['Experience', '3+ years'],
                ['Red Hat certifications', '4'],
                ['Banks', 'SACOMBANK, ACB'],
            ],
        },
        fleet: {
            title: 'Drawing of the fleet: about 50 OpenShift bare-metal nodes around the control plane, with about 200 virtual machines outside them',
            nodes: '~50 bare-metal nodes',
            vms: '~200 VMs',
        },
        footer: { sign: 'Thi Tan Thinh, Ho Chi Minh City', links: 'Links', note: 'All systems operational.' },
    },
} as const;
