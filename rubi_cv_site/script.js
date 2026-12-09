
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
  home: ['✿', 'A LITTLE HELLO'],
  profile: ['♡', 'GETTING TO KNOW ME'],
  education: ['✧', 'A NEW LESSON'],
  experience: ['✿', 'THE JOURNEY SO FAR'],
  skills: ['✦', 'GROWING MY SKILLS'],
  projects: ['❀', 'MADE WITH CURIOSITY'],
  contact: ['♡', 'SAY HELLO']
};

function showPanel(id) {
  if (busy || id === current) return;

  const next = document.getElementById(id);
  const old = document.getElementById(current);

  if (!next || !old) return;

  busy = true;

  const [symbol, word] = chapterArt[id] || ['✿', 'A NEW CHAPTER'];

  transitionSymbol.textContent = symbol;
  transitionWord.textContent = word;

  overlay.classList.remove('play');
  void overlay.offsetWidth;
  overlay.classList.add('play');

  old.classList.remove('active');
  old.classList.add('exit-left');

  next.classList.add('active', 'entering');

  navButtons.forEach(button => {
    const active = button.dataset.panel === id;

    button.classList.toggle('active', active);

    if (active) {
      button.setAttribute('aria-current', 'page');
    } else {
      button.removeAttribute('aria-current');
    }
  });

  current = id;

  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.textContent = '☰';

  window.setTimeout(() => {
    old.classList.remove('exit-left');
    next.classList.remove('entering');
    overlay.classList.remove('play');
    busy = false;
  }, 850);
}

navButtons.forEach(button => {
  button.addEventListener('click', () => {
    showPanel(button.dataset.panel);
  });
});

document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => {
    showPanel(button.dataset.go);
  });
});

document.querySelector('.brand').addEventListener('click', event => {
  event.preventDefault();
  showPanel('home');
});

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

document.getElementById('printBtn').addEventListener('click', () => {
  window.print();
});

const toast = document.querySelector('.toast');

function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');

  window.setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

const email = 'rubyqueeniekoh@gmail.com';
const copyEmailButton = document.getElementById('copyEmail');
const copyStatus = document.getElementById('copyStatus');

if (copyStatus) {
  copyStatus.textContent = email;
}

if (copyEmailButton) {
  copyEmailButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);

      if (copyStatus) {
        copyStatus.textContent = 'Email copied successfully! ♡';
      }

      notify('Email address copied! ♡');

    } catch (error) {
      if (copyStatus) {
        copyStatus.textContent = email;
      }

      notify('Unable to copy email. Please copy it manually.');
    }
  });
}
