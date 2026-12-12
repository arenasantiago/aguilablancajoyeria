# Arquitectura Comercial y Funcional E-Commerce — Águila Blanca Joyería

**Proyecto:** Águila Blanca Joyería  
**Dominio objetivo:** `https://aguilablancajoyeria.store/`  
**Mercado inicial:** Colombia (`es-CO`)  
**Moneda:** Peso Colombiano (`COP`)  
**Línea de producto:** Joyería en plata ley 925 y plata ley 950  
**Responsable:** Agente 5 — E-Commerce Product Manager  
**Fase:** Fase 1 — Definición de Producto y Arquitectura Funcional  

---

## 0. Principios de Diseño Comercial y Alcance

Esta arquitectura define el funcionamiento comercial, operativo y de experiencia de compra de la tienda online de **Águila Blanca Joyería**, alineada con los activos visuales existentes del proyecto (`img/` y `coloreshexa.txt`) y con la realidad del comercio electrónico en Colombia.

### Principios rectores
1. **Claridad técnica sobre el metal:** En Colombia, el principal diferenciador y punto de confianza en joyería de plata es la autenticidad y pureza. Toda la experiencia debe distinguir con precisión entre **Plata Ley 925** y **Plata Ley 950**, especificando peso, dimensiones y cuidado.
2. **Estética sobria sin manipulación comercial:** Sin contadores regresivos falsos, sin mensajes de escasez inventados y sin descuentos inflados. El stock bajo se muestra únicamente cuando refleja inventario real verificado.
3. **Mobile-first + Asistencia WhatsApp:** El diseño prioriza compra fluida desde celular, con soporte consultivo vía WhatsApp Business para resolver dudas de tallas, regalos, combinaciones y seguimiento de envíos.
4. **Cero datos inventados:** Este documento **no inventa SKUs reales ni precios definitivos**. Define el modelo de datos, convenciones, reglas de negocio y supuestos pendientes de validación para que Águila Blanca cargue su inventario real sin fricción.

---

## 1. Arquitectura de Catálogo

### 1.1 Taxonomía de Categorías Principales y Subcategorías

Tomando como base las seis categorías reflejadas en los activos visuales de la marca (`img/06-categoria-anillos.jpeg` a `img/11-categoria-collares.jpeg`), más los elementos de empaque, regalo y cuidado (`img/14-editorial-regalo.jpeg`, `img/16-empaque-marca.jpeg`, `img/17-cuidado-joyas.jpeg`, `img/18-almacenamiento-joyas.jpeg`), se define la siguiente estructura:

| Categoría Principal | Slug URL | Subcategorías Sugeridas | Variantes Típicas | Notas Operativas |
| :--- | :--- | :--- | :--- | :--- |
| **Anillos** | `/anillos` | Lisos / Bandas, Texturizados / Trenzados, Solitarios (con piedra), Apilables (*Stacking*), Sello / Protagonistas, Ajustables | Talla de anillo (US/CO), Ley (925/950), Acabado | Requiere guía de tallas interactiva obligatoria en PDP. |
| **Cadenas** | `/cadenas` | Finas / Eslabón clásico, Torsade / Cordón, Planas / Serpiente, Eslabón medio / grueso, Para combinar (*Layering*) | Largo en cm (40, 45, 50, 55, 60), Grosor/Calibre (mm), Ley | Mostrar visual de caída de largo sobre cuello/pecho. |
| **Pulseras** | `/pulseras` | Cadena fina, Rígidas / Esclavas (*Bangles*), Trenzadas / Texturizadas, Con dije integrado, Ajustables | Largo en cm (16, 17, 18, 19 o Ajustable), Ley | Indicar si incluye cadena extensora (ej. +2 cm o +3 cm). |
| **Aretes** | `/aretes` | Topos (*Studs*), Argollas pequeñas (*Huggies*), Argollas medianas/grandes, Colgantes / Orgánicos, Largos / Tipo hilo (*Threaders*), Ear cuffs | Tamaño/Diámetro (mm), Ley, Tipo de cierre | Por higiene, definir restricción de cambios en política (ver Sección 7). |
| **Dijes** | `/dijes` | Simbólicos (águila, brújula, llave, corazón), Naturaleza (concha, hojas), Medallones / Filigrana, Minimalistas / Con piedra, Iniciales (si aplica) | Tamaño (mm), Ley | **Obligatorio** informar si se vende *solo el dije* (sin cadena) y el diámetro del pasa-cadena (mm). |
| **Collares** | `/collares` | Punto de luz / Solitario, Gargantillas (*Chokers*), Con dije integrado, Dobles / Multicapa, Protagonistas | Largo en cm (40, 45, 50 + extensión), Ley | A diferencia de *Cadenas*, el *Collar* incluye dije o diseño central integrado listo para usar. |
| **Cuidado y Empaque** *(Auxiliar / Complementos)* | `/cuidado-y-empaque` | Paños limpiadores de plata, Kits de cuidado, Estuches de almacenamiento, Empaque de regalo adicional | Tamaño / Presentación | *[SUPUESTO A VALIDAR]*: confirmar si se venden como SKUs independientes o solo como complementos/incluidos en el pedido. |

### 1.2 Colecciones Curadas (Agrupaciones Transversales)

Las colecciones permiten merchandising editorial sin alterar la taxonomía principal (un producto pertenece a 1 categoría principal y puede pertenecer a múltiples colecciones):

1. **Alta Pureza 950:** Piezas seleccionadas en plata ley 950 (mayor pureza, lustre característico y posicionamiento superior).
2. **Esenciales 925:** Piezas atemporales de uso diario en plata ley 925.
3. **Para Regalar:** Selección curada por ocasión y rango de presupuesto, lista con presentación de regalo.
4. **Nuevos Lanzamientos:** Novedades recientes del catálogo (regla automática o manual por 30 días).
5. **Más Elegidos:** Piezas destacadas por demanda o curaduría de marca.
6. **Sets y Combinaciones:** Dúos o tríos sugeridos (ej. Cadena + Dije, Anillo + Pulsera).

