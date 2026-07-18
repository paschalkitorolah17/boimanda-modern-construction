/* ============================================
   main.js - Boimanda Modern Construction
   ============================================
   TABLE OF CONTENTS
   ============================================
   1. Configuration & Constants
   2. Utility Functions
   3. Loading Screen
   4. Navigation
   5. Scroll Effects
   6. Counter Animations
   7. Project Filters
   8. Dark Mode
   9. Scroll to Top
   10. Reading Progress
   11. Contact Form
   12. Newsletter Form
   13. Smooth Scroll
   14. AOS Initialization
   15. Swiper Initialization
   16. Dynamic Footer Year
   17. Intersection Observer
   18. Performance Optimizations
   19. Initialization
   ============================================ */

// ============================================
// 1. CONFIGURATION & CONSTANTS
// ============================================

const CONFIG = {
    // Scroll offset for fixed header
    scrollOffset: 80,
    
    // Animation durations
    animationDuration: 800,
    
    // Counter settings
    counterDuration: 2000,
    
    // Breakpoints
    breakpoints: {
        mobile: 576,
        tablet: 768,
        desktop: 992,
        wide: 1200
    },
    
    // Selectors
    selectors: {
        loadingScreen: '#loading-screen',
        header: '#header',
        navLinks: '.navbar-nav .nav-link',
        navToggler: '.navbar-toggler',
        scrollTop: '#scrollToTop',
        darkToggle: '#darkModeToggle',
        progressBar: '#reading-progress',
        contactForm: '#contactForm',
        newsletterForm: '#newsletterForm',
        counters: '.stat-number[data-count]',
        heroCounters: '.hero-stats .stat-number[data-count]',
        projectItems: '.project-item',
        filterBtns: '.filter-btn',
        yearSpan: '#currentYear'
    }
};

// ============================================
// 2. UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function to limit rate of function calls
 * @param {Function} fn - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
const debounce = (fn, delay = 250) => {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
};

/**
 * Throttle function to limit rate of function calls
 * @param {Function} fn - Function to throttle
 * @param {number} limit - Limit in milliseconds
 * @returns {Function} Throttled function
 */
