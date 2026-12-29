/**
 * Site-wide motion, started once by MainLayout:
 *  - cards, steps and headings glide in as they scroll into view, one after another
 *  - a soft light follows the mouse across cards and dark banners
 *
 * Nothing already on screen is ever hidden, and people who ask their device for
 * reduced motion get none of it. Styles are in index.css.
 */
const REVEAL = 'main section :is(h2, article, figure, details, ol > li, ul.grid > li, [data-reveal])';
const LIT = '.page-hero, .dark-section, article, figure, [data-spot]';

export const startMotion = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

  const seen = new WeakSet();
  const viewer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      entries
        .filter((e) => e.isIntersecting)
        .forEach(({ target }) => {
          viewer.unobserve(target);
          target.style.setProperty('--rv-delay', `${Math.min(order, 6) * 80}ms`);
          order += 1;
          target.classList.replace('rv-wait', 'rv-in');
          target.addEventListener('animationend', () => target.classList.remove('rv-in'), { once: true });
        });
    },
    { rootMargin: '0px 0px -8% 0px' }
  );

  const scan = () => {
    document.querySelectorAll(REVEAL).forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      // Skip what is on screen, nested pieces, and parts that animate themselves.
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      if (el.parentElement.closest('.rv-wait') || el.closest('[style*="opacity"]')) return;
      el.classList.add('rv-wait');
      viewer.observe(el);
    });
  };

  let queued = 0;
  const queueScan = () => {
    cancelAnimationFrame(queued);
    queued = requestAnimationFrame(scan);
  };
  const changes = new MutationObserver(queueScan);
  changes.observe(document.body, { childList: true, subtree: true });
  queueScan();

  const onMove = (event) => {
    if (event.pointerType !== 'mouse') return;
    const el = event.target.closest?.(LIT);
    if (!el) return;
    const box = el.getBoundingClientRect();
    el.classList.add('lit');
    el.style.setProperty('--mx', `${event.clientX - box.left}px`);
    el.style.setProperty('--my', `${event.clientY - box.top}px`);
  };
  document.addEventListener('pointermove', onMove, { passive: true });

  return () => {
    viewer.disconnect();
    changes.disconnect();
    cancelAnimationFrame(queued);
    document.removeEventListener('pointermove', onMove);
    document.querySelectorAll('.rv-wait').forEach((el) => el.classList.remove('rv-wait'));
  };
};
