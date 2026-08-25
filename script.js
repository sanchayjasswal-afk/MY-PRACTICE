(function(){
  const themeToggle = document.getElementById('themeToggle');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const stored = localStorage.getItem('theme');
  const current = stored || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', current);

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(current === 'dark'));
    themeToggle.addEventListener('click', () => {
      const active = document.documentElement.getAttribute('data-theme');
      const next = active === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      themeToggle.setAttribute('aria-pressed', String(next === 'dark'));
    });
  }

  const form = document.getElementById('contactForm');
  const overlay = document.getElementById('hackedOverlay');
  const hackedTitle = document.getElementById('hackedTitle');
  const hackedSubtitle = document.getElementById('hackedSubtitle');
  const giftTrigger = document.querySelector('.gift-trigger');

  const showHackedNotice = (label = 'UNAUTHORIZED ACCESS DETECTED') => {
    if (!overlay) return;
    document.documentElement.setAttribute('data-theme', 'hacked');
    document.body.classList.add('freeze-scroll', 'hacked-mode');
    if (hackedTitle) hackedTitle.textContent = label;
    if (hackedSubtitle) hackedSubtitle.textContent = 'Device integrity has been compromised.';
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');
  };

  if (giftTrigger) {
    giftTrigger.addEventListener('click', () => {
      showHackedNotice('HACKING PART');
    });
  }

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = form.elements['name'] && form.elements['name'].value ? form.elements['name'].value.trim() : 'Friend';
      const statusText = document.createElement('div');
      statusText.className = 'status-message';
      statusText.textContent = `Task assigned to ${name}. Security scan triggered.`;

      const existingStatus = form.querySelector('.status-message');
      if (existingStatus) existingStatus.remove();
      form.appendChild(statusText);
      form.reset();

      setTimeout(() => {
        showHackedNotice();
      }, 250);
    });
  }
})();