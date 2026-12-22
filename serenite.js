(() => {
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.querySelector('.hero');
  hero.insertAdjacentHTML('afterbegin', '<div class="rayons" aria-hidden="true"></div><canvas id="souffle" aria-hidden="true"></canvas><svg class="colombe" viewBox="0 0 120 80" aria-hidden="true"><path d="M60 72 50 52C30 52 10 38 4 14c20 2 40 12 52 28 0-10 1-18 4-24 3 6 4 14 4 24C76 26 96 16 116 14c-6 24-26 38-46 38Z"/></svg>');

  const versets = {
    fr: ['« Ce n’est ni par la puissance ni par la force, mais c’est par mon esprit, dit l’Éternel des armées. »', 'Zacharie 4:6'],
    mg: ['« Tsy amin’ny herin’ny miaramila, na amin’ny tanjaka, fa amin’ny Fanahiko, hoy Jehovah, Tompon’ny maro. »', 'Zakaria 4:6'],
    en: ['“Not by might, nor by power, but by my spirit, saith the Lord of hosts.”', 'Zechariah 4:6']
  };
  hero.insertAdjacentHTML('afterend', '<blockquote class="verse"><p></p><cite></cite></blockquote>');
  const select = document.getElementById('lang-select');
  const verset = () => {
    const [t, r] = versets[select.value] || versets.fr;
    document.querySelector('.verse p').textContent = t;
    document.querySelector('.verse cite').textContent = r;
  };
  select.addEventListener('change', verset);
  verset();

  const img = document.getElementById('gallery-active-img');
  document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => {
    img.classList.remove('change'); void img.offsetWidth; img.classList.add('change');
  }));
  document.querySelectorAll('.feature-card, .download-card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--x', e.clientX - r.left + 'px');
    c.style.setProperty('--y', e.clientY - r.top + 'px');
  }));
  if (calme) return;

  const frame = document.querySelector('.window-frame');
  addEventListener('scroll', () => frame.style.setProperty('--tilt', Math.max(0, 9 - scrollY / 45) + 'deg'), { passive: true });

  // Points de lumière numériques qui descendent doucement et se relient
  const cv = document.getElementById('souffle'), g = cv.getContext('2d');
  let w, h, pts, visible = true;
  const taille = () => {
    w = cv.width = hero.offsetWidth; h = cv.height = hero.offsetHeight;
    pts = Array.from({ length: Math.min(80, w / 16) }, () => ({ x: Math.random() * w, y: Math.random() * h, v: .12 + Math.random() * .3, r: 1 + Math.random() * 2 }));
  };
  const dessine = () => {
    if (visible) {
      g.clearRect(0, 0, w, h);
      pts.forEach((p, i) => {
        p.y = (p.y + p.v) % h;
        g.fillStyle = 'rgba(227,165,50,.75)';
        g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill();
        for (const q of pts.slice(i + 1)) {
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 110) {
            g.strokeStyle = `rgba(110,125,220,${(1 - d / 110) * .3})`;
            g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke();
          }
        }
      });
    }
    requestAnimationFrame(dessine);
  };
  new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(hero);
  addEventListener('resize', taille);
  taille(); dessine();
})();
