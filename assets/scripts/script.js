/* ─────────────────────────────────────────────
   SASHA BAUR — SCROLL PORTFOLIO
   script.js
───────────────────────────────────────────── */

(function () {
  'use strict';

  /* ── DOM refs ── */
  const loader     = document.getElementById('loader');
  const heroVideo  = document.getElementById('hero-video');   // null on sub-pages
  const pauseBtn   = document.getElementById('pause-btn');    // null on sub-pages
  const cursor     = document.getElementById('cursor');
  const revealEls  = Array.from(document.querySelectorAll('.reveal'));

  /* ────────────────────────────────────────────
     LOADER (index only)
  ──────────────────────────────────────────── */
  if (loader) {
    let loaderDone = false;

    function dismissLoader() {
      if (loaderDone) return;
      loaderDone = true;
      loader.classList.add('hidden');
      setTimeout(() => { loader.style.display = 'none'; }, 800);
    }

    const loaderTimer = setTimeout(dismissLoader, 1500);
    if (heroVideo) {
      heroVideo.addEventListener('loadedmetadata', () => {
        clearTimeout(loaderTimer);
        dismissLoader();
      });
    }
  }

  /* ────────────────────────────────────────────
     SCROLL-DRIVEN VIDEO (index only)
     Video never autoplays. Scroll sets currentTime.
     Pause button freezes scrubbing.
  ──────────────────────────────────────────── */
  if (heroVideo) {
    let scrollPaused = false;
    let rafPending   = false;

    // Keep video paused — we drive currentTime manually via scroll
    heroVideo.pause();
    heroVideo.addEventListener('play', () => heroVideo.pause());

    function scrubVideo() {
      if (scrollPaused || !heroVideo.duration) return;
      const progress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      heroVideo.currentTime = Math.min(progress, 1) * heroVideo.duration;
    }

    window.addEventListener('scroll', () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        scrubVideo();
        rafPending = false;
      });
    }, { passive: true });

    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        scrollPaused = !scrollPaused;
        pauseBtn.textContent = scrollPaused ? 'RESUME VIDEO' : 'PAUSE VIDEO';
      });
    }
  }

  /* ────────────────────────────────────────────
     CUSTOM CURSOR (lerp crosshair)
  ──────────────────────────────────────────── */
  let curX = -100, curY = -100;
  let tgtX = -100, tgtY = -100;
  let cursorActive = false;

  document.addEventListener('mousemove', (e) => {
    tgtX = e.clientX;
    tgtY = e.clientY;
    if (!cursorActive) {
      cursorActive = true;
      cursor.style.opacity = '1';
    }
  });

  document.addEventListener('mouseleave', () => {
    cursorActive = false;
    cursor.style.opacity = '0';
  });

  (function animateCursor() {
    curX += (tgtX - curX) * 0.12;
    curY += (tgtY - curY) * 0.12;
    cursor.style.transform = `translate(${curX}px, ${curY}px)`;
    requestAnimationFrame(animateCursor);
  })();

  /* ────────────────────────────────────────────
     INTERSECTION OBSERVER — reveal animations
  ──────────────────────────────────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ────────────────────────────────────────────
     SCROLL HINT — hide after first scroll
  ──────────────────────────────────────────── */
  const scrollHint = document.querySelector('.scroll-hint');
  if (scrollHint) {
    window.addEventListener('scroll', function hideHint() {
      scrollHint.style.opacity = '0';
      scrollHint.style.transition = 'opacity 0.4s';
      window.removeEventListener('scroll', hideHint);
    }, { passive: true, once: true });
  }

  /* ────────────────────────────────────────────
     WORK PAGE VIDEOS — hover to play with sound
  ──────────────────────────────────────────── */
  const workVideos = document.querySelectorAll('.work-video');
  workVideos.forEach(video => {
    video.muted = true;
    video.addEventListener('mouseenter', () => {
      video.muted = false;
      video.play();
    });
    video.addEventListener('mouseleave', () => {
      video.pause();
      video.currentTime = 0;
      video.muted = true;
    });
  });

  /* ────────────────────────────────────────────
     NAV — subtle background on scroll
  ──────────────────────────────────────────── */
  const nav = document.getElementById('nav');
  let lastScrollY = 0;

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    // Hide nav when scrolling down fast within hero, show otherwise
    if (sy > lastScrollY + 8 && sy > 200) {
      nav.style.transform = 'translateY(-100%)';
      nav.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    } else if (sy < lastScrollY - 8 || sy < 100) {
      nav.style.transform = 'translateY(0)';
    }
    lastScrollY = sy;
  }, { passive: true });

})();
