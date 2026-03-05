# 📚 Documentación Técnica del Portafolio

## 📋 Índice
1. [Estructura General](#estructura-general)
2. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
3. [Carpetas y Archivos](#carpetas-y-archivos)
4. [Flujo de Datos](#flujo-de-datos)
5. [Componentes y Conexiones](#componentes-y-conexiones)

---

## Estructura General

Este es un proyecto de Next.js 14 con App Router, TypeScript estricto y Tailwind CSS v4. La arquitectura sigue el patrón de **Server Components por defecto**, usando Client Components solo cuando es necesario (estado, efectos, eventos del navegador).

```
portafoliotulio/
├── public/                      # Archivos estáticos (imágenes, CV, etc.)
├── src/                         # Código fuente principal
│   ├── app/                     # App Router de Next.js (rutas y páginas)
│   ├── components/              # Componentes React reutilizables
│   ├── constants/               # Constantes de la aplicación
│   ├── data/                    # Datos estáticos del contenido
│   ├── hooks/                   # Custom hooks de React
│   ├── lib/                     # Utilidades y funciones auxiliares
│   └── types/                   # Definiciones de tipos TypeScript
├── tailwind.config.ts           # Configuración de Tailwind CSS
├── tsconfig.json                # Configuración de TypeScript
└── package.json                 # Dependencias y scripts
```

---

## Arquitectura del Proyecto

### Principios de Diseño

1. **Server-First**: Todo es Server Component por defecto
2. **Tipo Seguro**: TypeScript estricto sin `any`
3. **Colocation**: Los componentes están organizados por función
4. **Single Responsibility**: Cada archivo tiene un propósito claro
5. **Importaciones Absolutas**: Usa `@/` para importar desde `src/`

### Patrón de Renderizado

```
┌─────────────────────────────────────────┐
│  Layout (Server Component)              │
│  ├── Navbar (Client - estado menú)     │
│  ├── Main Content                       │
│  │   ├── Hero (Client - animaciones)   │
│  │   ├── ProjectGrid (Server)          │
│  │   │   └── ProjectCard (Client)      │
│  │   └── ContactForm (Client - estado) │
│  └── Footer (Server)                    │
└─────────────────────────────────────────┘
```

---

## Carpetas y Archivos

### 📁 `src/app/` - Sistema de Rutas (App Router)

**Propósito**: Define las rutas de la aplicación usando el sistema de archivos de Next.js 14.

#### Archivos:

**`layout.tsx`** (Server Component)
- **Función**: Layout raíz que envuelve todas las páginas
- **Contenido**: 
  - Metadata SEO (título, descripción, Open Graph)
  - Configuración del HTML (`<html>`, `<body>`)
  - Estructura base: Navbar + children + Footer
  - Clase `dark` permanente en el HTML
- **Conexiones**: 
  - Importa Navbar y Footer de `components/common/`
  - Aplica estilos globales de `globals.css`

```tsx
// Flujo: layout.tsx
html (class="dark") 
  → body (bg-gray-950)
    → Navbar (sticky top)
    → main (contenido dinámico)
    → Footer (bottom)
```

**`page.tsx`** (Server Component)
- **Función**: Página de inicio (ruta `/`)
- **Contenido**: Ensambla las secciones principales
- **Componentes que renderiza**:
  1. `Hero` - Sección de presentación
  2. `ProjectGrid` - Proyectos destacados
  3. `ContactForm` - Formulario de contacto
- **Conexiones**: Importa componentes de `components/features/`

**`globals.css`**
- **Función**: Estilos globales y configuración de Tailwind
- **Contenido**: 
  - `@import "tailwindcss"` - Importa Tailwind CSS v4
- **Conexiones**: Importado por `layout.tsx`

#### 📂 `src/app/projects/`

**`page.tsx`** (Server Component)
- **Función**: Lista completa de proyectos (ruta `/projects`)
- **Contenido**:
  - Lee datos de `data/content.ts`
  - Renderiza grid con todos los proyectos
  - Metadata específica de la página
- **Conexiones**: 
  - Importa `projects` de `@/data/content`
  - Usa `ProjectCard` para renderizar cada proyecto

#### 📂 `src/app/projects/[id]/`

**`page.tsx`** (Server Component Dinámico)
- **Función**: Página de detalle de proyecto individual
- **Contenido**:
  - Recibe `id` como parámetro de ruta
  - Busca el proyecto en el array de datos
  - Genera páginas estáticas con `generateStaticParams()`
  - Maneja 404 con `notFound()`
- **Conexiones**:
  - Lee de `@/data/content`
  - Usa `@/constants/routes` para navegación
- **Renderizado**: SSG (Static Site Generation) en build time

```tsx
// Flujo de rutas dinámicas
Build Time:
  generateStaticParams() → [ecommerce-dashboard, task-manager-app, weather-forecast]
  
Request Time:
  /projects/task-manager-app → Encuentra proyecto → Renderiza
  /projects/invalid-id → notFound() → Página 404
```

#### 📂 `src/app/api/contact/`

**`route.ts`** (API Route)
- **Función**: Endpoint POST para formulario de contacto
- **Contenido**:
  - Valida datos del formulario (name, email, message)
  - Retorna respuestas JSON (éxito/error)
  - Registra en consola (en producción conectarías con servicio de email)
- **Validaciones**:
  - Email con regex
  - Mensaje mínimo 10 caracteres
  - Campos requeridos
- **Conexiones**: Usa tipos de `@/types`

```tsx
// Flujo API
Cliente (ContactForm) 
  → POST /api/contact 
    → Validación 
      → Success: 200 + mensaje
      → Error: 400/500 + mensaje de error
```

---

### 📁 `src/components/` - Componentes React

Organización por **responsabilidad funcional**:
- `common/` - Componentes compartidos en toda la app
- `features/` - Componentes específicos de funcionalidades

#### 📂 `src/components/common/`

**`Navbar.tsx`** (Client Component - `'use client'`)
- **Por qué Client**: Usa `useState` para menú móvil
- **Función**: Navegación principal responsive
- **Características**:
  - Logo con link a home
  - Links de navegación (Inicio, Proyectos)
  - Menú hamburguesa en móvil
  - Estados de accesibilidad (aria-expanded, aria-controls)
- **Conexiones**: 
  - Importa `ROUTES` de `@/constants/routes`
  - Usa `cn()` de `@/lib/utils` para clases condicionales
  - Iconos de `lucide-react` (Menu, X)

```tsx
// Estado interno
const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

// Desktop: Links inline
// Mobile: Menú colapsable con botón hamburguesa
```

**`Footer.tsx`** (Server Component)
- **Función**: Pie de página con enlaces sociales
- **Contenido**:
  - Copyright con año dinámico
  - Iconos de GitHub, LinkedIn, Email
  - Links con target="_blank" y rel="noopener noreferrer"
- **Conexiones**: Lee `personalInfo` de `@/data/content`

**`DownloadCV.tsx`** (Client Component)
- **Por qué Client**: Usa `onClick` handler
- **Función**: Botón para descargar CV en PDF
- **Contenido**:
  - Crea elemento `<a>` dinámicamente
  - Apunta a `/public/cv-tulio.pdf`
  - Trigger de descarga con JavaScript
- **Accesibilidad**: aria-label descriptivo

**`ThemeToggle.tsx`** (Client Component) - **NO SE USA**
- **Nota**: Este componente fue removido del proyecto al implementar modo oscuro permanente, pero el archivo aún existe. Puede eliminarse.

#### 📂 `src/components/features/`

**`Hero.tsx`** (Client Component)
- **Por qué Client**: Usa Framer Motion para animaciones
- **Función**: Sección hero de bienvenida
- **Contenido**:
  - Título con gradiente (nombre en color)
  - Descripción personal
  - Dos botones de acción (Descargar CV, Ver proyectos)
  - Animaciones escalonadas con motion.div
- **Animaciones**:
  - `initial`: opacity 0, y: 20
  - `animate`: opacity 1, y: 0
  - Delays incrementales (0s, 0.1s, 0.2s, 0.3s)
- **Conexiones**: 
  - Lee `personalInfo` de `@/data/content`
  - Usa `DownloadCV` component
  - Scroll suave a sección #projects

```tsx
// Flujo de animación
Componente monta 
  → Framer Motion detecta
    → Anima título (0s)
    → Anima subtítulo (0.1s)
    → Anima descripción (0.2s)
    → Anima botones (0.3s)
```

**`ProjectCard.tsx`** (Client Component)
- **Por qué Client**: Animaciones con Framer Motion
- **Función**: Card individual de proyecto
- **Contenido**:
  - Imagen del proyecto (Next.js Image optimizado)
  - Título y descripción
  - Tags de tecnologías (máximo 3 visibles + contador)
  - Botones de GitHub y Demo (si existen)
- **Características**:
  - Hover: escala imagen 105%
  - Focus states para accesibilidad
  - Link a página de detalle
  - Lazy loading de imágenes
- **Props**: Recibe `project` y `index` (para delay de animación)

**`ProjectGrid.tsx`** (Server Component)
- **Función**: Grid de proyectos destacados
- **Contenido**:
  - Filtra proyectos con `featured: true`
  - Grid responsive (1 col móvil, 2 tablet, 3 desktop)
  - Título y descripción de sección
- **Conexiones**: 
  - Lee `projects` de `@/data/content`
  - Renderiza múltiples `ProjectCard`

```tsx
// Flujo de renderizado
ProjectGrid (Server)
  → Filtra projects.filter(p => p.featured)
    → Map sobre proyectos
      → Renderiza ProjectCard (Client) por cada uno
```

**`ContactForm.tsx`** (Client Component)
- **Por qué Client**: Estado del formulario, validación, fetch
- **Función**: Formulario de contacto con validación
- **Estado interno**:
  - `formData`: {name, email, message}
  - `errors`: Mensajes de validación
  - `isSubmitting`: Loading state
  - `submitStatus`: 'idle' | 'success' | 'error'
- **Validaciones**:
  - Nombre requerido
  - Email válido (regex)
  - Mensaje mínimo 10 caracteres
- **Flujo de envío**:
  1. Usuario llena formulario
  2. Submit → Validación cliente
  3. Si válido → POST a `/api/contact`
  4. Muestra mensaje de éxito/error
  5. Limpia formulario si éxito
- **Accesibilidad**:
  - Labels explícitos
  - aria-invalid en errores
  - aria-describedby vincula error al input
  - role="alert" en mensajes

```tsx
// Flujo de validación
handleSubmit()
  → validateForm()
    → Si errores: Muestra y return
    → Si OK: setIsSubmitting(true)
      → fetch('/api/contact')
        → Success: setSubmitStatus('success') + limpia form
        → Error: setSubmitStatus('error')
```

---

### 📁 `src/types/` - Definiciones TypeScript

**`index.ts`**
- **Función**: Tipos compartidos en todo el proyecto
- **Contenido**:

```typescript
// Project: Estructura completa de un proyecto
interface Project {
  id: string;              // Identificador único para rutas
  title: string;           // Nombre del proyecto
  description: string;     // Descripción corta (cards)
  longDescription: string; // Descripción detallada (página individual)
  technologies: string[];  // Stack tecnológico
  image: string;           // Ruta de imagen en /public
  githubUrl?: string;      // Opcional: link a repo
  liveUrl?: string;        // Opcional: link a demo
  featured: boolean;       // Aparece en home?
}

// Experience: Experiencia laboral
interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;          // Ej: "2023 - Actualidad"
  description: string;
  technologies: string[];
}

// ContactFormData: Datos del formulario
interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
```

**Conexiones**:
- Importado en: `data/content.ts`, `api/contact/route.ts`, `components/features/`

---

### 📁 `src/data/` - Contenido Estático

**`content.ts`**
- **Función**: Fuente única de verdad para todo el contenido
- **Contenido**:

```typescript
// Array de proyectos
export const projects: Project[] = [
  // 3 proyectos con datos completos
  // featured: true para 2 de ellos
]

// Array de experiencias
export const experiences: Experience[] = [
  // 3 experiencias laborales
]

// Información personal
export const personalInfo = {
  name: 'Tulio',
  title: 'Senior Frontend Developer',
  description: '...',
  email: 'hola@tulio.dev',
  github: 'https://github.com/tulio',
  linkedin: 'https://linkedin.com/in/tulio',
}
```

**Por qué es importante**:
- **Separación de contenido y código**: Para editar proyectos no tocas componentes
- **Tipo seguro**: Arrays tipados con interfaces
- **Reutilizable**: Importado en múltiples lugares
- **Fácil de mantener**: Un solo archivo para actualizar contenido

**Conexiones**:
- Importado en: `page.tsx`, `projects/page.tsx`, `projects/[id]/page.tsx`, `Hero.tsx`, `ProjectGrid.tsx`, `Footer.tsx`

---

### 📁 `src/constants/` - Constantes

**`routes.ts`**
- **Función**: Centralizar rutas de la aplicación
- **Contenido**:

```typescript
export const ROUTES = {
  HOME: '/',
  PROJECTS: '/projects',
  PROJECT_DETAIL: (id: string) => `/projects/${id}`,
} as const;
```

**Beneficios**:
- **Tipo seguro**: `as const` hace los valores inmutables
- **Refactoring fácil**: Cambias ruta en un solo lugar
- **Autocompletado**: TypeScript sugiere rutas disponibles
- **Sin typos**: Errores de tipeo se detectan en build time

**Conexiones**: Importado en `Navbar.tsx`, `ProjectCard.tsx`, `projects/[id]/page.tsx`

---

### 📁 `src/lib/` - Utilidades

**`utils.ts`**
- **Función**: Funciones auxiliares reutilizables
- **Contenido**:

```typescript
// cn() - Combina clases de Tailwind inteligentemente
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
```

**Cómo funciona**:
1. `clsx`: Acepta objetos, arrays, strings de clases
2. `twMerge`: Resuelve conflictos de Tailwind (último gana)

```tsx
// Ejemplo de uso
cn(
  'px-4 py-2',           // Base
  'bg-blue-500',         // Color
  isActive && 'bg-red-500'  // Condicional - GANA sobre bg-blue-500
)
// Resultado: 'px-4 py-2 bg-red-500'
```

**Conexiones**: Importado en todos los componentes con clases condicionales

---

### 📁 `src/hooks/` - Custom Hooks

**`useTheme.ts`** (Client Component) - **NO SE USA**
- **Nota**: Este hook fue para el toggle de tema, pero ahora el tema es permanentemente oscuro. El archivo puede eliminarse.

---

### 📁 `public/` - Archivos Estáticos

**Estructura esperada**:
```
public/
├── cv-tulio.pdf              # CV para descargar
└── projects/                 # Imágenes de proyectos
    ├── dashboard.jpg
    ├── taskmanager.jpg
    └── weather.jpg
```

**Acceso**: Los archivos en `public/` son accesibles en `/ruta-del-archivo`
- Ejemplo: `public/cv-tulio.pdf` → `http://localhost:3000/cv-tulio.pdf`

---

## Flujo de Datos

### 1. Renderizado de Página de Inicio

```
Usuario visita "/" 
  ↓
Next.js ejecuta layout.tsx (Server)
  ↓
Renderiza Navbar (Client)
  ↓
Ejecuta page.tsx (Server)
  ↓
Renderiza Hero (Client - animaciones)
  ↓
Renderiza ProjectGrid (Server)
  ├─ Lee projects de data/content.ts
  ├─ Filtra featured: true
  └─ Por cada proyecto → ProjectCard (Client)
  ↓
Renderiza ContactForm (Client)
  ↓
Renderiza Footer (Server)
  ↓
Envía HTML al navegador
  ↓
Hidratación de Client Components
```

### 2. Navegación a Proyecto Individual

```
Usuario click en ProjectCard
  ↓
Router navega a /projects/[id]
  ↓
Next.js busca página pre-renderizada (SSG)
  ↓
Si existe → Retorna HTML generado en build
  ↓
Si no existe → 404
```

### 3. Envío de Formulario

```
Usuario llena ContactForm
  ↓
Submit → Validación cliente
  ↓
Si válido → fetch POST /api/contact
  ↓
API route valida datos
  ↓
Si OK → 200 + { success: true }
  ↓
ContactForm actualiza submitStatus
  ↓
Muestra mensaje de éxito
  ↓
Limpia formulario
```

---

## Componentes y Conexiones

### Mapa de Dependencias

```
layout.tsx (raíz)
├── Navbar
│   ├── constants/routes
│   └── lib/utils (cn)
│
├── page.tsx
│   ├── Hero
│   │   ├── data/content (personalInfo)
│   │   └── DownloadCV
│   │
│   ├── ProjectGrid
│   │   ├── data/content (projects)
│   │   └── ProjectCard[]
│   │       ├── types (Project)
│   │       └── constants/routes
│   │
│   └── ContactForm
│       ├── types (ContactFormData)
│       └── API: /api/contact
│
└── Footer
    └── data/content (personalInfo)
```

### Server vs Client Components

**Server Components** (ejecutan en servidor):
- ✅ `layout.tsx`
- ✅ `page.tsx`
- ✅ `projects/page.tsx`
- ✅ `projects/[id]/page.tsx`
- ✅ `ProjectGrid.tsx`
- ✅ `Footer.tsx`

**Client Components** (ejecutan en navegador):
- ⚡ `Navbar.tsx` - Estado de menú móvil
- ⚡ `Hero.tsx` - Animaciones Framer Motion
- ⚡ `ProjectCard.tsx` - Animaciones
- ⚡ `ContactForm.tsx` - Estado del formulario
- ⚡ `DownloadCV.tsx` - Event handler

---

## Ventajas de Esta Arquitectura

1. **Performance**: 
   - Server Components envían menos JavaScript
   - Hydration selectiva solo donde se necesita

2. **SEO**: 
   - Todo el contenido renderizado en servidor
   - Metadata dinámica por página

3. **Mantenibilidad**:
   - Separación clara de responsabilidades
   - Un archivo por funcionalidad
   - Tipos compartidos evitan duplicación

4. **Escalabilidad**:
   - Fácil agregar nuevos proyectos (edita `content.ts`)
   - Nuevas páginas siguen el mismo patrón
   - Componentes reutilizables

5. **Developer Experience**:
   - TypeScript catch errores en desarrollo
   - Imports absolutos con `@/`
   - Hot reload instantáneo

---

## Próximos Pasos para Extender

### Agregar nueva página:
1. Crear `src/app/nueva-ruta/page.tsx`
2. Agregar ruta en `src/constants/routes.ts`
3. Opcional: Agregar link en `Navbar.tsx`

### Agregar nuevo proyecto:
1. Editar `src/data/content.ts`
2. Agregar imagen en `public/projects/`
3. Rebuild o hot reload automático

### Agregar nueva sección en home:
1. Crear componente en `src/components/features/`
2. Importar en `src/app/page.tsx`
3. Agregar datos en `src/data/content.ts` si aplica

---

**Última actualización**: Enero 2026  
**Versión**: Next.js 16.1.1, React 19, Tailwind CSS v4
