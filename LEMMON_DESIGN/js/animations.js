/* ================================
   ANIMACIONES AVANZADAS
   Scroll reveal, parallax, contadores, etc.
   ================================ */

// ===== SCROLL REVEAL =====

/**
 * Intersection Observer API
 * Es más eficiente que escuchar el evento 'scroll' todo el tiempo
 * Detecta cuando un elemento entra o sale del viewport (área visible)
 */

// Creamos el observador (el que vigila si los elementos son visibles)
const observerOptions = {
  // root: null significa que usa el viewport del navegador como referencia
  root: null,
  
  // rootMargin: espacio extra antes de activar la animación
  // "0px 0px -100px 0px" = activa cuando el elemento está 100px arriba del borde inferior
  rootMargin: '0px 0px -100px 0px',
  
  // threshold: qué porcentaje del elemento debe ser visible
  // 0.1 = cuando el 10% del elemento sea visible, se activa
  threshold: 0.1
};

// Esta función se ejecuta cada vez que un elemento observado entra/sale del viewport
function handleIntersection(entries, observer) {
  // entries = array con todos los elementos que cambiaron su visibilidad
  entries.forEach(entry => {
    
    // Si el elemento ES visible (entró al viewport)
    if (entry.isIntersecting) {
      
      // Le añadimos la clase 'revealed' que dispara la animación CSS
      entry.target.classList.add('revealed');
      
      // Dejamos de observar este elemento (ya se animó, no necesitamos vigilarlo más)
      // Esto mejora el performance
      observer.unobserve(entry.target);
    }
  });
}

// Creamos el observador con las opciones y la función que se ejecutará
const scrollObserver = new IntersectionObserver(handleIntersection, observerOptions);

/**
 * Inicializar Scroll Reveal
 * Busca todos los elementos marcados y los pone a vigilar
 */
function initScrollReveal() {
  // Buscamos todos los elementos con la clase 'scroll-reveal'
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  // Si no hay elementos para animar, salimos de la función
  if (revealElements.length === 0) {
    console.log('⚠️ No hay elementos con .scroll-reveal');
    return;
  }
  
  // Por cada elemento encontrado
  revealElements.forEach(element => {
    // Le añadimos la clase 'hidden' para que empiece invisible
    element.classList.add('hidden');
    
    // Lo ponemos bajo vigilancia del observador
    scrollObserver.observe(element);
  });
  
  console.log(`✅ ${revealElements.length} elementos configurados para scroll reveal`);
}

// ===== ANIMACIONES CON DELAYS ESCALONADOS =====

/**
 * Añade delays automáticos a elementos hermanos
 * Útil para animar listas de cards una tras otra
 */
function initStaggeredAnimations() {
  // Buscamos todos los contenedores marcados para animación escalonada
  const staggerContainers = document.querySelectorAll('[data-stagger]');
  
  // Por cada contenedor
  staggerContainers.forEach(container => {
    // Obtenemos el delay base (cuánto esperar entre cada elemento)
    // Si no está definido, usamos 100ms por defecto
    const delayIncrement = parseInt(container.dataset.stagger) || 100;
    
    // Obtenemos todos los hijos directos que tengan .scroll-reveal
    const children = container.querySelectorAll(':scope > .scroll-reveal');
    
    // Por cada hijo
    children.forEach((child, index) => {
      // Calculamos el delay: index * incremento
      // Ejemplo: card 0 = 0ms, card 1 = 100ms, card 2 = 200ms, etc.
      const delay = index * delayIncrement;
      
      // Aplicamos el delay como variable CSS
      child.style.setProperty('--reveal-delay', `${delay}ms`);
    });
  });
}

// ===== PARALLAX SIMPLE =====

/**
 * Efecto parallax en elementos
 * Mueve elementos a diferente velocidad al hacer scroll
 * Crea sensación de profundidad
 */
function initParallax() {
  // Buscamos todos los elementos con el atributo data-parallax
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  // Si no hay elementos, salimos
  if (parallaxElements.length === 0) return;
  
  // Función que actualiza la posición de los elementos parallax
  function updateParallax() {
    // scrolled = cuántos píxeles se ha bajado en la página
    const scrolled = window.pageYOffset;
    
    // Por cada elemento parallax
    parallaxElements.forEach(element => {
      // Obtenemos la velocidad (speed) del atributo data-parallax
      // Si no está definido, usamos 0.5 por defecto
      const speed = parseFloat(element.dataset.parallax) || 0.5;
      
      // Calculamos la posición Y
      // scrolled * speed = qué tan rápido se mueve
      // Negativo (-) porque se mueve hacia arriba
      const yPos = -(scrolled * speed);
      
      // Aplicamos la transformación CSS
      element.style.transform = `translateY(${yPos}px)`;
    });
  }
  
  // Ejecutamos al hacer scroll (con throttle para no saturar)
  window.addEventListener('scroll', throttle(updateParallax, 10));
  
  // Ejecutamos una vez al cargar para posición inicial
  updateParallax();
  
  console.log(`✅ ${parallaxElements.length} elementos con parallax`);
}

// ===== CONTADOR ANIMADO =====

/**
 * Anima un número desde 'start' hasta 'end'
 * @param {HTMLElement} element - El elemento que contiene el número
 * @param {number} start - Número inicial
 * @param {number} end - Número final
 * @param {number} duration - Duración en milisegundos
 */
