(function initCarousel(root) {
      const carousel = root || document.querySelector('.carousel');
      const track = carousel.querySelector('.carousel-track');
      const slides = Array.from(track.children);
      const prevBtn = carousel.querySelector('.prev');
      const nextBtn = carousel.querySelector('.next');
      const dotsWrap = carousel.querySelector('.carousel-dots');

      // --- Config (HTML-driven with sensible defaults)
      const defaultInterval = 5000;
      const datasetInterval = Number(carousel.dataset.autoInterval);
      let autoInterval = Number.isFinite(datasetInterval) && datasetInterval >= 0
        ? datasetInterval
        : defaultInterval;

      const autoplayFlag = (carousel.dataset.autoplay ?? 'true').toLowerCase() !== 'false';
      let autoplayEnabled = autoplayFlag; // can be toggled later if needed

      let current = 0;
      let timer = null;
      let isPaused = false;

      // Create dots dynamically
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'dot';
        dot.type = 'button';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.dataset.index = i;
        dotsWrap.appendChild(dot);
      });
      const dots = Array.from(dotsWrap.children);

      function updateUI() {
        track.style.transform = `translateX(${-100 * current}%)`;
        slides.forEach((s, i) => s.setAttribute('aria-hidden', i === current ? 'false' : 'true'));
        dots.forEach((d, i) => {
          if (i === current) d.setAttribute('aria-current', 'true');
          else d.removeAttribute('aria-current');
        });
      }

      function goTo(index) {
        const n = slides.length;
        current = (index % n + n) % n;
        updateUI();
      }
      function next() { goTo(current + 1); }
      function prev() { goTo(current - 1); }

      // --- Autoplay controls (now interval-configurable)
      function stopAuto() {
        if (timer) clearInterval(timer);
        timer = null;
      }

      function startAuto() {
        stopAuto();
        // If autoplay disabled, or interval is 0, do not start timer
        if (!autoplayEnabled || autoInterval <= 0) return;
        timer = setInterval(() => {
          if (!isPaused) next();
        }, autoInterval);
      }

      function resetAuto() { startAuto(); }

      // Public API to change interval at runtime
      function setAutoInterval(ms) {
        const val = Number(ms);
        autoInterval = Number.isFinite(val) && val >= 0 ? val : defaultInterval;
        startAuto();
      }

      function setAutoplay(enabled) {
        autoplayEnabled = !!enabled;
        startAuto();
      }

      // Events
      nextBtn.addEventListener('click', () => { next(); resetAuto(); });
      prevBtn.addEventListener('click', () => { prev(); resetAuto(); });

      dotsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.dot');
        if (!btn) return;
        const idx = Number(btn.dataset.index);
        goTo(idx);
        resetAuto();
      });

      // Pause on hover/focus; resume on leave/blur
      carousel.addEventListener('mouseenter', () => { isPaused = true; });
      carousel.addEventListener('mouseleave', () => { isPaused = false; });
      carousel.addEventListener('focusin', () => { isPaused = true; });
      carousel.addEventListener('focusout', () => { isPaused = false; });

      // Keyboard navigation
      carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { next(); resetAuto(); }
        if (e.key === 'ArrowLeft')  { prev(); resetAuto(); }
      });

      // Pause timers when tab hidden to save CPU
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopAuto();
        else startAuto();
      });

      // Init
      goTo(0);
      startAuto();

      // Expose a small API for runtime control (optional)
      carousel._carousel = {
        next, prev, goTo,
        start: () => setAutoplay(true),
        stop: () => setAutoplay(false),
        setAutoInterval,
        setAutoplay
      };
    })();
