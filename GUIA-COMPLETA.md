# 📘 GUÍA COMPLETA DEL PORTAFOLIO - Para Humanos

> Esta es tu guía definitiva para entender CADA archivo de tu portafolio. Sin tecnicismos raros, todo explicado como si estuvieras platicando con un amigo.

---

## 🎯 **LO MÁS IMPORTANTE: Los 3 page.tsx**

### **¿Por qué hay 3 archivos page.tsx?**
Porque Next.js usa **rutas basadas en carpetas**. Cada carpeta en `src/app/` con un `page.tsx` se convierte en una página de tu sitio.

```
📂 src/app/
├── 📄 page.tsx                    → Página principal "/"
├── 📂 projects/
│   ├── 📄 page.tsx               → Página de proyectos "/projects"
│   └── 📂 [id]/
│       └── 📄 page.tsx           → Detalle de proyecto "/projects/[id]"
```

---

## 📁 **ESTRUCTURA COMPLETA EXPLICADA**

### 🟦 **`src/app/` - LAS PÁGINAS DE TU SITIO**

#### 📄 `layout.tsx`
**QUÉ HACE:** Es la estructura base que envuelve TODAS tus páginas (como el marco de una casa).

**QUÉ VAS A EDITAR AQUÍ:**
- El `<title>` que aparece en la pestaña del navegador
- La descripción para Google (SEO)
- Las fuentes que usas (Inter)
- El Navbar y Footer que aparecen en todas las páginas

**EJEMPLO:** Si quieres cambiar el título del sitio de "Tulio - Developer" a "Carlos - Frontend Dev", lo cambias aquí.

---

