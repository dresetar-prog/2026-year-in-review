document.addEventListener('DOMContentLoaded', () => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const indicator = document.getElementById('slideIndicator');
  let currentIndex = 0;

  function updateIndicator() {
    indicator.textContent = `Section ${currentIndex + 1} of ${slides.length}`;
  }

  function goToSlide(index) {
    if (index < 0) index = 0;
    if (index >= slides.length) index = slides.length - 1;
    currentIndex = index;
    slides[currentIndex].scrollIntoView({ behavior: 'smooth' });
    updateIndicator();
  }

  prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

  // Keyboard arrow navigation for Zoom presentations
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    }
  });

  // Automatically track current section when scrolling manually
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        currentIndex = slides.indexOf(entry.target);
        updateIndicator();
      }
    });
  }, { threshold: 0.45 });

  slides.forEach((slide) => observer.observe(slide));

  // 2026 vs. 2027 Program Calendar Toggle
  const toggleBtns = document.querySelectorAll('.toggle-btn');
  const cal2026 = document.getElementById('cal-2026');
  const cal2027 = document.getElementById('cal-2027');
  const calendarTitle = document.getElementById('calendarTitle');

  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const year = btn.getAttribute('data-year');
      if (year === '2026') {
        cal2026.classList.remove('hidden');
        cal2027.classList.add('hidden');
        calendarTitle.textContent = '2026 Program Calendar';
      } else {
        cal2026.classList.add('hidden');
        cal2027.classList.remove('hidden');
        calendarTitle.textContent = '2027 Expected Program Calendar';
      }
    });
  });
});