### 1.3 Sistema de Etiquetas (Badges) y Reglas Visuales

Para mantener la sobriedad visual de la marca (paleta Negro Grafito `#17191C`, Blanco Perla `#F7F6F2`, Plata Hielo `#E8EEF1`, Champagne `#B7A18A`), se estandarizan las siguientes etiquetas:

| Etiqueta | Tipo | Propósito | Prioridad Visual |
| :--- | :--- | :--- | :--- |
| **`Ley 950`** | Técnica / Pureza | Diferencia piezas de mayor pureza de plata. | Alta (siempre visible en ficha; prioridad 1 en tarjeta) |
| **`Ley 925`** | Técnica / Pureza | Confirma plata auténtica ley 925. | Alta (visible en ficha; opcional/sutil en tarjeta) |
| **`Para regalar`** | Ocasión | Marca piezas ideales para obsequio (o con presentación lista). | Media |
| **`Nuevo`** | Novedad | Identifica lanzamientos recientes. | Media |
| **`Destacado`** | Curaduría | Señala piezas insignia de la marca. | Media |
| **`Agotado`** | Estado de stock | Reemplaza badges promocionales cuando el stock total es 0. | Máxima (bloquea CTA de compra) |

**Regla de interfaz:** En tarjetas de catálogo (PLP), mostrar **máximo 2 etiquetas simultáneas** (1 de estado/curaduría arriba a la izquierda + 1 de pureza `925`/`950` sutil), evitando sobrecarga visual.

### 1.4 Navegación, Búsqueda y Filtros

#### Menú principal recomendado (Desktop y Mobile)
- **Tienda** *(despliega las 6 categorías principales + "Ver todo")*
- **Anillos** | **Cadenas** | **Collares** | **Pulseras** | **Aretes** | **Dijes** *(en desktop pueden ir directos o agrupados bajo "Joyería" + accesos directos a las 4 categorías top + "Para Regalar" + "Plata 950")*
- **Para Regalar**
- **Guía de Cuidado y Tallas**
- **Nuestra Historia** *(universo Águila Blanca)*

#### Estructura de URLs limpias (SEO)
- Categoría: `/catalogo/{categoria}` (ej. `/catalogo/anillos`)
- Subcategoría: `/catalogo/{categoria}/{subcategoria}` (ej. `/catalogo/anillos/solitarios`)
- Colección: `/colecciones/{coleccion}` (ej. `/colecciones/alta-pureza-950`)
- Producto: `/producto/{slug-producto}` (ej. `/producto/anillo-banda-satinada-950`)

#### Filtros facetados en páginas de listado (PLP)
1. **Categoría / Subcategoría** (cuando se navega en "Todo" o en colecciones).
2. **Ley de Plata:** `Plata Ley 925`, `Plata Ley 950`.
3. **Rango de Precio (COP):** Selector de rango mínimo/máximo + atajos configurables por el negocio.
4. **Talla / Medida (contextual a la categoría):**
   - En *Anillos*: Talla (`5`, `6`, `7`, `8`, `9`, `10`, `Ajustable`).
   - En *Cadenas / Collares*: Largo (`40 cm`, `45 cm`, `50 cm`, `55 cm`, `60 cm`).
   - En *Pulseras*: Largo (`16 cm`, `17 cm`, `18 cm`, `19 cm`, `Ajustable`).
5. **Acabado:** Pulido espejo, Satinado / Mate, Texturizado / Trenzado, Oxidado / Envejecido.
6. **Piedra:** Sin piedra, Con piedra / Circonia, Piedra natural.
7. **Disponibilidad:** Solo disponibles en stock (toggle).
8. **Etiquetas:** Para regalar, Nuevo, Destacado.

#### Opciones de ordenamiento
- Destacados (por defecto)
- Más nuevos
- Precio: menor a mayor
- Precio: mayor a menor

---

## 2. Modelo Funcional de Producto

### 2.1 Estructura de la Ficha de Producto (PDP)

La PDP está diseñada para responder en menos de 30 segundos las principales objeciones del comprador colombiano de joyería en plata: *¿Es plata real? ¿Qué tamaño tiene? ¿Me queda la talla? ¿Cómo llega empacada? ¿Cómo la cuido?*

#### Bloques funcionales de la PDP (de arriba hacia abajo)
1. **Breadcrumbs:** `Inicio / Categoría / Subcategoría / Nombre del producto`.
2. **Galería multimedia (columna izquierda en desktop / carrusel swipeable en mobile):**
   - Foto principal en fondo limpio (macro / detalle).
   - Foto de escala o en uso (*editorial en piel/mano/cuello* para percibir tamaño real).
   - Foto de detalle de broche, engaste o sello de ley (`925` / `950`).
   - Foto de presentación en empaque Águila Blanca.
   - Soporte opcional para video corto (5–10 s en loop silencioso para apreciar brillo y movimiento).
3. **Panel de compra (columna derecha sticky en desktop):**
   - Etiqueta de pureza (`Plata Ley 925` o `Plata Ley 950`) + estado (`Nuevo` / `Destacado` si aplica).
   - Nombre del producto (H1).
   - Precio en **COP** (formato `$ 000.000 COP` o `$ 000.000`) + nota informativa de impuestos según régimen fiscal validado.
   - Descripción breve emocional + técnica (2–3 líneas).
   - **Selectores de variante** (talla de anillo, largo de cadena/pulsera, acabado) con indicación clara de variantes agotadas (tachadas/deshabilitadas pero seleccionables para pedir aviso).
   - Enlace directo **"Guía de tallas y medidas"** junto al selector (abre modal contextual).
   - Indicador real de disponibilidad: *"Disponible para despacho"* o *"Últimas X unidades disponibles"* (solo si el inventario real cae por debajo del umbral configurado).
   - CTA primario: **"Agregar al carrito"** (o **"Avísame cuando vuelva"** si la variante está agotada).
   - CTA secundario discreto: **"Consultar esta pieza por WhatsApp"** (abre chat prellenado con nombre del producto, variante seleccionada y URL).
   - Micro-bloque de confianza (3 puntos escaneables con íconos): autenticidad de plata 925/950, presentación en empaque de marca, envíos a toda Colombia.
