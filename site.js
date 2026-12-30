// Hovering (or tapping) a phrase or a card highlights both in the same color.
const box = document.querySelector('.extract');
const link = k => {
  box.classList.toggle('linked', !!k);
  box.querySelectorAll('[data-k]').forEach(el => el.classList.toggle('on', el.dataset.k === k));
};
box.addEventListener('pointerover', e => link(e.target.closest('[data-k]')?.dataset.k));
box.addEventListener('pointerleave', () => link());
