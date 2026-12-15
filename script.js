/**
 * John Andrew J. Cauban — Interactive Portfolio Engine
 * Inspired by Andre Codilla & Ken Patrick Ranis
 */

(function () {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. Audio Synthesizer (Web Audio API - No external MP3 files required)
  // -------------------------------------------------------------------------
  let audioCtx = null;
  let soundEnabled = true;

  // Retrieve sound preference
  try {
    const savedSound = localStorage.getItem('sound_fx');
    if (savedSound !== null) {
      soundEnabled = savedSound === 'true';
    }
  } catch (e) {}

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
  }

  function playTick(freq = 600, duration = 0.04, type = 'sine') {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.5, audioCtx.currentTime + duration);

      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (err) {
      // Audio autoplay policy fallback
    }
  }

  // Sound Toggle Control
  const soundToggle = document.getElementById('soundToggle');
  const soundOnIcon = soundToggle?.querySelector('.sound-on-icon');
  const soundOffIcon = soundToggle?.querySelector('.sound-off-icon');

  function updateSoundUI() {
    if (soundEnabled) {
      soundOnIcon?.classList.remove('hidden');
      soundOffIcon?.classList.add('hidden');
      soundToggle?.setAttribute('aria-label', 'Sound effects: ON');
    } else {
      soundOnIcon?.classList.add('hidden');
      soundOffIcon?.classList.remove('hidden');
      soundToggle?.setAttribute('aria-label', 'Sound effects: OFF');
    }
  }

  if (soundToggle) {
    updateSoundUI();
    soundToggle.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      try {
        localStorage.setItem('sound_fx', soundEnabled);
      } catch (e) {}
      updateSoundUI();
      if (soundEnabled) playTick(750, 0.06, 'sine');
    });
  }

  // Add subtle tick to buttons and interactive pills
  document.querySelectorAll('button, .nav-link, .skill-pill, .media-tab').forEach((el) => {
    el.addEventListener('mouseenter', () => playTick(420, 0.02, 'triangle'));
    el.addEventListener('click', () => playTick(680, 0.04, 'sine'));
  });

  // -------------------------------------------------------------------------
  // 2. Dark / Light Theme Toggle (Andre Codilla Style)
  // -------------------------------------------------------------------------
  const themeToggle = document.getElementById('themeToggle');
  const sunIcon = themeToggle?.querySelector('.sun-icon');
  const moonIcon = themeToggle?.querySelector('.moon-icon');

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}

    if (theme === 'light') {
      sunIcon?.classList.remove('hidden');
      moonIcon?.classList.add('hidden');
    } else {
      sunIcon?.classList.add('hidden');
      moonIcon?.classList.remove('hidden');
    }
  }

  // Initial theme check
  try {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  } catch (e) {
    setTheme('dark');
  }

  let themeTransitionTimer = null;

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      playTick(820, 0.05, 'sine');

      if (typeof document.startViewTransition === 'function') {
        document.startViewTransition(() => {
          setTheme(next);
        });
      } else {
        document.documentElement.classList.add('theme-transition');
        setTheme(next);
        clearTimeout(themeTransitionTimer);
        themeTransitionTimer = setTimeout(() => {
          document.documentElement.classList.remove('theme-transition');
        }, 650);
      }
    });
  }

  // -------------------------------------------------------------------------
  // 2b. Mobile Navigation Drawer Controller
  // -------------------------------------------------------------------------
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const menuOpenIcon = mobileMenuToggle?.querySelector('.menu-open-icon');
  const menuCloseIcon = mobileMenuToggle?.querySelector('.menu-close-icon');

  function toggleMobileMenu(forceClose = false) {
    if (!mobileNavDrawer || !mobileMenuToggle) return;
    const isOpen = forceClose ? false : !mobileNavDrawer.classList.contains('open');
    mobileNavDrawer.classList.toggle('open', isOpen);
    mobileNavDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));

    if (menuOpenIcon && menuCloseIcon) {
      menuOpenIcon.classList.toggle('hidden', isOpen);
      menuCloseIcon.classList.toggle('hidden', !isOpen);
    }
    playTick(isOpen ? 640 : 440, 0.03, 'sine');
  }

  if (mobileMenuToggle && mobileNavDrawer) {
    mobileMenuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });

    mobileNavDrawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        toggleMobileMenu(true);
      });
    });

    document.addEventListener('click', (e) => {
      if (mobileNavDrawer.classList.contains('open') &&
          !mobileNavDrawer.contains(e.target) &&
          !mobileMenuToggle.contains(e.target)) {
        toggleMobileMenu(true);
      }
    });
  }

  // -------------------------------------------------------------------------
  // 3. Interactive Skill-to-Project Filtering Matrix (Andre Codilla Style)
  // -------------------------------------------------------------------------
  const skillPills = document.querySelectorAll('.skill-pill[data-tech]');
  const resetBtn = document.querySelector('.filter-reset-btn');
  const projectCards = document.querySelectorAll('.project-card');

  function filterProjects(techFilter) {
    let matchCount = 0;

    projectCards.forEach((card) => {
      const techs = (card.getAttribute('data-techs') || '').split(',').map((t) => t.trim().toLowerCase());
      const chips = card.querySelectorAll('.tech-chip');

      if (!techFilter || techFilter === 'all') {
        card.classList.remove('highlighted', 'dimmed');
        chips.forEach((c) => c.classList.remove('active-match'));
        matchCount++;
      } else {
        const hasMatch = techs.includes(techFilter.toLowerCase());
        if (hasMatch) {
          card.classList.add('highlighted');
          card.classList.remove('dimmed');
          matchCount++;

          // Highlight the specific chip
          chips.forEach((chip) => {
            if (chip.textContent.trim().toLowerCase() === techFilter.toLowerCase()) {
              chip.classList.add('active-match');
            } else {
              chip.classList.remove('active-match');
            }
          });
        } else {
          card.classList.remove('highlighted');
          card.classList.add('dimmed');
          chips.forEach((c) => c.classList.remove('active-match'));
        }
      }
    });

    // Update reset button text
    if (resetBtn) {
      if (techFilter && techFilter !== 'all') {
        resetBtn.textContent = `Showing: ${techFilter} (${matchCount}) — Click to Reset`;
        resetBtn.classList.remove('active');
      } else {
        resetBtn.textContent = `Show All Projects (${projectCards.length})`;
        resetBtn.classList.add('active');
      }
    }

    // Sync 3D Deck cards with skill filter
    const allDeckCards = document.querySelectorAll('.deck-card');
    let firstDeckMatchIdx = -1;
    allDeckCards.forEach((dCard, idx) => {
      const dTechs = (dCard.getAttribute('data-techs') || '').split(',').map((t) => t.trim().toLowerCase());
      if (!techFilter || techFilter === 'all') {
        dCard.classList.remove('highlighted', 'dimmed');
      } else if (dTechs.includes(techFilter.toLowerCase())) {
        dCard.classList.add('highlighted');
        dCard.classList.remove('dimmed');
        if (firstDeckMatchIdx === -1) firstDeckMatchIdx = idx;
      } else {
        dCard.classList.remove('highlighted');
        dCard.classList.add('dimmed');
      }
    });
    if (firstDeckMatchIdx !== -1 && typeof window.__setDeckIndex === 'function') {
      window.__setDeckIndex(firstDeckMatchIdx);
    }
  }

  skillPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const tech = pill.getAttribute('data-tech');
      const isCurrentlyActive = pill.classList.contains('active');

      skillPills.forEach((p) => p.classList.remove('active'));

      if (isCurrentlyActive) {
        filterProjects('all');
      } else {
        pill.classList.add('active');
        filterProjects(tech);

        // Smooth scroll towards the first matched project if on mobile
        const firstMatch = document.querySelector('.project-card.highlighted');
        if (firstMatch && window.innerWidth < 768) {
          firstMatch.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      skillPills.forEach((p) => p.classList.remove('active'));
      filterProjects('all');
    });
  }

  // -------------------------------------------------------------------------
  // 4. Project Media Tabs Switcher (Screenshot / Video / Architecture)
  // -------------------------------------------------------------------------
  document.querySelectorAll('.project-media-wrapper').forEach((wrapper) => {
    const tabs = wrapper.querySelectorAll('.media-tab');
    const panes = wrapper.querySelectorAll('.media-pane');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetTab = tab.getAttribute('data-tab');

        tabs.forEach((t) => t.classList.remove('active'));
        panes.forEach((p) => p.classList.remove('active'));

        tab.classList.add('active');

        // Find corresponding pane inside this wrapper
        const matchedPane = Array.from(panes).find((p) => {
          const id = p.getAttribute('id') || '';
          return id.endsWith('-' + targetTab);
        });

        if (matchedPane) {
          matchedPane.classList.add('active');
        }
      });
    });
  });

  // -------------------------------------------------------------------------
  // 4b. Project Image Carousels (AERCS, BandSpace, etc.)
  // -------------------------------------------------------------------------
  document.querySelectorAll('.aercs-carousel').forEach((carousel) => {
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dots = carousel.querySelectorAll('.carousel-dot');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    const zoomBtn = carousel.querySelector('.carousel-zoom-btn');
    let currentSlide = 0;

    function showSlide(index) {
      if (index < 0) index = slides.length - 1;
      if (index >= slides.length) index = 0;
      currentSlide = index;

      slides.forEach((s, i) => {
        s.classList.toggle('active', i === currentSlide);
      });
      dots.forEach((d, i) => {
        d.classList.toggle('active', i === currentSlide);
      });
      playTick(560, 0.03, 'sine');
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
    }
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const target = parseInt(dot.getAttribute('data-slide-target') || '0', 10);
        showSlide(target);
      });
    });

    if (zoomBtn) {
      zoomBtn.addEventListener('click', () => {
        const curSlide = carousel.querySelector('.carousel-slide.active');
        const img = curSlide ? curSlide.querySelector('img') : null;
        if (img) {
          const caption = img.getAttribute('data-caption') || img.getAttribute('alt') || 'Expanded View';
          openLightbox(img.src, caption, carousel);
        } else if (curSlide && curSlide.getAttribute('data-zoom-src')) {
          const zoomSrc = curSlide.getAttribute('data-zoom-src');
          const zoomCap = curSlide.getAttribute('data-zoom-caption') || 'Expanded View';
          openLightbox(zoomSrc, zoomCap, carousel);
        }
      });
    }

    // Mobile touch swipe support
    let touchStartX = 0;
    carousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 42) {
        showSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
      }
    }, { passive: true });
  });

  // -------------------------------------------------------------------------
  // 4c. Global Image Lightbox (Big Picture Modal)
  // -------------------------------------------------------------------------
  const lightboxModal = document.getElementById('imageLightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxOpenNewTab = document.getElementById('lightboxOpenNewTab');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  let activeLightboxCarousel = null;

  function openLightbox(src, caption, carouselRef = null) {
    if (!lightboxModal || !lightboxImg) return;
    activeLightboxCarousel = carouselRef;
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Expanded preview';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    if (lightboxOpenNewTab) lightboxOpenNewTab.href = src;

    lightboxModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    playTick(720, 0.04, 'sine');
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.add('hidden');
    document.body.style.overflow = '';
    activeLightboxCarousel = null;
    playTick(380, 0.03, 'sine');
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (!lightboxModal || lightboxModal.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && activeLightboxCarousel) {
      const btnSelector = e.key === 'ArrowRight' ? '.carousel-next' : '.carousel-prev';
      const navBtn = activeLightboxCarousel.querySelector(btnSelector);
      if (navBtn) {
        navBtn.click();
        const newImg = activeLightboxCarousel.querySelector('.carousel-slide.active img');
        if (newImg) {
          lightboxImg.src = newImg.src;
          lightboxImg.alt = newImg.alt || 'Expanded preview';
          const cap = newImg.getAttribute('data-caption') || newImg.getAttribute('alt') || '';
          if (lightboxCaption) lightboxCaption.textContent = cap;
          if (lightboxOpenNewTab) lightboxOpenNewTab.href = newImg.src;
        }
      }
    }
  });

  // Clicking any .zoomable-img directly opens the lightbox
  document.querySelectorAll('.zoomable-img').forEach((img) => {
    img.addEventListener('click', () => {
      const caption = img.getAttribute('data-caption') || img.getAttribute('alt') || 'Expanded View';
      const parentCarousel = img.closest('.aercs-carousel');
      openLightbox(img.src, caption, parentCarousel);
    });
  });

  // -------------------------------------------------------------------------
  // 5. Accessible Clipboard Email Copy with Toast Notification
  // -------------------------------------------------------------------------
  const toast = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer = null;

  function showToast(message = 'Email copied to clipboard!') {
    if (!toast) return;
    if (toastMessage) toastMessage.textContent = message;

    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('hidden');
    }, 3200);
  }

  function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg || `Copied ${text} to clipboard!`);
        playTick(900, 0.08, 'sine');
      }).catch(() => {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || `Copied ${text} to clipboard!`);
      playTick(900, 0.08, 'sine');
    } catch (e) {
      showToast(`Copy failed. Please manually select: ${text}`);
    }
    document.body.removeChild(textarea);
  }

  // Attach copy listeners
  ['heroCopyEmail', 'ojtCopyEmail', 'footerCopyEmail'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => {
        const email = btn.getAttribute('data-email') || 'jacauban22@gmail.com';
        copyTextToClipboard(email, 'Email copied: jacauban22@gmail.com');
      });
    }
  });

  // -------------------------------------------------------------------------
  // 6. Smooth In-Page Nav Active State on Scroll
  // -------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;
    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

  // -------------------------------------------------------------------------
  // 6b. Smooth Pass-Through Anchor Scrolling (Desktop & Mobile)
  // -------------------------------------------------------------------------
  let activeScrollAnim = null;

  function smoothScrollToY(targetY, duration = 750) {
    if (activeScrollAnim) {
      cancelAnimationFrame(activeScrollAnim);
      activeScrollAnim = null;
    }

    const startY = window.pageYOffset;
    const distance = targetY - startY;
    if (Math.abs(distance) < 2) return;

    // Scale duration gently with distance so long jumps visibly pass through sections
    const clampedDuration = Math.min(1100, Math.max(480, Math.abs(distance) * 0.32));
    const finalDuration = duration ? Math.max(clampedDuration, duration) : clampedDuration;
    let startTime = null;

    // EaseInOutCubic for smooth acceleration and deceleration
    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function cancelOnUserInput() {
      if (activeScrollAnim) {
        cancelAnimationFrame(activeScrollAnim);
        activeScrollAnim = null;
      }
      cleanupListeners();
    }

    function cleanupListeners() {
      window.removeEventListener('wheel', cancelOnUserInput);
      window.removeEventListener('touchstart', cancelOnUserInput);
    }

    window.addEventListener('wheel', cancelOnUserInput, { passive: true, once: true });
    window.addEventListener('touchstart', cancelOnUserInput, { passive: true, once: true });

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / finalDuration, 1);
      const eased = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        activeScrollAnim = requestAnimationFrame(step);
      } else {
        activeScrollAnim = null;
        cleanupListeners();
      }
    }

    activeScrollAnim = requestAnimationFrame(step);
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href) return;

      if (href === '#') {
        e.preventDefault();
        smoothScrollToY(0, 650);
        playTick(560, 0.03, 'sine');
        return;
      }

      const targetEl = document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 88;
        const targetY = Math.max(0, targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset);
        smoothScrollToY(targetY, 700);
        playTick(600, 0.03, 'sine');
        if (history.pushState) {
          history.pushState(null, '', href);
        }
      }
    });
  });

  // -------------------------------------------------------------------------
  // 7. Hero Inline Links to Projects
  // -------------------------------------------------------------------------
  document.querySelectorAll('.hero-hl-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const proj = link.getAttribute('data-project');
      const targetBtn = document.querySelector(`.open-demo-btn[data-project="${proj}"]`);
      const targetCard = targetBtn?.closest('.project-card');
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetCard.classList.add('highlighted');
        playTick(850, 0.08, 'sine');
        setTimeout(() => {
          targetCard.classList.remove('highlighted');
        }, 2200);
      }
    });
  });

  console.log('Portfolio engine initialized successfully.');

  // -------------------------------------------------------------------------
  // 8. Interactive Tech Constellation & Cursor Spotlight Canvas
  // -------------------------------------------------------------------------
  const bgCanvas = document.getElementById('bgCanvas');
  if (bgCanvas) {
    const ctx = bgCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let animFrameId = null;
    const mouse = { x: -9999, y: -9999, active: false };

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      bgCanvas.width = Math.floor(width * dpr);
      bgCanvas.height = Math.floor(height * dpr);
      bgCanvas.style.width = width + 'px';
      bgCanvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    }

    function initParticles() {
      const targetCount = width < 768 ? 26 : 56;
      particles = [];
      for (let i = 0; i < targetCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.9,
          isBlue: i % 5 === 0
        });
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.dataset.theme === 'light';
      const primaryRgb = isLight ? '5, 150, 105' : '52, 211, 153';
      const secondaryRgb = isLight ? '2, 132, 199' : '56, 189, 248';
      const maxDist = width < 768 ? 115 : 145;
      const mouseDist = 175;

      // Subtle cursor spotlight
      if (mouse.active) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260);
        grad.addColorStop(0, `rgba(${primaryRgb}, ${isLight ? 0.08 : 0.1})`);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Gentle mouse attraction/repel glow
        if (mouse.active) {
          const dxm = mouse.x - p.x;
          const dym = mouse.y - p.y;
          const distM = Math.hypot(dxm, dym);
          if (distM < mouseDist && distM > 1) {
            const alpha = (1 - distM / mouseDist) * (isLight ? 0.35 : 0.45);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${primaryRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Draw connecting lines between nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isLight ? 0.18 : 0.22);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${primaryRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        // Draw node dot
        const rgb = p.isBlue ? secondaryRgb : primaryRgb;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${isLight ? 0.45 : 0.55})`;
        ctx.fill();
      }

      animFrameId = requestAnimationFrame(drawFrame);
    }

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }, { passive: true });
    window.addEventListener('mouseleave', () => {
      mouse.active = false;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animFrameId) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
      } else if (!document.hidden && !animFrameId) {
        animFrameId = requestAnimationFrame(drawFrame);
      }
    });

  resizeCanvas();
  animFrameId = requestAnimationFrame(drawFrame);
  }

  // -------------------------------------------------------------------------
  // 9. Scroll Progress Bar, Back-to-Top Button & Scroll Reveal
  // -------------------------------------------------------------------------
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTopBtn = document.getElementById('backToTopBtn');

  function updateScrollUI() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      scrollProgress.style.width = pct + '%';
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('hidden', scrollTop < 480);
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      smoothScrollToY(0, 700);
      playTick(680, 0.04, 'sine');
    });
  }

  const revealTargets = document.querySelectorAll('.skills-filter-wrapper, .project-card, .ojt-card, .leadership-card, .contact-box');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealTargets.forEach((el) => {
      el.classList.add('reveal-ready');
      revealObserver.observe(el);
    });
  }

  // -------------------------------------------------------------------------
  // 10. v1.0.1 — 3D Fanned Project Deck, Spotlight Glow & Word Reveal
  // -------------------------------------------------------------------------
  const deckWrapper = document.getElementById('projectDeckWrapper');
  const deckStage = document.getElementById('projectDeckStage');
  const deckCards = Array.from(document.querySelectorAll('.deck-card'));
  const deckPrevBtn = document.getElementById('deckPrevBtn');
  const deckNextBtn = document.getElementById('deckNextBtn');
  const deckCounter = document.getElementById('deckCounter');

  if (deckStage && deckCards.length > 0) {
    let activeDeckIndex = 0;
    const totalCards = deckCards.length;

    function layoutDeck() {
      const isMobile = window.innerWidth <= 768;
      const spreadX = isMobile ? 115 : 220;
      const farSpreadX = isMobile ? 195 : 375;

      deckCards.forEach((card, idx) => {
        const offset = idx - activeDeckIndex;
        const abs = Math.abs(offset);
        const sign = offset < 0 ? -1 : 1;

        card.classList.toggle('active', offset === 0);

        if (offset === 0) {
          card.style.transform = 'translate3d(0px, 0px, 40px) rotateY(0deg) scale(1)';
          card.style.opacity = '1';
          card.style.zIndex = '10';
          card.style.filter = 'none';
          card.style.pointerEvents = 'auto';
        } else if (abs === 1) {
          card.style.transform = `translate3d(${sign * spreadX}px, 8px, -90px) rotateY(${-sign * 14}deg) scale(0.88)`;
          card.style.opacity = isMobile ? '0.52' : '0.72';
          card.style.zIndex = '6';
          card.style.filter = 'brightness(0.86)';
          card.style.pointerEvents = 'auto';
        } else if (abs === 2) {
          card.style.transform = `translate3d(${sign * farSpreadX}px, 16px, -190px) rotateY(${-sign * 22}deg) scale(0.75)`;
          card.style.opacity = isMobile ? '0.16' : '0.35';
          card.style.zIndex = '3';
          card.style.filter = 'brightness(0.72)';
          card.style.pointerEvents = isMobile ? 'none' : 'auto';
        } else {
          card.style.transform = `translate3d(${sign * (farSpreadX + 100)}px, 24px, -260px) rotateY(${-sign * 26}deg) scale(0.66)`;
          card.style.opacity = '0';
          card.style.zIndex = '1';
          card.style.pointerEvents = 'none';
        }
      });

      if (deckCounter) {
        const activeTitle = deckCards[activeDeckIndex]?.querySelector('.deck-card-title')?.textContent?.trim() || 'Project';
        deckCounter.textContent = `${activeTitle} · ${activeDeckIndex + 1} / ${totalCards}`;
      }
    }

    function setDeckIndex(nextIdx) {
      const clamped = ((nextIdx % totalCards) + totalCards) % totalCards;
      if (clamped !== activeDeckIndex) {
        activeDeckIndex = clamped;
        layoutDeck();
        playTick(580, 0.035, 'sine');
      }
    }
    window.__setDeckIndex = setDeckIndex;

    // Project Details Modal Controller
    const projectModal = document.getElementById('projectDetailModal');
    const projectModalBackdrop = document.getElementById('projectModalBackdrop');
    const projectModalCloseBtn = document.getElementById('projectModalCloseBtn');
    const projectModalBody = document.getElementById('projectModalBody');
    const projectModalEyebrow = document.getElementById('projectModalEyebrow');
    const projectsVault = document.getElementById('projectsContainer');
    let mountedProjectCard = null;
    let mountedPlaceholder = null;

    function openProjectModal(projectId) {
      const targetCard = projectId ? document.getElementById(projectId) : null;
      if (!targetCard || !projectModal || !projectModalBody) return;

      closeProjectModal();

      mountedPlaceholder = document.createComment('mounted-project-placeholder');
      targetCard.parentNode?.insertBefore(mountedPlaceholder, targetCard);
      mountedProjectCard = targetCard;

      const idxLabel = targetCard.querySelector('.project-index')?.textContent?.trim() || '';
      const catLabel = targetCard.querySelector('.project-category')?.textContent?.trim() || 'Project Details';
      if (projectModalEyebrow) {
        projectModalEyebrow.textContent = idxLabel ? `${idxLabel} · ${catLabel}` : catLabel;
      }

      targetCard.classList.add('reveal-visible');
      projectModalBody.appendChild(targetCard);
      projectModalBody.scrollTop = 0;
      projectModal.classList.remove('hidden');
      projectModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      playTick(720, 0.05, 'triangle');
    }

    function closeProjectModal() {
      if (!projectModal || projectModal.classList.contains('hidden')) return;

      if (mountedProjectCard) {
        // Stop any playing YouTube embeds cleanly
        mountedProjectCard.querySelectorAll('iframe').forEach((iframe) => {
          const currentSrc = iframe.getAttribute('src');
          if (currentSrc) iframe.setAttribute('src', currentSrc);
        });

        if (mountedPlaceholder && mountedPlaceholder.parentNode) {
          mountedPlaceholder.parentNode.insertBefore(mountedProjectCard, mountedPlaceholder);
          mountedPlaceholder.remove();
        } else if (projectsVault) {
          projectsVault.appendChild(mountedProjectCard);
        }
        mountedProjectCard = null;
        mountedPlaceholder = null;
      }

      projectModal.classList.add('hidden');
      projectModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    projectModalBackdrop?.addEventListener('click', closeProjectModal);
    projectModalCloseBtn?.addEventListener('click', closeProjectModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && projectModal && !projectModal.classList.contains('hidden')) {
        const lightbox = document.getElementById('imageLightboxModal');
        if (lightbox && !lightbox.classList.contains('hidden')) return;
        closeProjectModal();
      }
    });

    deckCards.forEach((card, idx) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        if (idx !== activeDeckIndex) {
          setDeckIndex(idx);
        } else {
          openProjectModal(card.getAttribute('data-target'));
        }
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (idx !== activeDeckIndex) {
            setDeckIndex(idx);
          } else {
            openProjectModal(card.getAttribute('data-target'));
          }
        }
      });
    });

    document.querySelectorAll('.deck-view-details-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.deck-card');
        const idx = card ? Number(card.getAttribute('data-deck-index')) : -1;
        if (!Number.isNaN(idx) && idx >= 0 && idx !== activeDeckIndex) {
          setDeckIndex(idx);
        }
        openProjectModal(btn.getAttribute('data-project-target'));
      });
    });

    deckPrevBtn?.addEventListener('click', () => setDeckIndex(activeDeckIndex - 1));
    deckNextBtn?.addEventListener('click', () => setDeckIndex(activeDeckIndex + 1));

    deckWrapper?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setDeckIndex(activeDeckIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setDeckIndex(activeDeckIndex + 1);
      }
    });

    // Drag / Swipe support
    let dragStartX = null;
    let isDragging = false;

    deckStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a, button')) return;
      dragStartX = e.clientX;
      isDragging = true;
      deckStage.classList.add('is-dragging');
    });

    window.addEventListener('pointerup', (e) => {
      if (!isDragging || dragStartX === null) return;
      const dx = e.clientX - dragStartX;
      isDragging = false;
      dragStartX = null;
      deckStage.classList.remove('is-dragging');

      if (Math.abs(dx) > 45) {
        setDeckIndex(dx < 0 ? activeDeckIndex + 1 : activeDeckIndex - 1);
      }
    });

    window.addEventListener('resize', layoutDeck, { passive: true });
    layoutDeck();
  }

  // Mouse-tracking radial spotlight on deck cards & project cards
  document.querySelectorAll('.deck-card, .project-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // Word-by-word blur-to-sharp reveal for plain-text section descriptions
  const wordTargets = document.querySelectorAll('.section-desc');
  if (wordTargets.length > 0 && 'IntersectionObserver' in window) {
    const wordObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.word-reveal').forEach((w) => w.classList.add('is-visible'));
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    wordTargets.forEach((el) => {
      if (el.children.length > 0) return;
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words
        .map((word, i) => `<span class="word-reveal" style="--word-delay:${Math.min(i * 28, 420)}ms">${word}</span>`)
        .join(' ');
      wordObserver.observe(el);
    });
  }
})();
