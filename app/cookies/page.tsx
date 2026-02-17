import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "Política de cookies de Crowdfunding Central",
}

export default function CookiesPage() {
  return (
    <div className="prose prose-invert max-w-3xl mx-auto py-8">
      <h1>Política de Cookies</h1>
      <p className="text-muted-foreground">Última actualización: {new Date().toLocaleDateString("es-AR")}</p>

      <h2>¿Qué son las Cookies?</h2>
      <p>
        Las cookies son pequeños archivos de texto que se almacenan en tu navegador. Nos ayudan a recordar tus preferencias
        y mejorar tu experiencia.
      </p>

      <h2>Tipos de Cookies que Usamos</h2>

      <h3>1. Cookies Esenciales (Funcionales)</h3>
      <p>
        <strong>Propósito:</strong> Mantener la funcionalidad básica de la plataforma.
      </p>
      <ul>
        <li>Recordar tu sesión</li>
        <li>Guardar preferencias de tema (claro/oscuro)</li>
        <li>Mantener tu carrito de compras</li>
      </ul>
      <p><strong>Duración:</strong> Durante tu sesión o hasta 1 año</p>
      <p><strong>Rechazo:</strong> Puedes rechazarlas, pero la plataforma no funcionará correctamente.</p>

      <h3>2. Cookies de Analytics (Google Analytics)</h3>
      <p>
        <strong>Propósito:</strong> Entender cómo usas nuestra plataforma.
      </p>
      <ul>
        <li>Medir el tráfico del sitio</li>
        <li>Identificar páginas populares</li>
        <li>Analizar comportamiento de usuarios</li>
      </ul>
      <p><strong>Duración:</strong> Hasta 2 años</p>
      <p><strong>Rechazo:</strong> Puedes rechazarlas sin afectar funcionalidad.</p>

      <h3>3. Cookies de Publicidad (Google AdSense)</h3>
      <p>
        <strong>Propósito:</strong> Mostrar publicidades relevantes.
      </p>
      <ul>
        <li>Personalizar anuncios según tus intereses</li>
        <li>Medir efectividad de campañas publicitarias</li>
        <li>Evitar mostrar el mismo anuncio repetidamente</li>
      </ul>
      <p><strong>Duración:</strong> Hasta 2 años</p>
      <p><strong>Rechazo:</strong> Verás anuncios genéricos sin personalización.</p>

      <h2>localStorage vs Cookies</h2>
      <p>
        Además de cookies, usamos <strong>localStorage</strong> (un almacenamiento del navegador) para guardar:
      </p>
      <ul>
        <li>Tus proyectos favoritos</li>
        <li>Tu historial de búsqueda</li>
        <li>Preferencias de visualización</li>
      </ul>
      <p>
        <strong>Importante:</strong> Estos datos SOLO existen en tu dispositivo. No se envían a nuestros servidores.
      </p>

      <h2>Tu Consentimiento</h2>
      <p>
        Al usar esta plataforma, aceptas el uso de cookies como se describe aquí. Puedes:
      </p>
      <ul>
        <li><strong>Aceptar todo:</strong> Aceptas todas las cookies</li>
        <li><strong>Rechazar:</strong> Solo se usan cookies esenciales</li>
        <li><strong>Configurar:</strong> Elige qué tipos de cookies permitir</li>
      </ul>

      <h2>Cómo Deshabilitar Cookies en tu Navegador</h2>
      <ul>
        <li><strong>Chrome:</strong> Configuración → Privacidad y seguridad → Cookies</li>
        <li><strong>Firefox:</strong> Preferencias → Privacidad → Cookies</li>
        <li><strong>Safari:</strong> Preferencias → Privacidad → Gestionar datos de sitios web</li>
        <li><strong>Edge:</strong> Configuración → Privacidad → Cookies</li>
      </ul>

      <h2>Cambios a esta Política</h2>
      <p>
        Podemos actualizar esta política. Te notificaremos si hay cambios significativos.
      </p>

      <h2>Contacto</h2>
      <p>
        Preguntas sobre cookies: <strong>cookies@crowdfunding-central.com</strong>
      </p>
    </div>
  )
}
