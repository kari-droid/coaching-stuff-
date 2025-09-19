document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Button interactions
    const primaryButtons = document.querySelectorAll('.primary-button');
    const secondaryButtons = document.querySelectorAll('.secondary-button');

    primaryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add a gentle animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);

            // For demo purposes - in real app this would redirect to registration
            showRegistrationModal();
        });
    });

    secondaryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Scroll to about section for "Learn More"
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                aboutSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add subtle animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.value-card, .testimonial, .step');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Mobile menu toggle (for smaller screens)
    const nav = document.querySelector('.nav');
    const navMenu = document.querySelector('.nav-menu');

    // Add mobile menu button if needed
    if (window.innerWidth <= 768) {
        addMobileMenuToggle();
    }

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth <= 768 && !document.querySelector('.mobile-menu-toggle')) {
            addMobileMenuToggle();
        } else if (window.innerWidth > 768 && document.querySelector('.mobile-menu-toggle')) {
            removeMobileMenuToggle();
        }
    });

    function addMobileMenuToggle() {
        // Create mobile menu toggle button
        const mobileToggle = document.createElement('button');
        mobileToggle.className = 'mobile-menu-toggle';
        mobileToggle.innerHTML = '☰';
        mobileToggle.style.cssText = `
            background: none;
            border: none;
            font-size: 1.5rem;
            color: var(--primary-blue);
            cursor: pointer;
            padding: 0.5rem;
            display: block;
        `;

        // Insert before nav menu
        nav.insertBefore(mobileToggle, navMenu);

        // Toggle menu visibility
        mobileToggle.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'none' ? 'flex' : 'none';
        });

        // Hide menu initially on mobile
        navMenu.style.display = 'none';
    }

    function removeMobileMenuToggle() {
        const toggle = document.querySelector('.mobile-menu-toggle');
        if (toggle) {
            toggle.remove();
            navMenu.style.display = 'flex';
        }
    }

    // Registration modal (demo purposes)
    function showRegistrationModal() {
        // Create modal overlay
        const modalOverlay = document.createElement('div');
        modalOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        `;

        // Create modal content
        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white;
            padding: 3rem;
            border-radius: 15px;
            max-width: 500px;
            width: 90%;
            text-align: center;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        `;

        modalContent.innerHTML = `
            <h3 style="color: var(--primary-blue); margin-bottom: 1rem;">Welcome to One Lev!</h3>
            <p style="margin-bottom: 2rem; color: var(--text-medium);">
                Thank you for your interest in joining our community. In a real application,
                this would redirect you to our registration process where you can create your profile
                and start connecting with other Jewish singles.
            </p>
            <button class="primary-button" onclick="this.closest('.modal-overlay').remove()">
                Got it!
            </button>
            <br><br>
            <small style="color: var(--text-light);">This is a demo website created to showcase the design and concept.</small>
        `;

        modalOverlay.className = 'modal-overlay';
        modalOverlay.appendChild(modalContent);
        document.body.appendChild(modalOverlay);

        // Close modal when clicking overlay
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                modalOverlay.remove();
            }
        });
    }

    // Add some interactive feedback to cards
    const cards = document.querySelectorAll('.value-card, .testimonial, .step');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Gentle parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');

        if (hero && scrolled < hero.offsetHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
});