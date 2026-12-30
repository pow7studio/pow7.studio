(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const t = (key, fallback) => (window.POW7_I18N ? window.POW7_I18N.t(key) || fallback : fallback);

  // Mobile navigation toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      mobileMenu.hidden = open;
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  // Hero gameplay preview video toggle (respects reduced motion)
  const heroVideo = document.getElementById('hero-video');
  const videoToggle = document.getElementById('toggle-video');
  if (heroVideo && videoToggle) {
    const syncToggle = () => {
      const paused = heroVideo.paused;
      videoToggle.textContent = paused ? t('videoPlay', 'Play preview') : t('videoPause', 'Pause preview');
      videoToggle.setAttribute('aria-pressed', String(paused));
    };
    if (prefersReducedMotion) {
      heroVideo.pause();
      syncToggle();
    }
    heroVideo.addEventListener('play', syncToggle);
    heroVideo.addEventListener('pause', syncToggle);
    window.addEventListener('pow7:langchange', syncToggle);
    videoToggle.addEventListener('click', () => {
      if (heroVideo.paused) {
        heroVideo.play().catch(() => {});
      } else {
        heroVideo.pause();
      }
    });
  }

  // Animated WebP preview toggle (OpenBot Sites variant)
  const heroAnim = document.getElementById('hero-anim');
  if (heroAnim && videoToggle) {
    let paused = prefersReducedMotion;
    const syncAnim = () => {
      heroAnim.src = paused ? (heroAnim.dataset.static || 'assets/hero.webp') : (heroAnim.dataset.animated || 'assets/gameplay-preview.webp');
      videoToggle.textContent = paused ? t('videoPlay', 'Play preview') : t('videoPause', 'Pause preview');
      videoToggle.setAttribute('aria-pressed', String(paused));
    };
    syncAnim();
    window.addEventListener('pow7:langchange', syncAnim);
    videoToggle.addEventListener('click', () => {
      paused = !paused;
      syncAnim();
    });
  }

  // Interactive Space Odyssey mission loop selector
  const stepButtons = document.querySelectorAll('.mission-step');
  const previewImg = document.getElementById('mission-preview');
  stepButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      stepButtons.forEach((item) => {
        item.classList.remove('is-active');
        item.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      if (previewImg && btn.dataset.shot) {
        previewImg.src = btn.dataset.shot;
        previewImg.alt = btn.dataset.alt || previewImg.alt;
      }
    });
  });

  // Native <dialog> lightbox for gameplay gallery
  const dialog = document.getElementById('lightbox');
  const dialogImg = document.getElementById('lightbox-img');
  const closeBtn = dialog ? dialog.querySelector('.lightbox-close') : null;
  document.querySelectorAll('.gallery-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      if (!dialog || !dialogImg) return;
      dialogImg.src = tile.dataset.lightbox || '';
      dialogImg.alt = tile.dataset.alt || '';
      dialog.showModal();
    });
  });
  if (closeBtn && dialog) {
    closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  // Copy contact email button
  const copyBtn = document.getElementById('copy-email');
  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'hello@pow7.studio';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = t('btnCopied', 'Copied');
        window.setTimeout(() => {
          copyBtn.textContent = t('btnCopy', 'Copy Address');
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Subtle static / slow-drifting starfield on hero canvas
  const canvas = document.getElementById('starfield');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const stars = Array.from({ length: 64 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: (i % 3) * 0.65 + 0.7,
      gold: i % 9 === 0,
      vx: ((i % 5) - 2) * 0.00004
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(canvas.clientWidth * dpr);
      canvas.height = Math.floor(canvas.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold ? 'rgba(255, 196, 0, 0.72)' : 'rgba(250, 249, 244, 0.35)';
        ctx.fill();
        if (!prefersReducedMotion) {
          s.x += s.vx;
          if (s.x < 0) s.x = 1;
          if (s.x > 1) s.x = 0;
        }
      }
      if (!prefersReducedMotion) {
        window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener('resize', () => {
      resize();
      if (prefersReducedMotion) draw();
    });
  }
})();
