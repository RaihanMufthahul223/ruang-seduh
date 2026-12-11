/**
 * RUANG SEDUH — interaction
 * Mobile navigation, menu tabs, footer year.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initMenuTabs();
  setCurrentYear();
});

function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!menuBtn || !mobileMenu) return;

  const setOpen = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
    iconOpen.classList.toggle('hidden', open);
    iconClose.classList.toggle('hidden', !open);

    if (open) {
      mobileMenu.hidden = false;
      mobileMenu.classList.add('is-open');
      document.body.classList.add('overflow-hidden');
    } else {
      mobileMenu.classList.remove('is-open');
      mobileMenu.hidden = true;
      document.body.classList.remove('overflow-hidden');
    }
  };

  menuBtn.addEventListener('click', () => {
    setOpen(menuBtn.getAttribute('aria-expanded') !== 'true');
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menuBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && menuBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
    }
  });
}

function initMenuTabs() {
  const tabs = Array.from(document.querySelectorAll('[data-menu-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-menu-panel]'));
  if (!tabs.length || !panels.length) return;

  const activate = (name) => {
    tabs.forEach((tab) => {
      const isActive = tab.dataset.menuTab === name;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach((panel) => {
      const isActive = panel.dataset.menuPanel === name;
      panel.hidden = !isActive;
      panel.classList.toggle('menu-panel-enter', isActive);
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab.dataset.menuTab));

    tab.addEventListener('keydown', (event) => {
      const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      event.preventDefault();

      let nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;

      const nextTab = tabs[nextIndex];
      activate(nextTab.dataset.menuTab);
      nextTab.focus();
    });
  });
}

function setCurrentYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
}
