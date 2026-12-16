# Propuesta — Sitio web de vinos

> Documento para revisar y acordar con el cliente. Nombre de marca **provisorio**: "Barricas" (se puede cambiar en cualquier momento sin rehacer nada).

## 1. Objetivo

Un sitio web elegante y profesional que presente la selección de vinos y **convierta visitas en consultas por WhatsApp**, donde se cierra la venta con trato personal.

No es una tienda online con pago integrado: la web **muestra, seduce y arma el pedido**; la venta se concreta en el chat.

## 2. Cómo compra un cliente

1. Entra al sitio y confirma que es mayor de 18 años.
2. Recorre los vinos (por cepa u ocasión: asado, regalo, cena, celebración).
3. Agrega los que le interesan a **"Mi selección"** indicando cantidad de botellas.
4. Completa nombre, barrio y si prefiere **envío o retiro**.
5. Toca **"Enviar por WhatsApp"** → se abre WhatsApp con un mensaje listo:

```
Hola! Quisiera consultar precio y disponibilidad de:
• 2 × Malbec Reserva
• 1 × Pack Degustación
Nombre: Laura
Barrio: Nueva Córdoba
Entrega: Envío
Pedido #BRC-0042
```

6. El vendedor responde con precios, medios de pago y coordina la entrega.

Además: botón flotante de WhatsApp siempre visible y un botón **"Consultar por este vino"** en cada ficha.

## 3. Secciones del sitio

| Sección | Contenido |
|---|---|
| **Inicio** | Imagen principal, selección destacada, "¿Para qué ocasión?", packs y regalos |
| **Vinos** | Catálogo completo (~20 vinos) con filtros por cepa y ocasión |
| **Ficha de vino** | Foto, cepa, bodega, región, notas de cata, maridaje, etiqueta |
| **Regalos y Packs** | Cajas de degustación, regalos empresariales, combos (o "a pedido") |
| **Nosotros** | Historia y propuesta del emprendimiento |
| **Preguntas frecuentes** | Envíos, zonas, medios de pago, retiro |

## 4. Decisiones de contenido

- **Sin precios en la web.** Los precios se pasan por WhatsApp: evita actualizar la web con cada aumento y abre la conversación de venta.
- **Sin cantidades de stock.** Solo dos etiquetas: **"Edición limitada"** y **"Sin stock"**.
- **Zona de entrega:** Córdoba Capital (envío o retiro). Interior: no por ahora.
- **Pagos** (se informan, no se cobran en la web): transferencia, efectivo, link de Mercado Pago.
- **Legal:** cartel de mayoría de edad al ingresar y leyenda *"Prohibida su venta a menores de 18 años. Beber con moderación."* (Ley 24.788).

## 5. Estética

Estilo **bodega clásica premium**: fondos oscuros, bordó, dorados sutiles, tipografía serif elegante, mucho espacio y fotografía protagonista. Funciona perfecto en celular (la mayoría de las visitas llegarán desde ahí).

Antes de construir se presenta un **prototipo visual** para aprobar el diseño.

## 6. Qué necesitamos del cliente

- [ ] **Nombre definitivo** de la marca (por ahora "Barricas").
- [ ] **Número de WhatsApp** que recibirá los pedidos.
- [ ] **Listado de vinos**: nombre, bodega, cepa, región, año, y si es edición limitada.
- [ ] **Fotos de las botellas** (ver [GUIA-FOTOS.md](GUIA-FOTOS.md)).
- [ ] Texto breve para **"Nosotros"** (o datos para redactarlo).
- [ ] ¿Arma **packs o regalos empresariales**? ¿Cuáles?
- [ ] Barrios/zonas de envío y punto de retiro.
- [ ] Datos para el **dominio** (.com.ar a nombre del cliente, con su CUIT/CUIL).

## 7. Costos y modalidad

- **Hosting:** gratuito (Cloudflare Pages).
- **Dominio .com.ar:** costo anual de NIC Argentina, a nombre del cliente.
- **Desarrollo** — dos opciones a elegir:

| | Opción A — Pago único | Opción B — Inicial + abono |
|---|---|---|
| Desarrollo | Pago único | Inicial reducido |
| Cambios de catálogo | Incluidos ~2 meses, luego por pedido | Ilimitados mientras dure el abono |
| Soporte y dominio | Por cuenta del cliente | Incluidos |

> Montos a definir.

## 8. Etapas

1. **Prototipo visual** (inicio + ficha de vino) → aprobación del diseño.
2. **Desarrollo** del sitio completo con contenido provisorio.
3. **Carga de contenido real** (vinos, fotos, textos).
4. **Publicación** con dominio propio.
