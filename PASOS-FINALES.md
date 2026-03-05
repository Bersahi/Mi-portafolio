# 📋 Pasos finales para completar tu portafolio

## 1. Agregar imágenes de proyectos

Coloca imágenes de tus proyectos en `/public/projects/` con estos nombres:
- `dashboard.jpg` - Para el proyecto "E-Commerce Dashboard"
- `taskmanager.jpg` - Para el proyecto "Task Manager Pro"
- `weather.jpg` - Para el proyecto "Weather Forecast PWA"

**Dimensiones recomendadas**: 1200x800px (ratio 3:2)

## 2. Agregar tu CV

Coloca tu curriculum en formato PDF en `/public/cv-tulio.pdf`

## 3. Personalizar contenido

Edita `/src/data/content.ts` para actualizar:
- Tu nombre y título profesional
- Tu descripción personal
- Los proyectos (modifica los existentes o agrega nuevos)
- Tu experiencia laboral
- Tus enlaces de GitHub, LinkedIn y email

## 4. Ejecutar el proyecto

```bash
# Modo desarrollo
npm run dev

# Abrir en el navegador
http://localhost:3000
```

## 5. Verificar accesibilidad

- Navega con la tecla Tab para verificar el orden del foco
- Prueba el tema claro/oscuro
- Verifica que el formulario de contacto valida correctamente
- Prueba el menú móvil en pantallas pequeñas

## 6. Deploy

Cuando estés listo para publicar:

```bash
# Build de producción
npm run build

# Subir a Vercel (recomendado)
vercel
```

O conecta tu repositorio en [vercel.com](https://vercel.com) para deploy automático.

## ✅ Checklist de calidad

- [ ] Todas las imágenes de proyectos agregadas
- [ ] CV agregado en public/cv-tulio.pdf
- [ ] Datos personalizados en data/content.ts
- [ ] Enlaces sociales actualizados
- [ ] Build sin errores (`npm run build`)
- [ ] Navegación por teclado funciona correctamente
- [ ] Formulario de contacto valida correctamente
- [ ] Tema claro/oscuro funciona
- [ ] Responsive en móvil, tablet y desktop

---

¡Tu portafolio está listo! 🚀
