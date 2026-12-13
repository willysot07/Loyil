const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-button');
menu.addEventListener('click', () => {
  const open = header.classList.toggle('menu-open');
  menu.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => {
  header.classList.remove('menu-open');
  menu.setAttribute('aria-expanded', 'false');
}));

const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add('is-visible');
}), { threshold: 0.12 });

document.querySelectorAll('.origin-chapters article, .piece, .manifesto-grid, .editorial-wide, .chapter-photo, .editorial-pair figure').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .8s ease, transform .8s ease';
  reveal.observe(el);
});

const style = document.createElement('style');
style.textContent = '.is-visible{opacity:1!important;transform:translateY(0)!important}';
document.head.appendChild(style);

// Waitlist form
const wlForm = document.getElementById('waitlist-form');
if (wlForm) {
  const wlStatus = document.getElementById('wl-status');
  const wlButton = wlForm.querySelector('button');
  wlForm.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(wlForm);
    const email = String(data.get('email') || '').trim();
    wlStatus.className = 'wl-status';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      wlStatus.textContent = 'Revisa tu correo, parece incompleto.';
      wlStatus.classList.add('err');
      return;
    }
    wlButton.disabled = true;
    wlStatus.textContent = 'Guardando...';
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, company: String(data.get('company') || ''), source: 'site' })
      });
      if (!res.ok) throw new Error('bad status');
      wlStatus.textContent = 'Listo. Estás dentro.';
      wlStatus.classList.add('ok');
      wlForm.reset();
    } catch (err) {
      wlStatus.textContent = 'No pudimos guardarlo ahora. Escríbenos por DM a @loyilsoul o @loyilfut.';
      wlStatus.classList.add('err');
    } finally {
      wlButton.disabled = false;
    }
  });
}