4. **Acordeones de detalle técnico y respaldo:**
   - **Especificaciones técnicas:** tabla limpia con ley, peso aproximado en gramos, dimensiones, acabado, cierre, piedra (si aplica), contenido incluido (ej. *"Incluye caja rígida y paño de cuidado"* — sujeto a validación).
   - **Cuidado de tu plata:** guía práctica de limpieza, almacenamiento y oxidación natural de la plata.
   - **Envíos, cambios y garantía:** resumen claro con enlace a políticas completas.
5. **Módulo "Combínalo con" (Venta cruzada contextual):** 3–4 piezas complementarias (ej. en un dije, mostrar cadenas compatibles por grosor de pasa-cadena).
6. **Bloque de Empaque y Experiencia de Regalo:** visual breve mostrando la caja rígida negro grafito y la bolsa de marca (`img/16-empaque-marca.jpeg`).

### 2.2 Matriz de Atributos de Producto (Obligatorios y Opcionales)

| Atributo | Tipo de Dato | Obligatoriedad | Aplica a | Uso en Tienda / Regla |
| :--- | :--- | :--- | :--- | :--- |
| **Nombre comercial** | Texto (máx. 80 car.) | Obligatorio | Todos | H1 en PDP y título en tarjetas. |
| **Slug URL** | Texto único | Obligatorio | Todos | SEO y enlaces permanentes. |
| **Categoría principal** | Relación (1) | Obligatorio | Todos | Navegación y breadcrumbs. |
| **Subcategoría** | Relación (1) | Obligatorio | Todos | Filtrado fino. |
| **Colecciones** | Relación (N) | Opcional | Todos | Landing pages y merchandising. |
| **Ley de plata** | Enum (`925`, `950`) | **Obligatorio** | Todos | Filtro, badge y ficha técnica. |
| **Peso aproximado (g)** | Decimal (`0.00 g`) | **Obligatorio** *(recomendado a nivel variante)* | Todos | Aporta transparencia real; mostrar nota *"Peso aproximado artesanal ±0.2 g"*. |
| **Dimensiones (mm)** | Texto estructurado (alto × ancho × grosor) | **Obligatorio** | Aretes, Dijes, Anillos (ancho de banda) | Evita devoluciones por percepción errónea de tamaño en fotos macro. |
| **Talla de anillo** | Enum (`5`, `5.5`, `6`, `6.5`, `7`, `7.5`, `8`, `8.5`, `9`, `9.5`, `10`, `Ajustable`) | **Obligatorio (Variante)** | Anillos | Selector principal de compra en Anillos. |
| **Largo (cm)** | Enum (`40`, `45`, `50`, `55`, `60` / `16`, `17`, `18`, `19`, `Ajustable`) | **Obligatorio (Variante)** | Cadenas, Collares, Pulseras | Selector principal de compra; incluir campo opcional `extensión_cm` (ej. `+3 cm`). |
| **Calibre / Grosor (mm)** | Decimal (`mm`) | Recomendado | Cadenas, Collares, Pulseras, Anillos | Crítico para combinar cadenas con dijes. |
| **Diámetro pasa-cadena (mm)** | Decimal (`mm`) | **Obligatorio** | Dijes | Permite indicar compatibilidad con cadenas del catálogo. |
| **Acabado superficial** | Enum (`Pulido espejo`, `Satinado / Mate`, `Texturizado`, `Oxidado`, `Baño de rodio`) | **Obligatorio** | Todos | Filtro y expectativa visual. |
| **Tipo de cierre / broche** | Enum (`Mosquetón`, `Reasa`, `Presión / Mariposa`, `Huggie / Click`, `Gancho`, `N/A`) | Recomendado | Cadenas, Collares, Pulseras, Aretes | Reduce dudas de seguridad y comodidad. |
| **¿Tiene piedra?** | Booleano | **Obligatorio** | Todos | Habilita campos de piedra y filtro. |
| **Detalle de piedra** | Objeto (`tipo`, `color`, `engaste`, `tamaño_mm`) | Condicional (si tiene piedra) | Todos | Ej. Circonia cúbica blanca, engaste biselado, 4 mm. |
| **¿Incluye cadena?** | Booleano | **Obligatorio** | Dijes, Collares | En Dijes suele ser `No` (mostrar aviso explícito); en Collares es `Sí`. |
| **Hipoalergénico / Libre de níquel** | Booleano / Texto | Opcional (solo si verificado) | Todos | Solo activar si el proveedor/taller lo certifica. |
| **Guía de cuidado** | Plantilla asignable | **Obligatorio** | Todos | Plantilla estándar para plata 925/950 + notas específicas si lleva piedra o acabado oxidado. |
| **Guía de tallas asignada** | Enum (`anillos`, `cadenas_collares`, `pulseras`, `ninguna`) | **Obligatorio** | Todos | Define qué modal interactivo se muestra en la PDP. |
| **Etiquetas (Badges)** | Multi-enum | Opcional | Todos | `Para regalar`, `Nuevo`, `Destacado`. |
| **Contenido del empaque** | Texto / Plantilla | **Obligatorio** | Todos | Ej. *"Caja rígida Águila Blanca + paño limpiador"* (sujeto a confirmación). |

### 2.3 Guía de Tallas Contextual (Especificación Funcional)