const throttle = (fn, limit = 100) => {
    let inThrottle = false;
    return function(...args) {
        if (!inThrottle) {
            fn.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
};

/**
 * Get element by selector with error handling
 * @param {string} selector - CSS selector
 * @param {Element} context - Context element
 * @returns {Element|null} Found element or null
 */
const getElement = (selector, context = document) => {
    try {
        return context.querySelector(selector);
    } catch (error) {
        console.warn(`Element not found: ${selector}`, error);
        return null;
    }
};

/**
 * Get all elements by selector with error handling
 * @param {string} selector - CSS selector
 * @param {Element} context - Context element
 * @returns {NodeList} Found elements
 */
const getElements = (selector, context = document) => {
    try {
        return context.querySelectorAll(selector);
    } catch (error) {
        console.warn(`Elements not found: ${selector}`, error);
        return [];
    }
};

/**
 * Check if element is in viewport
 * @param {Element} element - Element to check
 * @param {number} offset - Offset from viewport
 * @returns {boolean} True if in viewport
 */
const isInViewport = (element, offset = 0) => {
    if (!element) return false;
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    return rect.top <= windowHeight - offset && rect.bottom >= 0;
};

/**
 * Add class with transition
 * @param {Element} element - Element to modify
 * @param {string} className - Class to add
 */
const addClassWithTransition = (element, className) => {
    if (!element) return;
    element.classList.add(className);
};

/**
 * Remove class with transition
 * @param {Element} element - Element to modify
 * @param {string} className - Class to remove
 */
const removeClassWithTransition = (element, className) => {
    if (!element) return;
    element.classList.remove(className);
};

/**
 * Toggle class with transition
 * @param {Element} element - Element to modify
 * @param {string} className - Class to toggle
 * @param {boolean} force - Force state
 */
const toggleClassWithTransition = (element, className, force) => {
    if (!element) return;
    if (typeof force === 'boolean') {
        element.classList.toggle(className, force);
    } else {
        element.classList.toggle(className);
    }
};

// ============================================
// 3. LOADING SCREEN
// ============================================

/**
 * Handle loading screen dismissal
 */
const handleLoadingScreen = () => {
    const loadingScreen = getElement(CONFIG.selectors.loadingScreen);
    if (!loadingScreen) return;

    // Hide loading screen when page is ready
    const hideLoading = () => {
        loadingScreen.classList.add('hidden');
        // Remove from DOM after transition
        setTimeout(() => {
            if (loadingScreen.parentNode) {
                loadingScreen.style.display = 'none';
            }
        }, 800);
    };

    // Hide after a minimum time to ensure smooth transition
    const minDisplayTime = 500;
    const startTime = Date.now();

    const checkReady = () => {
        if (document.readyState === 'complete') {
            const elapsed = Date.now() - startTime;
            const remaining = Math.max(0, minDisplayTime - elapsed);
            setTimeout(hideLoading, remaining);
        } else {
            setTimeout(checkReady, 50);
        }
    };

    checkReady();

    // Fallback: hide after 3 seconds
    setTimeout(hideLoading, 3000);
};

// ============================================
// 4. NAVIGATION
// ============================================

/**
 * Navigation handler module
 */
const Navigation = {
    /**
     * Initialize navigation
     */
    init() {
        this.header = getElement(CONFIG.selectors.header);
        this.navLinks = getElements(CONFIG.selectors.navLinks);
        this.navToggler = getElement(CONFIG.selectors.navToggler);
        this.currentHash = window.location.hash;

        this.setupActiveLink();
        this.setupNavToggler();
        this.setupHeaderScroll();
        this.setupHashChange();
    },

    /**
     * Set up active link based on current section
     */
    setupActiveLink() {
        // Initial active state
        if (this.currentHash) {
            this.updateActiveLink(this.currentHash);
        }

        // Update active link on scroll
        const sections = getElements('section[id]');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = `#${entry.target.id}`;
                        this.updateActiveLink(id);
                    }
                });
            },
            {
                threshold: 0.3,
                rootMargin: '-80px 0px -80px 0px'
            }
        );

        sections.forEach((section) => observer.observe(section));
    },

    /**
     * Update active navigation link
     * @param {string} hash - Section hash
     */
    updateActiveLink(hash) {
        if (!hash) return;

        this.navLinks.forEach((link) => {
            link.classList.remove('active');
            const linkHash = link.getAttribute('href');
            if (linkHash === hash) {
                link.classList.add('active');
                // Update ARIA current
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    },

    /**
     * Set up navbar toggler for mobile
     */
    setupNavToggler() {
        if (!this.navToggler) return;

        this.navToggler.addEventListener('click', () => {
            const isExpanded = this.navToggler.getAttribute('aria-expanded') === 'true';
            this.navToggler.setAttribute('aria-expanded', !isExpanded);
        });

        // Close mobile menu on link click
        const navCollapse = document.getElementById('mainNav');
        if (navCollapse) {
            this.navLinks.forEach((link) => {
                link.addEventListener('click', () => {
                    const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                });
            });
        }
    },

    /**
     * Set up header scroll effects
     */
    setupHeaderScroll() {
        if (!this.header) return;

        const handleScroll = throttle(() => {
            const scrollY = window.scrollY || window.pageYOffset;
            if (scrollY > 50) {
                this.header.classList.add('scrolled');
            } else {
                this.header.classList.remove('scrolled');
            }
        }, 50);

        window.addEventListener('scroll', handleScroll, { passive: true });
    },

    /**
     * Set up hash change listener
     */
    setupHashChange() {
        window.addEventListener('hashchange', () => {
            this.updateActiveLink(window.location.hash);
        });
    }
};

// ============================================
// 5. SCROLL EFFECTS
// ============================================

/**
 * Scroll effects handler module
 */
const ScrollEffects = {
    /**
     * Initialize scroll effects
     */
    init() {
        this.scrollTopBtn = getElement(CONFIG.selectors.scrollTop);
        this.progressBar = getElement(CONFIG.selectors.progressBar);
        this.windowHeight = window.innerHeight;
        this.documentHeight = document.documentElement.scrollHeight;

        this.setupScrollTop();
        this.setupProgressBar();
        this.setupParallax();
    },

    /**
     * Set up scroll to top button
     */
    setupScrollTop() {
        if (!this.scrollTopBtn) return;

        const handleScroll = throttle(() => {
            const scrollY = window.scrollY || window.pageYOffset;
            if (scrollY > 400) {
                this.scrollTopBtn.classList.add('visible');
                this.scrollTopBtn.style.display = 'flex';
            } else {
                this.scrollTopBtn.classList.remove('visible');
                setTimeout(() => {
                    if (!this.scrollTopBtn.classList.contains('visible')) {
                        this.scrollTopBtn.style.display = 'none';
                    }
                }, 300);
            }
        }, 50);

        window.addEventListener('scroll', handleScroll, { passive: true });

        // Click handler
        this.scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    },

    /**
     * Set up reading progress bar
     */
    setupProgressBar() {
        if (!this.progressBar) return;

        const updateProgress = throttle(() => {
            const scrollY = window.scrollY || window.pageYOffset;
            const scrollHeight = this.documentHeight - this.windowHeight;
            const progress = scrollHeight > 0 ? (scrollY / scrollHeight) * 100 : 0;
            this.progressBar.style.width = `${Math.min(progress, 100)}%`;
        }, 50);

        window.addEventListener('scroll', updateProgress, { passive: true });
        window.addEventListener('resize', () => {
            this.windowHeight = window.innerHeight;
            this.documentHeight = document.documentElement.scrollHeight;
            updateProgress();
        });
    },

    /**
     * Set up parallax effects
     */
    setupParallax() {
        const hero = document.querySelector('.hero-section');
        if (!hero) return;

        const handleParallax = throttle(() => {
            const scrollY = window.scrollY || window.pageYOffset;
            const heroHeight = hero.offsetHeight;
            const maxScroll = heroHeight - window.innerHeight;
            
            if (scrollY <= heroHeight) {
                const progress = Math.min(scrollY / maxScroll, 1);
                const translateY = progress * 30;
                const heroContent = hero.querySelector('.container');
                if (heroContent) {
                    heroContent.style.transform = `translateY(${-translateY}px)`;
                    heroContent.style.opacity = 1 - (progress * 0.3);
                }
            }
        }, 50);

        window.addEventListener('scroll', handleParallax, { passive: true });
    }
};

// ============================================
// 6. COUNTER ANIMATIONS
// ============================================

/**
 * Counter animation handler module
 */
const CounterAnimator = {
    /**
     * Initialize counter animations
     */
    init() {
        this.counters = getElements(CONFIG.selectors.counters);
        this.heroCounters = getElements(CONFIG.selectors.heroCounters);
        this.observedCounters = [];

        if (this.counters.length === 0 && this.heroCounters.length === 0) return;

        // Use Intersection Observer for performance
        this.setupObserver();
    },

    /**
     * Set up Intersection Observer for counters
     */
    setupObserver() {
        const allCounters = [...this.counters, ...this.heroCounters];
        
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const counter = entry.target;
                        if (!counter.dataset.animated) {
                            this.animateCounter(counter);
                            counter.dataset.animated = 'true';
                        }
                    }
                });
            },
            {
                threshold: 0.3,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        allCounters.forEach((counter) => observer.observe(counter));
    },

    /**
     * Animate a single counter
     * @param {Element} element - Counter element
     */
    animateCounter(element) {
        const target = parseInt(element.dataset.count, 10);
        if (isNaN(target) || target <= 0) return;

        const duration = CONFIG.counterDuration;
        const start = 0;
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // EaseOutQuart for smooth deceleration
            const eased = 1 - Math.pow(1 - progress, 4);
            const current = Math.round(start + (target - start) * eased);

            element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString();
            }
        };

        requestAnimationFrame(updateCounter);
    }
};

