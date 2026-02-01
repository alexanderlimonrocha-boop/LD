# 🍋 Lemmon Design - Sitio Web

**Diseño web que sí trabaja por ti**

Sitio web promocional para Lemmon Design, un estudio creativo enfocado en presencia digital funcional para negocios.

---

## 📋 Sobre el proyecto

Este es el sitio web de Lemmon Design, creado con HTML, CSS y JavaScript vanilla. El objetivo es mostrar los servicios, paquetes y facilitar el contacto directo con clientes potenciales.

### Características principales:

✅ **Diseño moderno y limpio**  
✅ **Totalmente responsive** (móvil, tablet, desktop)  
✅ **Navegación suave** con smooth scroll  
✅ **Formulario de contacto** con redirección a WhatsApp  
✅ **Botón flotante de WhatsApp** siempre visible  
✅ **4 paquetes de servicio** presentados visualmente  
✅ **Secciones bien definidas** para cada aspecto del negocio  

---

## 📁 Estructura del proyecto

```
lemmon-design/
│
├── index.html                # Página principal
│
├── css/
│   ├── variables.css        # Variables CSS (colores, espaciado, etc.)
│   ├── globals.css          # Reset CSS y estilos base
│   ├── components.css       # Componentes reutilizables
│   ├── sections.css         # Estilos de cada sección
│   └── animations.css       # Animaciones y transiciones
│
├── js/
│   ├── main.js              # Script principal (navbar, smooth scroll)
│   ├── contact.js           # Lógica del formulario de contacto
│   ├── animations.js        # Animaciones avanzadas
│   └── utils.js             # Funciones auxiliares
│
├── assets/
│   ├── images/              # Imágenes del sitio
│   ├── icons/               # Íconos SVG
│   └── videos/              # Videos (si los hay)
│
└── backend/
    └── README.md            # Documentación del backend (futuro)
```

---

## 🎨 Paleta de colores

```css
Amarillo Lemmon (Principal):  #FFD700
Amarillo Oscuro:              #E6C200
Gris Oscuro (Texto):          #2C3E50
Verde (WhatsApp/Éxito):       #27AE60

Paquetes:
- Verde:   #27AE60
- Azul:    #3498DB
- Naranja: #E67E22
- Rojo:    #E74C3C
```

---

## 🚀 Cómo usar

### 1. **Abrir directamente en el navegador**

Simplemente abre el archivo `index.html` en cualquier navegador moderno.

### 2. **Usando un servidor local** (recomendado)

Para evitar problemas con CORS y otras restricciones:

**Opción A: Python**
```bash
# Python 3
python -m http.server 8000

# O Python 2
python -m SimpleHTTPServer 8000
```

**Opción B: Node.js (http-server)**
```bash
npx http-server -p 8000
```

**Opción C: PHP**
```bash
php -S localhost:8000
```

**Opción D: Live Server (VS Code)**
- Instala la extensión "Live Server"
- Click derecho en `index.html` → "Open with Live Server"

Luego abre: `http://localhost:8000`

---

## ⚙️ Configuración

### 📱 Cambiar el número de WhatsApp

Busca todos los enlaces de WhatsApp en `index.html` y reemplaza:

```html
<!-- De: -->
https://wa.me/5212345678901

<!-- A: -->
https://wa.me/52TUNUMEROCOMPLETO
```

Formato: `52` + código de área + número (todo junto, sin espacios ni guiones)

Ejemplo: `5218111234567`

### 🎨 Personalizar colores

Edita el archivo `css/variables.css` y cambia los valores:

```css
:root {
  --color-primary: #TU_COLOR_AQUI;
  --color-secondary: #TU_COLOR_AQUI;
  /* ... etc */
}
```

### 📝 Modificar contenido

Todo el texto está en `index.html`. Busca la sección que quieres editar y modifica el contenido directamente.

---

## 📱 Responsive

El sitio se adapta a:

- **Móviles:** < 768px (1 columna)
- **Tablets:** 768px - 1024px (2 columnas)
- **Desktop:** > 1024px (3-4 columnas)

---

## 🎯 Secciones del sitio

1. **Navbar** - Menú de navegación fijo
2. **Hero** - Primera impresión con CTAs principales
3. **About** - ¿Qué es Lemmon Design?
4. **Services** - 5 especialidades en cards
5. **Packages** - 4 paquetes de precios
6. **Target** - ¿Para quién es?
7. **Contact** - Formulario y datos de contacto
8. **Footer** - Links e información adicional

---

## 🔧 Funcionalidades

### ✅ Ya implementadas:

- [x] Diseño responsive completo
- [x] Navegación con smooth scroll
- [x] Menú hamburguesa en móvil
- [x] Formulario de contacto funcional
- [x] Redirección a WhatsApp
- [x] Botón flotante de WhatsApp
- [x] Validación de formulario
- [x] Efectos hover en cards y botones

### 🚧 Por implementar (Fase 2):

- [ ] Animaciones de scroll (reveal elements)
- [ ] Efecto parallax
- [ ] Contador animado en estadísticas
- [ ] Galería de trabajos/portfolio
- [ ] Testimonios de clientes
- [ ] Blog o noticias
- [ ] Backend para envío de emails
- [ ] Google Analytics
- [ ] SEO optimizado
- [ ] Performance optimizado

---

## 🌐 Deployment

### **Opción 1: Netlify** (Recomendado - Gratis)

1. Crea una cuenta en [netlify.com](https://netlify.com)
2. Arrastra la carpeta del proyecto
3. ¡Listo! Tu sitio está en línea

### **Opción 2: Vercel** (También gratis)

1. Instala Vercel CLI: `npm i -g vercel`
2. En la carpeta del proyecto: `vercel`
3. Sigue las instrucciones

### **Opción 3: GitHub Pages** (Gratis)

1. Sube el proyecto a GitHub
2. Ve a Settings → Pages
3. Selecciona la rama y carpeta
4. ¡Listo!

### **Opción 4: Hosting tradicional**

Sube todo el contenido vía FTP a tu hosting.

---

## 📞 Soporte y contacto

**WhatsApp:** +52 123 456 7890  
**Email:** info@lemmondesign.com

---

## 📝 Notas importantes

1. **Número de WhatsApp:** Recuerda cambiar el número placeholder por el real
2. **Emails:** Configura el envío de emails en `contact.js` si quieres usar backend
3. **Imágenes:** Añade tus propias imágenes en `assets/images/`
4. **SEO:** Edita las meta tags en el `<head>` de `index.html`
5. **Analytics:** Añade tu código de Google Analytics si quieres tracking

---

## 🎓 Para aprender más

### HTML/CSS/JS
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS-Tricks](https://css-tricks.com/)
- [JavaScript.info](https://javascript.info/)

### Diseño
- [Dribbble](https://dribbble.com/) - Inspiración
- [Figma](https://figma.com/) - Diseño de interfaces

### Performance
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)

---

## 📄 Licencia

Este proyecto es de Lemmon Design. Todos los derechos reservados.

---

## 🙏 Créditos

**Desarrollado por:** Lemmon Design  
**Versión:** 1.0.0  
**Fecha:** Enero 2026  

---

## 🔄 Changelog

### v1.0.0 (2026-01-31)
- ✨ Release inicial
- 🎨 Diseño completo responsive
- 📱 Funcionalidad de contacto por WhatsApp
- 🔧 Formulario de contacto con validación

---

**¡Gracias por usar Lemmon Design! 🍋**