- **Anillos:** Tabla de equivalencia (Talla US/CO `5` a `10`, diámetro interno en `mm`, circunferencia en `mm`) + instrucciones en 3 pasos para medir un anillo propio con regla o medir el dedo con tira de papel + botón de asesoría rápida por WhatsApp.
- **Cadenas y Collares:** Ilustración esquemática de caída según largo (`40 cm` gargantilla, `45 cm` clavícula/estándar, `50 cm` bajo clavícula, `55–60 cm` pecho) + aclaración si la pieza incluye cadena extensora.
- **Pulseras:** Instrucción para medir la muñeca y sumar 1.5 a 2 cm para ajuste cómodo.

### 2.4 Modelo de Variantes y Convención de SKU

El catálogo opera bajo un modelo **Producto Padre → Variantes (SKUs)**. Cada variante posee su propio `SKU`, `stock`, `precio_cop`, `precio_comparativo_cop` (opcional), `peso_g` y `estado` (activo/inactivo).

#### Convención sugerida de SKU (plantilla para el negocio — sin SKUs inventados)
```text
AB-[CAT]-[LEY]-[REF]-[VAR]
```
- `AB`: Prefijo de marca (Águila Blanca).
- `[CAT]`: Código de categoría de 3 letras (`ANI` Anillos, `CAD` Cadenas, `PUL` Pulseras, `ARE` Aretes, `DIJ` Dijes, `COL` Collares, `CUI` Cuidado/Empaque).
- `[LEY]`: `925` o `950`.
- `[REF]`: Consecutivo interno del modelo asignado por el negocio (ej. `001`, `002`, ...).
- `[VAR]`: Código de variante (ej. `T07` talla 7, `L45` largo 45 cm, `UNI` talla única, `AJU` ajustable).

> **Ejemplo estructural ilustrativo (no es un SKU real):** `AB-ANI-950-[REF]-T07` representaría el modelo `[REF]` de anillo en plata ley 950, talla 7.

---

## 3. Flujo de Compra (End-to-End)

```mermaid
flowchart LR
    A["Descubrimiento<br/>Home / Redes / SEO"] --> B["Catálogo y Filtros<br/>PLP + Búsqueda"]
    B --> C["Ficha de Producto<br/>PDP + Guía Tallas"]
    C --> D["Carrito<br/>Slide-over / Página"]
    D --> E["Checkout Colombia<br/>Guest + DIVIPOLA + CC/NIT"]
    E --> F["Pasarela de Pago<br/>Wompi / Mercado Pago"]
    F --> G["Confirmación<br/>Pedido + Email + WhatsApp"]
    G --> H["Despacho Manual<br/>Guía + Notificación WhatsApp"]
```

### 3.1 Descubrimiento y Búsqueda
- **Home comercial:** Hero editorial con CTA a catálogo y colecciones clave, grid visual de las 6 categorías principales, bloque de propuesta de pureza (Ley 925 vs Ley 950), curaduría de destacados, sección "Para regalar" con empaque real y bloque de cuidado/confianza.
- **Buscador predictivo (instant search):**
  - Busca por nombre, categoría, ley (`925`, `950`), acabado, piedra y sinónimos locales colombianos (ej.: *"topos"* → Aretes, *"manilla"* → Pulsera, *"gargantilla"* → Collar, *"argolla"* → Anillos/Aretes, *"chapa"* / *"medalla"* → Dijes).
  - Si no hay resultados exactos, muestra sugerencias de categorías y botón de consulta por WhatsApp.

### 3.2 Carrito (Slide-Over + Página Dedicada)

1. **Carrito Slide-Over (Drawer lateral):**
   - Se abre automáticamente al agregar un producto (sin sacar al usuario de la navegación).
   - Muestra foto, nombre, variante (talla/largo/ley), precio unitario en COP, selector de cantidad (validado contra stock disponible en tiempo real) y botón eliminar.
   - **Barra de progreso de envío gratis** *(solo si el negocio aprueba umbral de envío gratis; si no, se oculta)*.
   - **Upsell contextual ligero:** 1–2 sugerencias (ej. empaque de regalo adicional o paño limpiador, o pieza complementaria).
   - CTA primario: **"Finalizar compra"** + enlace secundario **"Ver carrito completo"**.
2. **Página de Carrito (`/carrito`):**
   - Resumen expandido de ítems.
   - **Opción de pedido para regalo:** checkbox *"¿Es un regalo?"* que habilita campo de mensaje personalizado para tarjeta (máx. 200 caracteres) y opción de ocultar precio en el comprobante físico dentro de la caja.
   - Campo para código de cupón con validación inmediata y desglose de descuento.
   - Estimador informativo de envío por departamento/ciudad.

### 3.3 Checkout Optimizado para Colombia

Diseñado en **una sola página estructurada en pasos colapsables/claros** (o 2 pasos breves: *Datos y Envío* → *Pago*), sin obligar registro previo (**Guest Checkout por defecto**).

#### Campos y validaciones específicas para Colombia
1. **Datos de contacto:**
   - Correo electrónico (para confirmación, recibo y seguimiento).
   - Teléfono celular / WhatsApp (`+57`, validación de 10 dígitos iniciando en `3`).
   - Checkbox de consentimiento de política de tratamiento de datos personales (**Ley 1581 de 2012 — Habeas Data Colombia**, obligatorio).
   - Checkbox opcional de recibir novedades (desmarcado por defecto).
2. **Identificación y Facturación:**
   - Nombres y Apellidos.
   - Tipo de documento: `Cédula de Ciudadanía (CC)`, `Cédula de Extranjería (CE)`, `NIT`, `Pasaporte`.
   - Número de documento (obligatorio para pasarela de pagos en Colombia, transportadora y facturación).
   - Toggle opcional: *"Requiero factura a nombre de empresa (NIT)"* → despliega Razón Social, NIT + dígito de verificación y correo de facturación electrónica.