// ============================================
// 7. PROJECT FILTERS
// ============================================

/**
 * Project filter handler module
 */
const ProjectFilter = {
    /**
     * Initialize project filters
     */
    init() {
        this.filterBtns = getElements(CONFIG.selectors.filterBtns);
        this.projectItems = getElements(CONFIG.selectors.projectItems);

        if (this.filterBtns.length === 0 || this.projectItems.length === 0) return;

        this.setupFilters();
    },

    /**
     * Set up filter buttons
     */
    setupFilters() {
        this.filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                // Update active button
                this.filterBtns.forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');

                // Get filter value
                const filter = btn.dataset.filter;
                this.filterProjects(filter);
            });
        });
    },

    /**
     * Filter projects based on category
     * @param {string} filter - Category to filter by
     */
    filterProjects(filter) {
        let visibleCount = 0;

        this.projectItems.forEach((item) => {
            const category = item.dataset.category;
            const shouldShow = filter === 'all' || category === filter;

            if (shouldShow) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 50);
                visibleCount++;
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });

        // Show message if no items visible
        const grid = document.getElementById('projects-grid');
        const noResults = grid.querySelector('.no-results');
        if (visibleCount === 0) {
            if (!noResults) {
                const message = document.createElement('p');
                message.className = 'no-results text-center w-100';
                message.textContent = 'No projects found in this category';
                grid.appendChild(message);
            }
        } else if (noResults) {
            noResults.remove();
        }
    }
};

