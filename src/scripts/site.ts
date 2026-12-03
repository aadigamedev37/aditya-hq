export {};

const menuButton = document.querySelector<HTMLButtonElement>('.menu-toggle');
const primaryNavigation = document.querySelector<HTMLElement>('.primary-nav');

if (menuButton && primaryNavigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    primaryNavigation.classList.toggle('is-open', !isOpen);
  });

  primaryNavigation.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      primaryNavigation.classList.remove('is-open');
    }
  });
}

const copyButton = document.querySelector<HTMLButtonElement>('[data-copy-email]');
if (copyButton) {
  copyButton.addEventListener('click', async () => {
    const email = copyButton.dataset.copyEmail;
    if (!email || !navigator.clipboard) return;

    try {
      await navigator.clipboard.writeText(email);
      const label = copyButton.querySelector<HTMLElement>('[data-copy-label]');
      if (label) {
        const original = label.textContent;
        label.textContent = 'Copied';
        window.setTimeout(() => { label.textContent = original; }, 1600);
      }
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

const year = document.querySelector<HTMLElement>('[data-current-year]');
if (year) year.textContent = String(new Date().getFullYear());