3. **Dirección de Envío (Estándar Colombia):**
   - País: `Colombia` (fijo en MVP).
   - **Departamento** (lista desplegable oficial DIVIPOLA — 32 departamentos + Bogotá D.C.).
   - **Ciudad / Municipio** (dependiente del departamento seleccionado).
   - **Dirección principal** (ej. `Calle 85 # 15-40`).
   - **Complemento / Indicaciones** (obligatorio sugerido: apartamento, torre, conjunto, casa, oficina, portería).
   - **Barrio** (campo explícito, muy usado por transportadoras colombianas).
   - Nombre y celular de quien recibe (si difiere del comprador — clave para pedidos de regalo).
4. **Método de Envío:**
   - Muestra tarifa en COP y tiempo estimado en días hábiles según ciudad/zona configurada en el panel administrativo (ej. Ciudades principales vs Ciudades intermedias vs Trayectos especiales).
   - Si aplica recogida local (sujeto a confirmación de tienda física/showroom), se habilita opción *Recoger en punto*.
5. **Método de Pago (Pasarela Colombia — Wompi vs Mercado Pago):**

| Criterio | Wompi (Bancolombia) | Mercado Pago Colombia | Recomendación PM |
| :--- | :--- | :--- | :--- |
| **Métodos locales clave** | PSE, Tarjetas débito/crédito, Nequi, Botón Bancolombia, QR Bancolombia. | PSE, Tarjetas, Nequi, Efecty, dinero en cuenta Mercado Pago. | **Wompi** suele ofrecer mejor fricción/confianza en e-commerce colombiano de nicho (Nequi + Bancolombia + PSE directo) y comisiones competitivas; **Mercado Pago** suma pago en efectivo (Efecty) y cuotas sin interés con bancos aliados. |
| **Experiencia de Checkout** | Widget/Checkout limpio embebible o redirección rápida; soporta webhooks robustos. | Checkout Pro (redirección) o Checkout API (embebido). | Implementar arquitectura desacoplada con **una pasarela principal en MVP** (recomendación inicial: **Wompi**, sujeta a validación de tarifas y cuenta del cliente). |
| **Moneda / Formato** | Monto entero en centavos de COP (`amount_in_cents`). | Monto en COP. | Validar conciliación automática vía webhook antes de marcar pedido como `Pagado`. |

> **Nota sobre pago contraentrega:** No se habilita por defecto en joyería de plata por riesgo de devoluciones en puerta y recaudo en efectivo; queda registrado en Sección 7 para decisión explícita del cliente.

### 3.4 Confirmación de Pedido y Seguimiento Manual + WhatsApp

1. **Página de Confirmación (`Thank You Page`):**
   - Muestra número de pedido legible (ej. `AB-2026-0001`), estado del pago (`Aprobado` / `Pendiente de confirmación PSE`), resumen de piezas, dirección y tiempos estimados.
   - Botón destacado **"Recibir actualizaciones por WhatsApp"** (enlace prellenado con número de pedido para iniciar conversación si el cliente lo desea).
   - Opción ligera post-compra: *"¿Quieres guardar tus datos para futuras compras?"* (creación de cuenta en 1 paso con contraseña).
2. **Notificaciones transaccionales automáticas (Email):**
   - Pedido recibido / Pago pendiente (útil para PSE en verificación).
   - Pago confirmado.
   - Pedido en preparación.
   - Pedido despachado (incluye nombre de transportadora, número de guía y enlace directo de rastreo).
   - Pedido entregado / Cancelado.
3. **Flujo de Seguimiento Manual de Envío + WhatsApp:**
   - En MVP no se requiere integración API compleja con transportadoras. El operador gestiona el envío manualmente con su transportadora habitual (Servientrega, Coordinadora, Interrapidísimo, Envía, Deprisa o mensajería local).
   - En el panel administrativo, el operador ingresa: **Transportadora** + **Número de guía** + **URL de rastreo** (auto-generada según transportadora) y marca el pedido como `Despachado`.
   - El sistema:
     1. Envía correo automático con la guía al cliente.
     2. Actualiza la página pública de seguimiento **`/rastrear-pedido`** (accesible con Número de Pedido + Correo o Teléfono).
     3. Genera en el panel un botón **"Notificar por WhatsApp"** (en MVP: enlace `wa.me` con plantilla prellenada lista para enviar en 1 clic desde WhatsApp Business; en Fase 2: disparo automático vía WhatsApp Cloud API).

#### Máquina de estados del pedido
- `pendiente_pago` → Orden creada, esperando confirmación del webhook de pasarela (ej. PSE).
- `pagado` → Pago aprobado y conciliado; stock descontado definitivamente.
- `en_preparacion` → Pieza en alistamiento, revisión de calidad y empaque.
- `despachado` → Entregada a transportadora con número de guía cargado.
- `entregado` → Confirmación de entrega al cliente.
- `cancelado` → Pago rechazado/expirado o cancelación aprobada (libera stock automáticamente).
- `reembolsado` / `en_cambio` → Gestión postventa de devolución o cambio de talla.

---

## 4. Reglas Comerciales

### 4.1 Gestión de Inventario
- **Stock por variante:** El inventario se controla estrictamente a nivel de SKU/variante (ej. talla de anillo o largo de cadena).
- **Reserva temporal en checkout:** Al iniciar el pago en pasarela, el sistema crea una **reserva temporal de 15 minutos** sobre las unidades del pedido para evitar sobreventa simultánea en piezas de inventario reducido. Si el pago expira o es rechazado, la reserva se libera automáticamente.
- **Stock bajo real (sin falsa escasez):**
  - Umbral configurable desde el panel (ej. `<= 2` unidades reales disponibles).
  - Solo cuando el stock real es mayor a 0 y menor o igual al umbral, la PDP muestra un mensaje sobrio y verificable (ej. *"Quedan 2 unidades disponibles"*). Nunca se muestran números aleatorios ni alertas artificiales.
