// Night 17: press and hold the seal to open it, the same way the app does.
const night = document.querySelector('.night');
const seal = night.querySelector('.seal');
const photo = night.querySelector('.door-photo');
const hint = document.getElementById('hint');
const sealedText = night.querySelector('.when-sealed');
const openText = night.querySelector('.when-open');
const again = night.querySelector('.again');
const HOLD_MS = 800;
let timer;
let keyHeld = false;

function show(open) {
  night.dataset.state = open ? 'open' : 'sealed';
  photo.hidden = openText.hidden = !open;
  seal.hidden = sealedText.hidden = open;
}
function open() {
  clearTimeout(timer);
  const hadFocus = document.activeElement === seal;
  show(true);
  if (hadFocus) again.focus({ preventScroll: true });
}
function start() {
  if (night.dataset.state !== 'sealed') return;
  night.dataset.state = 'holding';
  timer = setTimeout(open, HOLD_MS);
}
function cancel() {
  if (night.dataset.state !== 'holding') return;
  clearTimeout(timer);
  night.dataset.state = 'sealed';
  hint.textContent = 'Keep holding until the ring closes.';
}

seal.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  seal.setPointerCapture(e.pointerId);
  start();
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) seal.addEventListener(type, cancel);
seal.addEventListener('contextmenu', (e) => e.preventDefault());

const isHoldKey = (e) => e.key === ' ' || e.key === 'Enter';
seal.addEventListener('keydown', (e) => {
  if (!isHoldKey(e)) return;
  e.preventDefault();
  if (e.repeat) return;
  keyHeld = true;
  start();
});
seal.addEventListener('keyup', (e) => {
  if (!isHoldKey(e)) return;
  e.preventDefault();
  keyHeld = false;
  cancel();
});
seal.addEventListener('blur', () => { keyHeld = false; cancel(); });
// A screen reader's activation arrives as a bare click and opens it at once
seal.addEventListener('click', (e) => { if (e.detail === 0 && !keyHeld) open(); });

again.addEventListener('click', () => {
  hint.textContent = 'Press and hold the seal to open it.';
  show(false);
  seal.focus({ preventScroll: true });
});
