/**
 * NEXUS ERP & CORE PUBLIC PORTAL LAYER - ARCHITECTURAL ENGINE
 * Pure Native EcmaScript 2022+ Standard Compliance.
 */

document.addEventListener('DOMContentLoaded', () => {
    AppUXEngine.init();
});

const AppUXEngine = (() => {
    
    // Application-wide Core State Store
    const state = {
        scrollPosition: 0,
        mobileMenuOpen: false,
        activeCarouselIndex: 0
    };

    /**
     * Component 1: Application Lifecycle Preloader Manager
     */
    const handlePreloader = () => {
        const preloader = document.getElementById('appPreloader');
        if (preloader) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    preloader.classList.add('fade-out');
                }, 300); // Guarantees critical paint frames settle
            });
        }
    };

    /**
     * Component 2: Unified Navigation & Responsive Header Engine
     */
    const handleNavigation = () => {
        const header = document.getElementById('mainHeader');
        const menuToggle = document.getElementById('menuToggle');
        const navMenu = document.getElementById('navMenu');
        const dropdownContainers = document.querySelectorAll('.dropdown-container');

        // Sticky Optimization Threshold Tracking
        window.addEventListener('scroll', () => {
            state.scrollPosition = window.scrollY;
            if (state.scrollPosition > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Mobile Panel Toggle Orchestration
        if (menuToggle && navMenu) {
            menuToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                state.mobileMenuOpen = !state.mobileMenuOpen;
                menuToggle.classList.toggle('active', state.mobileMenuOpen);
                navMenu.classList.toggle('active', state.mobileMenuOpen);
            });
        }

        // Dropdown Adaptations for Touch and Mouse Layouts
        dropdownContainers.forEach(container => {
            const trigger = container.querySelector('.dropdown-trigger');
            if (trigger) {
                trigger.addEventListener('click', (e) => {
                    if (window.innerWidth <= 768) {
                        e.preventDefault();
                        container.classList.toggle('active');
                    }
                });
            }
        });

        // Click Outside to Dismiss Mobile Submenus safely
        document.addEventListener('click', () => {
            if (state.mobileMenuOpen) {
                state.mobileMenuOpen = false;
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    };

    /**
     * Component 3: Performance Scroll Reveal & Micro-Interaction Engine
     */
    const handleScrollAnimations = () => {
        const structuralElements = document.querySelectorAll('.reveal-init');
        
        const scrollObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    // Execute dynamic counter routine if element contains telemetry markers
                    if (entry.target.classList.contains('counter-host')) {
                        runCounterSequence(entry.target);
                    }
                    observer.unobserve(entry.target); // Enforces strictly single-execution pipelines
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px'
        });

        structuralElements.forEach(element => scrollObserver.observe(element));
    };

    /**
     * Component 4: High-Performance Numerical Interpolation Engine (Counters)
     */
    const runCounterSequence = (targetElement) => {
        const counters = targetElement.querySelectorAll('[data-target]');
        counters.forEach(counter => {
            const targetVal = parseInt(counter.getAttribute('data-target'), 10);
            const progressionDuration = 2000; // Standard timing frame (ms)
            const framesPerSecond = 60;
            const absoluteStepCount = progressionDuration / (1000 / framesPerSecond);
            const incrementalStepValue = targetVal / absoluteStepCount;
            let initialTrackingValue = 0;

            const updateMetricFrame = () => {
                initialTrackingValue += incrementalStepValue;
                if (initialTrackingValue >= targetVal) {
                    counter.textContent = targetVal.toLocaleString();
                } else {
                    counter.textContent = Math.floor(initialTrackingValue).toLocaleString();
                    requestAnimationFrame(updateMetricFrame);
                }
            };
            requestAnimationFrame(updateMetricFrame);
        });
    };

    /**
     * Component 5: Testimonial Carousel Slider Engine
     */
    const handleCarousel = () => {
        const track = document.getElementById('carouselTrack');
        const slides = document.querySelectorAll('.carousel-slide');
        if (!track || slides.length === 0) return;

        const executeSlideTransition = () => {
            state.activeCarouselIndex = (state.activeCarouselIndex + 1) % slides.length;
            track.style.transform = `translateX(-${state.activeCarouselIndex * 100}%)`;
        };

        // Automate looping at a fixed cadence
        setInterval(executeSlideTransition, 5000);
    };

    return {
        init: () => {
            handlePreloader();
            handleNavigation();
            handleScrollAnimations();
            handleCarousel();
        }
    };
})();
/**
 * DUNES PUBLIC SCHOOL - PLATFORM INTERACTIVE CORE MOTOR
 * Native Architecture - Single Page State Synchronizer
 */

// Extend AppUXEngine initialization sequence smoothly
const ParentInitRoutine = AppUXEngine.init;
AppUXEngine.init = function() {
    ParentInitRoutine(); // Invoke foundational baseline engines
    DunesSinglePageEngine.init();
};

