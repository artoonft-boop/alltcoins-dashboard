# Guía de Deployment en Netlify (Manual sin Git)

## Opción 1: Drag & Drop (Más Simple)

### Paso 1: Preparar la carpeta
1. En tu computadora, asegurate de tener la carpeta del proyecto con todo el contenido
2. Si el build falla, incluye la carpeta `node_modules` en el zip (más grande pero más seguro)

### Paso 2: Compilar el proyecto
```bash
npm run build
```

Esto crea una carpeta `.next` que será publicada en Netlify.

### Paso 3: Subir a Netlify
1. Ve a [https://app.netlify.com](https://app.netlify.com) e inicia sesión (o crea cuenta)
2. En el panel principal, busca la sección "Deploys"
3. Haz **drag & drop** de la carpeta `.next` (o toda la carpeta del proyecto)
4. Netlify comenzará a procesar y desplegar automáticamente

### Paso 4: Esperar confirmación
- Verás un estado "Building" → "Published"
- Netlify te asignará una URL temporal: `https://xxxxx.netlify.app`

---

## Opción 2: ZIP Manual (Si Drag & Drop no funciona)

### Paso 1: Crear un ZIP
1. Comprime toda la carpeta del proyecto en ZIP
2. **En Windows:** Click derecho → Enviar a → Carpeta comprimida
3. **En Mac:** Click derecho → Comprimir
4. **En Linux:** `zip -r proyecto.zip ./`

### Paso 2: Subir ZIP a Netlify
1. En [https://app.netlify.com](https://app.netlify.com)
2. Haz drag & drop del archivo ZIP en la zona de carga
3. Netlify lo descomprimará y buscará `package.json`

### Paso 3: Configurar Build (si Netlify lo pide)
- Build command: `npm run build`
- Publish directory: `.next`

---

## Cambiar a Dominio Custom

### Paso 1: En Netlify
1. Ve a **Site settings** → **Domain management**
2. Busca "Custom domains"
3. Haz click en **Add custom domain**
4. Ingresa tu dominio (ej: `miapp.com`)

### Paso 2: Configurar DNS en tu proveedor de dominios
Tu proveedor te dirá qué servidores usar. Generalmente:
- **Para GoDaddy:** Punto los servidores DNS de Netlify
- **Para Namecheap:** Igual, desde el panel de DNS

Netlify te dará los servidores DNS exactos en la configuración.

### Paso 3: Esperar propagación (15 min - 48 horas)
Una vez configurado, tu dominio apuntará a Netlify.

---

## Solucionar Error 404 en Rutas Dinámicas

Si al navegar a `/projects/1` o `/dashboard` ves 404:

### Solución: El archivo `netlify.toml` ya está incluido
Contiene:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Esto redirige todas las rutas a `index.html` para que Next.js las maneje.

Si aún hay problemas:
1. Verifica que `netlify.toml` esté en la raíz del proyecto
2. Redeployed en Netlify (Settings → Trigger Deploy → Deploy site)

---

## Próximos Pasos Recomendados

### 1. Variables de Entorno (si las necesitas)
En Netlify:
1. **Site settings** → **Build & deploy** → **Environment**
2. Agrega variables como:
   - `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID`: Para Google Analytics
   - `NEXT_PUBLIC_ADSENSE_CLIENT_ID`: Para AdSense

En Next.js, úsalas así:
```javascript
const gaId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID
```

### 2. Google AdSense
1. Reemplaza `ca-pub-xxxxxxxxxxxxxxxx` en `layout.tsx` con tu ID real de AdSense
2. Revisa la aprobación en Google AdSense

### 3. Google Analytics
1. Reemplaza `GA_ID` en `components/cookie-banner.tsx` con tu ID de Google Analytics
2. Solo se cargará si el usuario acepta cookies

### 4. Custom Domain + SSL
Netlify genera SSL automáticamente cuando configuras un dominio custom.

---

## Monitoreo y Logs

### Ver Logs de Build
1. En tu sitio → **Deploys**
2. Haz click en el deploy reciente
3. Busca la pestaña **Deploy log**
4. Verás todo el proceso: instalación, build, etc.

### Ver Logs en Vivo
1. **Site settings** → **Functions** (si usas funciones)
2. O en **Deploys** → últimas ejecuciones

---

## Troubleshooting

### "Build failed"
- Verifica que `npm run build` funcione localmente
- Asegúrate de que `package.json` tiene todos los scripts necesarios

### "404 en rutas dinámicas"
- Comprueba que `netlify.toml` existe en la raíz
- Redeployed el sitio

### "Cookies no se guardan"
- localStorage es local del navegador, funciona en cualquier dominio
- Si ves errores en console, revisa CORS

### "Imágenes no cargan"
- Las URLs de Unsplash son públicas, deberían funcionar
- Si un CDN las bloquea, descarga y sube a Netlify

---

## Limpiar Datos Locales (Usuario Final)

Si alguien necesita reiniciar:
1. Abre DevTools (F12)
2. Application → localStorage
3. Busca `crowdfunding_*` y elimina las entradas
4. Recarga la página

---

## Información Rápida

| Item | Valor |
|------|-------|
| **Build Command** | `npm run build` |
| **Publish Dir** | `.next` |
| **Node Version** | 18+ recomendado |
| **Instalación Package Manager** | npm (default) o pnpm |
| **Archivo de config** | `netlify.toml` en raíz |

¡Listo! Tu app estará en vivo en Netlify. 🚀
