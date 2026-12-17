document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.getElementById('gd-lightbox');
  const lightboxImg = document.getElementById('gd-lightbox-img');
  const lightboxStage = document.getElementById('gd-lightbox-stage');
  const zoomLabel = document.getElementById('gd-zoom-label');
  const zoomInBtn = document.getElementById('gd-zoom-in');
  const zoomOutBtn = document.getElementById('gd-zoom-out');
  const zoomResetBtn = document.getElementById('gd-zoom-reset');
  const prevBtn = document.getElementById('gd-prev');
  const nextBtn = document.getElementById('gd-next');
  const closeBtn = document.getElementById('gd-lightbox-close');

  if (!lightbox || !lightboxImg) return;

  const triggers = Array.from(document.querySelectorAll('[data-zoom-src]'));
  let currentIndex = -1;
  let currentScale = 1;
  const MIN_SCALE = 0.5;
  const MAX_SCALE = 3;
  const STEP = 0.25;

  function applyScale(nextScale) {
    currentScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number(nextScale.toFixed(2))));
    lightboxImg.style.transform = `scale(${currentScale})`;
    lightboxImg.classList.toggle('is-zoomed', currentScale > 1);
    if (zoomLabel) zoomLabel.textContent = `${Math.round(currentScale * 100)}%`;
  }

  function updateNavButtons() {
    if (prevBtn) prevBtn.hidden = currentIndex <= 0;
    if (nextBtn) nextBtn.hidden = currentIndex < 0 || currentIndex >= triggers.length - 1;
  }

  function showAtIndex(index) {
    if (index < 0 || index >= triggers.length) return;
    currentIndex = index;
    const trigger = triggers[currentIndex];
    const src = trigger.getAttribute('data-zoom-src');
    const alt = trigger.getAttribute('data-zoom-alt') || '';
    if (!src) return;

    lightboxImg.src = src;
    lightboxImg.alt = alt;
    applyScale(1);
    if (lightboxStage) {
      lightboxStage.scrollTop = 0;
      lightboxStage.scrollLeft = 0;
    }
    updateNavButtons();
  }

  function openLightbox(index) {
    showAtIndex(index);
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
    currentIndex = -1;
    applyScale(1);
  }

  triggers.forEach((trigger, idx) => {
    trigger.addEventListener('click', () => openLightbox(idx));
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (currentIndex > 0) showAtIndex(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (currentIndex < triggers.length - 1) showAtIndex(currentIndex + 1);
    });
  }

  if (zoomInBtn) zoomInBtn.addEventListener('click', () => applyScale(currentScale + STEP));
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => applyScale(currentScale - STEP));
  if (zoomResetBtn) zoomResetBtn.addEventListener('click', () => applyScale(1));

  lightboxImg.addEventListener('click', (e) => {
    e.stopPropagation();
    applyScale(currentScale > 1 ? 1 : 1.75);
  });

  if (lightboxStage) {
    lightboxStage.addEventListener(
      'wheel',
      (e) => {
        if (!lightbox.classList.contains('is-open')) return;
        e.preventDefault();
        applyScale(currentScale + (e.deltaY < 0 ? STEP : -STEP));
      },
      { passive: false }
    );
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightboxStage) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && prevBtn && currentIndex > 0) showAtIndex(currentIndex - 1);
    if (e.key === 'ArrowRight' && nextBtn && currentIndex < triggers.length - 1) showAtIndex(currentIndex + 1);
    if (e.key === '+' || e.key === '=') applyScale(currentScale + STEP);
    if (e.key === '-') applyScale(currentScale - STEP);
    if (e.key === '0') applyScale(1);
  });
});
