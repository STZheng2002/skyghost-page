// Result videos load lazily and play only while visible.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const watcher = new IntersectionObserver((entries) => {
  for (const { target: v, isIntersecting } of entries) {
    if (isIntersecting) {
      if (!v.src) v.src = v.dataset.src;
      if (!reduced) v.play().catch(() => {});
    } else if (!v.paused) {
      v.pause();
    }
  }
}, { threshold: 0.35 });
document.querySelectorAll('video[data-src]').forEach((v) => watcher.observe(v));

if (reduced) {
  const teaser = document.querySelector('.teaser video');
  teaser.removeAttribute('autoplay');
  teaser.pause();
  teaser.controls = true;
}
