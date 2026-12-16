/* ==========================================
   Creative Tech Portfolio - Hisham Muhaneed
   JavaScript - All Interactive Features
   ========================================== */

/* =====================
   i18n Translations
===================== */
const translations = {
    en: {
        page_title: 'Hisham Muhaneed | Python Developer & IT Leader',
        loader: 'Loading Creative Tech Portfolio...',
        nav_home: 'Home',
        nav_about: 'About',
        nav_skills: 'Skills',
        nav_projects: 'Projects',
        nav_certificates: 'Certificates',
        nav_contact: 'Contact',
        hero_badge: "Hello, I'm",
        hero_sub1: 'Python Developer',
        hero_sub2: 'IT Management Leader',
        hero_desc: 'Passionate about technology, building innovative solutions, and leading teams towards a smarter future. Skilled in Python, AI, databases, and digital transformation.',
        hero_btn1: 'View My Projects',
        hero_btn2: 'Contact Me',
        hero_quote: 'Code • Innovate • Lead',
        skills_title: 'My Skills',
        skills_badge: 'Expertise',
        stat_projects: 'Projects',
        stat_years: 'Years Experience',
        stat_leadership: 'Team Leadership',
        stat_ach: 'Achievements',
        proj_title: 'Featured Projects',
        proj_explore: 'Explore All Projects',
        filter_all: 'All Projects',
        filter_ai: 'AI & Python',
        filter_web: 'Web Apps',
        filter_community: 'Community & Clubs',
        filter_business: 'Business',
        p1_badge: 'AI / Python',
        p1_title: 'Fire Detection using AI',
        p1_desc: 'CNN + LSTM Hybrid Model for real-time computer vision fire and hazard detection.',
        p2_badge: 'Full Stack',
        p2_title: 'Hall Booking Platform',
        p2_desc: 'Modern electronic booking system for managing event venues and scheduling.',
        p3_badge: 'React App',
        p3_title: 'StreamVibe',
        p3_desc: 'Modern video streaming and media discovery web platform with rich UI.',
        p4_badge: 'Leadership',
        p4_title: 'Future Students Club',
        p4_desc: 'Student community platform dedicated to tech workshops, learning, and collaboration.',
        p5_badge: 'Media & Marketing',
        p5_title: 'Dream Media',
        p5_desc: 'Marketing & media solutions platform for brands and businesses.',
        p6_badge: 'Portfolio',
        p6_title: 'Mostafa Muwafaq',
        p6_desc: 'Business trainer personal portfolio and professional showcase.',
        p7_badge: 'Corporate',
        p7_title: 'Dream Media Company',
        p7_desc: 'Company website with services and portfolio for a media agency.',
        p8_badge: 'Bio Link',
        p8_title: 'FTSC Bio Link',
        p8_desc: 'Personal bio link page for the Future Technology Students Club.',
        p9_badge: 'Event System',
        p9_title: 'Workshop Registration',
        p9_desc: 'Online event registration and management system for workshops.',
        p10_badge: 'E-Learning',
        p10_title: 'Code Academy',
        p10_desc: 'Programming education platform for learning and practicing code.',
        p11_badge: 'Tech Store',
        p11_title: 'LapStation',
        p11_desc: 'Laptop store and tech services e-commerce platform.',
        p12_badge: 'Business',
        p12_title: 'Golden Galaxy',
        p12_desc: 'Business solutions and digital services platform.',
        view_proj: 'View Project',
        about_title: 'About Me',
        about_p1: "I'm Hisham Muhaneed, an Information Technology Management graduate (Administrative Technical College), with a strong interest in programming, AI, databases, and building impactful digital solutions.",
        about_p2: 'Passionate about developing tech projects, organizing educational workshops, and contributing to building a tech community that helps students level up their skills.',
        learn_more: 'Learn More',
        ach_title: 'My Achievements',
        ach_badge: 'Verified',
        ach1: 'Founder of Future Technology Students Club',
        ach2: 'Workshops & Training Organizer (Technical College)',
        ach3: 'Google Developer Student Clubs (GDSC) Member & Contributor',
        ach4: 'CS50 Harvard Computer Science Certificate (Mega Academy)',
        ach5: 'Machine Learning & Python Programming Certifications',
        contact_title: 'Get In Touch',
        contact_sub: "Let's work together! Feel free to reach out for collaborations or inquiries.",
        contact_email: 'Email',
        contact_phone: 'Phone',
        form_name: 'Your Full Name',
        form_email: 'Your Email Address',
        form_subject: 'Subject',
        form_msg: 'Your Message...',
        send_msg: 'Send Message',
        form_err_fields: 'Please fill in all required fields.',
        form_err_email: 'Please enter a valid email address.',
        form_ok: 'Your message is being sent via your email client. Thank you!',
        footer_sub: 'Python Developer & IT Management Leader',
        footer_quick: 'Quick Links',
        footer_connect: 'Connect',
        footer_copyright: '© 2026 Hisham Muhaneed. All rights reserved. Built with Creative Tech Style.',
        modal_title: 'My Achievements & Certificates',
        modal_c1: 'Future Technology Students Club',
        modal_c1s: 'Founder & Leadership Experience',
        modal_c2: "CS50 - Harvard's Computer Science",
        modal_c2s: 'Mega Academy • 2023-2024',
        modal_c3: 'Python Programming Foundations',
        modal_c3s: 'Technical College Course • 2021-2022',
        modal_c4: 'Machine Learning Course',
        modal_c4s: 'GDSC UOT • 2023-2024',
        modal_c5: 'Object-Oriented Programming (OOP)',
        modal_c5s: 'GDSC UOT • 2023-2024',
        modal_c6: 'Volunteer Appreciation Certificate',
        modal_c6s: 'Partnership with HCD MENA',
    },
    ar: {
        page_title: 'هشام مهند | مطور بايثون وقائد تقني',
        loader: 'جارٍ تحميل معرض الأعمال...',
        nav_home: 'الرئيسية',
        nav_about: 'نبذة عني',
        nav_skills: 'المهارات',
        nav_projects: 'المشاريع',
        nav_certificates: 'الشهادات',
        nav_contact: 'تواصل',
        hero_badge: 'مرحباً، أنا',
        hero_sub1: 'مطوّر بايثون',
        hero_sub2: 'قائد إدارة تقنية المعلومات',
        hero_desc: 'شغوف بالتكنولوجيا، بناء حلول مبتكرة، والقيادة نحو مستقبل أذكى. مهارة في بايثون، الذكاء الاصطناعي، قواعد البيانات، والتحول الرقمي.',
        hero_btn1: 'استعرض مشاريعي',
        hero_btn2: 'تواصل معي',
        hero_quote: 'برمجة • ابتكار • قيادة',
        skills_title: 'مهاراتي',
        skills_badge: 'الخبرة',
        stat_projects: 'مشاريع',
        stat_years: 'سنوات خبرة',
        stat_leadership: 'قيادة فرق',
        stat_ach: 'إنجازات',
        proj_title: 'مشاريع مميزة',
        proj_explore: 'استعرض كل المشاريع',
        filter_all: 'كل المشاريع',
        filter_ai: 'ذكاء اصطناعي وبايثون',
        filter_web: 'تطبيقات ويب',
        filter_community: 'مجتمع وأندية',
        filter_business: 'أعمال تجارية',
        p1_badge: 'ذكاء اصطناعي / بايثون',
        p1_title: 'كشف الحرائق بالذكاء الاصطناعي',
        p1_desc: 'نموذج هجين CNN + LSTM للكشف الفوري عن الحرائق والمخاطر باستخدام الرؤية الحاسوبية.',
        p2_badge: 'تقنية كاملة',
        p2_title: 'منصة حجز القاعات',
        p2_desc: 'نظام إلكتروني حديث لحجز قاعات الفعاليات وتنظيم الجداول الزمنية.',
        p3_badge: 'تطبيق React',
        p3_title: 'StreamVibe',
        p3_desc: 'منصة بث فيديو واكتشاف وسائط حديثة بواجهة غنية.',
        p4_badge: 'قيادة',
        p4_title: 'نادي طلاب المستقبل',
        p4_desc: 'منصة مجتمع طلابي مكرسة للورش التقنية والتعلم والتعاون.',
        p5_badge: 'وسائط وتسويق',
        p5_title: 'ديروم ميديا',
        p5_desc: 'منصة حلول تسويقية وإعلامية للعلامات التجارية والشركات.',
        p6_badge: 'سيرة ذاتية',
        p6_title: 'مصطفى موفق',
        p6_desc: 'معرض أعمال شخصية للمدرّب في مجال الأعمال.',
        p7_badge: 'شركات',
        p7_title: 'ديروم ميديا كومباني',
        p7_desc: 'موقع شركة خدمات إعلانية مع معرض أعمال وحلول.',
        p8_badge: 'لينك حي',
        p8_title: 'FTSC Bio Link',
        p8_desc: 'صفحة روابط شخصية لنادي طلاب التقنية المستقبل.',
        p9_badge: 'نظام فعاليات',
        p9_title: 'تسجيل الورش',
        p9_desc: 'نظام تسجيل وإدارة فعاليات الورش التدريبية إلكترونياً.',
        p10_badge: 'تعليم رقمي',
        p10_title: 'أكاديمية الكود',
        p10_desc: 'منصة تعليم برمجيات لتعلم وممارسة الكود.',
        p11_badge: 'متجر تقني',
        p11_title: 'LapStation',
        p11_desc: 'منصة تجارة إلكترونية لمتجر لابتوبات وخدمات تقنية.',
        p12_badge: 'أعمال',
        p12_title: 'Golden Galaxy',
        p12_desc: 'منصة حلول أعمال وخدمات رقمية متكاملة.',
        view_proj: 'عرض المشروع',
        about_title: 'نبذة عني',
        about_p1: 'أنا هشام مهند هشام، خريج إدارة تقنية المعلومات (كلية التقنية الإدارية)، لدي اهتمام كبير بالبرمجة، الذكاء الاصطناعي، قواعد البيانات، وإنشاء حلول رقمية مؤثرة.',
        about_p2: 'أهتم بتطوير المشاريع التقنية وتنظيم الورش التعليمية والمساهمة في بناء مجتمع تقني يساعد الطلاب على تطوير مهاراتهم.',
        learn_more: 'اعرف المزيد',
        ach_title: 'إنجازاتي',
        ach_badge: 'موثّق',
        ach1: 'مؤسس نادي طلاب التقنية المستقبل',
        ach2: 'منظّم للورش والدورات التدريبية (الكلية التقنية)',
        ach3: 'عضو وساهم في أندية مطوري جوجل الطلابية (GDSC)',
        ach4: 'شهادة CS50 علوم الحاسوب من هارفارد (ميجا أكاديمي)',
        ach5: 'شهادات في التعلم الآلي وبرمجة بايثون',
        contact_title: 'تواصل معي',
        contact_sub: 'لنعمل معاً! لا تتردد في التواصل للتعاون أو الاستفسارات.',
        contact_email: 'البريد الإلكتروني',
        contact_phone: 'الهاتف',
        form_name: 'الاسم الكامل',
        form_email: 'البريد الإلكتروني',
        form_subject: 'الموضوع',
        form_msg: 'رسالتك...',
        send_msg: 'أرسل الرسالة',
        form_err_fields: 'يرجى ملء جميع الحقول المطلوبة.',
        form_err_email: 'يرجى إدخال بريد إلكتروني صالح.',
        form_ok: 'تم إرسال رسالتك عبر تطبيق البريد الخاص بك. شكراً لك!',
        footer_sub: 'مطوّر بايثون وقائد إدارة تقنية المعلومات',
        footer_quick: 'روابط سريعة',
        footer_connect: 'تواصل',
        footer_copyright: '© 2026 هشام مهند. جميع الحقوق محفوظة. صُمم بأسلوب Creative Tech.',
        modal_title: 'إنجازاتي وشهاداتي',
        modal_c1: 'نادي طلاب التقنية المستقبل',
        modal_c1s: 'مؤسس وخبرة في القيادة',
        modal_c2: 'CS50 - علوم الحاسوب من هارفارد',
        modal_c2s: 'ميجا أكاديمي • 2023-2024',
        modal_c3: 'أساسيات برمجة بايثون',
        modal_c3s: 'دورة الكلية التقنية • 2021-2022',
        modal_c4: 'دورة التعلم الآلي',
        modal_c4s: 'GDSC UOT • 2023-2024',
        modal_c5: 'البرمجة كائنية التوجه (OOP)',
        modal_c5s: 'GDSC UOT • 2023-2024',
        modal_c6: 'شهادة تقدير تطوعية',
        modal_c6s: 'شراكة مع HCD MENA',
    }
};

