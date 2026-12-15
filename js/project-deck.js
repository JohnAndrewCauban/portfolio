/**
 * Modular 3D Fanned Project Deck, Modal & Text Reveal (v1.0.1)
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
    // Start with the middle card (index 2) centered so 2 cards fan left & 2 fan right
    let activeDeckIndex = Math.min(2, deckCards.length - 1);
    const totalCards = deckCards.length;

    function layoutDeck(direction) {
      const half = Math.floor(totalCards / 2);

      deckCards.forEach((card, idx) => {
        const prevOffset = Number(card.getAttribute('data-offset'));
        let diff = (idx - activeDeckIndex + totalCards) % totalCards;
        if (diff > half) diff -= totalCards;

        // Detect wrap-around (-2 <-> +2) so wrapping card arcs cleanly behind others
        const isWrapping = !Number.isNaN(prevOffset) && Math.abs(diff - prevOffset) > 2;
        card.classList.toggle('is-wrapping', isWrapping);
        if (isWrapping) {
          setTimeout(() => card.classList.remove('is-wrapping'), 460);
        }

        card.setAttribute('data-offset', String(diff));
        const isActive = diff === 0;
        card.classList.toggle('active', isActive);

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

    function setDeckIndex(nextIdx, explicitDirection) {
      const clamped = ((nextIdx % totalCards) + totalCards) % totalCards;
      if (clamped !== activeDeckIndex) {
        const dir = explicitDirection || (nextIdx > activeDeckIndex ? 1 : -1);
        activeDeckIndex = clamped;
        layoutDeck(dir);
      }
    }

    function pulseNavButton(btn) {
      if (!btn) return;
      btn.classList.remove('is-pressed');
      void btn.offsetWidth;
      btn.classList.add('is-pressed');
      setTimeout(() => btn.classList.remove('is-pressed'), 220);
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
    }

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

    deckPrevBtn?.addEventListener('click', () => {
      pulseNavButton(deckPrevBtn);
      setDeckIndex(activeDeckIndex - 1, -1);
    });
    deckNextBtn?.addEventListener('click', () => {
      pulseNavButton(deckNextBtn);
      setDeckIndex(activeDeckIndex + 1, 1);
    });

    deckWrapper?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        pulseNavButton(deckPrevBtn);
        setDeckIndex(activeDeckIndex - 1, -1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        pulseNavButton(deckNextBtn);
        setDeckIndex(activeDeckIndex + 1, 1);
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

    layoutDeck();
  }

  // Mouse-tracking radial spotlight on deck cards
  document.querySelectorAll('.deck-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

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
