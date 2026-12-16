# Prompt para probar diseños en otras IAs

Copiá todo el bloque de abajo y pegalo en v0, Lovable, Bolt, Claude, ChatGPT, Gemini, Stitch, etc. Funciona tal cual; si la herramienta permite adjuntar imágenes, sumá capturas de sitios que te gusten como referencia.

---

```text
Actuá como director de arte y desarrollador front-end senior. Diseñá y construí la página de inicio (y si podés, la ficha de un vino y el carrito) de un sitio web para un emprendimiento de venta de vinos. Quiero un resultado que parezca hecho por un estudio de diseño para esta marca en particular, NO una plantilla.

## El negocio
- Venta de vinos argentinos seleccionados, en Córdoba Capital (Argentina). Entrega a domicilio en Córdoba Capital o retiro. No hay local a la calle.
- Nombre provisorio: "Barricas" (puede cambiar; que el nombre esté en un solo lugar del código).
- Catálogo corto: unos 20 vinos de distintas bodegas, regiones y cepas (Malbec, Cabernet Franc, blends, Torrontés, Pinot Noir, espumantes).
- Público: adultos de Córdoba que compran vino para un asado, una cena, para regalar o para brindar; también regalos empresariales de fin de año.
- Idioma: español rioplatense (voseo: "elegí", "escribinos", "armá tu selección").

## Cómo se vende (lo más importante)
- NO hay precios en la web ni pagos online. Tampoco cantidades de stock.
- Cada vino tiene a lo sumo una etiqueta: "Edición limitada" o "Sin stock".
- El usuario agrega vinos a "Mi selección" (un carrito sin precios) eligiendo cantidad de botellas.
- En "Mi selección" completa: nombre, barrio, y "Envío a domicilio" o "Retiro".
- El botón "Enviar por WhatsApp" abre https://wa.me/<NUMERO>?text=<mensaje> con este mensaje ya escrito:

  Hola! Quisiera consultar precio y disponibilidad de:
  • 2 × Malbec Reserva
  • 1 × Espumante Extra Brut

  Nombre: Laura
  Barrio: Nueva Córdoba
  Entrega: Envío a domicilio
  Pedido #BRC-0042

- Además: botón flotante discreto de WhatsApp en todas las páginas (no el verde chillón de WhatsApp, sino integrado a la marca) y un botón "Consultar por este vino" en cada ficha.
- La venta tiene que sentirse sutil: la web seduce y ordena el pedido; la venta se cierra en el chat.

## Secciones
1. Inicio: hero, selección destacada, selector "¿Para qué ocasión?" (asado, cena especial, para regalar, para brindar) que filtra los vinos, regalos y packs, cómo pedir (3 pasos), preguntas frecuentes, footer.
2. Vinos: catálogo con filtros por cepa y ocasión.
3. Ficha de vino: foto grande de la botella, cepa, bodega, región, añada, crianza, notas de cata, maridaje, cantidad, "Agregar a mi selección", "Consultar por este vino".
4. Regalos y packs: caja degustación (3 vinos), caja para el asado (6 tintos), regalos empresariales a pedido.
5. Preguntas frecuentes: envíos en Córdoba Capital, retiro, medios de pago (transferencia, efectivo, link de Mercado Pago).

## Requisitos legales (Argentina)
- Cartel al entrar: "¿Sos mayor de 18 años?" con "Sí, entrar" / "No" (recordarlo en localStorage).
- En el footer: "Prohibida su venta a menores de 18 años. Beber con moderación." (Ley 24.788).

## Dirección visual
- Sensación: bodega clásica premium, pero contemporánea y con personalidad propia. Elegante, cálida, con oficio. Referencias de espíritu: Catena Zapata, Zuccardi, Bodega Garzón, Penfolds (no copiarlas).
- La fotografía es protagonista: botellas, copas, viñedos, barricas de roble, mesas compartidas. Usá fotos reales de stock con licencia libre (Unsplash/Pexels) como provisorias; el cliente todavía no tiene fotos ni logo.
- Logo: wordmark tipográfico hecho por nosotros.
- Tipografía con carácter (nada de Inter + Playfair por defecto). Jerarquía clara, mucho aire, textos cortos.
- Paleta inspirada en el vino y la tonelería (orujo, bordó, roble, lacre, papel de etiqueta). Evitá: violeta, gradientes decorativos, tarjetas idénticas con sombra gris, etiquetas en MAYÚSCULAS sobre cada título, emojis, el combo "fondo crema + serif + acento terracota".
- Movimiento mínimo y con intención: una entrada del hero al cargar y micro-interacciones al pasar el mouse y al tocar. Nada de fade-in en cada sección ni parallax.
- Mobile first: la mayoría de las visitas llegan desde el celular. Áreas táctiles de 44px o más, contraste AA, foco visible con teclado.

## Contenido
- Usá contenido de ejemplo verosímil, sin inventar reseñas, cifras ni premios. Lo que falte, marcalo como [A CONFIRMAR] (por ejemplo el punto de retiro o el nombre de la bodega).
- Número de WhatsApp provisorio: 5493510000000.

## Técnico
- Stack preferido: Astro + Tailwind CSS (si la herramienta no lo soporta: HTML/CSS/JS o React + Tailwind).
- El carrito vive en el navegador (localStorage); sin backend.
- El sitio se publicará como estático (Cloudflare Pages).

Entregá: la página de inicio funcionando con el carrito y el envío por WhatsApp, y una breve explicación de las decisiones de diseño (paleta, tipografías, idea central).
```
