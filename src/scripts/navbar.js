document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.navbar');

  if (!nav) return;

  const toggle = nav.querySelector('#nav-toggle');
  const dropdown = nav.querySelector('#nav-dropdown');

  if (toggle && dropdown) {
    toggle.addEventListener('click', () => {
      const open = dropdown.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      dropdown.setAttribute('aria-hidden', String(!open));
    });
  }
});