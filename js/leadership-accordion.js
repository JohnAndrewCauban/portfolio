/**
 * Modular Leadership & Communication Accordion Controller (v1.0.19)
 */
(function () {
  'use strict';

  const cards = Array.from(document.querySelectorAll('#experience .leadership-card'));
  if (cards.length === 0) return;

  cards.forEach((card) => {
    const trigger = card.querySelector('.lead-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const willOpen = !card.classList.contains('is-open');

      cards.forEach((c) => {
        const isTarget = c === card && willOpen;
        c.classList.toggle('is-open', isTarget);
        const btn = c.querySelector('.lead-trigger');
        if (btn) btn.setAttribute('aria-expanded', isTarget ? 'true' : 'false');
      });
    });
  });
})();
