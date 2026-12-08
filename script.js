// ===== Navigasi slide =====
const slides = [...document.querySelectorAll('.slide')];
const bar = document.getElementById('bar'), count = document.getElementById('count');
const prevBtn = document.getElementById('prev'), nextBtn = document.getElementById('next');
let cur = 0;

slides.forEach(s => s.querySelectorAll('.stagger > *').forEach((c, j) => c.style.setProperty('--i', j)));

function go(n) {
  n = Math.max(0, Math.min(slides.length - 1, n));
  slides.forEach((s, i) => {
    s.classList.toggle('active', i === n);
    s.classList.toggle('past', i < n);
    s.inert = i !== n;
  });
  cur = n;
  bar.style.width = ((n + 1) / slides.length) * 100 + '%';
  count.textContent = `${n + 1} / ${slides.length}`;
  prevBtn.disabled = n === 0;
  nextBtn.disabled = n === slides.length - 1;
  history.replaceState(null, '', '#' + slides[n].id);
}
const goId = id => go(slides.findIndex(s => s.id === id));

prevBtn.onclick = () => go(cur - 1);
nextBtn.onclick = () => go(cur + 1);
document.querySelectorAll('[data-goto]').forEach(b => (b.onclick = () => goId(b.dataset.goto)));

addEventListener('keydown', e => {
  if (['ArrowRight', 'PageDown'].includes(e.key)) go(cur + 1);
  if (['ArrowLeft', 'PageUp'].includes(e.key)) go(cur - 1);
  if (e.key === 'Home' || e.key === 'm') goId('menu');
});
let sx = null;
addEventListener('touchstart', e => (sx = e.touches[0].clientX), { passive: true });
addEventListener('touchend', e => {
  if (sx === null) return;
  const dx = e.changedTouches[0].clientX - sx;
  if (Math.abs(dx) > 60) go(cur + (dx < 0 ? 1 : -1));
  sx = null;
});
const start = slides.findIndex(s => '#' + s.id === location.hash);
go(start < 0 ? 0 : start);

// ===== Tombol kurangi animasi =====
const motionBtn = document.getElementById('motionBtn');
motionBtn.onclick = () => {
  const on = document.body.classList.toggle('reduce');
  motionBtn.setAttribute('aria-pressed', on);
  motionBtn.textContent = on ? '🐇 Nyalakan animasi' : '🐢 Kurangi animasi';
};

