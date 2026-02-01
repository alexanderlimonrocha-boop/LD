/* ================================
   FORMULARIO DE CONTACTO
   Validación y envío del formulario
   ================================ */

// Seleccionamos el formulario y el contenedor de mensajes
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// Función para mostrar mensajes
function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
  formMessage.style.display = 'block';
  
  // Scroll suave al mensaje
  formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  
  // Ocultar el mensaje después de 5 segundos
  setTimeout(() => {
    formMessage.style.display = 'none';
  }, 5000);
}

// Función de validación básica
function validateForm(formData) {
  const errors = [];
  
  // Validar nombre (mínimo 3 caracteres)
  if (formData.get('name').trim().length < 3) {
    errors.push('El nombre debe tener al menos 3 caracteres');
  }
  
  // Validar email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formData.get('email'))) {
    errors.push('Por favor ingresa un email válido');
  }
  
  // Validar mensaje (mínimo 10 caracteres)
  if (formData.get('message').trim().length < 10) {
    errors.push('El mensaje debe tener al menos 10 caracteres');
  }
  
  return errors;
}

// Evento de envío del formulario
if (contactForm) {
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Obtener los datos del formulario
    const formData = new FormData(contactForm);
    
    // Validar el formulario
    const errors = validateForm(formData);
    
    if (errors.length > 0) {
      // Mostrar errores
      showMessage(errors.join('. '), 'error');
      return;
    }
    
    // Deshabilitar el botón mientras se envía
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';
    
    try {
      // AQUÍ ES DONDE CONECTARÍAS CON TU BACKEND
      // Por ahora, solo simulamos un envío exitoso
      
      // Simulamos un delay de red
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // OPCIÓN 1: Enviar por email usando un servicio
      // await fetch('/api/contact', {
      //   method: 'POST',
      //   body: formData
      // });
      
      // OPCIÓN 2: Redireccionar a WhatsApp con los datos
      const nombre = formData.get('name');
      const email = formData.get('email');
      const telefono = formData.get('phone');
      const paquete = formData.get('package');
      const mensaje = formData.get('message');
      
      // Construir mensaje de WhatsApp
      let whatsappMessage = ` *Hola! Soy* ${nombre}.\n\n`;
      whatsappMessage += `
      *Email:*  ${email}\n`;
      if (telefono) whatsappMessage += `
      *Teléfono:*  ${telefono}\n`;
      if (paquete) whatsappMessage += `
      *Paquete de interés:*  ${paquete}\n\n`;
      whatsappMessage += `
      *Mensaje:* \n${mensaje}`;
      
      // Codificar para URL
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappURL = `https://wa.me/528445439065?text=${encodedMessage}`;
      // Mostrar mensaje de éxito
      showMessage('¡Mensaje enviado! Te redirigiremos a WhatsApp...', 'success');
      
      // Limpiar formulario
      contactForm.reset();
      
      // Redireccionar a WhatsApp después de 2 segundos
      setTimeout(() => {
        window.open(whatsappURL, '_blank');
      }, 2000);
      
    } catch (error) {
      console.error('Error al enviar el formulario:', error);
      showMessage('Hubo un error al enviar el mensaje. Por favor intenta de nuevo.', 'error');
    } finally {
      // Rehabilitar el botón
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}

// Validación en tiempo real (opcional)
// Puedes descomentar esto para validar mientras el usuario escribe

/*
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

if (nameInput) {
  nameInput.addEventListener('blur', function() {
    if (this.value.trim().length < 3) {
      this.style.borderColor = 'var(--color-error)';
    } else {
      this.style.borderColor = 'var(--color-success)';
    }
  });
}

if (emailInput) {
  emailInput.addEventListener('blur', function() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.value)) {
      this.style.borderColor = 'var(--color-error)';
    } else {
      this.style.borderColor = 'var(--color-success)';
    }
  });
}

if (messageInput) {
  messageInput.addEventListener('blur', function() {
    if (this.value.trim().length < 10) {
      this.style.borderColor = 'var(--color-error)';
    } else {
      this.style.borderColor = 'var(--color-success)';
    }
  });
}
*/

console.log('✅ Formulario de contacto inicializado');