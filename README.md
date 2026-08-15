# Aceites, Filtros y Más — Landing (V2)

Landing local, 100% editable, sin dependencias ni instalación (no requiere Node.js ni npm). HTML + CSS + JS plano.

## Cómo abrir la landing

**Opción A — Directo (la más simple):**
Haz doble clic en [`index.html`](index.html). Se abre en tu navegador y funciona completa (imágenes, formulario, enlaces de WhatsApp).

**Opción B — Con servidor local (recomendada si vas a seguir editando):**
1. Clic derecho sobre [`servir-local.ps1`](servir-local.ps1) → "Ejecutar con PowerShell", **o** desde una terminal:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\servir-local.ps1
   ```
2. Abre `http://localhost:8080/` en tu navegador.
3. Para detenerlo, cierra la ventana de PowerShell o presiona `Ctrl+C`.

> Nota: en esta máquina no está instalado Node.js, por eso el proyecto no usa Vite/React/npm — es HTML/CSS/JS directo, así que no hace falta "compilar" nada. Si más adelante instalas Node.js, este mismo proyecto puede migrarse a un bundler sin cambiar el contenido.

## Estructura

```
index.html          → toda la landing (secciones, formulario, reseñas)
style.css           → estilos (tema oscuro/rojo, responsive)
main.js             → lógica del cotizador y enlaces de WhatsApp
servir-local.ps1     → servidor local opcional (sin dependencias)
public/assets/       → fotografías reales, logo y fuentes de referencia
  brand/            → logo real
  hero/             → foto de productos reales (hero)
  products/         → fotos reales por categoría
  location/         → fotos reales del local
  reviews/          → capturas fuente de reseñas (NO se muestran en la web, solo referencia)
  references/        → fuentes de marca/horario/dirección/precios (NO se publican, solo referencia)
  manifest.json, README.md → documentación original del paquete de assets
```

## Editar contenido

- **Textos y estructura:** editar directamente `index.html`.
- **Colores y estilos:** variables al inicio de `style.css` (`:root { --red, --bg, ... }`).
- **Número de WhatsApp o mensajes predeterminados:** `main.js`, constante `WHATSAPP_NUMBER`, y atributos `data-wa-message` en `index.html`.
- **Reseñas:** cada tarjeta está en la sección `<!-- RESEÑAS -->` de `index.html`, ya con extractos fieles y estrellas reales.

## Notas de la última ronda de correcciones

- **Logo:** recortado de nuevo a mano desde la fuente original (no generado con IA). El sobrante gris de los 4 bordes redondeados se dejó **transparente** (no relleno con color), para que se vea limpio tanto en el header como en el footer, sobre cualquier fondo oscuro. Archivo: `public/assets/brand/logo-aceites-filtros-y-mas.png`.
- **Aditivo (Liqui Moly):** se volvió a recortar desde la fuente original, esta vez aislando solo el envase (sin flechas ni textos de la infografía), centrado sobre fondo blanco uniforme. Cambió de `.webp` a `.png`: `public/assets/products/aditivo-liqui-moly-oil-system-cleaner.png`.
- **Foto del local:** se generó una versión más nítida a partir de la fuente original (recorte 4:3 que recupera el toldo completo + mejora moderada de nitidez). Nuevo archivo: `public/assets/location/local-fachada-hq.jpg`. La resolución de origen es la mejor disponible (no existe una versión de mayor calidad en el material entregado); se muestra en tamaño moderado para que no se vea pixelada.
- **Formato WebP:** esta máquina no tiene instalado ningún codificador de WebP (ni Node/npm, ni cwebp, ni un WIC encoder disponible). Las tres imágenes reprocesadas arriba se guardaron en **PNG** (logo y aditivo, por ser gráficos con texto nítido) o **JPEG calidad 90** (foto del local, por ser fotografía). El resto de assets siguen en `.webp` sin tocar. Si más adelante se instala una herramienta de conversión, estas 3 pueden pasarse a `.webp` sin perder nada.
- **Cambio de aceite:** la sección ahora se presenta como "Próximamente" en todo el sitio (hero, sección propia, footer) — no hay ninguna afirmación de que el servicio esté activo hoy.
