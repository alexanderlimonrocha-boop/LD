/* ================================
   SCRIPT PRINCIPAL
   Lógica general del sitio
   ================================ */

// ===== VARIABLES GLOBALES =====

const navbar = document.getElementById('navbar');
const navbarToggle = document.getElementById('navbarToggle');
const navbarMenu = document.querySelector('.navbar-menu');

// ===== NAVBAR =====

// Toggle del menú móvil
if (navbarToggle && navbarMenu) {
  navbarToggle.addEventListener('click', () => {
    navbarMenu.classList.toggle('active');
    navbarToggle.classList.toggle('active');
  });

  // Cerrar menú al hacer click en un link
  const menuLinks = navbarMenu.querySelectorAll('a');
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      navbarMenu.classList.remove('active');
      navbarToggle.classList.remove('active');
    });
  });
}

// Navbar con efecto al hacer scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== SMOOTH SCROLL PARA LOS LINKS =====

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    
    // Solo hacer smooth scroll si no es solo "#"
    if (href !== '#' && href !== '') {
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        const navbarHeight = navbar.offsetHeight;
        const targetPosition = target.offsetTop - navbarHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
});

// ===== BOTÓN DE SCROLL TO TOP (opcional, activar después) =====

/*
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    scrollTopBtn?.classList.add('visible');
  } else {
    scrollTopBtn?.classList.remove('visible');
  }
});

scrollTopBtn?.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
*/

// ===== LOGGING PARA DEBUG =====

console.log('✅ Lemmon Design - Scripts cargados correctamente');
console.log('🍋 Diseño que sí trabaja por ti');