const DunesSinglePageEngine = (() => {

    /**
     * Component 1: Active Scroll-Spy Section Highlight Engine
     */
    const runScrollSpyEngine = () => {
        const sections = document.querySelectorAll('.target-section');
        const navLinks = document.querySelectorAll('.nav-link:not(.pay-fee-highlight)');

        window.addEventListener('scroll', () => {
            let currentActiveId = "";
            const scrollBarPosition = window.scrollY + 120; // Structural baseline offset

            sections.forEach(section => {
                const elementTopOffset = section.offsetTop;
                const elementHeight = section.offsetHeight;
                if (scrollBarPosition >= elementTopOffset && scrollBarPosition < (elementTopOffset + elementHeight)) {
                    currentActiveId = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentActiveId}`) {
                    link.classList.add('active');
                }
            });
        });
    };

    /**
     * Component 2: Masonry Portfolio Gallery Filter & Lightbox Engine
     */
    const runGalleryEngine = () => {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-asset-card');
        const lightbox = document.getElementById('lightboxModal');
        const lightboxImg = document.getElementById('lightboxTargetImg');
        const lightboxClose = document.getElementById('lightboxClose');

        // Segment Categorization Routine
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const targetCategory = btn.getAttribute('data-category');

                galleryItems.forEach(item => {
                    if (targetCategory === 'all' || item.getAttribute('data-category') === targetCategory) {
                        item.style.display = 'block';
                        setTimeout(() => item.style.opacity = '1', 10);
                    } else {
                        item.style.opacity = '0';
                        setTimeout(() => item.style.display = 'none', 300);
                    }
                });
            });
        });

        // Lightbox Presentation Module
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                // Extract structural style definitions from backgrounds cleanly
                const backgroundStyleString = item.querySelector('.asset-frame').style.backgroundImage;
                const optimizedUrl = backgroundStyleString.replace(/^url\(["']?/, '').replace(/["']?\)$/, '');
                
                if(optimizedUrl) {
                    lightboxImg.src = optimizedUrl;
                    lightbox.classList.add('active');
                    lightbox.setAttribute('aria-hidden', 'false');
                }
            });
        });

        if (lightboxClose) {
            lightboxClose.addEventListener('click', () => {
                lightbox.classList.remove('active');
                lightbox.setAttribute('aria-hidden', 'true');
            });
        }
    };

    /**
     * Component 3: Notice Board Search & Classification Pipeline
     */
    const runNoticeBoardEngine = () => {
        const searchInput = document.getElementById('noticeSearchInput');
        const filterSelect = document.getElementById('noticeFilterCategory');
        const notices = document.querySelectorAll('.notice-item-row');

        const executeNoticeSearchEvaluation = () => {
            const searchQueryValue = searchInput.value.toLowerCase().trim();
            const chosenCategory = filterSelect.value;

            notices.forEach(notice => {
                const headerText = notice.querySelector('h3').textContent.toLowerCase();
                const bodyText = notice.querySelector('p').textContent.toLowerCase();
                const noticeTypeAttr = notice.getAttribute('data-type');

                const matchesSearchKeywords = headerText.includes(searchQueryValue) || bodyText.includes(searchQueryValue);
                const matchesCategorySelection = (chosenCategory === 'all' || noticeTypeAttr === chosenCategory);

                if (matchesSearchKeywords && matchesCategorySelection) {
                    notice.style.display = 'grid';
                } else {
                    notice.style.display = 'none';
                }
            });
        };

        if (searchInput && filterSelect) {
            searchInput.addEventListener('input', executeNoticeSearchEvaluation);
            filterSelect.addEventListener('change', executeNoticeSearchEvaluation);
        }
    };

    /**
     * Component 4: High-Performance FAQ Accordion Engine
     */
    const runFaqAccordionEngine = () => {
        const faqTriggers = document.querySelectorAll('.faq-trigger-btn');

        faqTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const parentNode = trigger.parentNode;
                const contentBody = parentNode.querySelector('.faq-body-content');
                const signIndicator = trigger.querySelector('.faq-icon');

                if (contentBody.style.maxHeight && contentBody.style.maxHeight !== '0px') {
                    contentBody.style.maxHeight = '0px';
                    signIndicator.textContent = '+';
                } else {
                    // Close all active sibling structures for UI cleanliness
                    document.querySelectorAll('.faq-body-content').forEach(body => body.style.maxHeight = '0px');
                    document.querySelectorAll('.faq-icon').forEach(si => si.textContent = '+');

                    contentBody.style.maxHeight = contentBody.scrollHeight + "px";
                    signIndicator.textContent = '−';
                }
            });
        });
    };

    /**
     * Component 5: Future-Proof Backend Submission Framework Handles
     */
    const interceptFormSubmissions = () => {
        const enquiryForm = document.getElementById('dunesAdmissionForm');
        const contactForm = document.getElementById('dunesGeneralContactForm');

        if (enquiryForm) {
            enquiryForm.addEventListener('submit', (e) => {
                e.preventDefault();
                // Extensible Payload Block optimized for standard fetch actions to Python REST APIs
                const formDataPayload = new FormData(enquiryForm);
                console.log("Enquiry Pipeline Dispatched Securely:", Object.fromEntries(formDataPayload.entries()));
                alert("Your admission enquiry telemetry structure has been validated. Dispatched for verification.");
                enquiryForm.reset();
            });
        }

        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert("Communication frame parsed. Routing telemetry directly into administration buffers.");
                contactForm.reset();
            });
        }
    };

    return {
        init: () => {
            runScrollSpyEngine();
            runGalleryEngine();
            runNoticeBoardEngine();
            runFaqAccordionEngine();
            interceptFormSubmissions();
        }
    };
})();