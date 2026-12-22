// Tele: cada canción es un canal. Sin JavaScript, los enlaces abren YouTube.
const tubo = document.getElementById('tubo'), lienzo = document.getElementById('nieve'), aviso = document.getElementById('aviso');
const canales = [...document.querySelectorAll('[data-v]')];
const quieto = matchMedia('(prefers-reduced-motion: reduce)');

function nieve(ms) {
  if (quieto.matches) return;
  const c = lienzo.getContext('2d'), im = c.createImageData(160, 120), fin = performance.now() + ms;
  tubo.classList.add('nieve');
  (function cuadro(t) {
    for (let i = 0; i < im.data.length; i += 4) {
      const v = Math.random() * 255;
      im.data[i] = v * .5; im.data[i + 1] = v * .55; im.data[i + 2] = Math.min(255, v + 70); im.data[i + 3] = 255;
    }
    c.putImageData(im, 0, 0);
    if (t < fin) requestAnimationFrame(cuadro); else tubo.classList.remove('nieve');
  })(performance.now());
}

for (const a of canales) a.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const nombre = a.querySelector('b').textContent;
  nieve(600);
  tubo.querySelector('iframe')?.remove();
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.v}?autoplay=1&playsinline=1&rel=0`;
  f.title = `${nombre}, video de fabo`;
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  tubo.insertBefore(f, lienzo);
  tubo.classList.add('sonando');
  canales.forEach(x => x === a ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
  aviso.textContent = `Sonando: ${nombre}.`;
  const r = tubo.getBoundingClientRect();
  if (r.top < 0 || r.bottom > innerHeight) tubo.scrollIntoView({ block: 'center' });
});

for (const b of document.querySelectorAll('[data-copiar]')) {
  const texto = b.textContent;
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(document.getElementById(b.dataset.copiar).innerText.trim()); b.textContent = 'Copiada'; }
    catch { getSelection().selectAllChildren(document.getElementById(b.dataset.copiar)); b.textContent = 'Seleccionada: cópiala con Ctrl + C'; }
    setTimeout(() => b.textContent = texto, 2200);
  });
}
