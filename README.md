# ⚖️ LexInbox - Integra tus comunicaciones

Demo visual interactiva de un panel para despachos de abogados que integra y organiza automáticamente toda la información que llega por WhatsApp, Email y otros canales.

## 🎯 Objetivo

Mostrar a un abogado cómo funcionaría el sistema en su despacho en menos de 3 minutos, con un diseño sofisticado y profesional.

## ✨ Características Principales

### 📊 Panel de Control
- Vista ejecutiva de asuntos urgentes
- Métricas de comunicaciones pendientes
- Expedientes activos
- Documentos recientes
- Acceso rápido a todas las secciones

### 📁 Vista de Expediente (Caso María R.)
**Pestaña Resumen Ejecutivo:**
- Últimos mensajes de WhatsApp
- Correspondencia email reciente
- Acciones pendientes prioritarias

**Pestaña Cronología:**
- Timeline unificado que fusiona:
  - WhatsApp 💬
  - Email 📧
  - Documentos 📄
  - Notas de voz transcritas 🎤

**Pestaña Documentación:**
- Archivo automáticamente organizado
- Metadatos de cada documento (fecha, tamaño, tipo)

### 🔍 Búsqueda Avanzada
- Búsqueda en todos los canales simultáneamente
- Resultados con contexto completo
- Indica origen de cada resultado (WhatsApp, Email, Transcripción, Documento OCR)
- Resaltado de términos buscados

### 🔔 Asuntos Urgentes
- Bandeja de prioridades
- Clasificación visual por urgencia
- Cliente/expediente claramente identificado
- Extracto del mensaje
- Canal de origen

## 🎨 Diseño Profesional

