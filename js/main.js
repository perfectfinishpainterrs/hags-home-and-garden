// ================================================================
// HAGS Home And Garden Services — Main JavaScript
// Egg Harbor Township, NJ | Handyman & Plumbing
// Vanilla JS — No frameworks
// ================================================================

document.addEventListener('DOMContentLoaded', () => {

  // ===== 1. MOBILE HAMBURGER MENU =====
  // Toggle mobile nav drawer with body scroll lock and overlay
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.header nav');
  const overlay = document.querySelector('.nav-overlay');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = nav.classList.contains('open');

      hamburger.classList.toggle('open');
      nav.classList.toggle('open');
      if (overlay) overlay.classList.toggle('show');

      // Lock/unlock body scroll
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Close nav when clicking overlay
    if (overlay) {
      overlay.addEventListener('click', () => {
        hamburger.classList.remove('open');
        nav.classList.remove('open');
        overlay.classList.remove('show');
        document.body.style.overflow = '';
      });
    }

    // Close nav when a nav link is clicked (mobile)
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          hamburger.classList.remove('open');
          nav.classList.remove('open');
          if (overlay) overlay.classList.remove('show');
          document.body.style.overflow = '';
        }
      });
    });
  }

  // Mobile dropdown toggle — first tap opens dropdown, second tap navigates
  document.querySelectorAll('.has-dropdown > a').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        const dropdown = link.nextElementSibling;
        if (dropdown && !dropdown.classList.contains('open')) {
          e.preventDefault();
          // Close all other dropdowns
          document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
          dropdown.classList.add('open');
        }
        // If already open, allow normal navigation
      }
    });
  });


  // ===== 2. STICKY HEADER SCROLL EFFECT =====
  // Add .scrolled class to header after scrolling past 50px
  const header = document.querySelector('.header');

  if (header) {
    const handleHeaderScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };

    // Run once on load in case page is already scrolled
    handleHeaderScroll();
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  }


  // ===== 3. SCROLL REVEAL ANIMATIONS =====
  // Use IntersectionObserver to animate .fade-in elements into view
  const fadeElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-scale');

  if (fadeElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // Only animate once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach(el => revealObserver.observe(el));
  }


  // ===== 4. HERO SLIDESHOW =====
  // Rotate through hero slides every 5 seconds
  const heroSlideshow = document.querySelector('.hero-slideshow');

  if (heroSlideshow) {
    const slides = heroSlideshow.querySelectorAll('img, .img-placeholder');

    if (slides.length > 1) {
      let currentSlide = 0;

      setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
      }, 5000);
    }
  }


  // ===== 5. TESTIMONIAL CAROUSEL =====
  // Auto-rotate every 6 seconds with prev/next buttons and dot indicators
  const carousel = document.querySelector('.testimonials-carousel');

  if (carousel) {
    const cards = carousel.querySelectorAll('.testimonial-card');
    const dots = carousel.querySelectorAll('.testimonials-dots .dot');
    const prevBtn = carousel.querySelector('.testimonial-prev');
    const nextBtn = carousel.querySelector('.testimonial-next');
    let currentTestimonial = 0;
    let autoRotateInterval;

    // Show a specific slide by index
    function showTestimonial(index) {
      // Remove active from all
      cards.forEach(card => card.classList.remove('active'));
      dots.forEach(dot => dot.classList.remove('active'));

      // Wrap around
      currentTestimonial = ((index % cards.length) + cards.length) % cards.length;

      // Set active
      cards[currentTestimonial].classList.add('active');
      if (dots[currentTestimonial]) {
        dots[currentTestimonial].classList.add('active');
      }
    }

    // Auto-rotate timer
    function startAutoRotate() {
      autoRotateInterval = setInterval(() => {
        showTestimonial(currentTestimonial + 1);
      }, 6000);
    }

    function resetAutoRotate() {
      clearInterval(autoRotateInterval);
      startAutoRotate();
    }

    // Prev/next buttons
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        showTestimonial(currentTestimonial - 1);
        resetAutoRotate();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        showTestimonial(currentTestimonial + 1);
        resetAutoRotate();
      });
    }

    // Dot indicators
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        showTestimonial(i);
        resetAutoRotate();
      });
    });

    // Start auto-rotation
    startAutoRotate();
  }


  // ===== 6. FAQ ACCORDION =====
  // Click a question to expand/collapse; only one open at a time
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other FAQ items (accordion behavior)
        faqItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('active');
          }
        });

        // Toggle the clicked item
        if (isActive) {
          item.classList.remove('active');
        } else {
          item.classList.add('active');
        }
      });
    }
  });


  // ===== 7. GALLERY FILTER =====
  // Filter gallery items by category using data-category attributes
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (galleryFilterBtns.length > 0 && galleryItems.length > 0) {
    galleryFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active button
        galleryFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        // Show/hide gallery items
        galleryItems.forEach(item => {
          if (filter === 'all' || item.dataset.category === filter) {
            item.classList.remove('hidden');
            item.style.display = '';
          } else {
            item.classList.add('hidden');
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // Service tab filtering (for tabbed service sections)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const tabContents = document.querySelectorAll('.service-tab-content');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      tabContents.forEach(tab => {
        if (tab.dataset.tab === filter) {
          tab.classList.add('active');
        } else {
          tab.classList.remove('active');
        }
      });
    });
  });


  // ===== 8. CONTACT FORM HANDLER =====
  // Prevent default submission and build a mailto link
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const name = formData.get('name') || '';
      const email = formData.get('email') || '';
      const phone = formData.get('phone') || '';
      const service = formData.get('service') || '';
      const message = formData.get('message') || '';

      // Basic validation
      let isValid = true;

      // Clear previous errors
      contactForm.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('has-error');
      });

      if (!name.trim()) {
        markFieldError('name');
        isValid = false;
      }
      if (!email.trim() || !isValidEmail(email)) {
        markFieldError('email');
        isValid = false;
      }
      if (!message.trim()) {
        markFieldError('message');
        isValid = false;
      }

      if (!isValid) return;

      // Build mailto link
      const subject = encodeURIComponent(`Service Inquiry: ${service || 'General'}`);
      const body = encodeURIComponent(
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Phone: ${phone}\n` +
        `Service: ${service}\n\n` +
        `Message:\n${message}`
      );

      window.location.href = `mailto:shawn.hagerthey@hotmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Helper: mark a field's parent .form-group with error class
  function markFieldError(fieldName) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (field) {
      const group = field.closest('.form-group');
      if (group) group.classList.add('has-error');
    }
  }

  // Helper: basic email validation
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }


  // ===== 9. SMOOTH SCROLL FOR ANCHOR LINKS =====
  // Intercept anchor link clicks and smooth scroll to target
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#' || href === '#!') return; // Ignore empty anchors

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();

        // Calculate offset for sticky header
        const headerHeight = header ? header.offsetHeight : 0;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

        window.scrollTo({
          top: targetTop,
          behavior: 'smooth'
        });
      }
    });
  });


  // ===== 10. SERVICE NAVIGATION PILLS =====
  // Track scroll position and highlight active service nav pill
  const svcPills = document.querySelectorAll('.service-nav-pill');
  const svcSections = document.querySelectorAll('.svc-section[id]');

  if (svcPills.length > 0 && svcSections.length > 0) {
    const svcObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Remove active from all pills
          svcPills.forEach(pill => pill.classList.remove('active'));

          // Find matching pill and activate
          const activePill = document.querySelector(
            `.service-nav-pill[href="#${entry.target.id}"]`
          );
          if (activePill) activePill.classList.add('active');
        }
      });
    }, {
      rootMargin: '-40% 0px -55% 0px'
    });

    svcSections.forEach(section => svcObserver.observe(section));
  }


  // ===== 11. IMAGE LIGHTBOX =====
  // Click images to open in fullscreen lightbox; click or Escape to close
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-label', 'Image lightbox');
  lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Close lightbox">&times;</button>
    <img src="" alt="">
  `;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector('img');
  const lightboxClose = lightbox.querySelector('.lightbox-close');

  // Open lightbox for clickable images
  const lightboxSelectors = [
    '.gallery-item img',
    '.service-card-img img',
    '.service-tab-card-img img',
    '.svc-photo-main',
    '.svc-photo-pair img',
    '.founder-img img',
    '.hero-slideshow img',
    '.before-after-images img',
    '.about-img img'
  ];

  document.querySelectorAll(lightboxSelectors.join(', ')).forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', (e) => {
      e.stopPropagation();
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || 'Full size image';
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close lightbox on background click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightboxClose) {
      closeLightbox();
    }
  });

  // Close lightbox on close button click
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  // Close lightbox on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }


  // ===== 12. BACK TO TOP BUTTON =====
  // Show the button after scrolling 300px, smooth scroll to top on click
  const backToTopBtn = document.querySelector('.back-to-top');

  if (backToTopBtn) {
    const handleBackToTop = () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    };

    handleBackToTop(); // Check on load
    window.addEventListener('scroll', handleBackToTop, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }


  // ===== 13. FLOATING CTA BAR VISIBILITY =====
  // Show the mobile CTA bar after the hero section scrolls out of view
  const mobileCta = document.querySelector('.mobile-cta-bar');
  const heroSection = document.querySelector('.hero');

  if (mobileCta && heroSection) {
    const ctaObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Hero is in view — hide CTA bar
          mobileCta.classList.remove('visible');
        } else {
          // Hero is out of view — show CTA bar
          mobileCta.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1
    });

    ctaObserver.observe(heroSection);
  }

});

// ===== SUPPLEMENTAL ANIMATION KEYFRAME =====
// Inject a simple fadeInUp keyframe for JS-triggered animations
const animStyle = document.createElement('style');
animStyle.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(animStyle);
