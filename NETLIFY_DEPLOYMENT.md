# Guía de Deploy en Netlify (Sin Git/Repositorio)

## Paso 1: Preparar la Carpeta del Proyecto

1. Abre tu terminal en la carpeta del proyecto
2. Instala las dependencias:
   ```bash
   npm install
   # o
   pnpm install
   ```

3. Construye el proyecto:
   ```bash
   npm run build
   # o
   pnpm build
   ```

4. Verifica que se creó la carpeta `.next` correctamente

## Paso 2: Crear un Archivo ZIP

1. Selecciona toda la carpeta del proyecto (menos `node_modules`)
2. Haz clic derecho → Comprimir / Crear ZIP
3. Guarda el archivo como `crowdfunding-central.zip`

**⚠️ Alternativa:** Si usas terminal:
```bash
zip -r crowdfunding-central.zip . -x "node_modules/*" ".next/*" ".git/*"
```

## Paso 3: Crear Cuenta en Netlify

1. Ve a [netlify.com](https://netlify.com)
2. Haz clic en "Sign Up"
3. Registrate con email o GitHub (sin necesidad de repo)
4. Completa la verificación de email

## Paso 4: Deploy con Drag & Drop

### Opción A: Manual Drag & Drop (Más fácil)

1. En el dashboard de Netlify, ve a "Deploys"
2. **Arrastra y suelta el archivo `crowdfunding-central.zip`** en el área indicada
3. O haz clic en "Upload your site folder" y selecciona la carpeta `.next`
4. Netlify procesará automáticamente

**⚠️ IMPORTANTE:** Para rutas dinámicas (como `/projects/[id]`), necesitas crear un archivo `_redirects`:

### Opción B: Desde Carpeta Pre-construida

1. Haz un build local:
   ```bash
   npm run build
   ```

2. Solo sube la carpeta `.next` a Netlify (sin `node_modules`)
3. Configura las build settings manualmente

## Paso 5: Configurar Build Settings

Una vez que comience el deploy:

1. Ve a **Site Settings** → **Build & Deploy**
2. Establece estos valores:
   - **Build Command:** `npm run build` o `pnpm build`
   - **Publish Directory:** `.next`
   - **Node Version:** 18 o 20

## Paso 6: Archivo `_redirects` para Rutas Dinámicas

Crea un archivo llamado `public/_redirects` en tu proyecto:

```
/*  /index.html  200
```

O más específico:

```
/projects/*  /index.html  200
/favorites   /index.html  200
/analytics   /index.html  200
/my-projects /index.html  200
/privacidad  /index.html  200
/cookies     /index.html  200
```

Este archivo le dice a Netlify que redirija todas las rutas no coincidentes a `index.html` para que Next.js maneje el enrutamiento.

## Paso 7: Cambiar Dominio Custom

1. En el dashboard, ve a **Site Settings** → **Domain Management**
2. Haz clic en **Add Domain**
3. Ingresa tu dominio (ej: `miapp.com`)
4. Sigue las instrucciones para actualizar los DNS de tu registrador

### Cambiar DNS:
- Ve al registrador de dominios (GoDaddy, Namecheap, etc.)
- Reemplaza los registros NS con los que Netlify proporciona
- O agrega registros A/CNAME apuntando a Netlify
- Los cambios pueden tardar 24 horas en propagarse

## Paso 8: Habilitar HTTPS

Netlify lo hace automáticamente con Let's Encrypt. No necesitas hacer nada.

## Paso 9: Variables de Entorno (si necesitas)

Si tu app usa variables de entorno:

1. Ve a **Site Settings** → **Build & Deploy** → **Environment**
2. Haz clic en **Edit variables**
3. Agrega tus variables:
   - `NEXT_PUBLIC_UNSPLASH_API_KEY` (si es público)
   - `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID`

## Paso 10: Verificación Final

Después del deploy:

- ✅ Abre tu sitio en `https://nombre.netlify.app`
- ✅ Prueba rutas como `/projects/1`, `/favorites`, `/cookies`
- ✅ Verifica que no haya errores 404
- ✅ Prueba en móvil
- ✅ Valida con Google PageSpeed Insights

## Solución de Problemas

### Error 404 en rutas dinámicas
- Asegúrate de que `_redirects` esté en la carpeta `public/`
- Redeploy después de cambios: botón "Deploys" → "Trigger Deploy"

### El sitio se ve mal
- Limpiar caché del navegador (Ctrl+Shift+Delete)
- Hard refresh: Ctrl+F5 o Cmd+Shift+R
- Esperar 1-2 minutos a que se propague

### Build falla
- Verifica que `npm run build` funcione localmente
- Revisa los logs en Netlify: **Deploys** → últimos deploy → **Build log**

### Dominio lento
- Los cambios de DNS tardan hasta 48 horas
- Usa herramientas como `nslookup` o `dig` para verificar propagación

## Comandos Útiles

```bash
# Build local
npm run build

# Previsualizar build localmente
npm run start

# Deploy desde terminal (si instalas Netlify CLI)
npm install -g netlify-cli
netlify deploy --prod --dir=.next
```

## Resumen Rápido

| Paso | Acción |
|------|--------|
| 1 | `npm install && npm run build` |
| 2 | Crear ZIP o subir carpeta `.next` |
| 3 | Registrarse en Netlify |
| 4 | Drag & drop del ZIP |
| 5 | Configurar Build Command: `npm run build` |
| 6 | Publish Directory: `.next` |
| 7 | Agregar archivo `public/_redirects` |
| 8 | Cambiar dominio custom en Domain Management |
| 9 | Esperar propagación de DNS (24-48h) |
| 10 | Verificar en `https://tudominio.com` |

¡Listo! Tu app está en producción sin necesidad de Git o repositorio. 🚀
