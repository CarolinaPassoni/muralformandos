const board = document.querySelector('#board');
const photo = document.querySelector('#photo');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const photoDisplayTime = 6000;
let loopTimer;

const pieces = Array.from({length: 12}, (_, position) => {
  const piece = document.createElement('span');
  piece.className = 'piece';
  piece.setAttribute('aria-hidden', 'true');
  piece.style.backgroundPosition = `${(position % 4) / 3 * 100}% ${Math.floor(position / 4) * 50}%`;
  board.append(piece);
  return piece;
});

async function animatePhoto() {
  if (reducedMotion.matches || typeof pieces[0].animate !== 'function') return;
  board.classList.add('assembling');
  const animations = pieces.map((piece, index) => {
    const horizontal = (index % 4 - 1.5) * 26;
    const vertical = (Math.floor(index / 4) - 1) * 40;
    const direction = index % 2 === 0 ? 1 : -1;
    return piece.animate([
      {transform: `translate(${horizontal}%, ${vertical}%) rotate(${direction * 34}deg) rotateY(${direction * 170}deg) scale(.64)`, opacity: .18},
      {transform: `translate(${horizontal / 2}%, ${vertical / 2}%) rotate(${direction * 190}deg) rotateY(0deg) scale(.82)`, opacity: .95, offset: .55},
      {transform: `translate(0, 0) rotate(${direction * 360}deg) rotateY(0deg) scale(1)`, opacity: 1}
    ], {duration: 1450, delay: index * 55, easing: 'cubic-bezier(.25,.65,.3,1)', fill: 'both'});
  });
  const finishEarly = (event) => {
    if (event.matches) animations.forEach((animation) => animation.finish());
  };
  reducedMotion.addEventListener('change', finishEarly);
  await Promise.allSettled(animations.map((animation) => animation.finished));
  reducedMotion.removeEventListener('change', finishEarly);
  animations.forEach((animation) => animation.cancel());
  board.classList.remove('assembling');
  if (!reducedMotion.matches) loopTimer = setTimeout(animatePhoto, photoDisplayTime);
}

reducedMotion.addEventListener('change', (event) => {
  clearTimeout(loopTimer);
  if (!event.matches && !board.classList.contains('assembling')) animatePhoto();
});

photo.decode().then(animatePhoto, () => {});

const chapters = [
  ['O começo', 'Os primeiros passos', 'A curiosidade trouxe a turma até aqui. A cada aula, aprender sobre tecnologia também foi descobrir do que cada um era capaz.', 'chapters/inicio.webp', 'A turma de Informática reunida no jardim'],
  ['Durante o curso', 'Ideias que ganharam forma', 'Entre atividades, testes e protótipos, a turma aprendeu a tirar ideias do papel, ajustar o que fosse preciso e construir em equipe.', 'chapters/encontro-da-turma.webp', 'A turma reunida na passarela do parque'],
  ['A formatura', 'Uma conquista compartilhada', 'Depois de um ano e meio, ficam os aprendizados, as amizades e o orgulho de ter chegado até aqui juntos.', 'chapters/turma-com-plaquinhas.webp', 'Formandos reunidos com plaquinhas comemorativas']
];
const dots = document.querySelector('#dots');
const chapterPhoto = document.querySelector('#chapter-photo');
const chapterCopy = document.querySelector('.slide-copy');
const chapterPlayback = document.querySelector('#chapter-playback');
const photoInterval = 6000;
let chapterTimer;
let chapterAutoplay = !reducedMotion.matches;
let current = 0;
const selectors = chapters.map(([label], i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'dot';
  button.textContent = i + 1;
  button.setAttribute('aria-label', label);
  button.addEventListener('click', () => navigateToChapter(i));
  dots.append(button);
  return button;
});

function showChapter(index) {
  current = (index + chapters.length) % chapters.length;
  const [label, title, description, src, alt] = chapters[current];
  chapterPhoto.src = src;
  chapterPhoto.alt = alt;
  document.querySelector('#chapter').textContent = label;
  document.querySelector('#chapter-title').textContent = title;
  document.querySelector('#chapter-text').textContent = description;
  selectors.forEach((button, i) => button.setAttribute('aria-current', String(i === current)));
}

function scheduleChapters() {
  clearInterval(chapterTimer);
  if (chapterAutoplay) {
    chapterTimer = setInterval(() => {
      if (!document.hidden) showChapter(current + 1);
    }, photoInterval);
  }
}

function setChapterAutoplay(enabled) {
  chapterAutoplay = enabled;
  chapterPlayback.textContent = enabled ? 'Pausar fotos' : 'Reproduzir fotos';
  chapterCopy.setAttribute('aria-live', enabled ? 'off' : 'polite');
  scheduleChapters();
}

function navigateToChapter(index) {
  setChapterAutoplay(false);
  showChapter(index);
}

document.querySelector('#prev').addEventListener('click', () => navigateToChapter(current - 1));
document.querySelector('#next').addEventListener('click', () => navigateToChapter(current + 1));
chapterPlayback.addEventListener('click', () => setChapterAutoplay(!chapterAutoplay));
reducedMotion.addEventListener('change', (event) => setChapterAutoplay(!event.matches));
showChapter(0);
setChapterAutoplay(chapterAutoplay);
