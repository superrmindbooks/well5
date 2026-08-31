// ==========================================================================
// WELLNAQ — shared behaviour
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile nav ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.classList.remove('open');
      document.body.style.overflow = '';
    }));
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ---------- Contact modal ---------- */
  const modalBackdrop = document.getElementById('contact-modal');
  const openModalBtns = document.querySelectorAll('[data-open-contact]');
  const closeModalBtns = document.querySelectorAll('[data-close-contact]');

  function openModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const firstField = modalBackdrop.querySelector('input, select, textarea');
    if (firstField) setTimeout(() => firstField.focus(), 250);
  }
  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  openModalBtns.forEach(btn => btn.addEventListener('click', (e) => { e.preventDefault(); openModal(); }));
  closeModalBtns.forEach(btn => btn.addEventListener('click', closeModal));
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  }

  /* ---------- Phone hero cycler ---------- */
  const screens = document.querySelectorAll('.app-screen');
  const dots = document.querySelectorAll('.phone-dots span');
  if (screens.length) {
    let i = 0;
    const advance = () => {
      screens[i].classList.remove('active');
      if (dots[i]) dots[i].classList.remove('active');
      i = (i + 1) % screens.length;
      screens[i].classList.add('active');
      if (dots[i]) dots[i].classList.add('active');
    };
    screens.forEach((s, idx) => s.classList.toggle('active', idx === 0));
    dots.forEach((d, idx) => d.classList.toggle('active', idx === 0));
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) setInterval(advance, 1100);
    dots.forEach((d, idx) => d.addEventListener('click', () => {
      screens[i].classList.remove('active'); dots[i].classList.remove('active');
      i = idx;
      screens[i].classList.add('active'); dots[i].classList.add('active');
    }));
  }

  /* ---------- Contact forms (Formspree) ---------- */
  document.querySelectorAll('form[data-wellnaq-form]').forEach(form => {
    const errorBox = form.querySelector('.form-error');
    const successBox = document.querySelector(form.dataset.successTarget || '');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const endpoint = form.getAttribute('action');
      const submitBtn = form.querySelector('button[type="submit"]');

      if (!endpoint || endpoint.includes('YOUR_FORM_ID')) {
        if (errorBox) {
          errorBox.textContent = 'Form isn\u2019t connected yet \u2014 add your Formspree endpoint in the HTML (see the deployment guide).';
          errorBox.classList.add('show');
        }
        return;
      }

      if (errorBox) errorBox.classList.remove('show');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.dataset.label = submitBtn.textContent; submitBtn.textContent = 'Sending\u2026'; }

      try {
        const data = new FormData(form);
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } });
        if (res.ok) {
          form.hidden = true;
          if (successBox) successBox.hidden = false;
        } else {
          throw new Error('Request failed');
        }
      } catch (err) {
        if (errorBox) {
          errorBox.textContent = 'Something went wrong while sending your message. Please try again or email us directly at support@wellnaq.com.';
          errorBox.classList.add('show');
        }
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitBtn.dataset.label; }
      }
    });
  });

});
