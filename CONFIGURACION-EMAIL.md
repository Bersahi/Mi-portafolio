# Configuración del Formulario de Contacto

El formulario de contacto está configurado para enviar emails a **DevTulio@outlook.es** usando **Resend**.

## Pasos para activar el envío de emails

### 1. Crear cuenta en Resend (Gratis)

1. Ve a [https://resend.com](https://resend.com)
2. Crea una cuenta gratuita
3. Plan gratuito incluye: **3,000 emails/mes**

### 2. Obtener API Key

1. Una vez dentro de Resend, ve a **API Keys**
2. Clic en **"Create API Key"**
3. Dale un nombre (ejemplo: "Portafolio")
4. Selecciona permisos: **"Sending access"**
5. Copia la API key que empieza con `re_`

### 3. Configurar localmente

1. Crea un archivo `.env.local` en la raíz del proyecto
2. Agrega tu API key:
   ```
   RESEND_API_KEY=re_tu_api_key_aqui
   ```
3. Reinicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

### 4. Configurar en Vercel (Producción)

1. Ve a tu proyecto en [vercel.com](https://vercel.com)
2. Ve a **Settings** → **Environment Variables**
3. Agrega una nueva variable:
   - **Name:** `RESEND_API_KEY`
   - **Value:** `re_tu_api_key_aqui`
   - **Environment:** Marcada en "Production", "Preview" y "Development"
4. Clic en **Save**
5. Redespliega el proyecto (Vercel lo hará automáticamente en el próximo push)

### 5. Verificar tu dominio (Opcional pero recomendado)

Por defecto, los emails se envían desde `onboarding@resend.dev`. Para usar tu propio dominio:

1. En Resend, ve a **Domains**
2. Clic en **"Add Domain"**
3. Ingresa tu dominio (ejemplo: `tusitioweb.com`)
4. Agrega los registros DNS que Resend te proporciona
5. Una vez verificado, actualiza [src/app/api/contact/route.ts](src/app/api/contact/route.ts) línea 35:
   ```typescript
   from: 'Contacto <contacto@tudominio.com>',
   ```

## Probar el formulario

1. Ve a tu sitio web local o en producción
2. Scroll hasta la sección **"Contacto"**
3. Llena el formulario con tus datos
4. Envía un mensaje de prueba
5. Revisa tu email **DevTulio@outlook.es**

## Troubleshooting

### No llegan los emails

- ✅ Verifica que la API key esté configurada correctamente
- ✅ Revisa en Resend → **Logs** para ver si el email se envió
- ✅ Revisa la carpeta de spam en Outlook
- ✅ Verifica que el servidor esté corriendo sin errores

### Error 500 en el formulario

- ✅ Verifica que instalaste Resend: `npm install resend`
- ✅ Verifica que existe el archivo `.env.local` con la API key
- ✅ Reinicia el servidor después de modificar `.env.local`

### En producción no funciona

- ✅ Asegúrate de agregar la API key en Vercel Environment Variables
- ✅ Redespliega el proyecto después de agregar la variable
- ✅ Revisa los logs en Vercel → **Deployments** → [Tu deployment] → **Functions**

## Límites del plan gratuito

- **3,000 emails/mes**
- **Velocidad:** 100 emails/día
- **Dominios personalizados:** 1 dominio

Para un portafolio personal, estos límites son más que suficientes.

## Estructura de los emails

Los emails que recibirás tendrán:
- **Asunto:** "Nuevo mensaje de [Nombre] - Portafolio"
- **De:** onboarding@resend.dev (o tu dominio personalizado)
- **Reply-To:** Email del remitente (puedes responder directamente)
- **Contenido:**
  - Nombre del remitente
  - Email del remitente
  - Fecha y hora
  - Mensaje completo

## Recursos adicionales

- [Documentación de Resend](https://resend.com/docs)
- [Resend con Next.js](https://resend.com/docs/send-with-nextjs)
- [Dashboard de Resend](https://resend.com/home)
