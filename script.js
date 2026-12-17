document.addEventListener('DOMContentLoaded', () => {
  // 1. Copy email to clipboard in Titik Temu section
  const copyBtn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('copy-toast');
  const email = 'faisaloffice8@gmail.com';
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email disalin: ' + email);
      } catch {
        const input = document.createElement('input');
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showToast('Email disalin: ' + email);
      }
    });
  }

  // 2. Hero pill navigation -> smooth scroll & highlight corresponding career card
  const heroPills = document.querySelectorAll('[data-target-card]');
  heroPills.forEach((pill) => {
    pill.addEventListener('click', (e) => {
      const targetId = pill.getAttribute('data-target-card');
      const card = targetId ? document.getElementById(targetId) : null;
      if (!card) return;
      e.preventDefault();
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.querySelectorAll('.timeline-card').forEach((c) => c.classList.remove('timeline-card--highlight'));
      card.classList.add('timeline-card--highlight');
      setTimeout(() => card.classList.remove('timeline-card--highlight'), 2200);
    });
  });

  // 3. Arsenal tiles <-> Legend bidirectional hover/click highlight
  const tiles = document.querySelectorAll('.arsenal-tile');
  const legends = document.querySelectorAll('.legend-item');

  function setActiveMedium(medium) {
    tiles.forEach((t) => t.classList.toggle('is-active', t.dataset.medium === medium));
    legends.forEach((l) => l.classList.toggle('is-active', l.dataset.medium === medium));
  }

  function clearActiveMedium() {
    tiles.forEach((t) => t.classList.remove('is-active'));
    legends.forEach((l) => l.classList.remove('is-active'));
  }

  tiles.forEach((tile) => {
    tile.addEventListener('mouseenter', () => setActiveMedium(tile.dataset.medium));
    tile.addEventListener('mouseleave', clearActiveMedium);
    tile.addEventListener('focus', () => setActiveMedium(tile.dataset.medium));
    tile.addEventListener('blur', clearActiveMedium);
    tile.addEventListener('click', () => {
      const targetLegend = document.querySelector(`.legend-item[data-medium="${tile.dataset.medium}"]`);
      if (targetLegend) {
        setActiveMedium(tile.dataset.medium);
        targetLegend.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  legends.forEach((item) => {
    item.addEventListener('mouseenter', () => setActiveMedium(item.dataset.medium));
    item.addEventListener('mouseleave', clearActiveMedium);
    item.addEventListener('click', () => setActiveMedium(item.dataset.medium));
  });
});
