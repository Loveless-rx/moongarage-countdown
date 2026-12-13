const deadline = Date.parse(document.querySelector('time').dateTime);
const digits = document.querySelectorAll('.clock strong');
function tick() {
  const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  const parts = [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60];
  digits.forEach((digit, i) => {
    const value = String(parts[i]).padStart(2, '0');
    if (digit.textContent !== value) digit.textContent = value;
  });
  if (left) setTimeout(tick, 1000 - Date.now() % 1000);
  else {
    document.querySelector('h1').textContent = 'Moon Garage • ETS2';
    document.querySelector('#launch').textContent = 'Launch date';
  }
}
tick();
for (const photo of document.querySelectorAll('figure img')) {
  const ready = () => photo.naturalWidth ? photo.classList.add('loaded') : photo.parentElement.remove();
  if (photo.complete) ready();
  else {
    photo.addEventListener('load', ready, {once:true});
    photo.addEventListener('error', ready, {once:true});
  }
}
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.remove('waiting');
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.1});
  document.querySelectorAll('figure').forEach(panel => {
    panel.classList.add('waiting');
    observer.observe(panel);
  });
}
