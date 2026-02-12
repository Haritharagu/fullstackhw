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
      if (e.key === 'ArrowUp') { this.target -= 100; }
      if (e.key === 'PageDown') { this.target += window.innerHeight * 0.8; }
      if (e.key === 'PageUp') { this.target -= window.innerHeight * 0.8; }
      if (e.key === 'Home') { this.target = 0; }
      if (e.key === 'End') { this.target = document.body.scrollHeight - window.innerHeight; }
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
  const heroTl = gsap.timeline({ delay: 0.5 });

  // Luxury revealed text (Split text effect without plugin)
  const heroHeadline = document.querySelector('#hero-headline');
  const heroText = heroHeadline.innerHTML;
  heroHeadline.innerHTML = heroText.split('<br>').map(part => {
    return `<span>${part.split('').map(char => `<span class="char">${char === ' ' ? '&nbsp;' : char}</span>`).join('')}</span>`;
  }).join('<br>');

  heroTl
    .to('.char', {
      opacity: 1,
      y: 0,
      duration: 1.2,
      stagger: 0.02,
      ease: 'expo.out'
    })
    .to('#hero-subtitle', {
      opacity: 0.8,
      y: 0,
      duration: 1.2,
      ease: 'power3.out'
    }, '-=1.4')
    .to('.hero__scroll-indicator', {
      opacity: 0.6,
      duration: 1.2,
      ease: 'power2.out'
    }, '-=1.0');

  // Hero parallax zoom on scroll
  gsap.to('#hero-image', {
    scale: 1.2,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    }
  });

  // ═══════════════════════════════════════════
  // 2. IMAGE REVEALS (Clip path)
  // ═══════════════════════════════════════════

  const images = document.querySelectorAll('img:not(#hero-image)');

  images.forEach(img => {
    gsap.set(img, { clipPath: 'inset(100% 0 0 0)' });

    ScrollTrigger.create({
      trigger: img,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(img, {
          clipPath: 'inset(0% 0 0 0)',
          duration: 1.8,
          ease: 'expo.inOut',
          delay: 0.2
        });
      }
    });
  });


  // ═══════════════════════════════════════════
  // 3. REVEAL ANIMATIONS (Text fade-in)
  // ═══════════════════════════════════════════

  const revealElements = document.querySelectorAll('.reveal-text:not(#hero-headline):not(#hero-subtitle)');

  revealElements.forEach((el, i) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: 'power4.out',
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
  // 4. COLLECTION PARALLAX & STAGGER
  // ═══════════════════════════════════════════

  const collectionItems = document.querySelectorAll('.collection__item');

  collectionItems.forEach(item => {
    const speed = item.getAttribute('data-speed') || 0;
    const img = item.querySelector('img');

    gsap.to(img, {
      y: speed * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: item,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  });


  // ═══════════════════════════════════════════
  // 5. FAQ ACCORDION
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
