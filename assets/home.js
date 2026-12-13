const modal = document.querySelector('dialog');
const photos = [...document.querySelectorAll('.zoom')];
const image = modal.querySelector('img');
let current = 0;
function display(index) {
  current = (index + photos.length) % photos.length;
  const item = photos[current];
  image.src = item.href;
  image.alt = item.dataset.caption;
  modal.querySelector('figcaption').textContent = image.alt;
}
photos.forEach((link, index) => link.addEventListener('click', event => {
  if (!modal.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  display(index);
  modal.showModal();
}));
modal.querySelector('.prev').onclick = () => display(current - 1);
modal.querySelector('.next').onclick = () => display(current + 1);
modal.querySelector('.exit').onclick = () => modal.close();
modal.addEventListener('click', event => {
  if (event.target === modal) modal.close();
});
modal.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') display(current + 1);
  if (event.key === 'ArrowLeft') display(current - 1);
});
let start;
modal.addEventListener('touchstart', event => {start = event.touches[0].clientX}, {passive:true});
modal.addEventListener('touchend', event => {
  const offset = event.changedTouches[0].clientX - start;
  if (Math.abs(offset) > 60) display(current - Math.sign(offset));
}, {passive:true});
