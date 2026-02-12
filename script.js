/* ═══════════════════════════════════════════════════════
   MAISON NOIRE — Animation & Interaction Controller
   GSAP + ScrollTrigger powered luxury motion
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── REGISTER GSAP PLUGINS ───
  gsap.registerPlugin(ScrollTrigger);

  // ─── SMOOTH SCROLL (Lenis-style) ───
  class SmoothScroll {
    constructor() {
      this.current = window.scrollY;
      this.target = window.scrollY;
      this.ease = 0.08;
      this.rafId = null;
      this.isRunning = false;

      this.onWheel = this.onWheel.bind(this);
      this.update = this.update.bind(this);

      window.addEventListener('wheel', this.onWheel, { passive: false });
      window.addEventListener('keydown', this.onKeyDown.bind(this));

      // Handle anchor clicks
      document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
          const id = a.getAttribute('href');
          const el = document.querySelector(id);
          if (el) {
            e.preventDefault();
            this.target = el.offsetTop;
            if (!this.isRunning) this.start();
          }
        });
      });

      this.start();
    }

    onWheel(e) {
      e.preventDefault();
      this.target += e.deltaY;
      this.target = Math.max(0, Math.min(this.target, document.body.scrollHeight - window.innerHeight));
      if (!this.isRunning) this.start();
    }

    onKeyDown(e) {
      if (e.key === 'ArrowDown') { this.target += 100; }
      if (e.key === 'ArrowUp')   { this.target -= 100; }
      if (e.key === 'PageDown')  { this.target += window.innerHeight * 0.8; }
      if (e.key === 'PageUp')    { this.target -= window.innerHeight * 0.8; }
      if (e.key === 'Home')      { this.target = 0; }
      if (e.key === 'End')       { this.target = document.body.scrollHeight - window.innerHeight; }
      this.target = Math.max(0, Math.min(this.target, document.body.scrollHeight - window.innerHeight));
      if (!this.isRunning) this.start();
    }

    start() {
      this.isRunning = true;
      this.update();
    }

    update() {
      this.current += (this.target - this.current) * this.ease;

      // Round to avoid sub-pixel jitter
      if (Math.abs(this.target - this.current) < 0.5) {
        this.current = this.target;
      }

      window.scrollTo(0, this.current);
      ScrollTrigger.update();

      if (Math.abs(this.target - this.current) > 0.5) {
        this.rafId = requestAnimationFrame(this.update);
      } else {
        this.isRunning = false;
      }
    }
  }

  const smoothScroll = new SmoothScroll();


  // ═══════════════════════════════════════════
  // 1. HERO ANIMATIONS
  // ═══════════════════════════════════════════

  // Initial entrance
  const heroTl = gsap.timeline({ delay: 0.3 });

  heroTl
    .to('#hero-headline', {
      opacity: 1,
      y: 0,
      duration: 1.4,
      ease: 'power3.out'
    })
    .to('#hero-subtitle', {
      opacity: 0.8,
      y: 0,
      duration: 1.2,
      ease: 'power3.out'
    }, '-=0.8')
    .to('.hero__scroll-indicator', {
      opacity: 0.6,
      duration: 1,
      ease: 'power2.out'
    }, '-=0.5');

  // Hero parallax zoom on scroll
  gsap.to('#hero-image', {
    scale: 1.15,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    }
  });

  // Hero content fade out on scroll
  gsap.to('.hero__content', {
    opacity: 0,
    y: -100,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: '30% top',
      end: '80% top',
      scrub: 1,
    }
  });

  // Hero scroll indicator fade
  gsap.to('.hero__scroll-indicator', {
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: '10% top',
      end: '30% top',
      scrub: 1,
    }
  });


  // ═══════════════════════════════════════════
  // 2. REVEAL ANIMATIONS (Text fade-in)
  // ═══════════════════════════════════════════

  const revealElements = document.querySelectorAll('.reveal-text:not(#hero-headline):not(#hero-subtitle)');

  revealElements.forEach((el, i) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      end: 'top 60%',
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1.2,
          delay: 0.05,
          ease: 'power3.out',
        });
      },
      once: true,
    });
  });


  // ═══════════════════════════════════════════
  // 3. CONTACT SECTION — Floating image
  // ═══════════════════════════════════════════

  gsap.to('#contact-image', {
    y: -40,
    ease: 'none',
    scrollTrigger: {
      trigger: '#contact',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 2,
    }
  });


  // ═══════════════════════════════════════════
  // 4. FAQ ACCORDION
  // ═══════════════════════════════════════════

  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all
      faqItems.forEach(other => {
        other.classList.remove('active');
      });

      // Open clicked (if it wasn't active)
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });


  // ═══════════════════════════════════════════
  // 5. CINEMATIC SECTION — Model slide-in
  // ═══════════════════════════════════════════

  gsap.to('#model-left', {
    x: 0,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#cinematic',
      start: 'top 80%',
      end: 'center center',
      scrub: 1.5,
    }
  });

  gsap.to('#model-right', {
    x: 0,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#cinematic',
      start: 'top 80%',
      end: 'center center',
      scrub: 1.5,
    }
  });


  // ═══════════════════════════════════════════
  // 6. FOOTER REVEAL
  // ═══════════════════════════════════════════

  const footerCols = document.querySelectorAll('.footer__col');

  footerCols.forEach((col, i) => {
    ScrollTrigger.create({
      trigger: col,
      start: 'top 90%',
      onEnter: () => {
        gsap.to(col, {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: i * 0.12,
          ease: 'power3.out',
        });
      },
      once: true,
    });
  });

  // Footer bottom
  ScrollTrigger.create({
    trigger: '.footer__bottom',
    start: 'top 95%',
    onEnter: () => {
      gsap.to('.footer__bottom', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
      });
    },
    once: true,
  });


  // ═══════════════════════════════════════════
  // NAV EFFECTS
  // ═══════════════════════════════════════════

  // Slightly scale down nav on scroll
  ScrollTrigger.create({
    trigger: '#hero',
    start: 'top top',
    end: '50% top',
    onLeave: () => {
      gsap.to('.nav', { padding: '1rem 2rem', duration: 0.6, ease: 'power2.out' });
    },
    onEnterBack: () => {
      gsap.to('.nav', { padding: '2rem 4rem', duration: 0.6, ease: 'power2.out' });
    }
  });

});