- **Manejo de agotados:**
  - Los productos agotados **no se ocultan inmediatamente** (protege SEO y permite capturar demanda). Se mueven al final de los listados o se filtran con el toggle "Solo disponibles".
  - En la PDP de una variante agotada se habilita **"Avísame cuando vuelva"** (captura correo y/o celular WhatsApp + SKU) y botón **"Consultar disponibilidad por WhatsApp"**.

### 4.2 Precios en COP e Impuestos
- **Formato de visualización:** Pesos colombianos sin decimales (ej. `$185.000` o `$ 185.000 COP`), usando punto como separador de miles conforme a la convención colombiana.
- **Precio comparativo (tachado):** Solo se muestra cuando `precio_comparativo > precio_actual` por una promoción real configurada por el negocio.
- **IVA y Facturación:** El motor de precios debe soportar configuración de **IVA incluido (19%)** o **No responsable de IVA (0%)**, mostrando el desglose correspondiente en el resumen de pedido y comprobante según el régimen tributario que confirme el cliente (ver Sección 7).

### 4.3 Bundles / Sets y Venta Cruzada (*Cross-sell* / *Up-sell*)
- **Venta cruzada en PDP ("Combínalo con"):**
  - En **Dijes** → recomendar automáticamente **Cadenas** cuyo grosor (`calibre_mm`) sea menor o igual al `diámetro_pasa_cadena_mm` del dije.
  - En **Cadenas** → recomendar **Dijes** compatibles o una segunda cadena de distinto largo para *layering*.
  - En **Anillos** → recomendar anillos apilables de la misma ley o **Pulseras** del mismo acabado.
  - En **Aretes** → recomendar **Collares** o **Pulseras** de la misma colección/acabado.
- **Complementos en Carrito / Checkout:**
  - Opción de **Empaque de regalo** (incluido por defecto o con costo adicional según defina el cliente) + tarjeta con dedicatoria.
  - **Paño limpiador / Kit de cuidado** de plata (si se comercializa como add-on).
- **Sets / Bundles:**
  - En MVP: pueden crearse como productos curados (o descuento automático al llevar piezas combinadas) descontando el stock de cada SKU componente en Fase 2 o mediante SKU de set controlado en MVP.

### 4.4 Cupones y Primera Compra *(Condicionado a Aprobación)*
El sistema incluye el motor de cupones desde el MVP, **desactivado por defecto para primera compra** hasta validación del cliente:
- **Tipos soportados:** Porcentaje (`%`), monto fijo (`COP`), envío gratis.
- **Restricciones configurables:** monto mínimo de compra en COP, vigencia (fecha inicio/fin), límite total de usos, límite de 1 uso por cliente (validado por correo + número de documento), aplicable a todo el catálogo o categorías/leyes específicas, no acumulable con otros cupones.
- **Cupón de primera compra:** Si el cliente lo aprueba, se entregará mediante suscripción en newsletter/modal discreto (sin pop-ups intrusivos inmediatos) con código único o código de bienvenida limitado a 1 uso por documento/correo.

---

## 5. Mapa del Panel Administrativo

El panel administrativo (`/admin`) estará diseñado para que un equipo pequeño (1–3 personas) opere toda la tienda sin dependencia técnica diaria.

| Módulo | Sub-funciones Clave | Valor Operativo |
| :--- | :--- | :--- |
| **1. Dashboard** | Ventas del día / semana / mes (COP), número de pedidos, ticket promedio, **cola de pedidos pagados pendientes de despacho**, alertas de SKUs con stock bajo o agotado, accesos rápidos. | Visibilidad inmediata de la operación diaria en menos de 10 segundos. |
| **2. Productos y Variantes** | CRUD completo de productos, gestión de variantes (talla, largo, SKU, precio COP, peso g), galería de imágenes con orden drag-and-drop, asignación de categorías/colecciones/etiquetas, guía de tallas y cuidado, estado (`Borrador`, `Publicado`, `Archivado`), duplicar producto, importación/exportación CSV. | Carga ágil del inventario real sin errores de formato. |
| **3. Inventario** | Vista tabular por SKU con stock disponible, reservado en checkout y umbral de alerta; ajuste rápido de stock con motivo obligatorio (`Ingreso de taller`, `Venta externa/WhatsApp`, `Ajuste inventario`, `Devolución`) y log de auditoría; lista de clientes esperando reposición ("Avísame cuando vuelva"). | Evita sobreventas cuando también se vende por WhatsApp o Instagram. |
| **4. Pedidos y Envío Manual** | Listado con filtros por estado, fecha y método de pago; detalle completo del pedido (ítems, variantes, nota de regalo, CC/NIT, dirección DIVIPOLA); cambio de estado; carga de **Transportadora + Guía**; vista imprimible de **orden de empaque / rótulo**; botón **"Notificar por WhatsApp"** con mensaje prellenado; registro de notas internas. | Centraliza el despacho manual colombiano sin hojas de cálculo dispersas. |
| **5. Ventas y Reportes** | Reporte de ventas brutas, descuentos, envíos y neto en COP; ventas por categoría y por **Ley 925 vs Ley 950**; top productos/variantes; ventas por ciudad/departamento; desglose por método de pago; exportación a CSV/Excel para contabilidad. | Decisiones de reposición basadas en datos reales y soporte contable. |
| **6. Clientes / CRM Ligero** | Directorio de clientes con nombre, CC/NIT, correo, celular, ciudad, total gastado, número de pedidos, historial de compras, etiquetas manuales (`VIP`, `Recurrente`, `Mayorista`), notas internas y botón directo a WhatsApp. | Atención personalizada y seguimiento de compradores recurrentes. |
| **7. Cupones y Promociones** | Creación y edición de cupones con reglas de vigencia, monto mínimo, tope de usos, exclusiones y estadísticas de redención y monto descontado. | Control total de campañas sin tocar código. |
| **8. Configuración** | Zonas y tarifas de envío (por departamento/ciudad o tarifa plana + umbral envío gratis); configuración de pasarela de pagos (modo pruebas/producción); número y plantillas de WhatsApp Business; datos fiscales de la empresa; gestión de textos legales/políticas; usuarios y roles (`Administrador` y `Operador de Despachos`). | Autonomía administrativa y control de permisos. |