// ============================================
// 8. DARK MODE
// ============================================

/**
 * Dark mode handler module
 */
const DarkMode = {
    /**
     * Initialize dark mode
     */
    init() {
        this.toggleBtn = getElement(CONFIG.selectors.darkToggle);
        if (!this.toggleBtn) return;

        // Check saved preference
        const saved = localStorage.getItem('darkMode');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const isDark = saved === 'true' || (saved === null && prefersDark);

        if (isDark) {
            this.enable();
        }

        // Toggle on click
        this.toggleBtn.addEventListener('click', () => {
            this.toggle();
        });

        // Listen for system preference changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (localStorage.getItem('darkMode') === null) {
                if (e.matches) {
                    this.enable();
                } else {
                    this.disable();
                }
            }
        });
    },

    /**
     * Enable dark mode
     */
    enable() {
        document.body.classList.add('dark-mode');
        const icon = this.toggleBtn.querySelector('i');
        if (icon) {
            icon.className = 'bi bi-sun-fill';
        }
        this.toggleBtn.setAttribute('aria-label', 'Switch to light mode');
        localStorage.setItem('darkMode', 'true');
    },

    /**
     * Disable dark mode
     */
    disable() {
        document.body.classList.remove('dark-mode');
        const icon = this.toggleBtn.querySelector('i');
        if (icon) {
            icon.className = 'bi bi-moon-fill';
        }
        this.toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
        localStorage.setItem('darkMode', 'false');
    },

    /**
     * Toggle dark mode
     */
    toggle() {
        if (document.body.classList.contains('dark-mode')) {
            this.disable();
        } else {
            this.enable();
        }
    }
};

// ============================================
// 9. SCROLL TO TOP
// ============================================

// Already handled in ScrollEffects module
// This is kept for organization

// ============================================
// 10. READING PROGRESS
// ============================================

// Already handled in ScrollEffects module
// This is kept for organization

// ============================================
// 11. CONTACT FORM
// ============================================

/**
 * Contact form handler module
 */
const ContactForm = {
    /**
     * Initialize contact form
     */
    init() {
        this.form = getElement(CONFIG.selectors.contactForm);
        if (!this.form) return;

        this.setupValidation();
        this.setupSubmit();
    },

    /**
     * Set up form validation
     */
    setupValidation() {
        const inputs = this.form.querySelectorAll('input, select, textarea');
        
        inputs.forEach((input) => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });

            input.addEventListener('input', () => {
                if (input.classList.contains('is-invalid')) {
                    this.validateField(input);
                }
            });
        });
    },

    /**
     * Validate a single field
     * @param {Element} field - Form field to validate
     * @returns {boolean} True if valid
     */
    validateField(field) {
        const isValid = field.checkValidity();
        
        if (isValid) {
            field.classList.remove('is-invalid');
            field.classList.add('is-valid');
            return true;
        } else {
            field.classList.remove('is-valid');
            field.classList.add('is-invalid');
            return false;
        }
    },

    /**
     * Set up form submission
     */
    setupSubmit() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validate all fields
            const fields = this.form.querySelectorAll('input, select, textarea');
            let isValid = true;

            fields.forEach((field) => {
                if (!this.validateField(field)) {
                    isValid = false;
                }
            });

            if (!isValid) {
                // Focus first invalid field
                const firstInvalid = this.form.querySelector('.is-invalid');
                if (firstInvalid) {
                    firstInvalid.focus();
                }
                return;
            }

            // Simulate submission
            this.submitForm();
        });
    },

    /**
     * Submit the form (simulated)
     */
    submitForm() {
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        // Disable button and show loading
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending...';

        // Simulate API call
        setTimeout(() => {
            // Show success message
            const formWrapper = this.form.closest('.contact-form-wrapper');
            const successMessage = document.createElement('div');
            successMessage.className = 'alert alert-success mt-3';
            successMessage.role = 'alert';
            successMessage.innerHTML = `
                <i class="bi bi-check-circle-fill me-2"></i>
                Thank you for your message! Our team will contact you shortly.
            `;

            // Remove existing success message
            const existingSuccess = formWrapper.querySelector('.alert-success');
            if (existingSuccess) {
                existingSuccess.remove();
            }

            formWrapper.appendChild(successMessage);

            // Reset form
            this.form.reset();
            this.form.querySelectorAll('.is-valid').forEach((field) => {
                field.classList.remove('is-valid');
            });

            // Reset button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;

            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Auto-dismiss after 5 seconds
            setTimeout(() => {
                if (successMessage.parentNode) {
                    successMessage.style.opacity = '0';
                    successMessage.style.transition = 'opacity 0.5s';
                    setTimeout(() => {
                        if (successMessage.parentNode) {
                            successMessage.remove();
                        }
                    }, 500);
                }
            }, 5000);
        }, 1500);
    }
};

