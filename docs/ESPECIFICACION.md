# Especificación técnica

Documento interno de desarrollo. Para el cliente ver [PROPUESTA.md](PROPUESTA.md).

## Stack

- **Astro** (sitio estático) + **Tailwind CSS**.
- Carrito: isla mínima (vanilla TS o Preact) + **nanostores** + `localStorage`.
- Hosting: **Cloudflare Pages** (repo en GitHub, deploy por push, previews por rama).
- Métricas: **Cloudflare Web Analytics** + evento al tocar "Enviar por WhatsApp".
- Sin backend.

## Configuración centralizada

Todo dato de marca vive en un único archivo (`src/config/site.ts`) para poder cambiarlo sin tocar componentes:

- `brandName` (provisorio: "Barricas"), `tagline`
- `whatsappNumber` (placeholder hasta tenerlo, formato `549351XXXXXXX`)
- `orderPrefix` (`BRC`)
- `deliveryZone` ("Córdoba Capital"), `paymentMethods`, textos legales

El logo es un **wordmark tipográfico** generado a partir de `brandName`.

## Catálogo

- ~20 vinos en `src/data/wines.json`, mantenido por el desarrollador.
- Campos: `slug`, `name`, `winery`, `grape`, `region`, `vintage`, `occasions[]`, `tastingNotes`, `pairing`, `image`, `badge` (`"limited" | "soldout" | null`), `featured`.
- **Sin precios. Sin cantidades de stock.**
- `soldout` → se muestra la ficha pero no se puede agregar a "Mi selección" (sí consultar).
- Packs en `src/data/packs.json` con la misma lógica.

## "Mi selección" (carrito)

- Ítems: `{ slug, qty }`, persistidos en `localStorage`.
- Formulario: nombre, barrio, entrega (`envío` | `retiro`). Campos obligatorios.
- Código de pedido: `#BRC-XXXX` (aleatorio/incremental local) incluido en el mensaje.
- Envío: `https://wa.me/<number>?text=<mensaje urlencoded>`.
- Plantilla del mensaje: ver PROPUESTA.md §2.

## CTAs

- Botón flotante WhatsApp (estilo acorde a la marca, no verde chillón).
- "Consultar por este vino" en cada ficha → mensaje con el nombre del vino.
- "Agregar a mi selección" en tarjetas y fichas.

## Páginas

`/` · `/vinos` · `/vinos/[slug]` · `/regalos` · `/nosotros` · `/preguntas-frecuentes`

Inicio incluye selector **"¿Para qué ocasión?"** (asado, regalo, cena, celebración) que filtra el catálogo.

## Legal

- Age gate +18 al ingresar (recordado en `localStorage`).
- Footer: "Prohibida su venta a menores de 18 años. Beber con moderación." (Ley 24.788).

## Diseño

- Dirección: **bodega clásica premium** — oscuro, bordó, dorado sutil, serif display (p. ej. Cormorant Garamond / Fraunces) + sans (Inter), textura de papel/grano, animaciones suaves al scroll.
- Mobile first.
- Imágenes de ambiente: Unsplash/Pexels. Botellas: fotos del cliente procesadas con Photoroom/remove.bg; placeholders mientras tanto.

## Fuera de alcance (por ahora)

Pagos online, envíos al interior, precios, stock numérico, redes sociales, multi-idioma, dominio (desarrollo local hasta definir nombre).

## Etapas

1. Prototipo visual (inicio + ficha) → aprobación.
2. Plan de implementación y proyecto Astro.
3. Contenido real.
4. Dominio + deploy en Cloudflare Pages.
