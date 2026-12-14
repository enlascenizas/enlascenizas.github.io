'use strict';
const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const menu = one('.toggle'), nav = one('nav'), others = one('details');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  if (!open) others.open = false;
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!others.contains(event.target)) others.open = false;
  if (event.target.closest('a') || !event.target.closest('header')) setMenu(false);
});
const scenes = all('.backdrop img'), dots = all('.dot');
let scene = 0;
function selectScene(index) {
  scene = (index + scenes.length) % scenes.length;
  scenes.forEach((image, i) => {
    image.classList.toggle('active', i === scene);
    dots[i].setAttribute('aria-pressed', String(i === scene));
  });
}
dots.forEach((dot,i) => dot.onclick = () => selectScene(i));
one('.slider .prev').onclick = () => selectScene(scene-1);
one('.slider .next').onclick = () => selectScene(scene+1);
const field = one('.motes');
for (let i=0; i<42; i++) {
  const particle = document.createElement('i');
  particle.style.cssText = 'left:' + (32+Math.random()*65) + '%;top:' + (22+Math.random()*80) + '%;animation-duration:' + (7+Math.random()*13) + 's;animation-delay:-' + Math.random()*22 + 's';
  field.append(particle);
}
const dialog = one('dialog'), art = all('[data-art]');
let current = 0;
function show(index) {
  current = (index + art.length) % art.length;
  const link = art[current], description = link.querySelector('img').alt;
  one('dialog img').src = link.href;
  one('dialog img').alt = description;
  one('dialog span').textContent = description;
  if (!dialog.open) dialog.showModal();
}
art.forEach((link,i) => {
  link.setAttribute('aria-haspopup','dialog');
  link.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || !dialog.showModal) return;
    event.preventDefault();
    show(i);
  };
});
one('.close').onclick = () => dialog.close();
one('dialog .prev').onclick = () => show(current-1);
one('dialog .next').onclick = () => show(current+1);
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
document.addEventListener('keydown', e => {
  if (dialog.open) {
    if (e.key === 'ArrowLeft') show(current-1);
    if (e.key === 'ArrowRight') show(current+1);
  } else if (e.key === 'Escape') {
    if (others.open) {others.open=false; one('summary').focus();}
    else if (nav.classList.contains('open')) {setMenu(false); menu.focus();}
  }
});
function swipe(element, move) {
  let start;
  element.addEventListener('touchstart', e => {start = e.touches.length === 1 ? e.touches[0] : null;}, {passive:true});
  element.addEventListener('touchend', e => {
    if (!start || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) move(dx > 0 ? -1 : 1);
    start = null;
  }, {passive:true});
}
swipe(one('.hero'), direction => selectScene(scene + direction));
swipe(dialog, direction => show(current + direction));

