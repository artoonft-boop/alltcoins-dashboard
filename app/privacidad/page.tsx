import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: "Política de privacidad de Crowdfunding Central",
}

export default function PrivacyPage() {
  return (
    <div className="prose prose-invert max-w-3xl mx-auto py-8">
      <h1>Política de Privacidad</h1>
      <p className="text-muted-foreground">Última actualización: {new Date().toLocaleDateString("es-AR")}</p>

      <h2>1. Información que Recolectamos</h2>
      <p>
        En Crowdfunding Central recolectamos información de dos formas principales:
      </p>
      <ul>
        <li><strong>localStorage:</strong> Guardamos tus preferencias, proyectos favoritos y datos de sesión localmente en tu navegador.</li>
        <li><strong>IP y Cookies:</strong> Para mejorar la experiencia del usuario y entender cómo usas nuestra plataforma.</li>
        <li><strong>Google Analytics:</strong> Analizamos datos agregados sobre uso de la plataforma.</li>
      </ul>

      <h2>2. Cómo Usamos tu Información</h2>
      <ul>
        <li>Mantener tu sesión activa y recordar tus preferencias</li>
        <li>Mejorar la funcionalidad de la plataforma</li>
        <li>Analizar tendencias y patrones de uso</li>
        <li>Mostrar publicidades relevantes a través de Google AdSense</li>
        <li>Prevenir fraude y actividades maliciosas</li>
      </ul>

      <h2>3. No Vendemos tus Datos</h2>
      <p>
        <strong>No vendemos, no compartimos con terceros ni comercializamos tu información personal.</strong> 
        Únicamente usamos terceros de confianza como Google para analytics y publicidad.
      </p>

      <h2>4. Google Analytics y AdSense</h2>
      <p>
        Utilizamos Google Analytics para entender cómo interactúas con nuestra plataforma. Esta información es anónima y agregada.
        Google AdSense nos permite mostrar publicidades contextuales. Ambos servicios usan cookies.
      </p>

      <h2>5. Tu Privacidad GDPR</h2>
      <p>
        De conformidad con el GDPR y leyes de privacidad similares, tienes derecho a:
      </p>
      <ul>
        <li>Acceder a tu información personal</li>
        <li>Solicitar la corrección de datos inexactos</li>
        <li>Solicitar la eliminación de tus datos</li>
        <li>Oponerme al procesamiento de datos</li>
        <li>Portabilidad de datos</li>
      </ul>

      <h2>6. Seguridad</h2>
      <p>
        Tus datos en localStorage solo existen en tu dispositivo. No almacenamos datos sensibles en servidores sin cifrado.
      </p>

      <h2>7. Cambios a esta Política</h2>
      <p>
        Podemos actualizar esta política ocasionalmente. Te notificaremos de cambios significativos.
      </p>

      <h2>8. Contacto</h2>
      <p>
        Si tienes preguntas sobre privacidad, contactanos en: <strong>privacy@crowdfunding-central.com</strong>
      </p>
    </div>
  )
}
