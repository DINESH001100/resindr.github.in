'use strict';

const menu = document.querySelector('.menu');
function navigation(open) {
  menu.setAttribute('aria-expanded', String(open));
  $('navigation').classList.toggle('open', open);
}
menu.onclick = () => navigation(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) navigation(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && $('navigation').classList.contains('open')) {
    navigation(false);
    menu.focus();
  }
});
const featured = [9, 11, 10, 23];
let current = 0;
function feature(step) {
  current = (current + step + featured.length) % featured.length;
  const i = featured[current],
    img = $('featuredImage');
  img.src = file(i);
  img.alt = title(i);
  img.dataset.id = i;
  document.querySelector('.caption').innerHTML = title(i) + ' <strong>' + unit(i) + '</strong>';
}
