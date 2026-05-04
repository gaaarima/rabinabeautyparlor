/* =========================================================
   Rabina Beauty Parlor — Main JavaScript
   ========================================================= */

/* ----- Live Date/Time in Footer ----- */
function updateDateTime() {
  const el = document.getElementById('datetime');
  if (!el) return;
  const now = new Date();
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  };
  el.textContent = now.toLocaleDateString('en-US', options);
}
updateDateTime();
setInterval(updateDateTime, 1000);

/* ----- Training Carousel ----- */
(function () {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots   = document.querySelectorAll('.dot');
  const prev   = document.getElementById('prev-btn');
  const next   = document.getElementById('next-btn');
  if (!slides.length) return;

  let current = 0;

  function goTo(index) {
    slides[current].classList.remove('active-slide');
    dots[current].classList.remove('active-dot');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active-slide');
    dots[current].classList.add('active-dot');
  }

  if (prev) prev.addEventListener('click', function () { goTo(current - 1); });
  if (next) next.addEventListener('click', function () { goTo(current + 1); });
  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () { goTo(i); });
  });

  /* Auto-advance every 4 seconds */
  setInterval(function () { goTo(current + 1); }, 4000);
})();

/* ----- Booking Form Validation ----- */
(function () {
  const form = document.getElementById('booking-form');
  if (!form) return;

  function showError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const msg   = document.getElementById(errorId);
    if (input)  input.classList.add('invalid');
    if (msg)    msg.classList.add('visible');
  }

  function clearError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const msg   = document.getElementById(errorId);
    if (input)  input.classList.remove('invalid');
    if (msg)    msg.classList.remove('visible');
  }

  /* Clear errors on input */
  ['fname', 'email'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', function () {
        clearError(id, id + '-error');
      });
    }
  });

  form.addEventListener('submit', function (e) {
    let valid = true;

    /* Required: Full Name */
    const fname = document.getElementById('fname');
    if (!fname || !fname.value.trim()) {
      showError('fname', 'fname-error');
      valid = false;
    } else {
      clearError('fname', 'fname-error');
    }

    /* Required: Email — basic pattern check */
    const email = document.getElementById('email');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !email.value.trim() || !emailPattern.test(email.value.trim())) {
      showError('email', 'email-error');
      valid = false;
    } else {
      clearError('email', 'email-error');
    }

    if (!valid) {
      e.preventDefault();
      /* Focus first invalid field */
      const firstInvalid = form.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
    }
  });
})();
