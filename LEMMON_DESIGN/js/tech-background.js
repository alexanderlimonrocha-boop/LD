/* ================================
   FONDO TECH - PARTÍCULAS ANIMADAS
   Partículas conectadas estilo tech/cyberpunk
   ================================ */

/**
 * Clase para manejar el fondo tech animado
 */
class TechBackground {
  constructor() {
    // Creamos el canvas
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'techBackground';
    
    // Lo añadimos al body al inicio (para que esté detrás)
    document.body.insertBefore(this.canvas, document.body.firstChild);
    
    // Obtenemos el contexto 2D para dibujar
    this.ctx = this.canvas.getContext('2d');
    
    // Array para guardar las partículas
    this.particles = [];
    
    // Configuración
    this.config = {
      // Cuántas partículas crear
      particleCount: 80,
      
      // Velocidad máxima de las partículas
      maxSpeed: 0.5,
      
      // Distancia máxima para conectar partículas
      connectionDistance: 150,
      
      // Colores neón
      colors: {
        particle: 'rgba(0, 240, 255, 0.8)',      // Azul neón
        connection: 'rgba(157, 0, 255, 0.3)',    // Púrpura neón
        glow: 'rgba(0, 240, 255, 0.5)'           // Glow azul
      }
    };
    
    // Ajustamos el tamaño del canvas
    this.resize();
    
    // Creamos las partículas
    this.createParticles();
    
    // Eventos
    this.setupEvents();
    
    // Iniciamos la animación
    this.animate();
  }
  