#### 📄 `page.tsx` (el de la raíz)
**RUTA:** `/` (http://localhost:3000/)

**QUÉ HACE:** Esta es tu **página de inicio**. Lo primero que la gente ve al entrar.

**QUÉ SE MUESTRA:**
- 👋 Hero (tu presentación con nombre y descripción)
- 📧 Formulario de contacto

**CUÁNDO EDITAR:**
- Si quieres agregar o quitar secciones de la home
- Si quieres cambiar el orden (ej: poner contacto arriba)

**CÓDIGO ACTUAL:**
```tsx
<Hero />         // Presentación
<ContactForm />  // Formulario
```

---

#### 📂 `projects/page.tsx`
**RUTA:** `/projects` (http://localhost:3000/projects)

**QUÉ HACE:** Muestra **TODOS** tus proyectos en un grid (cuadrícula).

**QUÉ SE MUESTRA:**
- Botón "Volver a inicio" (esquina superior izquierda)
- Título "Todos los proyectos"
- Grid con todas las tarjetas de proyectos

**CUÁNDO EDITAR:**
- Si quieres cambiar el título de la página
- Si quieres agregar filtros (ej: filtrar por tecnología)
- Si quieres cambiar el diseño del grid (2 columnas, 4 columnas, etc)

---

#### 📂 `projects/[id]/page.tsx`
**RUTA:** `/projects/dashboard`, `/projects/taskmanager`, etc.

**QUÉ HACE:** Muestra el **detalle completo** de UN proyecto específico.

**QUÉ SE MUESTRA:**
- Botón "Volver a proyectos"
- Título y descripción larga del proyecto
- Imagen grande del proyecto
- Botones "Ver código" y "Ver demo"
- Lista completa de tecnologías

**NOTA ESPECIAL:** El `[id]` entre corchetes significa que es una **ruta dinámica**. 
- Si visitas `/projects/dashboard` → busca el proyecto con id="dashboard"
- Si visitas `/projects/taskmanager` → busca el proyecto con id="taskmanager"

**CUÁNDO EDITAR:**
- Si quieres agregar más información (ej: fecha, duración)
- Si quieres cambiar el diseño del detalle
- Si quieres agregar una galería de imágenes

---

#### 📂 `api/contact/route.ts`
**RUTA:** `/api/contact` (endpoint de API, no es una página visual)

**QUÉ HACE:** Recibe los datos del formulario de contacto cuando alguien lo envía.

**QUÉ HACE ACTUALMENTE:**
- Valida que el nombre, email y mensaje sean correctos
- Imprime los datos en la consola
- Responde con éxito o error

**CUÁNDO EDITAR:**
- Si quieres enviar emails de verdad (integrar con SendGrid, Resend, etc)
- Si quieres guardar los mensajes en una base de datos
- Si quieres enviar notificaciones a Discord/Slack

**EJEMPLO DE USO FUTURO:**
```typescript
// Enviar email con Resend
await resend.emails.send({
  from: 'portfolio@tulio.dev',
  to: 'hola@tulio.dev',
  subject: `Nuevo mensaje de ${name}`,
  text: message,
});
```

---

### 🟩 **`src/components/` - PIEZAS REUTILIZABLES**

#### 📂 `common/` - Componentes que se usan en TODAS las páginas

##### 📄 `Navbar.tsx`
**QUÉ HACE:** La barra de navegación superior (el logo "Tulio" centrado).

**CUÁNDO EDITAR:**
- Si quieres agregar un menú de nuevo
- Si quieres cambiar el logo
- Si quieres agregar un switch de tema (light/dark)

---

##### 📄 `Footer.tsx`
**QUÉ HACE:** El pie de página con iconos de redes sociales y copyright.

**CUÁNDO EDITAR:**
- Si quieres cambiar tus enlaces sociales
- Si quieres agregar más iconos (Twitter, Instagram, etc)
- Si quieres cambiar el texto del copyright

**DÓNDE ESTÁN LOS LINKS:** Se leen desde `src/data/content.ts` (personalInfo)

---

##### 📄 `DownloadCV.tsx`
**QUÉ HACE:** El botón blanco que dice "Descargar CV".

**QUÉ HACE CUANDO LO CLICKEAS:** Descarga el archivo `public/cv-tulio.pdf`

**CUÁNDO EDITAR:**
- Si quieres cambiar el nombre del archivo PDF
- Si quieres cambiar el estilo del botón
- Si quieres que abra el PDF en lugar de descargarlo

**IMPORTANTE:** Debes crear el archivo `public/cv-tulio.pdf` con tu CV real.

---

#### 📂 `features/` - Componentes específicos de funcionalidades

##### 📄 `Hero.tsx`
**QUÉ HACE:** La sección grande de bienvenida con tu nombre.

**QUÉ SE MUESTRA:**
- "Hola, soy Tulio" (en degradado azul-morado)
- Tu título (Developer)
- Tu descripción
- Botón "Descargar CV"
- Botón "Ver proyectos" (te lleva a /projects)
- Iconos sociales (GitHub, LinkedIn, Email)

**CUÁNDO EDITAR:**
- Si quieres cambiar las animaciones
- Si quieres agregar más botones
- Si quieres cambiar los colores del degradado

**DATOS QUE USA:** Lee todo desde `src/data/content.ts` (personalInfo)

---

##### 📄 `ProjectCard.tsx`
**QUÉ HACE:** La tarjeta individual de cada proyecto (con imagen, título, descripción).

**DÓNDE SE USA:**
- En `/projects` (muestra TODOS)
- ~~En `/` (mostraba destacados, pero lo quitamos)~~

**QUÉ SE MUESTRA EN CADA TARJETA:**
- Imagen del proyecto
- Título
- Descripción corta
- Primeras 3 tecnologías (+N si hay más)
- Botones "Código" y "Demo"

**CUÁNDO EDITAR:**
- Si quieres cambiar el diseño de las tarjetas
- Si quieres mostrar más o menos tecnologías
- Si quieres agregar tags (ej: "Destacado", "Nuevo")

---

##### 📄 `ProjectGrid.tsx`
**QUÉ HACE:** Grid que muestra proyectos con `featured: true`

**ESTADO ACTUAL:** Ya no se usa en ninguna página (lo quitamos de la home)

**PUEDES:** Borrarlo o dejarlo por si lo quieres usar después.

---

##### 📄 `ContactForm.tsx`
**QUÉ HACE:** El formulario de contacto completo (nombre, email, mensaje).

**FUNCIONALIDADES:**
- Validación en tiempo real
- Mensajes de error si falta algo
- Envía datos a `/api/contact`
- Muestra mensaje de éxito o error

**CUÁNDO EDITAR:**
- Si quieres agregar más campos (teléfono, empresa, etc)
- Si quieres cambiar las validaciones
- Si quieres cambiar los mensajes de error

---

### 🟨 **`src/data/` - TU CONTENIDO**

#### 📄 `content.ts` ⭐ **EL ARCHIVO MÁS IMPORTANTE**

**QUÉ HACE:** Aquí vive TODA la información de tu portafolio.

#### **1️⃣ Array de proyectos**

```typescript
export const projects: Project[] = [
  {
    id: 'ecommerce-dashboard',        // ID único para la URL
    title: 'E-Commerce Dashboard',    // Título que se muestra
    description: '...',               // Descripción corta (tarjeta)
    longDescription: '...',           // Descripción larga (detalle)
    technologies: ['Next.js', '...'], // Array de tecnologías
    image: '/projects/dashboard.jpg', // Ruta de la imagen
    githubUrl: '...',                 // Link al repo (opcional)
    liveUrl: '...',                   // Link al demo (opcional)
    featured: true,                   // Si está destacado
  },
  // ... más proyectos
];
```

**PARA AGREGAR UN NUEVO PROYECTO:**

```typescript
{
  id: 'mi-nuevo-proyecto',              // Slug para la URL
  title: 'Mi Proyecto Increíble',
  description: 'Una app que hace magia',
  longDescription: 'Descripción más detallada de tu proyecto...',
  technologies: ['React', 'Node.js', 'MongoDB'],
  image: '/projects/mi-proyecto.jpg',   // Agregar imagen en public/projects/
  githubUrl: 'https://github.com/tu-usuario/mi-proyecto',
  liveUrl: 'https://mi-proyecto.com',
  featured: true,  // true = aparece destacado
}
```

**RECUERDA:** También debes agregar la imagen en `public/projects/mi-proyecto.jpg`

---

#### **2️⃣ Información personal**

```typescript
export const personalInfo = {
  name: 'Tulio',                        // TU NOMBRE
  title: 'Developer',                   // TU TÍTULO
  description: '...',                   // TU DESCRIPCIÓN
  email: 'hola@tulio.dev',              // TU EMAIL
  github: 'https://github.com/tulio',   // TU GITHUB
  linkedin: 'https://linkedin.com/...',  // TU LINKEDIN
};
```

**EDITA ESTO PARA:**
- Cambiar tu nombre
- Cambiar tu descripción profesional
- Actualizar tus redes sociales

---

### 🟥 **`src/constants/` - RUTAS**

#### 📄 `routes.ts`
**QUÉ HACE:** Define las URLs de tu sitio en un solo lugar.

```typescript
export const ROUTES = {
  HOME: '/',
  PROJECTS: '/projects',
  PROJECT_DETAIL: (id: string) => `/projects/${id}`,
};
```

**PARA QUÉ SIRVE:** En lugar de escribir `"/projects"` en 20 archivos, usas `ROUTES.PROJECTS` y si cambias la ruta, solo la cambias aquí.

---

### 🟪 **`src/types/` - TIPOS DE TYPESCRIPT**

#### 📄 `index.ts`
**QUÉ HACE:** Define la estructura de datos (como un contrato).

```typescript
export interface Project {
  id: string;
  title: string;
  // ... más campos
}
```

**CUÁNDO EDITAR:** Si agregas nuevos campos a tus proyectos (ej: fecha, categoría).

---

### 🟧 **`src/lib/` - UTILIDADES**

#### 📄 `utils.ts`
**QUÉ HACE:** Función helper para combinar clases CSS condicionales.

```typescript
cn('text-white', isActive && 'bg-blue-500')
```

**NO NECESITAS EDITARLO:** Es una utilidad estándar.

---

### 🟫 **`src/hooks/`**
**QUÉ HAY:** Carpeta vacía para custom hooks de React (funciones reutilizables).

**EJEMPLO FUTURO:** Podrías crear `useTheme.ts` para manejar tema dark/light.

---

## 📁 **`public/` - ARCHIVOS ESTÁTICOS**

### 📂 `projects/`
**QUÉ VA AQUÍ:** Las imágenes de tus proyectos.

**ARCHIVOS QUE NECESITAS:**
- `dashboard.jpg` → Captura del E-Commerce Dashboard
- `taskmanager.jpg` → Captura del Task Manager
- `weather.jpg` → Captura de Weather App

**CÓMO AGREGAR UNA IMAGEN:**
1. Guarda tu captura en `public/projects/mi-proyecto.jpg`
2. En `content.ts` usa: `image: '/projects/mi-proyecto.jpg'`

---

### 📄 `cv-tulio.pdf` (falta crear)
**QUÉ ES:** Tu CV en PDF para descargar.

**CÓMO AGREGARLO:**
1. Guarda tu CV como `cv-tulio.pdf` en la carpeta `public/`
2. El botón "Descargar CV" ya lo descargará automáticamente

---

## 🎯 **GUÍA RÁPIDA: ¿QUÉ EDITO PARA...?**

| **Quiero cambiar...** | **Edito este archivo** |
|---|---|
| Mis proyectos | `src/data/content.ts` → array `projects` |
| Mi nombre, email, redes sociales | `src/data/content.ts` → objeto `personalInfo` |
| Agregar un proyecto nuevo | `src/data/content.ts` + imagen en `public/projects/` |
| El título de la página (Google) | `src/app/layout.tsx` → `metadata` |
| La presentación de la home | `src/components/features/Hero.tsx` |
| El formulario de contacto | `src/components/features/ContactForm.tsx` |
| Qué pasa cuando envían el formulario | `src/app/api/contact/route.ts` |
| El diseño de las tarjetas | `src/components/features/ProjectCard.tsx` |
| El logo del navbar | `src/components/common/Navbar.tsx` |
| Los iconos del footer | `src/components/common/Footer.tsx` |
| Colores y estilos globales | `src/app/globals.css` |

---

## 🔄 **FLUJO COMPLETO: ¿Cómo funciona todo?**

### **Cuando entras a `/` (página principal):**

1. `layout.tsx` carga Navbar y Footer
2. `page.tsx` carga:
   - `Hero.tsx` (lee datos de `content.ts`)
   - `ContactForm.tsx`
3. Cuando clickeas "Ver proyectos" → vas a `/projects`

---

### **Cuando entras a `/projects`:**

1. `layout.tsx` sigue ahí (Navbar + Footer)
2. `projects/page.tsx` carga:
   - Lee todos los proyectos de `content.ts`
   - Crea una `ProjectCard` por cada proyecto
3. Cuando clickeas una tarjeta → vas a `/projects/[id]`

---

### **Cuando entras a `/projects/dashboard`:**

1. `layout.tsx` sigue ahí (Navbar + Footer)
2. `projects/[id]/page.tsx`:
   - Extrae el `id` de la URL (`dashboard`)
   - Busca el proyecto en `content.ts` que tenga `id: "dashboard"`
   - Muestra toda la información del proyecto
3. Si el `id` no existe → muestra error 404

---

### **Cuando envías el formulario:**

1. `ContactForm.tsx` valida los datos
2. Envía POST a `/api/contact`
3. `api/contact/route.ts` recibe los datos
4. Valida en el servidor
5. Imprime en consola (o envía email si lo configuras)
6. Responde con éxito o error
7. `ContactForm.tsx` muestra el mensaje al usuario

---

## 🚀 **COMANDOS IMPORTANTES**

```bash
# Modo desarrollo (con hot reload)
npm run dev

# Construir para producción
npm run build

# Ejecutar en producción
npm run start

# Revisar errores de código
npm run lint
```

---

## ✅ **CHECKLIST: Para personalizar tu portafolio**

### **Paso 1: Datos básicos**
- [ ] Cambiar tu nombre en `src/data/content.ts`
- [ ] Actualizar tu descripción
- [ ] Agregar tus redes sociales (GitHub, LinkedIn, Email)

### **Paso 2: Proyectos**
- [ ] Editar los 3 proyectos de ejemplo en `src/data/content.ts`
- [ ] Agregar capturas de tus proyectos en `public/projects/`
- [ ] Actualizar links de GitHub y demos

### **Paso 3: CV**
- [ ] Crear tu CV en PDF
- [ ] Guardarlo como `public/cv-tulio.pdf`

### **Paso 4: Formulario de contacto**
- [ ] (Opcional) Configurar envío de emails real en `api/contact/route.ts`

### **Paso 5: SEO**
- [ ] Cambiar título y descripción en `src/app/layout.tsx`
- [ ] Agregar favicon (en `public/favicon.ico`)

---

## 💡 **PREGUNTAS FRECUENTES**

### **¿Por qué hay 3 page.tsx?**
Porque Next.js crea una página por cada carpeta que tenga un `page.tsx`. Es como tener 3 páginas HTML pero organizadas en carpetas.

### **¿Qué pasa si borro ProjectGrid.tsx?**
Nada, ya no se usa. Puedes borrarlo sin problemas.

### **¿Cómo agrego más páginas?**
Crea una carpeta en `src/app/` y dentro pon un `page.tsx`. Ejemplo: `src/app/about/page.tsx` → `/about`

### **¿Puedo usar otro nombre en vez de "Tulio"?**
Sí, solo cambia `personalInfo.name` en `src/data/content.ts`

### **¿Las imágenes DEBEN ser .jpg?**
No, pueden ser `.jpg`, `.png`, `.webp`, etc. Solo asegúrate que el nombre coincida en `content.ts`

---

## 🎨 **PRÓXIMOS PASOS (IDEAS)**

- [ ] Agregar tema dark/light switcheable
- [ ] Agregar sección "Sobre mí" con timeline
- [ ] Agregar blog con Markdown
- [ ] Agregar analytics (Google Analytics, Vercel Analytics)
- [ ] Agregar animaciones más complejas
- [ ] Integrar CMS (Sanity, Contentful) para editar sin código
- [ ] Agregar sección de testimonios
- [ ] Agregar galería de imágenes por proyecto

---

## 📧 **¿Dudas?**

Si tienes dudas sobre cualquier archivo, abre el archivo y busca los comentarios o vuelve a esta guía.

**Recuerda:** El archivo MÁS importante es `src/data/content.ts` - ahí editas el 80% del contenido.

---

✨ **¡Listo! Ahora entiendes TODO tu portafolio.**