// ============================================
// 12. NEWSLETTER FORM
// ============================================

/**
 * Newsletter form handler module
 */
const NewsletterForm = {
    /**
     * Initialize newsletter form
     */
    init() {
        this.form = getElement(CONFIG.selectors.newsletterForm);
        if (!this.form) return;

        this.setupSubmit();
    },

    /**
     * Set up newsletter submission
     */
    setupSubmit() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();

            const input = this.form.querySelector('input[type="email"]');
            if (!input || !input.value || !this.isValidEmail(input.value)) {
                input.classList.add('is-invalid');
                return;
            }

            input.classList.remove('is-invalid');
            input.classList.add('is-valid');

            const submitBtn = this.form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>';

            setTimeout(() => {
                // Show success
                const successMessage = document.createElement('div');
                successMessage.className = 'alert alert-success mt-2';
                successMessage.role = 'alert';
                successMessage.style.fontSize = '0.9rem';
                successMessage.innerHTML = '✓ Subscribed successfully!';

                const existingSuccess = this.form.parentNode.querySelector('.alert-success');
                if (existingSuccess) {
                    existingSuccess.remove();
                }

                this.form.parentNode.appendChild(successMessage);

                input.value = '';
                input.classList.remove('is-valid');

                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;

                setTimeout(() => {
                    if (successMessage.parentNode) {
                        successMessage.remove();
                    }
                }, 3000);
            }, 1000);
        });
    },

    /**
     * Validate email address
     * @param {string} email - Email to validate
     * @returns {boolean} True if valid
     */
    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
};

// ============================================
// 13. SMOOTH SCROLL
// ============================================

/**
 * Smooth scroll handler module
 */
const SmoothScroll = {
    /**
     * Initialize smooth scrolling
     */
    init() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach((link) => {
            link.addEventListener('click', (e) => {
                const targetId = link.getAttribute('href');
                if (targetId === '#') return;

                const targetElement = document.querySelector(targetId);
                if (!targetElement) return;

                e.preventDefault();

                const offset = CONFIG.scrollOffset;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Update URL without causing jump
                if (history.pushState) {
                    history.pushState(null, null, targetId);
                }
            });
        });
    }
};

// ============================================
// 14. AOS INITIALIZATION
// ============================================

/**
 * AOS animation library initialization
 */
const initAOS = () => {
    if (typeof AOS === 'undefined') {
        console.warn('AOS library not loaded');
        return;
    }

    AOS.init({
        duration: 800,
        once: true,
        offset: 50,
        easing: 'ease-out-cubic',
        disable: 'mobile',
        startEvent: 'DOMContentLoaded'
    });

    // Refresh AOS on window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            AOS.refresh();
        }, 250);
    });
};

// ============================================
// 15. SWIPER INITIALIZATION
// ============================================

/**
 * Swiper slider initialization
 */
const initSwiper = () => {
    if (typeof Swiper === 'undefined') {
        console.warn('Swiper library not loaded');
        return;
    }

    const swiperElement = document.querySelector('.testimonials-swiper');
    if (!swiperElement) return;

    new Swiper('.testimonials-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 30
            },
            992: {
                slidesPerView: 3,
                spaceBetween: 30
            }
        },
        accessibility: {
            enabled: true,
            prevSlideMessage: 'Previous slide',
            nextSlideMessage: 'Next slide',
            firstSlideMessage: 'This is the first slide',
            lastSlideMessage: 'This is the last slide',
            paginationBulletMessage: 'Go to slide {{index}}'
        }
    });
};

// ============================================
// 16. DYNAMIC FOOTER YEAR
// ============================================

/**
 * Update footer year dynamically
 */
const updateFooterYear = () => {
    const yearSpan = getElement(CONFIG.selectors.yearSpan);
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
};

// ============================================
// 17. INTERSECTION OBSERVER
// ============================================

/**
 * Set up intersection observer for section animations
 */
