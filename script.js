
    const menuButton = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    function closeMenu() {
      mobileNav.classList.remove('is-open');
      mobileNav.inert = true;
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigatie');
      menuButton.innerHTML = '<i data-lucide="menu" aria-hidden="true"></i>';
      lucide.createIcons();
    }
    menuButton.addEventListener('click', () => {
      if (mobileNav.classList.contains('is-open')) { closeMenu(); return; }
      mobileNav.classList.add('is-open');
      mobileNav.inert = false;
      menuButton.setAttribute('aria-expanded', 'true');
      menuButton.setAttribute('aria-label', 'Sluit navigatie');
      menuButton.innerHTML = '<i data-lucide="x" aria-hidden="true"></i>';
      lucide.createIcons();
    });
    mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) { closeMenu(); menuButton.focus(); } });
    document.getElementById('year').textContent = new Date().getFullYear();
    if (!document.getElementById('projects-grid').querySelector('.project-card')) {
      document.getElementById('projects-empty').hidden = false;
    }
    lucide.createIcons();
  