function animateCounter(element, start, end, duration) {
  // Variable para guardar cuándo empezó la animación
  let startTimestamp = null;
  
  // Función que se ejecuta en cada frame de animación
  const step = (timestamp) => {
    // Si es el primer frame, guardamos el tiempo inicial
    if (!startTimestamp) startTimestamp = timestamp;
    
    // Calculamos el progreso (0 a 1)
    // timestamp - startTimestamp = tiempo transcurrido
    // Lo dividimos entre la duración total para obtener un porcentaje
    // Math.min asegura que no pase de 1
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    
    // Calculamos el valor actual basado en el progreso
    // progress * (end - start) = cuánto ha avanzado
    // + start = sumamos el punto de inicio
    // Math.floor = redondeamos hacia abajo para tener un entero
    const currentValue = Math.floor(progress * (end - start) + start);
    
    // Actualizamos el texto del elemento con el valor actual
    element.textContent = currentValue;
    
    // Si aún no hemos terminado (progress < 1)
    if (progress < 1) {
      // Pedimos el siguiente frame de animación
      window.requestAnimationFrame(step);
    } else {
      // Si ya terminamos, ponemos el valor final exacto
      element.textContent = end;
    }
  };
  
  // Iniciamos la animación
  window.requestAnimationFrame(step);
}

/**
 * Inicializar contadores cuando sean visibles
 * Anima los números de estadísticas cuando entran al viewport
 */
function initCounters() {
  // Buscamos todos los elementos con clase .stat-number
  const counters = document.querySelectorAll('.stat-number');
  
  // Si no hay contadores, salimos
  if (counters.length === 0) return;
  
  // Bandera para saber si ya se animaron
  let animated = false;
  
  // Función que verifica si los contadores son visibles
  function checkCounters() {
    // Si ya se animaron, no hacemos nada
    if (animated) return;
    
    // Buscamos el contenedor de estadísticas
    const heroStats = document.querySelector('.hero-stats');
    
    // Si existe Y está visible en el viewport
    if (heroStats && isElementInViewport(heroStats, 200)) {
      
      // Por cada contador
      counters.forEach(counter => {
        // Guardamos el texto original (puede tener + o %)
        const originalText = counter.textContent;
        
        // Extraemos solo los números
        const numbersOnly = originalText.replace(/\D/g, '');
        
        // Convertimos a número
        const target = parseInt(numbersOnly);
        
        // Si hay un sufijo (%, +, h, etc.)
        const suffix = originalText.replace(/[\d]/g, '');
        
        // Función personalizada que añade el sufijo
        const animateWithSuffix = (element, start, end, duration) => {
          let startTimestamp = null;
          
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentValue = Math.floor(progress * (end - start) + start);
            
            // Actualizamos con el sufijo
            element.textContent = currentValue + suffix;
            
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              element.textContent = end + suffix;
            }
          };
          
          window.requestAnimationFrame(step);
        };
        
        // Animamos el contador
        animateWithSuffix(counter, 0, target, 2000);
      });
      
      // Marcamos como animado para no repetir
      animated = true;
    }
  }
  
  // Verificamos al hacer scroll (con throttle)
  window.addEventListener('scroll', throttle(checkCounters, 100));
  
  // Verificamos al cargar por si ya están visibles
  checkCounters();
  
  console.log(`✅ ${counters.length} contadores configurados`);
}

// ===== TYPING EFFECT =====

/**
 * Efecto de texto escribiéndose
 * @param {HTMLElement} element - Elemento que contendrá el texto
 * @param {string} text - Texto a escribir
 * @param {number} speed - Velocidad en milisegundos entre cada letra
 */
function typeWriter(element, text, speed = 100) {
  // Índice de la letra actual
  let i = 0;
  
  // Limpiamos el elemento
  element.textContent = '';
  
  // Función que escribe una letra
  function type() {
    // Si aún hay letras por escribir
    if (i < text.length) {
      // Añadimos la letra actual
      element.textContent += text.charAt(i);
      
      // Incrementamos el índice
      i++;
      
      // Llamamos de nuevo después del delay
      setTimeout(type, speed);
    }
  }
  
  // Iniciamos el efecto
  type();
}

// ===== INICIALIZAR TODAS LAS ANIMACIONES =====

/**
 * Función principal que se ejecuta cuando el DOM está listo
 * Inicializa todas las animaciones y efectos
 */
function initAnimations() {
  // Scroll reveal (elementos que aparecen al bajar)
  initScrollReveal();
  
  // Animaciones escalonadas (cards que aparecen una tras otra)
  initStaggeredAnimations();
  
  // Parallax (elementos que se mueven a diferente velocidad)
  initParallax();
  
  // Contadores animados (números que cuentan hacia arriba)
  initCounters();
  
  console.log('✅ Todas las animaciones inicializadas');
}

// Esperamos a que el DOM esté listo antes de ejecutar
if (document.readyState === 'loading') {
  // Si aún está cargando, esperamos al evento DOMContentLoaded
  document.addEventListener('DOMContentLoaded', initAnimations);
} else {
  // Si ya está cargado, ejecutamos inmediatamente
  initAnimations();
}

// ===== EJEMPLO DE USO DEL TYPING EFFECT =====

/**
 * Descomentar para usar el efecto de typing en el título del hero
 */
/*
window.addEventListener('load', () => {
  const heroTitle = document.querySelector('.hero-title .highlight');
  if (heroTitle) {
    const originalText = heroTitle.textContent;
    typeWriter(heroTitle, originalText, 100);
  }
});
*/