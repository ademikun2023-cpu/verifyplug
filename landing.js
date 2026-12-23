const trigger = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.hidden = !open;
  trigger.setAttribute('aria-expanded', String(open));
  trigger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

trigger.addEventListener('click', () => setMenu(menu.hidden));
document.addEventListener('click', event => {
  if (!menu.hidden && !trigger.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) {
    setMenu(false);
    trigger.focus();
  }
});
document.querySelector('.lp-nav').addEventListener('focusout', event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
matchMedia('(min-width: 761px)').addEventListener('change', () => setMenu(false));

const steps = document.querySelectorAll('.steps details');
const views = document.querySelectorAll('.demo-view');
steps.forEach((step, index) => {
  step.addEventListener('toggle', () => {
    if (!step.open) return;
    steps.forEach(other => { if (other !== step) other.open = false; });
    views.forEach((view, i) => { view.hidden = i !== index; });
  });
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('reveal');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.observed').forEach(section => observer.observe(section));
}