---

## 6. Requisitos Funcionales (RF) Priorizados y Plan de Analítica

### 6.1 Matriz de Requisitos Funcionales: MVP vs Fase 2

| ID | Módulo | Requisito Funcional | Prioridad | Fase |
| :--- | :--- | :--- | :--- | :--- |
| **RF-01** | Catálogo | Navegación por las 6 categorías principales, subcategorías, colecciones y badges (`Ley 925`, `Ley 950`, `Para regalar`, `Nuevo`, `Destacado`). | Crítica | **MVP (Fase 1)** |
| **RF-02** | Catálogo | Filtros facetados (ley, precio COP, talla/largo, acabado, piedra, disponibilidad) y ordenamiento. | Crítica | **MVP (Fase 1)** |
| **RF-03** | Búsqueda | Buscador predictivo con soporte para sinónimos colombianos de joyería. | Alta | **MVP (Fase 1)** |
| **RF-04** | Producto | Ficha de producto (PDP) con galería, atributos técnicos de plata 925/950, selector de variantes por SKU, stock bajo real y guía de tallas modal contextual. | Crítica | **MVP (Fase 1)** |
| **RF-05** | Producto | Bloque de venta cruzada ("Combínalo con") y compatibilidad pasa-cadena en dijes. | Media | **MVP (Fase 1)** |
| **RF-06** | Inventario | Reserva temporal de inventario en checkout (15 min) y liberación automática ante pago fallido/expirado. | Crítica | **MVP (Fase 1)** |
| **RF-07** | Inventario | Captura de demanda en variantes agotadas ("Avísame cuando vuelva" por correo/WhatsApp). | Alta | **MVP (Fase 1)** |
| **RF-08** | Carrito | Carrito Slide-Over + Página de carrito con opción de regalo, mensaje para tarjeta y aplicación de cupones. | Crítica | **MVP (Fase 1)** |
| **RF-09** | Checkout | Checkout Colombia en modo invitado con catálogo DIVIPOLA (departamento/ciudad), barrio, CC/CE/NIT, consentimiento Ley 1581 y cálculo de envío por zona. | Crítica | **MVP (Fase 1)** |
| **RF-10** | Pagos | Integración con pasarela de pagos colombiana (Wompi o Mercado Pago) con validación obligatoria por webhook. | Crítica | **MVP (Fase 1)** |
| **RF-11** | Post-compra | Confirmación de pedido, correos transaccionales, página pública `/rastrear-pedido` y enlace/plantilla WhatsApp Business. | Crítica | **MVP (Fase 1)** |
| **RF-12** | Admin | Panel administrativo completo con los 8 módulos definidos (Dashboard, Productos, Inventario con auditoría, Pedidos y despacho manual, Reportes, Clientes, Cupones, Configuración). | Crítica | **MVP (Fase 1)** |
| **RF-13** | Legal/Confianza | Páginas informativas estructuradas: Guía de Cuidado de la Plata, Guía de Tallas, Envíos, Garantía, Cambios y Devoluciones, Política de Privacidad (Ley 1581) y Términos y Condiciones. | Crítica | **MVP (Fase 1)** |
| **RF-14** | Crecimiento | Cuenta de cliente avanzada con Lista de Deseos (*Wishlist*) persistente e historial de direcciones. | Media | **Fase 2** |
| **RF-15** | Confianza | Reseñas y calificaciones verificadas (solo compradores con pedido `Entregado`, con moderación). | Alta | **Fase 2** |
| **RF-16** | Conversión | Bundles dinámicos ("Arma tu set: Cadena + Dije con descuento") con descuento automático de stock por componente. | Alta | **Fase 2** |
| **RF-17** | Automatización | Notificaciones automáticas por WhatsApp Cloud API (confirmación, despacho con guía, recordatorio de carrito abandonado). | Alta | **Fase 2** |
| **RF-18** | Logística | Integración API con agregador logístico colombiano (ej. Envia.com, MiPaquete, Coordinadora) para cotización en vivo y generación automática de guías. | Media | **Fase 2** |
| **RF-19** | Fiscal | Integración automática con proveedor de Facturación Electrónica DIAN (ej. Siigo, Alegra, Facturatech). | Media | **Fase 2** |
| **RF-20** | Retención | Programa de fidelización / puntos, tarjetas de regalo digitales (*Gift Cards*) y ventas internacionales (multi-moneda USD). | Baja | **Fase 2** |

### 6.2 Eventos Clave de Analítica a Instrumentar (GA4 + Meta Pixel/CAPI)

Todos los eventos deben enviar `currency: "COP"` y valores numéricos limpios en pesos colombianos.

