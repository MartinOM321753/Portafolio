(() => {
  const root = document.documentElement;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress');
  const activeAnimations = new Set();
  const revealTargets = new Set();
  const revealed = new WeakSet();
  let revealObserver;
  let ambientObserver;
  let scrollFrame = 0;
  let documentHeight = 1;

  function animate(element, frames, options = {}) {
    if (!element || typeof element.animate !== 'function') return;
    const animation = element.animate(frames, {duration: 850, fill: 'backwards', easing: 'cubic-bezier(.16,1,.3,1)', ...options});
    activeAnimations.add(animation);
    animation.finished.then(() => activeAnimations.delete(animation), () => activeAnimations.delete(animation));
    return animation;
  }

  function updateScroll() {
    scrollFrame = 0;
    const position = Math.max(0, window.scrollY);
    if (progress) progress.style.transform = `scaleX(${Math.min(1, position / documentHeight)})`;
    header?.classList.toggle('is-scrolled', position > 20);
  }

  function scheduleScroll() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
  }

  function measureDocument() {
    documentHeight = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    scheduleScroll();
  }

  function reveal(element) {
    if (revealed.has(element)) return;
    revealed.add(element);
    element.classList.add('is-revealed');
    const direction = element.dataset.reveal === 'left' ? -30 : element.dataset.reveal === 'right' ? 30 : 0;
    const delay = Number(element.dataset.revealDelay || 0);
    const media = element.matches('.marketing-figure');
    const logo = element.matches('.tech-logo-card');
    const start = media ? 'translate3d(0,28px,0) scale(.98)' : logo ? 'translate3d(0,28px,0) scale(.96)' : `translate3d(${direction}px,${direction ? 16 : 36}px,0)`;
    animate(element, [
      {opacity: 0, transform: start, filter: 'blur(0px)'},
      {opacity: 1, transform: 'translate3d(0,0,0) scale(1)', filter: 'blur(0px)'}
    ], {delay, duration: media ? 1000 : logo ? 850 : 1000});
    revealObserver?.unobserve(element);
  }

  const groups = [
    ['.proof-strip>p,.proof-strip>.strip-link', 'up', 85],
    ['.section-intro,.section-title-row,.cohort-heading', 'up', 0],
    ['.services article', 'up', 110],
    ['.cohort-top>div:first-child,.about-intro', 'left', 0],
    ['.cohort-story,.about-details', 'right', 0],
    ['.cohort-explorer,.cohort-bottom', 'up', 0],
    ['.project-card', 'up', 130],
    ['.more-projects details', 'up', 70],
    ['.contact-top,.contact-section h2,.contact-bottom', 'up', 100],
    ['.marketing-heading,.technology-heading', 'up', 0],
    ['.marketing-figure', 'up', 90],
    ['.marketing-row:not(.marketing-row-reverse) .marketing-copy', 'right', 100],
    ['.marketing-row-reverse .marketing-copy', 'left', 100],
    ['.support-item', 'up', 100],
    ['.tech-logo-card', 'up', 60]
  ];

  for (const [selector, direction, stagger] of groups) {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.dataset.reveal = direction;
      element.dataset.revealDelay = Math.min(index * stagger, 420);
      revealTargets.add(element);
    });
  }

  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {if (entry.isIntersecting) reveal(entry.target);});
    }, {threshold: 0.08, rootMargin: '0px 0px -35px 0px'});
    ambientObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('is-inview', entry.isIntersecting));
    }, {threshold: 0.05});
    document.querySelectorAll('.hero-art,.project-card,.contact-section,.marketing-row').forEach(element => ambientObserver.observe(element));
  }

  function configureMotion() {
    root.classList.add('motion-enabled');
    if (revealObserver) revealTargets.forEach(element => revealObserver.observe(element));
    else {
      revealTargets.forEach(reveal);
      document.querySelectorAll('.hero-art,.project-card,.contact-section,.marketing-row').forEach(element => element.classList.add('is-inview'));
    }
  }

  function attachTilt(element, strength) {
    element.dataset.tilt = '';
    let bounds;
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      bounds = undefined;
      element.style.setProperty('--tilt-x', '0deg');
      element.style.setProperty('--tilt-y', '0deg');
      element.style.setProperty('--light-x', '50%');
      element.style.setProperty('--light-y', '35%');
    };
    element.addEventListener('pointerenter', event => {
      if (!finePointer.matches || event.pointerType === 'touch') return;
      bounds = element.getBoundingClientRect();
    });
    element.addEventListener('pointermove', event => {
      if (!bounds || !finePointer.matches || event.pointerType === 'touch') return;
      x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        if (!finePointer.matches) return;
        element.style.setProperty('--tilt-x', `${((.5 - y) * strength).toFixed(2)}deg`);
        element.style.setProperty('--tilt-y', `${((x - .5) * strength).toFixed(2)}deg`);
        element.style.setProperty('--light-x', `${(x * 100).toFixed(1)}%`);
        element.style.setProperty('--light-y', `${(y * 100).toFixed(1)}%`);
      });
    });
    element.addEventListener('pointerleave', reset);
    element.addEventListener('pointercancel', reset);
    finePointer.addEventListener('change', reset);
  }

  document.querySelectorAll('.hero-art').forEach(element => attachTilt(element, 7));
  document.querySelectorAll('.project-art').forEach(element => attachTilt(element, 9));

  document.addEventListener('modulechange', () => {
    const panel = document.querySelector('#module-panel');
    if (!panel) return;
    activeAnimations.forEach(animation => {
      if (panel.contains(animation.effect?.target)) animation.cancel();
    });
    panel.querySelectorAll('.module-copy,.module-visual').forEach((element, index) => {
      animate(element, [{opacity: .25, transform: 'translateY(17px)'}, {opacity: 1, transform: 'translateY(0)'}], {duration: 480, delay: index * 65});
    });
    panel.querySelectorAll('.sample-block,.timeline-row,.report-chart>i').forEach((element, index) => {
      animate(element, [{opacity: .2, transform: 'translateY(12px)'}, {opacity: 1, transform: 'translateY(0)'}], {duration: 500, delay: 85 + index * 60});
    });
  });

  document.addEventListener('focusin', event => {
    const element = event.target.closest?.('[data-reveal]');
    if (element && !revealed.has(element)) {
      revealed.add(element);
      revealObserver?.unobserve(element);
    }
  });
  document.addEventListener('visibilitychange', () => root.classList.toggle('motion-paused', document.hidden));
  addEventListener('scroll', scheduleScroll, {passive: true});
  addEventListener('resize', measureDocument, {passive: true});
  addEventListener('pageshow', measureDocument);
  if ('ResizeObserver' in window) new ResizeObserver(measureDocument).observe(document.body);
  configureMotion();
  measureDocument();
})();
