document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const menuIcon = mobileToggle.querySelector('i');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Toggle burger and close icon
        if (navMenu.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-xmark');
        } else {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking on nav link
    const navLinks = document.querySelectorAll('.nav-link, .nav-btn');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        });
    });

    // 2. Active Header Shadow on Scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 10px 30px -10px rgba(15, 23, 42, 0.08)';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.boxShadow = 'none';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.85)';
        }
    });

    // 3. Stats Counter Animation
    const stats = document.querySelectorAll('.stat-num');
    const animationSpeed = 200; // lower is faster

    const startCounter = (el) => {
        const updateCount = () => {
            const target = parseInt(el.getAttribute('data-val'));
            const count = parseInt(el.innerText);
            
            // Calc increments
            const inc = Math.ceil(target / animationSpeed);

            if (count < target) {
                el.innerText = count + inc > target ? target : count + inc;
                setTimeout(updateCount, 1);
            } else {
                el.innerText = target;
            }
        };
        updateCount();
    };

    // Intersection Observer for counting numbers
    const statsSection = document.querySelector('.stats-container');
    let animated = false;

    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    stats.forEach(stat => startCounter(stat));
                    animated = true;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(statsSection);
    }

    // 4. Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            
            // Simple premium alert
            alert(`감사합니다, ${name}님! 문의사항이 성공적으로 전달되었습니다.\n입력하신 메일(${email})로 곧 연락드리겠습니다.`);
            contactForm.reset();
        });
    }

    // 5. Speech Bubble Toggle on Profile Click
    const heroMedia = document.getElementById('hero-media');
    const speechBubble = document.getElementById('speech-bubble');
    let bubbleTimeout;

    if (heroMedia && speechBubble) {
        heroMedia.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Toggle active class
            speechBubble.classList.toggle('active');
            
            // If activated, auto hide after 3.5 seconds
            if (speechBubble.classList.contains('active')) {
                clearTimeout(bubbleTimeout);
                bubbleTimeout = setTimeout(() => {
                    speechBubble.classList.remove('active');
                }, 3500);
            }
        });

        // Hide speech bubble if user clicks anywhere else
        document.addEventListener('click', () => {
            speechBubble.classList.remove('active');
        });
    }
});
