
document.addEventListener('DOMContentLoaded', () => {

    // 1. Golden Particles
    function createParticles() {
        const particlesContainer = document.getElementById('particles');

        if (!particlesContainer) {
            console.warn('Element #particles was not found.');
            return;
        }

        particlesContainer.replaceChildren();

        const particleCount = 50;
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');

            particle.className = 'particle';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;

            const size = Math.random() * 4 + 2;

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.animationDelay = `${Math.random() * 6}s`;
            particle.style.animationDuration = `${Math.random() * 4 + 4}s`;

            fragment.appendChild(particle);
        }

        particlesContainer.appendChild(fragment);
    }

    // 2. Skills Progress Animation
    const skillsSection = document.getElementById('skills');

    function animateSkillBars() {
        if (!skillsSection) return;

        skillsSection.querySelectorAll('.progress-bar').forEach((bar, index) => {
            const width = bar.dataset.width;

            if (!width) return;

            setTimeout(() => {
                bar.style.width = width;
            }, index * 200);
        });
    }

    if (skillsSection && 'IntersectionObserver' in window) {
        const skillsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillBars();
                    observer.disconnect();
                }
            });
        }, {
            threshold: 0.1
        });

        skillsObserver.observe(skillsSection);
    } else {
        animateSkillBars();
    }

    // 3. Email
    function openEmail() {
        const subject = encodeURIComponent(
            "Hello Diako! Let's collaborate 🌟"
        );

        const body = encodeURIComponent(
            `Hi Diako,

I visited your KoKo portfolio and would like to discuss a project with you.

Project details:
-
-
-

Best regards`
        );

        window.location.href =
            `mailto:diakoahmadzadeh13821391@gmail.com?subject=${subject}&body=${body}`;
    }

    // 4. Instagram
    function openInstagram() {
        window.open(
            'https://www.instagram.com/diykoahmadzade/',
            '_blank',
            'noopener,noreferrer'
        );
    }

    // 5. WhatsApp
    function openWhatsApp() {
        // Assumes your number is +31 06 85680398.
        const phoneNumber = '31685680398';

        const message = encodeURIComponent(
            'Hello Diako! I visited your KoKo portfolio and would like to connect with you.'
        );

        window.open(
            `https://wa.me/${phoneNumber}?text=${message}`,
            '_blank',
            'noopener,noreferrer'
        );
    }

    // 6. Telegram
    function openTelegram() {
        window.open(
            'https://t.me/diakococo',
            '_blank',
            'noopener,noreferrer'
        );
    }

    // 7. Smooth Scroll
    function scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);

        if (!element) {
            console.warn(`Section #${sectionId} was not found.`);
            return;
        }

        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }

    // 8. Mobile Menu
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = !mobileMenu.classList.contains('hidden');

            mobileMenu.classList.toggle('hidden');

            mobileMenuBtn.setAttribute(
                'aria-expanded',
                String(!isOpen)
            );
        });
    }

    // 9. Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', event => {
            const href = anchor.getAttribute('href');

            if (!href || href === '#') {
                event.preventDefault();
                return;
            }

            const target = document.querySelector(href);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            if (mobileMenu) {
                mobileMenu.classList.add('hidden');
            }

            if (mobileMenuBtn) {
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // 10. Golden Mouse Sparkles
    let lastSparkleTime = 0;

    function createGoldenSparkle(x, y) {
        const sparkle = document.createElement('div');

        sparkle.textContent = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;
        sparkle.style.pointerEvents = 'none';
        sparkle.style.fontSize = `${Math.random() * 10 + 16}px`;
        sparkle.style.color = '#d4af37';
        sparkle.style.zIndex = '9999';
        sparkle.style.animation = 'fadeInUp 2s ease-out forwards';

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 2000);
    }

    document.addEventListener('mousemove', event => {
        const now = Date.now();

        if (now - lastSparkleTime < 120) return;
        if (Math.random() <= 0.992) return;

        lastSparkleTime = now;

        createGoldenSparkle(event.clientX, event.clientY);
    });

    // 11. Initialize Particles
    createParticles();

    // 12. Particle Scroll Effect
    const particlesContainer = document.getElementById('particles');
    let isScrollTicking = false;

    if (particlesContainer) {
        window.addEventListener('scroll', () => {
            if (isScrollTicking) return;

            isScrollTicking = true;

            window.requestAnimationFrame(() => {
                const speed = window.scrollY * 0.5;

                particlesContainer.style.transform =
                    `translateY(${speed}px)`;

                isScrollTicking = false;
            });
        }, { passive: true });
    }

    // 13. Reduced Motion Support
    if (
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
        document.documentElement.classList.add('reduce-motion');
    }

    // 14. Global Functions
    window.openEmail = openEmail;
    window.openInstagram = openInstagram;
    window.openWhatsApp = openWhatsApp;
    window.openTelegram = openTelegram;
    window.scrollToSection = scrollToSection;

    console.log('KoKo Portfolio JavaScript loaded successfully!');

});
