// Animate each section once as it enters the viewport. Content is visible by default.
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add("arrive");
      observer.unobserve(target);
    }
  }, {threshold: 0.09});
  document.querySelectorAll(".workbench, .benefits > div, .model, .row, .news-entry, #contact .wrap")
    .forEach(element => observer.observe(element));
}
