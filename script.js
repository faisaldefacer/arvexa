document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const header = document.getElementById('header');
    const menuBtn = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Theme Switcher (Dark / Light)
    const applyTheme = (theme) => {
        const isLight = theme === 'light';
        if (isLight) {
            root.setAttribute('data-theme', 'light');
        } else {
            root.removeAttribute('data-theme');
        }
        if (themeToggle) {
            themeToggle.setAttribute(
                'aria-label',
                isLight ? 'Aktifkan mode gelap' : 'Aktifkan mode terang'
            );
            themeToggle.setAttribute('aria-pressed', String(isLight));
        }
    };

    const savedTheme = (() => {
        try {
            return localStorage.getItem('arvexa-theme');
        } catch (e) {
            return null;
        }
    })();
    applyTheme(savedTheme === 'light' ? 'light' : 'dark');

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            applyTheme(next);
            try {
                localStorage.setItem('arvexa-theme', next);
            } catch (e) {}
        });
    }

    // Sticky Header & Active Section Nav
    const sections = document.querySelectorAll('main section[id]');
    const updateScrollState = () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        const scrollPos = window.scrollY + 140;
        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    };

    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();

    // Mobile Menu Toggle
    if (menuBtn && navMenu) {
        const icon = menuBtn.querySelector('i');
        const toggleMenu = (forceClose = false) => {
            const isOpen = forceClose ? false : !navMenu.classList.contains('active');
            navMenu.classList.toggle('active', isOpen);
            menuBtn.setAttribute('aria-expanded', String(isOpen));
            if (icon) {
                icon.classList.toggle('fa-bars', !isOpen);
                icon.classList.toggle('fa-xmark', isOpen);
            }
        };

        menuBtn.addEventListener('click', () => toggleMenu());
        navLinks.forEach(link => link.addEventListener('click', () => toggleMenu(true)));
    }

    // Hero Console Tabs
    const consoleTabs = document.querySelectorAll('.c-tab');
    const consolePanes = document.querySelectorAll('.console-pane');

    consoleTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;
            consoleTabs.forEach(t => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });
            consolePanes.forEach(pane => {
                pane.classList.toggle('active', pane.id === `pane-${target}`);
            });
        });
    });

    // Portfolio Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const pfCards = document.querySelectorAll('.pf-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterBtns.forEach(b => b.classList.toggle('active', b === btn));
            pfCards.forEach(card => {
                const match = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('is-hidden', !match);
            });
        });
    });

    // Case Study Modal Data
    const caseStudies = {
        web: {
            img: 'images/portfolio-web.jpg',
            tag: 'Web Development • B2B Enterprise',
            title: 'E-Commerce Platform B2B',
            desc: 'Pembangunan portal perdagangan B2B skala enterprise dengan integrasi sistem ERP secara real-time, optimasi caching tingkat lanjut, dan dashboard analitik eksekutif berkecepatan tinggi.',
            highlights: ['Load Time 0.8s', 'ERP API Sync', 'SEO Architecture', '99.98% Uptime']
        },
        app: {
            img: 'images/portfolio-app.jpg',
            tag: 'Application Development • iOS & Android',
            title: 'Smart POS & Finance Mobile',
            desc: 'Aplikasi mobile lintas platform untuk manajemen kasir multi-cabang, pemantauan inventori otomatis, serta laporan arus kas real-time berbasis cloud bagi jaringan ritel modern.',
            highlights: ['120+ Outlet Aktif', 'Offline-First Sync', 'Cloud Reporting', 'Role-Based Access']
        },
        design: {
            img: 'images/portfolio-design.jpg',
            tag: 'Design & Creative • Brand & UI/UX',
            title: 'Rebranding & Design System FinTech',
            desc: 'Perombakan identitas visual menyeluruh mencakup logo, brand guidelines, serta design system UI/UX yang menghadirkan kesan modern, elegan, dan kredibel bagi pengguna finansial.',
            highlights: ['+65% Brand Trust', 'Full Design System', 'Interactive Prototype', 'Brand Guidelines']
        },
        marketing: {
            img: 'images/portfolio-marketing.jpg',
            tag: 'Digital Marketing • Growth & Analytics',
            title: 'Kampanye Konversi Skala Nasional',
            desc: 'Implementasi strategi SEO teknis, optimasi landing page, serta kampanye iklan terukur lintas kanal yang mendongkrak konversi brand ritel hingga 300% dalam 90 hari.',
            highlights: ['3.0x Konversi', '-32% CPA', '154K Leads Baru', 'Live Attribution']
        },
        security: {
            img: 'images/portfolio-security.jpg',
            tag: 'Cyber Security • Audit & PenTest',
            title: 'Audit Keamanan & PenTest Perbankan',
            desc: 'Pengujian penetrasi mendalam (OWASP & Network Audit), pemetaan topologi kerentanan, serta penguatan firewall dan SOC monitoring untuk melindungi data transaksi sensitif.',
            highlights: ['Zero Critical Gaps', 'OWASP Compliant', 'WAF & Hardening', '24/7 SOC Alert']
        },
        ai: {
            img: 'images/portfolio-ai.jpg',
            tag: 'AI Automation • LLM & Workflow',
            title: 'Intelligent AI Agent & Workflow Suite',
            desc: 'Implementasi agen AI otonom berbasis LLM & RAG yang terhubung langsung ke WhatsApp Business, CRM, dan database internal untuk menjawab pelanggan, memproses dokumen, serta sinkronisasi laporan otomatis 24/7.',
            highlights: ['70% Hemat Waktu', '24/7 AI Agent', 'RAG Knowledge Base', 'CRM & WA Sync']
        }
    };

    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalImg = document.getElementById('modal-img');
    const modalTag = document.getElementById('modal-tag');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalHighlights = document.getElementById('modal-highlights');
    const modalWaLink = document.getElementById('modal-wa-link');

    const openProjectModal = (key) => {
        const data = caseStudies[key];
        if (!data || !modal) return;

        modalImg.src = data.img;
        modalImg.alt = data.title;
        modalTag.textContent = data.tag;
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.desc;
        modalHighlights.innerHTML = data.highlights.map(item => `<span>${item}</span>`).join('');

        const waMsg = encodeURIComponent(`Halo Arvexa Digital Solution, saya tertarik berdiskusi mengenai studi kasus "${data.title}".`);
        modalWaLink.href = `https://wa.me/6289678306400?text=${waMsg}`;

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeProjectModal = () => {
        if (!modal) return;
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-project]').forEach(el => {
        if (el.tagName === 'BUTTON') {
            el.addEventListener('click', () => openProjectModal(el.dataset.project));
        }
    });

    if (modalClose) modalClose.addEventListener('click', closeProjectModal);
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeProjectModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
            closeProjectModal();
        }
    });

    // Consultation Form -> WhatsApp Redirect
    const consultForm = document.getElementById('consultation-form');
    if (consultForm) {
        consultForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('c-name').value.trim();
            const company = document.getElementById('c-company').value.trim();
            const service = document.getElementById('c-service').value;
            const message = document.getElementById('c-message').value.trim();

            const lines = [
                'Halo Arvexa Digital Solution,',
                `Nama: ${name}`,
                company ? `Perusahaan/Brand: ${company}` : null,
                `Layanan: ${service}`,
                `Kebutuhan: ${message}`
            ].filter(Boolean).join('\n');

            const url = `https://wa.me/6289678306400?text=${encodeURIComponent(lines)}`;
            window.open(url, '_blank', 'noopener');
        });
    }

    // Scroll Reveal Observer
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealEls.forEach(el => observer.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('appear'));
    }
});