  /**
   * Ajusta el tamaño del canvas al tamaño de la ventana
   */
  resize() {
    // Ancho y alto de la ventana
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  /**
   * Crea todas las partículas con propiedades aleatorias
   */
  createParticles() {
    // Limpiamos el array
    this.particles = [];
    
    // Creamos N partículas
    for (let i = 0; i < this.config.particleCount; i++) {
      this.particles.push({
        // Posición X aleatoria en todo el canvas
        x: Math.random() * this.canvas.width,
        
        // Posición Y aleatoria en todo el canvas
        y: Math.random() * this.canvas.height,
        
        // Velocidad X (puede ser negativa para ir a la izquierda)
        vx: (Math.random() - 0.5) * this.config.maxSpeed,
        
        // Velocidad Y (puede ser negativa para ir arriba)
        vy: (Math.random() - 0.5) * this.config.maxSpeed,
        
        // Radio de la partícula (entre 1 y 3 píxeles)
        radius: Math.random() * 2 + 1,
        
        // Opacidad inicial (para efecto de parpadeo)
        alpha: Math.random() * 0.5 + 0.5
      });
    }
  }
  
  /**
   * Actualiza la posición de todas las partículas
   */
  updateParticles() {
    // Por cada partícula
    this.particles.forEach(particle => {
      // Actualizamos posición sumando velocidad
      particle.x += particle.vx;
      particle.y += particle.vy;
      
      // Si sale por la derecha, aparece por la izquierda
      if (particle.x > this.canvas.width) {
        particle.x = 0;
      }
      // Si sale por la izquierda, aparece por la derecha
      else if (particle.x < 0) {
        particle.x = this.canvas.width;
      }
      
      // Lo mismo para arriba y abajo
      if (particle.y > this.canvas.height) {
        particle.y = 0;
      }
      else if (particle.y < 0) {
        particle.y = this.canvas.height;
      }
    });
  }
  
  /**
   * Dibuja las partículas en el canvas
   */
  drawParticles() {
    // Por cada partícula
    this.particles.forEach(particle => {
      // Configuramos el estilo de relleno
      this.ctx.fillStyle = this.config.colors.particle;
      
      // Configuramos la sombra para efecto glow
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = this.config.colors.glow;
      
      // Dibujamos un círculo
      this.ctx.beginPath();
      this.ctx.arc(
        particle.x,           // Centro X
        particle.y,           // Centro Y
        particle.radius,      // Radio
        0,                    // Ángulo inicial
        Math.PI * 2          // Ángulo final (círculo completo)
      );
      this.ctx.fill();
      
      // Reseteamos la sombra
      this.ctx.shadowBlur = 0;
    });
  }
  
  /**
   * Dibuja líneas conectando partículas cercanas
   */
  drawConnections() {
    // Por cada partícula
    for (let i = 0; i < this.particles.length; i++) {
      // Comparamos con las partículas que vienen después
      // (para no repetir conexiones)
      for (let j = i + 1; j < this.particles.length; j++) {
        // Obtenemos las dos partículas
        const p1 = this.particles[i];
        const p2 = this.particles[j];
        
        // Calculamos la distancia entre ellas usando Pitágoras
        // √((x2-x1)² + (y2-y1)²)
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Si están lo suficientemente cerca
        if (distance < this.config.connectionDistance) {
          // Calculamos la opacidad basada en la distancia
          // Más cerca = más opaco
          // 1 - (distancia / máxima) = opacidad
          const opacity = 1 - (distance / this.config.connectionDistance);
          
          // Configuramos el color de la línea con opacidad
          this.ctx.strokeStyle = `rgba(157, 0, 255, ${opacity * 0.3})`;
          
          // Grosor de la línea
          this.ctx.lineWidth = 0.5;
          
          // Dibujamos la línea
          this.ctx.beginPath();
          this.ctx.moveTo(p1.x, p1.y);  // Punto inicial
          this.ctx.lineTo(p2.x, p2.y);  // Punto final
          this.ctx.stroke();
        }
      }
    }
  }
  
  /**
   * Loop de animación principal
   */
  animate() {
    // Limpiamos el canvas completo
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Actualizamos posiciones
    this.updateParticles();
    
    // Dibujamos conexiones (primero para que estén atrás)
    this.drawConnections();
    
    // Dibujamos partículas (encima de las conexiones)
    this.drawParticles();
    
    // Pedimos el siguiente frame
    // Esto se ejecuta ~60 veces por segundo
    requestAnimationFrame(() => this.animate());
  }
  
  /**
   * Configura los event listeners
   */
  setupEvents() {
    // Cuando se redimensiona la ventana
    window.addEventListener('resize', () => {
      // Reajustamos el canvas
      this.resize();
      
      // Recreamos las partículas para la nueva área
      this.createParticles();
    });
  }
}

/* ===== INICIALIZACIÓN ===== */

/**
 * Esperamos a que el DOM esté listo
 * Luego creamos el fondo tech
 */
if (document.readyState === 'loading') {
  // Si aún está cargando, esperamos
  document.addEventListener('DOMContentLoaded', () => {
    // Creamos el fondo tech
    new TechBackground();
    console.log('✅ Fondo tech inicializado');
  });
} else {
  // Si ya está cargado, creamos inmediatamente
  new TechBackground();
  console.log('✅ Fondo tech inicializado');
}

/* ===== FUNCIÓN PARA AÑADIR ELEMENTOS ADICIONALES ===== */

/**
 * Añade la línea de escaneo y otros efectos HTML
 */
function addTechElements() {
  // Creamos la línea de escaneo
  const scanLine = document.createElement('div');
  scanLine.className = 'scan-line';
  document.body.appendChild(scanLine);
  
  // Creamos el glow de los bordes
  const edgeGlow = document.createElement('div');
  edgeGlow.className = 'edge-glow';
  document.body.appendChild(edgeGlow);
  
  // Creamos líneas de luz (opcional, descomenta si quieres)
  /*
  const lightBeam1 = document.createElement('div');
  lightBeam1.className = 'light-beam';
  document.body.appendChild(lightBeam1);
  
  const lightBeam2 = document.createElement('div');
  lightBeam2.className = 'light-beam';
  document.body.appendChild(lightBeam2);
  */
}

// Añadimos los elementos adicionales
addTechElements();