document.addEventListener('DOMContentLoaded', () => {

    /* =====================
       0. Language Toggle (EN/AR)
    ====================== */
    const langToggle = document.getElementById('langToggle');
    const htmlElement = document.documentElement;
    const pageTitle = document.getElementById('pageTitle');

    const savedLang = localStorage.getItem('lang') || 'en';
    applyLanguage(savedLang);

    langToggle.addEventListener('click', () => {
        const current = htmlElement.getAttribute('lang');
        const newLang = current === 'en' ? 'ar' : 'en';
        applyLanguage(newLang);
    });

    function applyLanguage(lang) {
        const t = translations[lang];
        htmlElement.setAttribute('lang', lang);
        htmlElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        localStorage.setItem('lang', lang);

        // Update button label
        langToggle.textContent = lang === 'en' ? 'عربي' : 'EN';

        // Update page title
        pageTitle.textContent = t.page_title;

        // Translate all data-i18n elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key] !== undefined) el.textContent = t[key];
        });

        // Translate placeholders
        document.querySelectorAll('[data-i18n-ph]').forEach(el => {
            const key = el.getAttribute('data-i18n-ph');
            if (t[key] !== undefined) el.placeholder = t[key];
        });
    }

    /* =====================
       1. Loading Screen
    ====================== */
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('fade-out');
        }, 1500);
    });

    /* =====================
       2. Scroll Progress Bar
    ====================== */
    const scrollProgress = document.getElementById('scrollProgress');

    const updateScrollProgress = () => {
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTop / scrollHeight) * 100;
        scrollProgress.style.width = scrolled + '%';
    };

    window.addEventListener('scroll', updateScrollProgress);

    /* =====================
       3. Theme Toggle (Dark/Light) with localStorage
    ====================== */
    const themeToggle = document.getElementById('themeToggle');

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    /* =====================
       4. Mobile Navigation Toggle
    ====================== */
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const spans = mobileToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    /* =====================
       5. Smooth Scroll Navigation
    ====================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            if (targetId === '#home') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                closeMobileMenu();
                return;
            }

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                closeMobileMenu();
            }
        });
    });

    function closeMobileMenu() {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const spans = mobileToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }

    /* =====================
       6. Active Link Highlight on Scroll
    ====================== */
    const sections = document.querySelectorAll('section[id], .skills-card');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSection = 'home';
        const heroSection = document.getElementById('home');
        if (heroSection && window.scrollY < heroSection.offsetTop + heroSection.offsetHeight - 200) {
            currentSection = 'home';
        } else {
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionId = section.id;
                if (sectionId && sectionTop <= window.scrollY) {
                    currentSection = sectionId;
                }
            });
        }
        navLinks.forEach(link => {
            link.classList.remove('active');
            const linkHref = link.getAttribute('href');
            if (linkHref === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    });

    /* =====================
       7. Scroll Reveal Animations (IntersectionObserver)
    ====================== */
    const revealElements = document.querySelectorAll('[data-aos]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
        revealElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    } else {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const direction = entry.target.getAttribute('data-aos');
                    const delay = entry.target.getAttribute('data-aos-delay') || 0;
                    setTimeout(() => {
                        switch(direction) {
                            case 'fade-up':
                                entry.target.style.opacity = '1';
                                entry.target.style.transform = 'translateY(0)';
                                break;
                            case 'fade-right':
                                entry.target.style.opacity = '1';
                                entry.target.style.transform = 'translateX(0)';
                                break;
                            case 'fade-left':
                                entry.target.style.opacity = '1';
                                entry.target.style.transform = 'translateX(0)';
                                break;
                            default:
                                entry.target.style.opacity = '1';
                                entry.target.style.transform = 'none';
                        }
                    }, parseInt(delay));
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => {
            const direction = el.getAttribute('data-aos');
            el.style.opacity = '0';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            switch(direction) {
                case 'fade-up':
                    el.style.transform = 'translateY(40px)';
                    break;
                case 'fade-right':
                    el.style.transform = 'translateX(-40px)';
                    break;
                case 'fade-left':
                    el.style.transform = 'translateX(40px)';
                    break;
            }
            revealObserver.observe(el);
        });
    }

    /* =====================
       8. Animated Statistics Counters
    ====================== */
    const statNumbers = document.querySelectorAll('.stat-number');

    const animateCounter = (element, target) => {
        let current = 0;
        const increment = target / 60;
        const suffix = element.innerHTML.includes('+') ? '+' : (element.innerHTML.includes('%') ? '%' : '');
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.innerText = Math.ceil(current) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                element.innerText = target + suffix;
            }
        };
        updateCounter();
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                if (target !== NaN && !entry.target.hasAttribute('data-animated')) {
                    animateCounter(entry.target, target);
                    entry.target.setAttribute('data-animated', 'true');
                    statsObserver.unobserve(entry.target);
                }
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => statsObserver.observe(num));

    /* =====================
       9. Project Category Filtering
    ====================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease-in-out';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
    `;
    document.head.appendChild(style);

    /* =====================
       10. Certificate Modal (language-aware)
    ====================== */
    const exploreAllBtn = document.getElementById('exploreAllBtn');

    exploreAllBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openCertificateModal();
    });

    function openCertificateModal() {
        const lang = htmlElement.getAttribute('lang');
        const t = translations[lang];

        const modal = document.createElement('div');
        modal.className = 'certificate-modal';
        modal.dir = lang === 'ar' ? 'rtl' : 'ltr';
        modal.innerHTML = `
            <div class="modal-content glass-card">
                <div class="modal-header">
                    <h3>${t.modal_title}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="cert-item">
                        <i class="fa-solid fa-award"></i>
                        <div>
                            <strong>${t.modal_c1}</strong>
                            <span>${t.modal_c1s}</span>
                        </div>
                    </div>
                    <div class="cert-item">
                        <i class="fa-solid fa-graduation-cap"></i>
                        <div>
                            <strong>${t.modal_c2}</strong>
                            <span>${t.modal_c2s}</span>
                        </div>
                    </div>
                    <div class="cert-item">
                        <i class="fa-solid fa-code"></i>
                        <div>
                            <strong>${t.modal_c3}</strong>
                            <span>${t.modal_c3s}</span>
                        </div>
                    </div>
                    <div class="cert-item">
                        <i class="fa-solid fa-robot"></i>
                        <div>
                            <strong>${t.modal_c4}</strong>
                            <span>${t.modal_c4s}</span>
                        </div>
                    </div>
                    <div class="cert-item">
                        <i class="fa-solid fa-object-group"></i>
                        <div>
                            <strong>${t.modal_c5}</strong>
                            <span>${t.modal_c5s}</span>
                        </div>
                    </div>
                    <div class="cert-item">
                        <i class="fa-solid fa-shield-halved"></i>
                        <div>
                            <strong>${t.modal_c6}</strong>
                            <span>${t.modal_c6s}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        const modalStyle = document.createElement('style');
        modalStyle.innerHTML = `
            .certificate-modal {
                position: fixed;
                top: 0; left: 0; right: 0; bottom: 0;
                background: rgba(0,0,0,0.8);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 2000;
                animation: fadeIn 0.3s ease;
                padding: 20px;
            }
            .certificate-modal .modal-content {
                max-width: 500px;
                width: 100%;
                max-height: 85vh;
                overflow-y: auto;
                padding: 30px;
                direction: inherit;
            }
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            }
            .modal-header h3 {
                font-size: 1.4rem;
                color: var(--text-main);
            }
            .modal-close {
                background: none;
                border: 1px solid var(--card-border);
                color: var(--text-main);
                font-size: 1.5rem;
                width: 35px;
                height: 35px;
                border-radius: 50%;
                cursor: pointer;
                transition: var(--transition-smooth);
            }
            .modal-close:hover {
                background: var(--accent-orange);
                color: #FFF;
                border-color: var(--accent-orange);
            }
            .cert-item {
                display: flex;
                align-items: flex-start;
                gap: 15px;
                padding: 15px;
                background: rgba(11, 20, 36, 0.4);
                border: 1px solid var(--card-border);
                border-radius: 12px;
                margin-bottom: 12px;
                transition: var(--transition-smooth);
            }
            .cert-item:hover {
                border-color: var(--glow-blue);
            }
            .cert-item > i {
                font-size: 1.5rem;
                color: var(--glow-blue);
                margin-top: 3px;
            }
            .cert-item strong {
                display: block;
                color: var(--text-main);
                font-size: 0.95rem;
                margin-bottom: 4px;
            }
            .cert-item span {
                color: var(--text-secondary);
                font-size: 0.85rem;
            }
        `;
        document.head.appendChild(modalStyle);

        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
            modalStyle.remove();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
                modalStyle.remove();
            }
        });

        document.body.style.overflow = 'hidden';
        modal.addEventListener('remove', () => {
            document.body.style.overflow = '';
        });
    }

    /* =====================
       11. Contact Form Validation (language-aware)
    ====================== */
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const lang = htmlElement.getAttribute('lang');
        const t = translations[lang];

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !subject || !message) {
            formFeedback.textContent = t.form_err_fields;
            formFeedback.className = 'form-feedback error';
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            formFeedback.textContent = t.form_err_email;
            formFeedback.className = 'form-feedback error';
            return;
        }

        const mailtoLink = `mailto:hisham2004it@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}\n\nFrom: ${name} (${email})`;
        window.location.href = mailtoLink;

        formFeedback.textContent = t.form_ok;
        formFeedback.className = 'form-feedback success';
        contactForm.reset();

        setTimeout(() => {
            formFeedback.className = 'form-feedback';
        }, 5000);
    });

    /* =====================
       12. Back to Top Button
    ====================== */
    const backToTop = document.getElementById('backToTop');

    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', () => {
        backToTop.style.opacity = window.scrollY > 300 ? '1' : '0.5';
    });

});
