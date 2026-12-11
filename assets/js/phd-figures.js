(function () {
  'use strict';

  const dialog = document.getElementById('phd-figure-dialog');
  const title = document.getElementById('phd-figure-dialog-title');
  const viewport = dialog.querySelector('.phd-figure-scroll');
  const image = viewport.querySelector('img');
  let trigger;
  let pageOverflow;

  document.querySelectorAll('.phd-figure-enlarge').forEach((button) => {
    button.addEventListener('click', () => {
      const figure = button.closest('figure');
      const original = figure.querySelector('img');
      title.textContent = figure.querySelector('[data-figure-title]').textContent.trim();
      image.alt = original.alt;
      image.width = Number(original.getAttribute('width'));
      image.height = Number(original.getAttribute('height'));
      image.src = original.currentSrc || original.src;

      trigger = button;
      pageOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
      viewport.scrollTo(0, 0);
    });
  });

  dialog.querySelector('.phd-figure-dismiss').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = pageOverflow;
    trigger.focus({ preventScroll: true });
  });
})();
