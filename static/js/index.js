/**
 * RoadSoS AI - Landing Page Script
 * Animations and Interactions
 */

// ================================================
// Page Initialization
// ================================================
document.addEventListener('DOMContentLoaded', function() {
    initializeCounters();
    setupScrollAnimations();
    setupIntersectionObserver();
});

// ================================================
// Animated Counters
// ================================================
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        // Check if counter is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && current === 0) {
                    animateCounter(counter, current, target, increment);
                    observer.unobserve(counter);
                }
            });
        });
        
        observer.observe(counter);
    });
}

/**
 * Animate counter from 0 to target
 */
function animateCounter(element, current, target, increment) {
    current += increment;
    
    if (current < target) {
        element.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(() => {
            animateCounter(element, current, target, increment);
        });
    } else {
        element.textContent = target.toLocaleString();
    }
}

// ================================================
// Scroll Animations
// ================================================
function setupScrollAnimations() {
    const elements = document.querySelectorAll('[class*="animate-"]');
    
    elements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
}

// ================================================
// Intersection Observer for Scroll Animations
// ================================================
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-visible');
                
                // Add animation class based on element type
                if (entry.target.classList.contains('feature-card')) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                }
                if (entry.target.classList.contains('stat-card')) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                }
                if (entry.target.classList.contains('safety-tip')) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                }
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.feature-card, .stat-card, .safety-tip').forEach(el => {
        observer.observe(el);
    });
}

// ================================================
// Parallax Effect
// ================================================
function setupParallaxEffect() {
    const heroSection = document.querySelector('.hero-section');
    
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scroll = window.pageYOffset;
            const heroHeight = heroSection.offsetHeight;
            
            if (scroll < heroHeight) {
                const parallaxElements = heroSection.querySelectorAll('[data-parallax]');
                parallaxElements.forEach(el => {
                    const speed = el.getAttribute('data-parallax');
                    el.style.transform = `translateY(${scroll * speed}px)`;
                });
            }
        });
    }
}

// ================================================
// Hero Section Text Typing Animation
// ================================================
function setupTypewriter() {
    const titleElement = document.querySelector('.animate-title');
    const subtitleElement = document.querySelector('.animate-subtitle');
    
    if (titleElement) {
        const text = titleElement.textContent;
        titleElement.textContent = '';
        typeText(titleElement, text, 50);
    }
    
    if (subtitleElement) {
        const text = subtitleElement.textContent;
        subtitleElement.textContent = '';
        setTimeout(() => {
            typeText(subtitleElement, text, 30);
        }, text.length * 50);
    }
}

/**
 * Type text character by character
 */
function typeText(element, text, speed) {
    let index = 0;
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ================================================
// Smooth Scroll to Sections
// ================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    });
});

// ================================================
// Feature Card Hover Effects
// ================================================
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) rotateY(2deg)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotateY(0deg)';
    });
});

// ================================================
// Call Service Function
// ================================================
function callService(serviceNumber) {
    const telLink = `tel:${serviceNumber}`;
    
    // Show confirmation
    if (confirm(`Call emergency service ${serviceNumber}?`)) {
        // In a real app, this would trigger a phone call
        window.location.href = telLink;
        
        // Fallback notification
        if (typeof RoadSoS !== 'undefined' && RoadSoS.showNotification) {
            RoadSoS.showNotification(
                `Emergency service ${serviceNumber} will be called`,
                'warning'
            );
        }
    }
}

// ================================================
// Scroll to Top Button
// ================================================
function setupScrollToTopButton() {
    const scrollButton = document.createElement('button');
    scrollButton.id = 'scrollToTop';
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.className = 'btn btn-danger rounded-circle';
    scrollButton.style.position = 'fixed';
    scrollButton.style.bottom = '30px';
    scrollButton.style.right = '30px';
    scrollButton.style.display = 'none';
    scrollButton.style.zIndex = '99';
    scrollButton.style.width = '50px';
    scrollButton.style.height = '50px';
    scrollButton.style.opacity = '0.8';
    scrollButton.style.transition = 'all 0.3s ease';
    
    document.body.appendChild(scrollButton);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollButton.style.display = 'block';
        } else {
            scrollButton.style.display = 'none';
        }
    });
    
    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    });
    
    scrollButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.opacity = '1';
    });
    
    scrollButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.opacity = '0.8';
    });
}

// Initialize scroll to top button
setupScrollToTopButton();

// ================================================
// Setup Parallax Effect
// ================================================
setupParallaxEffect();

// ================================================
// Disable typewriter for now (can be enabled)
// ================================================
// setupTypewriter();

// ================================================
// Loading Animation
// ================================================
window.addEventListener('load', () => {
    if (typeof hideLoading === 'function') {
        hideLoading();
    }
});

// ================================================
// Export Landing Page Functions
// ================================================
window.LandingPage = {
    setupScrollAnimations,
    initializeCounters,
    setupParallaxEffect,
    callService,
};