| Evento | Disparador | Parámetros Clave |
| :--- | :--- | :--- |
| `view_item_list` | Carga de categoría, subcategoría o colección. | `item_list_name`, `items[]` (`item_id`/SKU, `item_category`, `item_variant`, `silver_purity`). |
| `filter_catalog` *(custom)* | Usuario aplica un filtro en PLP. | `filter_type` (`ley`, `precio`, `talla`, `acabado`), `filter_value`. |
| `search` | Búsqueda ejecutada en el buscador. | `search_term`, `results_count`. |
| `view_item` | Apertura de una PDP. | `item_id`, `item_name`, `item_category`, `silver_purity` (`925`/`950`), `price`, `in_stock`. |
| `open_size_guide` *(custom)* | Clic en "Guía de tallas" desde PDP. | `guide_type` (`anillos`, `cadenas`, `pulseras`), `item_id`. |
| `click_whatsapp_assist` *(custom)* | Clic en botón WhatsApp (flotante, PDP o confirmación). | `context` (`pdp`, `cart`, `checkout`, `thank_you`, `header`), `item_id` (si aplica). |
| `notify_back_in_stock` *(custom)* | Registro en aviso de reposición de variante agotada. | `item_id`, `item_variant`, `channel` (`email`, `whatsapp`). |
| `add_to_cart` | Producto agregado al carrito. | `value`, `currency`, `items[]`. |
| `remove_from_cart` | Producto eliminado del carrito. | `value`, `currency`, `items[]`. |
| `select_gift_option` *(custom)* | Activación de opción de regalo o dedicatoria. | `has_message`, `gift_wrap_paid`. |
| `begin_checkout` | Inicio del checkout. | `value`, `currency`, `coupon`, `items[]`. |
| `add_shipping_info` | Selección de ciudad y método de envío. | `value`, `shipping_tier`, `department`, `city`. |
| `add_payment_info` | Selección de método de pago (PSE, Nequi, Tarjeta). | `value`, `payment_type`. |
| `purchase` | Confirmación de pago aprobado (disparar una sola vez por `transaction_id`). | `transaction_id`, `value`, `shipping`, `tax`, `coupon`, `payment_type`, `items[]`. |

---

## 7. Registro de Supuestos Comerciales y Decisiones Pendientes de Validación

Las siguientes definiciones **no pueden asumirse como definitivas** y deben ser confirmadas por el cliente antes de cerrar configuración legal, checkout y contenidos públicos:

| ID | Área | Supuesto de Trabajo en esta Arquitectura | Definición Requerida del Cliente | Impacto |
| :--- | :--- | :--- | :--- | :--- |
| **DEC-01** | **Política de envíos** | Envío nacional Colombia con tarifa por zona (ciudades principales vs intermedias/especiales) y coordinación manual con transportadora. | Definir tarifas en COP por zona, si habrá **envío gratis** a partir de un monto mínimo, ciudad de origen de despacho y tiempos hábiles reales de alistamiento + entrega. | Checkout, barra de progreso en carrito y textos de confianza. |
| **DEC-02** | **Política de garantía** | Garantía limitada sobre autenticidad del metal (ley 925/950) y defectos de fabricación, excluyendo desgaste normal u oxidación natural. | Confirmar vigencia (ej. 30, 60 o 90 días), alcance exacto, proceso de reclamación y si ofrecen servicio de limpieza/mantenimiento postventa. | PDP, páginas legales y soporte WhatsApp. |
| **DEC-03** | **Cambios y devoluciones** | Cumplimiento del Derecho de Retracto en Colombia (5 días hábiles, Ley 1480 de 2011) + cambios de talla en plazo definido. | Confirmar plazo para cambios de talla, quién asume el costo de los fletes de cambio y si **aretes** tienen restricción de cambio por higiene (salvo defecto). | Páginas legales, PDP y operación postventa. |
| **DEC-04** | **Cupones y primera compra** | Motor de cupones construido en MVP, pero **sin descuento de primera compra activo por defecto**. | Confirmar si desean ofrecer beneficio de primera compra (ej. 10% o envío gratis), monto mínimo y si manejan códigos para referidos/influencers. | Home/Newsletter, carrito y margen comercial. |
| **DEC-05** | **Canal físico vs solo online** | Operación 100% online con despacho por transportadora (sin tienda física). | Confirmar si existe punto físico, showroom o punto de recogida local (*pickup*) en alguna ciudad de Colombia. | Métodos de envío en checkout, footer y página de contacto. |
| **DEC-06** | **IVA y facturación Colombia** | Arquitectura preparada para mostrar precios finales en COP y capturar CC/NIT para facturación manual. | Confirmar régimen tributario actual (Responsable de IVA 19% vs No responsable de IVA), si los precios de lista incluyen IVA y cómo emitirán la factura electrónica DIAN en lanzamiento (manual desde su software contable vs integración futura). | Cálculo de impuestos en checkout, comprobantes y reportes. |
| **DEC-07** | **Pasarela y métodos de pago** | Pasarela única en MVP (recomendación: **Wompi** para PSE, Nequi, Tarjetas y Bancolombia; alternativa: **Mercado Pago**). Sin pago contraentrega por defecto. | Confirmar pasarela elegida (si ya tienen cuenta comercial aprobada) y decidir explícitamente si habilitarán o no **pago contraentrega** (y en qué ciudades). | Integración técnica de checkout y conciliación financiera. |
| **DEC-08** | **Empaque y paño de cuidado** | Caja rígida de marca incluida en toda compra; opción de mensaje de regalo disponible en carrito. | Confirmar qué incluye cada pedido sin costo adicional (¿caja + bolsa + paño limpiador?) y qué se cobraría como complemento opcional (ej. kit de cuidado o bolsa extra). | Ficha de producto, carrito y costo unitario de empaque. |
| **DEC-09** | **Inventario vs bajo pedido** | Catálogo basado en stock listo para despacho inmediato. | Confirmar si todas las piezas estarán en inventario físico o si algunas (ej. tallas especiales de anillos en ley 950) se fabrican/ajustan bajo pedido con tiempo adicional de entrega. | Reglas de stock en PDP y promesas de tiempo de entrega. |
| **DEC-10** | **Autenticidad y pruebas de ley** | Comunicación clara de pureza Ley 925 y Ley 950 en ficha y tarjeta de empaque. | Confirmar si las piezas llevan contramarca física (`925`/`950`) y si entregarán tarjeta física de garantía/autenticidad de la marca con cada envío. | Copy de confianza en PDP y material de empaque. |
