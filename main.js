// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu on hamburger click
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Smooth scroll enhancement
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Change navbar appearance on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    }
});

// Add active state to nav links based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').split('#')[1] === current) {
            link.style.color = 'var(--primary-color)';
        } else {
            link.style.color = '';
        }
    });
});

// Initialize on page load
window.addEventListener('load', () => {
    document.querySelectorAll('.hero-content > *').forEach((el, index) => {
        el.style.opacity = '1';
    });
});

// =====================
// ANIMATIONS - Intersection Observer
// =====================

// Create Intersection Observer for scroll-triggered animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

// Observer for menu items (staggered fade-in-up)
const menuObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('animate');
            }, index * 150); // Stagger delay
        }
    });
}, observerOptions);

// Observe all menu items
document.querySelectorAll('.menu-item').forEach(item => {
    menuObserver.observe(item);
});

// Observer for about section
const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate about-text
            document.querySelector('.about-text').classList.add('animate');
            
            // Animate features with stagger
            document.querySelectorAll('.feature').forEach((feature, index) => {
                setTimeout(() => {
                    feature.classList.add('animate');
                }, index * 150);
            });
        }
    });
}, observerOptions);

// Observe about section
const aboutSection = document.querySelector('.about');
if (aboutSection) {
    aboutObserver.observe(aboutSection);
}

// Observer for side items (alternating slide-in)
const sideObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sideItems = entry.target.querySelectorAll('.side-list-item');
            sideItems.forEach((item, index) => {
                // Alternate between left and right animations
                const animationClass = index % 2 === 0 ? 'animate-left' : 'animate-right';
                setTimeout(() => {
                    item.classList.add(animationClass);
                }, index * 100);
            });
        }
    });
}, observerOptions);

// Observe all side rows
document.querySelectorAll('.side-row').forEach(row => {
    sideObserver.observe(row);
});

// Observer for store info
const storeInfoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe store info
const storeInfo = document.querySelector('.store-info');
if (storeInfo) {
    storeInfoObserver.observe(storeInfo);
}

// Observer for footer
const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe footer
const footer = document.querySelector('.footer');
if (footer) {
    footerObserver.observe(footer);
}

// Navbar scroll animation
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.transform = 'translateY(0)';
        return;
    }
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down - hide navbar
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up - show navbar
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// Add hover sound effect placeholder (optional - can be enabled)
const addHoverEffects = () => {
    // Menu items - enhanced hover
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.02)';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1)';
        });
    });
};

// Initialize hover effects
addHoverEffects();

// Smooth reveal for all sections on load
window.addEventListener('load', () => {
    // Hero section is already animated by CSS
    
    // Trigger menu animation after a short delay if visible
    setTimeout(() => {
        const menuSection = document.querySelector('.menu');
        const rect = menuSection.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            document.querySelectorAll('.menu-item').forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('animate');
                }, index * 150);
            });
        }
    }, 500);
});