const setupSectionObserver = () => {
    const sections = document.querySelectorAll('section[id]');
    
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.setAttribute('data-visible', 'true');
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '-50px 0px -50px 0px'
        }
    );

    sections.forEach((section) => observer.observe(section));
};

// ============================================
// 18. PERFORMANCE OPTIMIZATIONS
// ============================================

/**
 * Performance optimization module
 */
const PerformanceOptimizer = {
    /**
     * Initialize performance optimizations
     */
    init() {
        this.setupImageLazyLoading();
        this.setupResourceHints();
        this.setupIdleTasks();
    },

    /**
     * Set up lazy loading for images
     */
    setupImageLazyLoading() {
        // Native lazy loading is handled by HTML loading="lazy"
        // Add Intersection Observer fallback for older browsers
        if ('IntersectionObserver' in window) {
            const images = document.querySelectorAll('img[loading="lazy"]:not([data-loaded])');
            const imageObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const img = entry.target;
                            if (img.dataset.src) {
                                img.src = img.dataset.src;
                                img.removeAttribute('data-src');
                            }
                            img.setAttribute('data-loaded', 'true');
                            imageObserver.unobserve(img);
                        }
                    });
                },
                {
                    rootMargin: '50px 0px 50px 0px'
                }
            );

            images.forEach((img) => imageObserver.observe(img));
        }
    },

    /**
     * Set up resource hints
     */
    setupResourceHints() {
        // Prefetch next likely pages or resources
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = '#';
        // Add prefetch links if needed
    },

    /**
     * Set up idle time tasks
     */
    setupIdleTasks() {
        if ('requestIdleCallback' in window) {
            requestIdleCallback(() => {
                // Run non-critical tasks
                this.preloadNextImages();
            });
        }
    },

    /**
     * Preload images for next section
     */
    preloadNextImages() {
        // Preload images that are likely to be needed
        const heroImage = document.querySelector('.hero-section');
        if (heroImage) {
            const img = new Image();
            const bgImage = window.getComputedStyle(heroImage).backgroundImage;
            const url = bgImage.replace(/^url\(["']?/, '').replace(/["']?\)$/, '');
            if (url && url !== 'none') {
                img.src = url;
            }
        }
    }
};

// ============================================
// 19. INITIALIZATION
// ============================================

/**
 * Main initialization function
 */
const init = () => {
    // Handle loading screen first
    handleLoadingScreen();

    // Initialize modules
    Navigation.init();
    ScrollEffects.init();
    CounterAnimator.init();
    ProjectFilter.init();
    DarkMode.init();
    ContactForm.init();
    NewsletterForm.init();
    SmoothScroll.init();
    PerformanceOptimizer.init();

    // Initialize libraries
    initAOS();
    initSwiper();

    // Update dynamic elements
    updateFooterYear();

    // Set up additional observers
    setupSectionObserver();

    // Log initialization
    console.log('🏗️ Boimanda Modern Construction - Website initialized');
    console.log('📱 Built with ❤️ in Iringa, Tanzania');
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    // DOM already loaded
    init();
}

// ============================================
// EXPOSE PUBLIC API (for debugging)
// ============================================

// Expose modules for debugging and extension
window.Boimanda = {
    config: CONFIG,
    modules: {
        Navigation,
        ScrollEffects,
        CounterAnimator,
        ProjectFilter,
        DarkMode,
        ContactForm,
        NewsletterForm,
        SmoothScroll,
        PerformanceOptimizer
    },
    utils: {
        debounce,
        throttle,
        getElement,
        getElements,
        isInViewport
    },
    version: '1.0.0'
};

// ============================================
// ERROR HANDLING
// ============================================

// Global error handler
window.addEventListener('error', (e) => {
    console.error('🚨 Application Error:', e.message, e.filename, e.lineno);
    // Log to analytics if available
});

// Unhandled promise rejection handler
window.addEventListener('unhandledrejection', (e) => {
    console.error('🚨 Unhandled Promise Rejection:', e.reason);
});

// ============================================
// SERVICE WORKER REGISTRATION (if needed)
// ============================================

// Uncomment to register a service worker for PWA support
// if ('serviceWorker' in navigator) {
//     navigator.serviceWorker.register('/sw.js')
//         .then(() => console.log('Service Worker registered'))
//         .catch((err) => console.warn('Service Worker registration failed:', err));
// }

// ============================================
// ANALYTICS PLACEHOLDER
// ============================================

// Google Analytics or other analytics can be added here
// window.gtag = window.gtag || function() { ... };

// ============================================
// END OF main.js
// ============================================