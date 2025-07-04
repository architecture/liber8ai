// Modern Dark Theme AI Website - Main JavaScript
// Core functionality - Animations handled by modular AnimationController

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initLegacySupport();
    initAccessibility();
});

// Modern Navigation System
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            const isActive = navMenu.classList.contains('active');
            
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Update ARIA attributes
            navToggle.setAttribute('aria-expanded', !isActive);
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = isActive ? 'auto' : 'hidden';
        });

        // Close mobile menu when clicking on links
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = 'auto';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = 'auto';
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Note: Navbar scroll effects now handled by AnimationController
}

// Legacy Support for browsers without AnimationController
function initLegacySupport() {
    // Fallback animation handling if AnimationController isn't available
    if (!window.AnimationController) {
        console.log('Using legacy animation fallbacks');
        
        // Simple fallback for feature cards
        document.querySelectorAll('.feature-card').forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
        
        // Simple stats animation fallback
        const stats = document.querySelectorAll('.stat h3');
        stats.forEach(stat => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !stat.classList.contains('animated')) {
                        animateStats();
                    }
                });
            });
            observer.observe(stat);
        });
    }
}

// Note: Advanced animations now handled by AnimationController
// This provides basic fallback functionality

// Stats Counter Animation
function animateStats() {
    const stats = document.querySelectorAll('.stat h3');
    
    stats.forEach(stat => {
        const finalValue = stat.textContent;
        const numericValue = parseInt(finalValue.replace(/\D/g, ''));
        const suffix = finalValue.replace(/\d/g, '');
        
        if (numericValue && !stat.classList.contains('animated')) {
            stat.classList.add('animated');
            let currentValue = 0;
            const increment = numericValue / 60; // 60 frames for smooth animation
            
            const counter = setInterval(() => {
                currentValue += increment;
                if (currentValue >= numericValue) {
                    stat.textContent = finalValue;
                    clearInterval(counter);
                } else {
                    stat.textContent = Math.floor(currentValue) + suffix;
                }
            }, 16); // ~60fps
        }
    });
}

// Accessibility Enhancements
function initAccessibility() {
    // Enhanced focus management
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('user-is-tabbing');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('user-is-tabbing');
    });

    // High contrast mode support
    const prefersHighContrast = window.matchMedia('(prefers-contrast: high)');
    
    if (prefersHighContrast.matches) {
        document.body.classList.add('high-contrast');
    }

    // Announce page changes for screen readers
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
                const sectionName = entry.target.getAttribute('aria-label') || 
                                  entry.target.querySelector('h2')?.textContent || 
                                  'Section';
                
                // Announce to screen readers
                announceToScreenReader(`Now viewing: ${sectionName}`);
            }
        });
    }, { threshold: 0.5 });
    
    sections.forEach(section => observer.observe(section));
}

// Utility Functions
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'visually-hidden';
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Performance optimization
function optimizePerformance() {
    // Lazy load images if any are added later
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Preload critical resources
    const criticalResources = [
        'styles.css'
    ];

    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource;
        link.as = resource.endsWith('.css') ? 'style' : 'script';
        document.head.appendChild(link);
    });
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // You could send this to an error tracking service
});

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', optimizePerformance);

// Clean up on page unload
window.addEventListener('beforeunload', function() {
    // Clean up any running animations or timers
    const runningAnimations = document.getAnimations();
    runningAnimations.forEach(animation => animation.cancel());
});

// Service Worker registration (if you add one later)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('SW registered: ', registration);
            })
            .catch(function(registrationError) {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Modern browser feature detection
const modernFeatures = {
    intersectionObserver: 'IntersectionObserver' in window,
    webAnimations: 'animate' in document.createElement('div'),
    customProperties: CSS.supports('color', 'var(--test)'),
    gridLayout: CSS.supports('display', 'grid'),
    backdropFilter: CSS.supports('backdrop-filter', 'blur(10px)')
};

// Fallbacks for older browsers
if (!modernFeatures.intersectionObserver) {
    // Fallback: Add classes immediately
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    });
}

if (!modernFeatures.backdropFilter) {
    // Fallback: Use solid background for navbar
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    }
}

console.log('🚀 liber8ai modern website initialized');
console.log('📊 Browser feature support:', modernFeatures);