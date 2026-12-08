const panels = [...document.querySelectorAll('.panel')];
const navButtons = [...document.querySelectorAll('.nav-link')];
const nav = document.querySelector('.nav');
const menuBtn = document.querySelector('.menu-btn');
const overlay = document.querySelector('.transition-overlay');
const transitionSymbol = document.querySelector('.transition-symbol');
const transitionWord = document.querySelector('.transition-word');
let current = 'home';
let busy = false;

const chapterArt = {
  home: ['✿', 'A LITTLE HELLO'], profile: ['♡', 'GETTING TO KNOW ME'],
  education: ['✧', 'A NEW LESSON'], experience: ['✿', 'THE JOURNEY SO FAR'],
  skills: ['✦', 'GROWING MY SKILLS'], projects: ['❀', 'MADE WITH CURIOSITY'],
  contact: ['♡', 'SAY HELLO']
};

let queued = null;

function swapPanel(id) {
  const next = document.getElementById(id);
  const old = document.getElementById(current);
  old.classList.remove('active');
  next.classList.add('active', 'entering');
  next.scrollTop = 0;
  current = id;
  window.setTimeout(() => next.classList.remove('entering'), 800);
}

function showPanel(id) {
  if (!document.getElementById(id)) return;
  // highlight the tab and close the menu as soon as it is clicked
  navButtons.forEach(button => {
    const active = button.dataset.panel === id;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.textContent = '☰';
  if (busy) { queued = id; return; } // remember the click instead of ignoring it
  if (id === current) return;
  busy = true;
  const [symbol, word] = chapterArt[id] || ['✿', 'A NEW CHAPTER'];
  transitionSymbol.textContent = symbol;
  transitionWord.textContent = word;
  overlay.classList.add('play');
  window.setTimeout(() => swapPanel(id), 500); // screen is fully covered here
  window.setTimeout(() => {
    overlay.classList.remove('play');
    busy = false;
    const nextId = queued;
    queued = null;
    if (nextId) showPanel(nextId);
  }, 1200);
}

const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

function pressEffect(element, event) {
  if (calm.matches) return;
  element.classList.remove('pressed');
  void element.offsetWidth; // restarts the animation
  element.classList.add('pressed');
  window.setTimeout(() => element.classList.remove('pressed'), 650);

  const box = element.getBoundingClientRect();
  // keyboard clicks have no pointer position, so use the center
  const x = event.detail ? event.clientX : box.left + box.width / 2;
  const y = event.detail ? event.clientY : box.top + box.height / 2;

  const ripple = document.createElement('i');
  const size = Math.max(box.width, box.height) * 2;
  ripple.className = 'ripple';
  Object.assign(ripple.style, { width: `${size}px`, height: `${size}px`, left: `${x - box.left - size / 2}px`, top: `${y - box.top - size / 2}px` });
  if (element.classList.contains('nav-link')) {
    const clip = document.createElement('i');
    clip.style.cssText = 'position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none';
    clip.append(ripple);
    element.append(clip);
    window.setTimeout(() => clip.remove(), 650);
  }

  const shapes = ['✿', '♡', '✦', '✧', '❀'];
  const colors = ['#9875d5', '#d18cc5', '#765995', '#e6a8d4'];
  for (let i = 0; i < 14; i++) {
    const spark = document.createElement('i');
    const angle = (Math.PI * 2 * i) / 14;
    const distance = 40 + Math.random() * 55;
    spark.className = 'spark';
    spark.textContent = shapes[i % shapes.length];
    spark.style.cssText = `left:${x}px;top:${y}px;color:${colors[i % colors.length]};font-size:${10 + Math.random() * 12}px`;
    spark.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
    spark.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
    document.body.append(spark);
    window.setTimeout(() => spark.remove(), 800);
  }
}

navButtons.forEach(button => button.addEventListener('click', event => {
  pressEffect(button, event);
  showPanel(button.dataset.panel);
}));
document.querySelectorAll('.brand, .menu-btn').forEach(el => el.addEventListener('click', event => pressEffect(el, event)));
document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => showPanel(button.dataset.go)));
document.querySelector('.brand').addEventListener('click', event => { event.preventDefault(); showPanel('home'); });
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? '×' : '☰';
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
  }
});
document.getElementById('printBtn').addEventListener('click', () => window.print());
const toast = document.querySelector('.toast');
function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2400);
}
document.getElementById('copyEmail').addEventListener('click', async () => {
  const email = 'YOUR_EMAIL@example.com';
  if (email === 'YOUR_EMAIL@example.com') { notify('Please add Rubi’s email address in script.js first.'); return; }
  try { await navigator.clipboard.writeText(email); notify('Email address copied! ♡'); }
  catch { notify('Please check the email address in script.js.'); }
});
