document.addEventListener('DOMContentLoaded', function() {
  // console.log('Menú hover JS cargado y DOM listo!');

  function isDesktop() {
    return window.matchMedia('(min-width: 1024px)').matches;
  }

  document.querySelectorAll('a[data-mega-toggle]').forEach(trigger => {
    const menuId = trigger.getAttribute('data-mega-toggle');
    const menu = document.getElementById(menuId);
    // HOVER EN DESKTOP
    trigger.addEventListener('mouseenter', () => {
      if (isDesktop() && menu) {
        showMegaMenu(menu, trigger);
      }
    });
    trigger.addEventListener('mouseleave', () => {
      if (isDesktop() && menu) {
        setTimeout(() => {
          if (!menu.matches(':hover') && !trigger.matches(':hover')) {
            hideMegaMenu(menu, trigger);
          }
        }, 80);
      }
    });
    if (menu) {
      menu.addEventListener('mouseenter', () => {
        if (isDesktop()) showMegaMenu(menu, trigger);
      });
      menu.addEventListener('mouseleave', () => {
        if (isDesktop()) hideMegaMenu(menu, trigger);
      });
    }

    // CLICK EN MOBILE (opcional)
    trigger.addEventListener('click', (e) => {
      if (!isDesktop() && menu) {
        e.preventDefault();
        const isOpen = trigger.classList.contains('is-active');
        document.querySelectorAll('a[data-mega-toggle].is-active').forEach(trig => trig.classList.remove('is-active'));
        document.querySelectorAll('nav[id^="megamenu-"]').forEach(m => m.classList.add('hidden', 'opacity-0', 'pointer-events-none', '-translate-y-4'));
        if (!isOpen) {
          showMegaMenu(menu, trigger);
        }
      }
    });
  });

  function showMegaMenu(menu, trigger) {
    menu.classList.remove('hidden', 'opacity-0', 'pointer-events-none', '-translate-y-4');
    menu.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
    trigger.classList.add('is-active');
    // Oculta cualquier otro megamenú abierto
    document.querySelectorAll('nav[id^="megamenu-"]').forEach(otherMenu => {
      if (otherMenu !== menu) {
        otherMenu.classList.add('hidden', 'opacity-0', 'pointer-events-none', '-translate-y-4');
        otherMenu.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
      }
    });
    document.querySelectorAll('a[data-mega-toggle].is-active').forEach(otherTrig => {
      if (otherTrig !== trigger) otherTrig.classList.remove('is-active');
    });
  }

  function hideMegaMenu(menu, trigger) {
    menu.classList.add('opacity-0', 'pointer-events-none', '-translate-y-4');
    menu.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
    setTimeout(() => {
      menu.classList.add('hidden');
    }, 280); // transition time
    trigger.classList.remove('is-active');
  }

  // Cierra megamenú al hacer click fuera o scroll
  document.addEventListener('click', (e) => {
    if (!e.target.closest('a[data-mega-toggle]') && !e.target.closest('nav[id^="megamenu-"]')) {
      document.querySelectorAll('nav[id^="megamenu-"]').forEach(menu => {
        menu.classList.add('hidden', 'opacity-0', 'pointer-events-none', '-translate-y-4');
        menu.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
      });
      document.querySelectorAll('a[data-mega-toggle].is-active').forEach(trig => trig.classList.remove('is-active'));
    }
  });

  window.addEventListener('scroll', () => {
    if (!isDesktop()) return; // Solo aplica en escritorio
    document.querySelectorAll('nav[id^="megamenu-"]').forEach(menu => {
      menu.classList.add('hidden', 'opacity-0', 'pointer-events-none', '-translate-y-4');
      menu.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
    });
    document.querySelectorAll('a[data-mega-toggle].is-active').forEach(trig => trig.classList.remove('is-active'));
  });
});  
