/**
 * CRAFTWELL INTERIORS - MAIN APPLICATION SCRIPT
 * Manages sticky navbar, animations, counters, dynamic data injection,
 * Swiper carousels, GLightbox, and 3D card tilt effects.
 */

(function () {
  'use strict';

  // 1. Sticky Navigation Bar State Handler
  function initNavbar() {
    const navbar = document.querySelector('.cw-navbar');
    if (!navbar) return;

    function handleScroll() {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
        navbar.classList.remove('transparent-state');
      } else {
        navbar.classList.remove('scrolled');
        if (navbar.getAttribute('data-transparent') === 'true') {
          navbar.classList.add('transparent-state');
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run once on load
  }

  // 2. Metric Counters Animation (GSAP / IntersectionObserver)
  function initCounters() {
    const counters = document.querySelectorAll('.cw-counter');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target') || '0', 10);
          const duration = 2000;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out quad
            const easeProgress = 1 - (1 - progress) * (1 - progress);
            const currentVal = Math.floor(easeProgress * target);

            el.textContent = currentVal;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              el.textContent = target;
            }
          }

          requestAnimationFrame(updateCounter);
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(counter => observer.observe(counter));
  }

  // 3. 3D Card Tilt Effect (Interactive Perspective Transform)
  function initTiltCards() {
    const cards = document.querySelectorAll('.cw-tilt-card');
    if (!cards.length) return;

    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -9;
        const rotateY = ((x - centerX) / centerX) * 9;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  // 4. Testimonials Swiper Carousel
  function initTestimonialsSwiper() {
    const swiperEl = document.querySelector('.cw-testimonials-swiper');
    if (!swiperEl || typeof Swiper === 'undefined') return;

    new Swiper('.cw-testimonials-swiper', {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 30,
        },
        1200: {
          slidesPerView: 3,
          spaceBetween: 35,
        }
      }
    });
  }

  // 5. GLightbox Integration
  function initLightbox() {
    if (typeof GLightbox !== 'undefined') {
      GLightbox({
        selector: '.cw-lightbox',
        touchNavigation: true,
        loop: true,
        zoomable: true
      });
    }
  }

  // 6. Portfolio Category Filter & Search
  function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.cw-filter-btn');
    const projectItems = document.querySelectorAll('.cw-project-item');
    const searchInput = document.getElementById('cw-project-search');

    if (!filterBtns.length && !searchInput) return;

    function applyFilter(category, searchTerm = '') {
      projectItems.forEach(item => {
        const itemCat = item.getAttribute('data-category') || '';
        const itemTitle = (item.querySelector('.cw-project-name')?.textContent || '').toLowerCase();
        const itemLoc = (item.querySelector('.cw-project-loc')?.textContent || '').toLowerCase();

        const matchesCat = (category === 'all' || itemCat === category);
        const matchesSearch = !searchTerm || itemTitle.includes(searchTerm) || itemLoc.includes(searchTerm);

        if (matchesCat && matchesSearch) {
          item.style.display = 'block';
          item.classList.remove('d-none');
        } else {
          item.style.display = 'none';
          item.classList.add('d-none');
        }
      });
    }

    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const filterVal = this.getAttribute('data-filter') || 'all';
        const searchVal = searchInput ? searchInput.value.trim().toLowerCase() : '';
        applyFilter(filterVal, searchVal);
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        const activeBtn = document.querySelector('.cw-filter-btn.active');
        const currentCat = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
        applyFilter(currentCat, this.value.trim().toLowerCase());
      });
    }
  }

  // 7. Synchronize Global Company Details Across DOM
  function populateCompanyDetails() {
    if (!window.CRAFTWELL_DATA || !window.CRAFTWELL_DATA.company) return;
    const { company } = window.CRAFTWELL_DATA;

    // Contact Phone
    document.querySelectorAll('.cw-dyn-phone').forEach(el => {
      el.textContent = company.displayPhone;
      if (el.tagName === 'A') el.href = `tel:${company.phone.replace(/[^0-9+]/g, '')}`;
    });

    // Contact Email
    document.querySelectorAll('.cw-dyn-email').forEach(el => {
      el.textContent = company.email;
      if (el.tagName === 'A') el.href = `mailto:${company.email}`;
    });

    // Full Address
    document.querySelectorAll('.cw-dyn-address').forEach(el => {
      el.textContent = company.fullAddress;
    });

    // Working Hours
    document.querySelectorAll('.cw-dyn-hours').forEach(el => {
      el.textContent = company.workingHours;
    });

    // WhatsApp Links
    document.querySelectorAll('.cw-dyn-whatsapp').forEach(el => {
      const defaultMsg = encodeURIComponent("Hello Craftwell Interiors, I would like to enquire about your interior design services.");
      el.href = `https://wa.me/${company.whatsappNumber}?text=${defaultMsg}`;
    });
  }

  // 8. GSAP Scroll Animations
  function initGSAPAnimations() {
    if (typeof gsap === 'undefined') return;

    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      // Fade up elements with class .cw-reveal
      const revealElements = document.querySelectorAll('.cw-reveal');
      revealElements.forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
    }
  }

  // Document Ready Initialization
  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initCounters();
    initTiltCards();
    initTestimonialsSwiper();
    initLightbox();
    initProjectFilters();
    populateCompanyDetails();
    initGSAPAnimations();
  });
})();
