// menu no celular
const btnMenu = document.querySelector('.abre-menu'), menu = document.getElementById('menu');
btnMenu.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  btnMenu.setAttribute('aria-expanded', aberto);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('aberto'); btnMenu.setAttribute('aria-expanded', false);
}));

// entrada suave dos blocos
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('ok'); io.unobserve(e.target); }
}), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.surge').forEach((el, i) => {
  el.style.transitionDelay = (i % 3) * 80 + 'ms';
  io.observe(el);
});

// modo claro / escuro: segue o aparelho até a pessoa escolher no botão (a escolha fica salva)
const raiz = document.documentElement, botaoTema = document.querySelector('.chip .toggle');
const escuroDoAparelho = matchMedia('(prefers-color-scheme: dark)');
function aplicaTema(tema) {
  raiz.dataset.tema = tema;
  if (botaoTema) {
    botaoTema.setAttribute('aria-pressed', tema === 'escuro');
    botaoTema.setAttribute('aria-label', tema === 'escuro' ? 'Modo claro' : 'Modo escuro');
  }
}
aplicaTema(raiz.dataset.tema || 'claro');
if (botaoTema) botaoTema.addEventListener('click', () => {
  const novo = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  aplicaTema(novo);
  try { localStorage.setItem('tema', novo); } catch (e) {}
});
escuroDoAparelho.addEventListener('change', e => {
  let salvo = null; try { salvo = localStorage.getItem('tema'); } catch (_) {}
  if (!salvo) aplicaTema(e.matches ? 'escuro' : 'claro');
});
