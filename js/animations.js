// Modern Animation Controller - 2025 Standards
// High-performance animations with GPU acceleration

class AnimationController {
    constructor() {
        this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.observers = new Map();
        this.rafId = null;
        this.isScrolling = false;
        
        this.init();
    }

    init() {
        this.setupScrollReveal();
        this.setupParallax();
        this.setupCounters();
        this.setupHoverEffects();
        this.setupNavbarEffects();
        
        if (!this.isReducedMotion) {
            this.startRenderLoop();
        }
    }

    // High-performance scroll reveal with Intersection Observer
    setupScrollReveal() {
        const options = {
            threshold: 0.15,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.revealElement(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, options);

        // Observe elements with staggered animation delays
        const revealElements = document.querySelectorAll('.scroll-reveal, .feature-card, .stat');
        revealElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`;
            observer.observe(el);
        });

        this.observers.set('reveal', observer);
    }

    revealElement(element) {
        if (this.isReducedMotion) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
            return;
        }

        // Use RAF for smooth animation
        requestAnimationFrame(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
            
            // Add special effects for different element types
            if (element.classList.contains('feature-card')) {
                this.animateFeatureCard(element);
            } else if (element.classList.contains('stat')) {
                this.animateStatCard(element);
            }
        });
    }

    animateFeatureCard(card) {
        const icon = card.querySelector('.feature-icon');
        const title = card.querySelector('.feature-title');
        
        if (icon) {
            setTimeout(() => {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
                setTimeout(() => {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }, 300);
            }, 200);
        }

        if (title) {
            title.style.backgroundSize = '200% 200%';
            title.style.animation = 'gradientShift 2s ease-in-out';
        }
    }

    animateStatCard(stat) {
        const number = stat.querySelector('h3');
        if (number && !number.classList.contains('animated')) {
            setTimeout(() => {
                this.animateCounter(number);
            }, 300);
        }
    }

    // Smooth parallax with optimized performance
    setupParallax() {
        if (this.isReducedMotion) return;

        const parallaxElements = document.querySelectorAll('.hero-content, .ai-showcase');
        this.parallaxElements = Array.from(parallaxElements).map(el => ({
            element: el,
            speed: el.dataset.speed || 0.5,
            currentY: 0,
            targetY: 0
        }));
    }

    updateParallax() {
        if (this.isReducedMotion || !this.parallaxElements) return;

        const scrollY = window.pageYOffset;
        const windowHeight = window.innerHeight;

        this.parallaxElements.forEach(item => {
            if (scrollY < windowHeight) {
                item.targetY = scrollY * item.speed * 0.1;
                
                // Smooth interpolation for fluid motion
                item.currentY += (item.targetY - item.currentY) * 0.1;
                
                // Only update transform if change is significant
                if (Math.abs(item.targetY - item.currentY) > 0.1) {
                    item.element.style.transform = `translateY(${item.currentY}px)`;
                }
            }
        });
    }

    // Enhanced counter animation with easing
    animateCounter(element) {
        const finalValue = element.textContent;
        const numericValue = parseInt(finalValue.replace(/\D/g, ''));
        const suffix = finalValue.replace(/\d/g, '');
        
        if (!numericValue) return;

        element.classList.add('animated');
        
        const startTime = performance.now();
        const duration = 2000; // 2 seconds
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(numericValue * easeOutCubic);
            
            element.textContent = currentValue + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.textContent = finalValue;
            }
        };
        
        requestAnimationFrame(animate);
    }

    setupCounters() {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const numbers = entry.target.querySelectorAll('.stat h3');
                    numbers.forEach((number, index) => {
                        setTimeout(() => {
                            this.animateCounter(number);
                        }, index * 200);
                    });
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        const statsSection = document.querySelector('.stats');
        if (statsSection) {
            counterObserver.observe(statsSection);
        }
    }

    // Optimized hover effects with GPU acceleration
    setupHoverEffects() {
        const cards = document.querySelectorAll('.feature-card, .stat');
        
        cards.forEach(card => {
            // Enable GPU acceleration
            card.style.willChange = 'transform';
            card.style.transform = 'translateZ(0)';
            
            let isHovering = false;
            
            card.addEventListener('mouseenter', () => {
                if (this.isReducedMotion) return;
                
                isHovering = true;
                card.style.transform = 'translateY(-8px) translateZ(0)';
                
                // Animate icon if exists
                const icon = card.querySelector('.feature-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(3deg) translateZ(0)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                isHovering = false;
                card.style.transform = 'translateY(0) translateZ(0)';
                
                const icon = card.querySelector('.feature-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg) translateZ(0)';
                }
            });
        });

        // Button effects
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
        buttons.forEach(button => {
            button.style.willChange = 'transform';
            button.style.transform = 'translateZ(0)';
            
            button.addEventListener('mousedown', () => {
                if (!this.isReducedMotion) {
                    button.style.transform = 'translateY(1px) translateZ(0)';
                }
            });
            
            button.addEventListener('mouseup', () => {
                button.style.transform = 'translateY(0) translateZ(0)';
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0) translateZ(0)';
            });
        });
    }

    // Smooth navbar scroll effects
    setupNavbarEffects() {
        const navbar = document.querySelector('.navbar');
        let lastScrollY = 0;
        let ticking = false;
        
        const updateNavbar = () => {
            const scrollY = window.pageYOffset;
            
            if (scrollY > 50 && !navbar.classList.contains('scrolled')) {
                navbar.classList.add('scrolled');
            } else if (scrollY <= 50 && navbar.classList.contains('scrolled')) {
                navbar.classList.remove('scrolled');
            }
            
            lastScrollY = scrollY;
            ticking = false;
        };
        
        const requestNavbarUpdate = () => {
            if (!ticking) {
                requestAnimationFrame(updateNavbar);
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', requestNavbarUpdate, { passive: true });
    }

    // Main render loop for smooth animations
    startRenderLoop() {
        const render = () => {
            this.updateParallax();
            this.rafId = requestAnimationFrame(render);
        };
        
        render();
    }

    // Clean up resources
    destroy() {
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
        }
        
        this.observers.forEach(observer => observer.disconnect());
        this.observers.clear();
        
        // Remove will-change properties to free up GPU memory
        const elementsWithWillChange = document.querySelectorAll('[style*="will-change"]');
        elementsWithWillChange.forEach(el => {
            el.style.willChange = 'auto';
        });
    }

    // Public API for manual animations
    fadeIn(element, duration = 600) {
        if (this.isReducedMotion) {
            element.style.opacity = '1';
            return Promise.resolve();
        }

        return new Promise(resolve => {
            element.style.opacity = '0';
            element.style.transition = `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`;
            
            requestAnimationFrame(() => {
                element.style.opacity = '1';
                setTimeout(resolve, duration);
            });
        });
    }

    slideUp(element, duration = 600) {
        if (this.isReducedMotion) {
            element.style.transform = 'translateY(0)';
            return Promise.resolve();
        }

        return new Promise(resolve => {
            element.style.transform = 'translateY(30px)';
            element.style.transition = `transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`;
            
            requestAnimationFrame(() => {
                element.style.transform = 'translateY(0)';
                setTimeout(resolve, duration);
            });
        });
    }

    // Utility methods
    isElementInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= window.innerHeight &&
            rect.right <= window.innerWidth
        );
    }
}

// Initialize animation controller when DOM is ready
let animationController;

document.addEventListener('DOMContentLoaded', () => {
    animationController = new AnimationController();
});

// Clean up on page unload
window.addEventListener('beforeunload', () => {
    if (animationController) {
        animationController.destroy();
    }
});

// Export for use in other modules
window.AnimationController = AnimationController;