// ===== Pengucapan (Web Speech API) =====
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}
// Ulang animasi CSS: hapus class, paksa reflow, pasang lagi
function replay(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

// ===== Fruits: flip card + staging =====
const fruitCards = document.getElementById('fruitCards');
fruitCards.querySelectorAll('.flip').forEach(c => (c.onclick = () => {
  const on = !c.classList.contains('on');
  fruitCards.querySelectorAll('.flip').forEach(x => x.classList.remove('on'));
  c.classList.toggle('on', on);
  fruitCards.classList.toggle('focus', on);
  if (on) speak(c.dataset.say);
}));

// ===== Animals: squash & stretch =====
document.querySelectorAll('.animal').forEach(a => (a.onclick = () => {
  replay(a, 'jump');
  speak(a.dataset.say);
}));

// ===== Colors =====
const balloon = document.getElementById('balloon'), colorWord = document.getElementById('colorWord');
document.querySelectorAll('#colorBtns .btn').forEach(b => (b.onclick = () => {
  balloon.style.backgroundColor = b.dataset.c;
  colorWord.textContent = b.textContent + '!';
  replay(balloon, 'pump');
  setTimeout(() => balloon.classList.remove('pump'), 500);
  speak(b.textContent);
}));

// ===== Numbers =====
const numWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const basket = document.getElementById('basket'), numWord = document.getElementById('numWord');
document.getElementById('addApple').onclick = () => {
  const n = basket.children.length;
  if (n >= 10) { numWord.textContent = 'ten! Great counting! 🎉'; speak('Ten! Great counting!'); return; }
  const s = document.createElement('span');
  s.textContent = '🍎';
  basket.append(s);
  numWord.textContent = numWords[n + 1];
  speak(numWords[n + 1]);
};
document.getElementById('resetApple').onclick = () => { basket.innerHTML = ''; numWord.textContent = 'zero'; };

// ===== Game: Memory Match =====
const memNames = { '🍎': 'apple', '🍌': 'banana', '🐱': 'cat', '🐶': 'dog', '🍇': 'grapes', '🐸': 'frog' };
const memory = document.getElementById('memory'), memInfo = document.getElementById('memInfo');
function newGame() {
  const items = Object.keys(memNames);
  const deck = [...items, ...items].sort(() => Math.random() - 0.5);
  let open = [], moves = 0, found = 0;
  memory.innerHTML = '';
  memInfo.textContent = 'Moves: 0';
  deck.forEach(e => {
    const b = document.createElement('button');
    b.className = 'flip';
    b.dataset.v = e;
    b.setAttribute('aria-label', 'Kartu tertutup');
    b.innerHTML = `<span class="inner"><span class="face front">?</span><span class="face back">${e}</span></span>`;
    b.onclick = () => {
      if (open.length === 2 || b.classList.contains('on')) return;
      b.classList.add('on');
      open.push(b);
      if (open.length < 2) return;
      memInfo.textContent = 'Moves: ' + ++moves;
      const [a, c] = open;
      if (a.dataset.v === c.dataset.v) {
        a.classList.add('done'); c.classList.add('done');
        speak(memNames[e]);
        open = [];
        if (++found === items.length) { memInfo.textContent = `You win in ${moves} moves! 🏆`; speak('You win!'); }
      } else {
        setTimeout(() => { a.classList.remove('on'); c.classList.remove('on'); open = []; }, 900);
      }
    };
    memory.append(b);
  });
}
document.getElementById('memReset').onclick = newGame;
newGame();

// ===== Quiz dengan feedback animasi =====
function stars(el) {
  for (let i = 0; i < 7; i++) {
    const s = document.createElement('span');
    s.className = 'star';
    s.textContent = '⭐';
    s.style.setProperty('--x', Math.random() * 160 - 80 + 'px');
    s.style.setProperty('--y', Math.random() * -120 - 20 + 'px');
    el.append(s);
    setTimeout(() => s.remove(), 900);
  }
}
const qs = [
  ['Which one is a BANANA?', ['🍎', '🍌', '🍇'], 1],
  ['Where is the CAT?', ['🐶', '🐮', '🐱'], 2],
  ['What color is the sky? ☁️', ['Blue', 'Red', 'Yellow'], 0],
  ['How many? 🍎🍎🍎', ['two', 'three', 'five'], 1],
  ['Which animal says "moo"?', ['🐸', '🦁', '🐮'], 2],
  ['"Semangka" in English is...', ['Watermelon', 'Orange', 'Strawberry'], 0]
];
(function quiz(box) {
  const q = box.querySelector('.q'), opts = box.querySelector('.opts'), fb = box.querySelector('.fb');
  let k = 0, score = 0, missed = false, lock = false;
  function show() {
    opts.innerHTML = '';
    fb.textContent = '';
    if (k >= qs.length) {
      q.textContent = `Your score: ${score} / ${qs.length} 🎉`;
      const r = document.createElement('button');
      r.className = 'btn';
      r.textContent = 'Main lagi';
      r.onclick = () => { k = score = 0; show(); };
      opts.append(r);
      return;
    }
    const [text, choices, ans] = qs[k];
    q.textContent = `${k + 1}. ${text}`;
    missed = false;
    choices.forEach((c, i) => {
      const b = document.createElement('button');
      b.className = 'opt' + (c.length > 2 ? ' txt' : '');
      b.textContent = c;
      b.onclick = () => {
        if (lock) return;
        if (i === ans) {
          lock = true;
          if (!missed) score++;
          b.classList.add('right');
          stars(b);
          fb.textContent = 'Great job! ✨';
          speak('Great job!');
          setTimeout(() => { lock = false; k++; show(); }, 1200);
        } else {
          missed = true;
          replay(b, 'wrong');
          fb.textContent = 'Try again! 💪';
        }
      };
      opts.append(b);
    });
  }
  show();
})(document.getElementById('quizBox'));