- **Paleta de Colores:** 
  - Azul Marino (#0A1628) - Seriedad y profesionalidad
  - Dorado (#D4AF37) - Elegancia y prestigio
  - Crema (#FAF8F5) - Fondo sofisticado
- **Tipografía:** 
  - Playfair Display (títulos elegantes)
  - Crimson Text (cuerpo profesional)
  - Cormorant Garamond (acentos refinados)
- **Estilo:** Clásico, sofisticado, apropiado para despachos de alto nivel
- **Idioma:** Español
- **Componentes:** Iconos SVG profesionales, gradientes dorados, sombras sutiles

## 🚀 Uso Local

### Opción 1: Abrir Directamente
1. Abre `index.html` en tu navegador
2. Navega por las diferentes secciones usando el menú lateral

### Opción 2: Con Servidor Local (Recomendado)
```bash
# Si tienes Python instalado
python -m http.server 8000

# Si tienes Node.js instalado
npx serve

# Luego abre: http://localhost:8000
```

### Explorar la Demo:
- **Panel Principal** → Vista general ejecutiva
- **Urgencias** → Asuntos prioritarios
- **Expedientes** → Click en "Custodia – María R." para ver el detalle
- **Búsqueda Avanzada** → Escribe "juzgado" o "plazo"

## 🌐 Despliegue en Vercel (Para Compartir con Clientes)

### Método Rápido (Drag & Drop):
1. Ve a [vercel.com](https://vercel.com) y crea una cuenta
2. Haz clic en "Add New..." → "Project"
3. Arrastra la carpeta del proyecto
4. ¡Listo! Obtendrás una URL como `lexpro-demo.vercel.app`

### Método con GitHub (Actualizaciones Automáticas):
1. Sube el proyecto a GitHub
2. En Vercel, importa el repositorio
3. Cada vez que hagas cambios, se desplegará automáticamente

### Usando Vercel CLI:
```bash
# Instalar Vercel CLI
npm install -g vercel

# Desplegar
cd Advocats
vercel

# O usar el script incluido
desplegar.bat
```

## 📂 Estructura del Projecte

El projecte s'ha reestructurat per separar la presentació comercial de l'aplicació tècnica:

```bash
/lexinbox
 ├── /landing        # Pàgina de presentació (Màrqueting)
 │    ├── index.html # Landing Page (Home)
 │    ├── styles.css # Estils específics de la landing
 │    └── landing.js # Lògica de traducció i UI
 │
 ├── /demo           # Aplicació Web (Producte)
 │    ├── index.html # App SPA (Single Page Application)
 │    ├── app.js     # Lògica principal de l'aplicació
 │    └── styles.css # Estils de l'aplicació (Dark/Gold Theme)
 │
 ├── /assets         # Recursos compartits (Logos, imatges)
 └── vercel.json     # Configuració d'enrutament per al desplegament
```

## 🚀 Desplegament

Gràcies a l'arxiu `vercel.json`, podeu desplegar tot el projecte directament. Vercel s'encarregarà de servir:
- `lexinbox.com` -> Carrega la Landing Page
- `lexinbox.com/demo` -> Carrega l'Aplicació

📖 **Ver guía completa:** [GUIA-DESPLIEGUE-VERCEL.md](GUIA-DESPLIEGUE-VERCEL.md)

## 📦 Estructura del Proyecto

```
Advocats/
├── index.html              # Página principal
├── guia-demo.html          # Guía de demostración
├── styles.css              # Sistema de diseño completo
├── app.js                  # Lógica y datos de demostración
├── mock-data.json          # Datos de ejemplo
├── vercel.json             # Configuración de Vercel
├── desplegar.bat           # Script de despliegue rápido
├── README.md               # Este archivo
├── GUIA-DESPLIEGUE-VERCEL.md   # Guía detallada de despliegue
└── REDISEÑO-PROFESIONAL.md     # Documentación del diseño
```

## 💾 Datos de Demostración

Todos los datos son simulados (mock data) para demostración. No hay backend real.

### Expedientes de ejemplo:
- **Custodia – María R.** (expediente principal con timeline completa)
- **Penal – A. Gómez**
- **Laboral – J. Martínez**

### Métricas incluidas:
- 3 asuntos urgentes
- 17 comunicaciones pendientes
- 14 expedientes activos
- 5 documentos recientes

## 🎬 Protocolo de Demostración (3 minutos)

### 1. Panel Principal (30 seg)
- Mostrar las 4 métricas principales
- Señalar los asuntos prioritarios del día

### 2. Expediente Detallado (60 seg)
- Click en "Custodia – María R."
- Mostrar pestaña Resumen Ejecutivo
- Cambiar a Cronología (fusión de canales)
- Mostrar Documentación organizada

### 3. Búsqueda Avanzada (45 seg)
- Ir a Búsqueda Avanzada
- Escribir "juzgado" o "plazo"
- Mostrar resultados de múltiples fuentes

### 4. Asuntos Urgentes (30 seg)
- Vista de bandeja de prioridades
- Explicar clasificación automática

**Total: ~3 minutos**

## 🔧 Tecnologías

- **HTML5** semántico
- **CSS3** (variables CSS, Grid, Flexbox, animaciones, gradientes)
- **JavaScript Vanilla** (sin frameworks, máximo rendimiento)
- **Google Fonts** (Playfair Display, Crimson Text, Cormorant Garamond)
- **SVG Icons** (iconos vectoriales profesionales)

## 📱 Responsive Design

La demo es completamente responsive y se adapta a:
- 💻 Desktop
- 📱 Tablets
- 📱 Móviles

## ⚡ Características Técnicas

- ✅ Sin dependencias externas
- ✅ Navegación SPA (Single Page Application)
- ✅ Animaciones suaves y profesionales
- ✅ Diseño modular y escalable
- ✅ Mock data fácilmente editable
- ✅ Optimizado para Vercel
- ✅ HTTPS automático al desplegar
- ✅ Carga ultrarrápida

## 📊 Compartir con Clientes

### Opción A: Enviar URL Directa
```
Estimado/a [Nombre],

Le presento LexInbox, nuestro sistema de gestión legal inteligente.

🔗 Demo interactiva: https://lexpro-demo.vercel.app

Puede explorar todas las funcionalidades libremente.

Saludos,
[Tu nombre]
```

### Opción B: Enviar Guía Primero
```
Estimado/a [Nombre],

Le comparto una guía de demostración de 3 minutos:

📋 Guía: https://lexpro-demo.vercel.app/guia-demo.html

Desde ahí podrá acceder a la demo interactiva.

Saludos,
[Tu nombre]
```

## 🎨 Personalización

### Cambiar Colores
Edita las variables CSS en `styles.css`:
```css
:root {
    --primary-navy: #0A1628;
    --accent-gold: #D4AF37;
    /* ... más variables */
}
```

### Modificar Datos
Edita el objeto `mockData` en `app.js` o el archivo `mock-data.json`

### Añadir Logo
Reemplaza el icono ⚖️ en la sidebar con tu logo

## 📈 Analíticas (Opcional)

Para saber cuántos clientes ven la demo:
1. Crea cuenta en Google Analytics
2. Añade el código de seguimiento en `index.html`
3. Monitorea visitas desde el dashboard de Analytics

## 🔒 Protección con Contraseña

Si quieres que solo ciertos clientes accedan:
1. En Vercel → Settings → Password Protection
2. Activa la protección
3. Comparte la contraseña solo con clientes seleccionados

## 🆘 Soporte

Si tienes problemas:
1. Revisa [GUIA-DESPLIEGUE-VERCEL.md](GUIA-DESPLIEGUE-VERCEL.md)
2. Verifica la consola del navegador (F12) para errores
3. Asegúrate de que todos los archivos estén en la misma carpeta

## 📄 Licencia

Demo creada para propósitos de presentación comercial.

---

**LexInbox - Integra tus comunicaciones · 2025**

🌐 **Demo Online:** [Despliega en Vercel](https://vercel.com)  
📖 **Documentación:** Ver archivos .md en el proyecto  
⚖️ **Diseño:** Profesional y sofisticado para despachos de alto nivel
