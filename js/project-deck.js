/**
 * Modular 3D Fanned Project Deck (rAF Smooth Physics), Modal & Text Reveal (v1.0.5)
 */
(function () {
  'use strict';

  const deckWrapper = document.getElementById('projectDeckWrapper');
  const deckStage = document.getElementById('projectDeckStage');
  const deckCards = Array.from(document.querySelectorAll('.deck-card'));
  const deckPrevBtn = document.getElementById('deckPrevBtn');
  const deckNextBtn = document.getElementById('deckNextBtn');
  const deckCounter = document.getElementById('deckCounter');

  if (deckStage && deckCards.length > 0) {
    const totalCards = deckCards.length;
    const initialIndex = Math.min(2, totalCards - 1);

    let activeDeckIndex = initialIndex;
    let virtualTarget = initialIndex;
    let virtualCurrent = initialIndex;

    // Smooth hover tilt state for active card
    let hoverTiltX = 0;
    let hoverTiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;

    // Drag state
    let isDragging = false;
    let dragStartX = 0;
    let dragStartTarget = initialIndex;
    let didDrag = false;

    let rafId = null;
    let lastTime = performance.now();

    function mod(n, m) {
      return ((n % m) + m) % m;
    }

    function renderFrame() {
      const vw = window.innerWidth;
      const isMobile = vw <= 768;
      const isTablet = vw <= 1120 && !isMobile;

      const spreadX = isMobile ? 108 : isTablet ? 190 : 230;
      const arcY = isMobile ? 6 : 9;
      const depthZ = isMobile ? 95 : 108;
      const rotYStep = isMobile ? 7 : 8.5;
      const rotZStep = isMobile ? 2 : 2.5;
      const half = totalCards / 2;

      deckCards.forEach((card, idx) => {
        // Continuous circular offset in [-2.5, +2.5]
        let d = mod(idx - virtualCurrent, totalCards);
        if (d > half) d -= totalCards;

        const a = Math.abs(d);
        const tx = d * spreadX;
        const ty = a * a * arcY;
        const tz = 45 - a * depthZ;
        const rotY = -d * rotYStep;
        const rotZ = d * rotZStep;
        const scale = Math.max(0.72, 1 - a * 0.08);

        // Smooth edge melt at wrap boundary (|d| near 2.5) so cards never snap across
        let opacity = isMobile ? Math.max(0.08, 1 - a * 0.42) : Math.max(0.68, 1 - a * 0.14);
        if (a > 2.05) {
          const edgeT = Math.min(1, (a - 2.05) / 0.45);
          opacity *= 1 - edgeT * 0.88;
        }

        const brightness = Math.max(0.72, 1 - a * 0.085);
        const zIndex = Math.round(100 - a * 30);

        const isCentered = a < 0.25;
        const tiltX = isCentered ? hoverTiltX : 0;
        const tiltY = isCentered ? hoverTiltY : 0;
        const liftY = isCentered && (Math.abs(tiltX) > 0.1 || Math.abs(tiltY) > 0.1) ? -4 : 0;

        card.style.transform = `translate3d(${tx.toFixed(2)}px, ${(ty + liftY).toFixed(2)}px, ${tz.toFixed(2)}px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${(rotY + tiltY).toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(zIndex);
        card.style.filter = a < 0.05 ? 'none' : `brightness(${brightness.toFixed(3)})`;
        card.style.pointerEvents = isMobile && a > 1.3 ? 'none' : 'auto';
      });
    }

    function tick(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Exponential damping: buttery glide (~0.7s settle, zero abrupt snap)
      const ease = isDragging ? 1 - Math.exp(-26 * dt) : 1 - Math.exp(-7.2 * dt);
      const tiltEase = 1 - Math.exp(-10 * dt);

      virtualCurrent += (virtualTarget - virtualCurrent) * ease;
      hoverTiltX += (targetTiltX - hoverTiltX) * tiltEase;
      hoverTiltY += (targetTiltY - hoverTiltY) * tiltEase;

      const settledPos = Math.abs(virtualTarget - virtualCurrent) < 0.0008;
      const settledTilt = Math.abs(targetTiltX - hoverTiltX) < 0.01 && Math.abs(targetTiltY - hoverTiltY) < 0.01;

      if (settledPos) virtualCurrent = virtualTarget;
      if (settledTilt) {
        hoverTiltX = targetTiltX;
        hoverTiltY = targetTiltY;
      }

      renderFrame();

      if (!settledPos || !settledTilt || isDragging) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function ensureAnimating() {
      if (rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }

    function updateDeckMeta(direction) {
      deckCards.forEach((card, idx) => {
        const isActive = idx === activeDeckIndex;
        card.classList.toggle('active', isActive);
        card.setAttribute('data-offset', String(mod(idx - activeDeckIndex + Math.floor(totalCards / 2), totalCards) - Math.floor(totalCards / 2)));

        if (isActive && direction) {
          card.classList.remove('is-entering');
          void card.offsetWidth;
          card.classList.add('is-entering');
        }
      });

      if (deckCounter) {
        const activeTitle =
          deckCards[activeDeckIndex]?.querySelector('.deck-card-title')?.textContent?.trim() || 'Project';
        deckCounter.textContent = `${activeTitle} · ${activeDeckIndex + 1} / ${totalCards}`;
        if (direction) {
          deckCounter.classList.remove('slide-next', 'slide-prev');
          void deckCounter.offsetWidth;
          deckCounter.classList.add(direction > 0 ? 'slide-next' : 'slide-prev');
        }
      }
    }

    function stepDeck(delta) {
      virtualTarget += delta;
      activeDeckIndex = mod(Math.round(virtualTarget), totalCards);
      updateDeckMeta(delta > 0 ? 1 : -1);
      ensureAnimating();
    }

    function goToCard(targetIdx) {
      const clamped = mod(targetIdx, totalCards);
      let diff = mod(clamped - mod(Math.round(virtualTarget), totalCards), totalCards);
      if (diff > totalCards / 2) diff -= totalCards;
      if (diff === 0) return;
      stepDeck(diff);
    }

    window.__setDeckIndex = goToCard;

    function pulseNavButton(btn) {
      if (!btn) return;
      btn.classList.remove('is-pressed');
      void btn.offsetWidth;
      btn.classList.add('is-pressed');
      setTimeout(() => btn.classList.remove('is-pressed'), 220);
    }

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
    }

    window.__openProjectModal = openProjectModal;

    function closeProjectModal() {
      if (!projectModal || projectModal.classList.contains('hidden')) return;

      if (mountedProjectCard) {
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

      if (document.activeElement && projectModal.contains(document.activeElement)) {
        document.activeElement.blur();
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
        if (didDrag) {
          didDrag = false;
          return;
        }
        if (e.target.closest('a, button')) return;
        if (idx !== activeDeckIndex) {
          goToCard(idx);
        } else {
          openProjectModal(card.getAttribute('data-target'));
        }
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (idx !== activeDeckIndex) {
            goToCard(idx);
          } else {
            openProjectModal(card.getAttribute('data-target'));
          }
        }
      });

      card.addEventListener('mousemove', (e) => {
        if (isDragging) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);

        if (idx === activeDeckIndex) {
          targetTiltX = ((y / rect.height) - 0.5) * -7;
          targetTiltY = ((x / rect.width) - 0.5) * 9;
          ensureAnimating();
        }
      });

      card.addEventListener('mouseleave', () => {
        targetTiltX = 0;
        targetTiltY = 0;
        ensureAnimating();
      });
    });

    document.querySelectorAll('.deck-view-details-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.deck-card');
        const idx = card ? Number(card.getAttribute('data-deck-index')) : -1;
        if (!Number.isNaN(idx) && idx >= 0 && idx !== activeDeckIndex) {
          goToCard(idx);
        }
        openProjectModal(btn.getAttribute('data-project-target'));
      });
    });

    deckPrevBtn?.addEventListener('click', () => {
      pulseNavButton(deckPrevBtn);
      stepDeck(-1);
    });
    deckNextBtn?.addEventListener('click', () => {
      pulseNavButton(deckNextBtn);
      stepDeck(1);
    });

    deckWrapper?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        pulseNavButton(deckPrevBtn);
        stepDeck(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        pulseNavButton(deckNextBtn);
        stepDeck(1);
      }
    });

    // Live Drag / Swipe directly scrubs virtualTarget across the arc
    deckStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a, button')) return;
      dragStartX = e.clientX;
      dragStartTarget = virtualTarget;
      isDragging = true;
      didDrag = false;
      deckStage.classList.add('is-dragging');
      ensureAnimating();
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 6) didDrag = true;
      const cardStride = window.innerWidth <= 768 ? 140 : 220;
      virtualTarget = dragStartTarget - dx / cardStride;
      ensureAnimating();
    });

    function finishDrag() {
      if (!isDragging) return;
      isDragging = false;
      deckStage.classList.remove('is-dragging');

      const prevIndex = activeDeckIndex;
      const snapped = Math.round(virtualTarget);
      virtualTarget = snapped;
      activeDeckIndex = mod(snapped, totalCards);
      const dir = snapped === prevIndex ? 0 : snapped > prevIndex ? 1 : -1;
      updateDeckMeta(dir);
      ensureAnimating();
    }

    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
    window.addEventListener('resize', renderFrame, { passive: true });

    updateDeckMeta(0);
    renderFrame();
  }

  // Word-by-word blur-to-sharp reveal for plain-text section descriptions
  const wordTargets = document.querySelectorAll('.section-desc');
  if (wordTargets.length > 0 && 'IntersectionObserver' in window) {
    const wordObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.word-reveal').forEach((w) => w.classList.add('is-visible'));
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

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
