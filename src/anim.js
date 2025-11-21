document.addEventListener('DOMContentLoaded', function() {
  const panels = document.querySelectorAll('.panel');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.zIndex = 2;
      } else {
        entry.target.style.zIndex = 1;
      }
    });
  }, { threshold: 0.5 });

  panels.forEach(panel => observer.observe(panel));
});
