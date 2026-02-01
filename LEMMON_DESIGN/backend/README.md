# 🔧 Backend - Lemmon Design

## Estado actual: No implementado

Este directorio está reservado para la implementación futura del backend.

---

## 📋 Funcionalidades planeadas:

### 1. **Formulario de contacto**
- Recibir datos del formulario
- Validación del lado del servidor
- Envío de email con los datos
- Integración con WhatsApp API (opcional)

### 2. **Newsletter** (opcional)
- Captura de emails para newsletter
- Integración con servicios como Mailchimp o SendGrid

### 3. **Analytics** (opcional)
- Tracking de visitas
- Tracking de conversiones
- Reportes básicos

---

## 🛠️ Tecnologías sugeridas:

**Opción 1: Node.js + Express**
```
- Express.js como framework
- Nodemailer para envío de emails
- Joi o Yup para validación
- dotenv para variables de entorno
```

**Opción 2: PHP simple**
```
- PHP nativo o Slim framework
- PHPMailer para emails
- Validación con filter_var
```

**Opción 3: Serverless**
```
- Vercel Functions
- Netlify Functions
- AWS Lambda
```

---

## 📁 Estructura sugerida (Node.js):

```
backend/
│
├─ config/
│   ├─ env.js                # Configuración de variables de entorno
│   └─ mail.config.js        # Configuración de email
│
├─ controllers/
│   └─ contact.controller.js  # Lógica del formulario
│
├─ routes/
│   └─ contact.routes.js      # Rutas de la API
│
├─ services/
│   ├─ mail.service.js        # Servicio de envío de emails
│   └─ whatsapp.service.js    # Servicio de WhatsApp (opcional)
│
├─ middleware/
│   ├─ validation.js          # Validación de datos
│   └─ errorHandler.js        # Manejo de errores
│
├─ utils/
│   └─ validator.js           # Funciones de validación
│
├─ .env.example               # Ejemplo de variables de entorno
├─ .gitignore
├─ package.json
└─ server.js                  # Archivo principal
```

---

## 🚀 Implementación futura:

Cuando estemos listos para implementar el backend:

1. Decidir la tecnología (Node.js, PHP, Serverless, etc.)
2. Configurar el servidor
3. Crear las rutas y controladores
4. Configurar el servicio de email
5. Conectar el frontend con las rutas del backend
6. Probar el flujo completo
7. Desplegar

---

## 📌 Notas:

- Por ahora, el formulario redirige a WhatsApp directamente
- Esto funciona perfecto para empezar sin necesidad de backend
- Cuando el volumen de contactos aumente, podemos implementar el backend completo

---
