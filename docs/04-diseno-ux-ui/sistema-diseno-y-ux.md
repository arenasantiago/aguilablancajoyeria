# Sistema de Diseño y Arquitectura UX/UI — Águila Blanca Joyería

**Proyecto:** E-commerce Oficial — Águila Blanca Joyería  
**Dominio objetivo:** `https://aguilablancajoyeria.store/`  
**Mercado:** Colombia (`es-CO`) | **Moneda:** COP (`$`) | **Producto:** Joyería fina en Plata Ley 925 y Ley 950  
**Responsable:** Agente 4 — UX/UI Designer  
**Fase:** Fase 3 — Diseño UX/UI (Pre-aprobación del cliente; sin programación de tienda funcional)  
**Mockup interactivo de alta fidelidad:** [mockups/index.html](mockups/index.html)

---

## 1. Principios UX/UI y Alineación Estratégica

El diseño de **Águila Blanca Joyería** traduce el posicionamiento de **lujo silencioso accesible** en una experiencia digital editorial, limpia y de alta confianza para el comprador colombiano (87%–90% móvil y alta consulta previa por WhatsApp):

1. **Estética Editorial Arquitectónica:** Superficies amplias en **Blanco perla (`#F7F6F2`)** y **Plata hielo (`#E8EEF1`)** con contrastes sobrios en **Negro grafito (`#17191C`)**, líneas ultra-finas de `1px` en **Plata metálica (`#C7CBD0`)** y acentos contenidos de **Champagne (`#B7A18A`)** reservados para distinciones de pureza (`Ley 950`) y momentos clave.
2. **Transparencia del Metal sin Fricción:** En cada tarjeta y ficha de producto (PDP), la pureza (`Plata Ley 925` vs `Plata Ley 950`), el peso aproximado, las dimensiones y la guía de tallas son ciudadanos de primera clase.
3. **Honestidad de Catálogo y Cero Dark Patterns:**
   - No se utilizan fotografías conceptuales como sustituto de SKUs reales: hasta recibir la sesión fotográfica de producto (`DEC-08`), todas las tarjetas de producto y galerías PDP emplean un **contenedor editorial de fotografía pendiente (`[Fotografía real de SKU pendiente]`)** acompañado de fichas técnicas configurables.
   - Prohibidos contadores regresivos falsos, reseñas inventadas, descuentos ficticios o alertas artificiales de escasez.
   - Todas las políticas sujetas a validación del cliente (`DEC-01` a `DEC-12`) se diseñan como módulos configurables con marcadores explícitos.
4. **Mobile-First Real + Asesoría Consultiva por WhatsApp:** Flujos pensados para pulgar (`touch targets >= 44×44 px`), navegación con drawer limpio, filtros en bottom-sheet y acceso discreto a WhatsApp Business que nunca obstruye el botón principal de compra.

---

## 2. Sitemap Completo (Tienda Pública y Panel Administrativo)

### 2.1 Mapa de Arquitectura de Información (Storefront + Admin)

```mermaid
flowchart TD
    HOME["Inicio (/)"] --> CAT["Catálogo (/catalogo)"]
    HOME --> COL["Colecciones (/colecciones)"]
    HOME --> GIFT["Para Regalar (/para-regalar)"]
    HOME --> GUIDE["Guías y Cuidado"]
    HOME --> BRAND["Nuestra Historia (/nosotros)"]
    HOME --> TRACK["Rastrear Pedido (/rastrear-pedido)"]
    HOME --> SEARCH["Buscador Predictivo (/buscar)"]

    CAT --> C1["Anillos (/catalogo/anillos)"]
    CAT --> C2["Cadenas (/catalogo/cadenas)"]
    CAT --> C3["Pulseras (/catalogo/pulseras)"]
    CAT --> C4["Aretes (/catalogo/aretes)"]
    CAT --> C5["Dijes (/catalogo/dijes)"]
    CAT --> C6["Collares (/catalogo/collares)"]
    CAT --> C7["Cuidado y Empaque (/catalogo/cuidado-y-empaque)"]

    C1 --> PDP["Ficha de Producto (/producto/:slug)"]
    C2 --> PDP
    C3 --> PDP
    C4 --> PDP
    C5 --> PDP
    C6 --> PDP

    COL --> COL1["Alta Pureza 950"]
    COL --> COL2["Esenciales 925"]
    COL --> COL3["Nuevos Lanzamientos"]
    COL --> COL4["Más Elegidos"]
    COL --> COL5["Sets y Combinaciones"]

    GUIDE --> G1["Guía de Tallas y Largos (/guia-de-tallas)"]
    GUIDE --> G2["Cuidado de la Plata 925 y 950 (/cuidado-de-la-plata)"]
    GUIDE --> G3["Preguntas Frecuentes (/preguntas-frecuentes)"]

    PDP --> CART["Carrito Slide-Over / Página (/carrito)"]
    CART --> CHK["Checkout Colombia (/checkout)"]
    CHK --> PAY["Pasarela de Pago (Wompi / Mercado Pago)"]
    PAY --> CONF["Confirmación de Pedido (/pedido-confirmado/:id)"]

    HOME --> LEGAL["Legales Colombia (Footer)"]
    LEGAL --> L1["Envíos y Entregas (/politica-envios)"]
    LEGAL --> L2["Garantía, Cambios y Retracto Ley 1480 (/cambios-y-garantia)"]
    LEGAL --> L3["Tratamiento de Datos Ley 1581 (/privacidad)"]
    LEGAL --> L4["Términos y Condiciones (/terminos)"]
    LEGAL --> L5["PQRS / Contacto (/contacto)"]

    ADMIN["Panel Admin (/admin)"] --> A1["1. Dashboard Operativo (/admin/dashboard)"]
    ADMIN --> A2["2. Productos y Variantes (/admin/productos)"]
    ADMIN --> A3["3. Inventario y Auditoría (/admin/inventario)"]
    ADMIN --> A4["4. Pedidos y Envío Manual (/admin/pedidos)"]
    ADMIN --> A5["5. Ventas y Reportes (/admin/reportes)"]
    ADMIN --> A6["6. Clientes / CRM (/admin/clientes)"]
    ADMIN --> A7["7. Cupones (/admin/cupones)"]
    ADMIN --> A8["8. Configuración y Roles (/admin/configuracion)"]
```

### 2.2 Tabla Maestra de Rutas de la Tienda Pública

| Nivel | Vista / Ruta | Propósito UX Principal | Estado MVP |
| :--- | :--- | :--- | :---: |
| **1** | `/` (Home) | Presentar posicionamiento, acceso a 6 categorías, pureza 925/950, curaduría, empaque/regalo e historia del Águila Blanca. | MVP |
| **2** | `/catalogo/:categoria` | Listado filtrable por ley, precio COP, talla/largo, acabado, piedra y disponibilidad. | MVP |
| **2** | `/colecciones/:coleccion` | Curaduría editorial transversal (`Alta Pureza 950`, `Esenciales 925`, `Para Regalar`, `Sets`). | MVP |
| **3** | `/producto/:slug` (PDP) | Galería + selector de variantes por SKU + guía de tallas + especificaciones técnicas + cross-sell + WhatsApp contextual. | MVP |
| **4** | `/carrito` + Drawer Slide-Over | Revisión de ítems, nota de regalo, cupón, estimador de envío y paso a checkout. | MVP |
| **5** | `/checkout` | Guest checkout Colombia: contacto, CC/CE/NIT, dirección DIVIPOLA, envío por zona, consentimiento Ley 1581 y pago. | MVP |
| **6** | `/pedido-confirmado/:id` | Estado de pago (Aprobado / Pendiente PSE), resumen de orden, seguimiento WhatsApp y creación opcional de cuenta. | MVP |
| **Aux** | `/rastrear-pedido` | Consulta pública con número de pedido + correo/celular para ver estado y guía de transportadora. | MVP |
| **Info** | `/guia-de-tallas`, `/cuidado-de-la-plata`, `/nosotros`, `/preguntas-frecuentes` | Educación sobre plata 925 vs 950, tallas, historia de marca y resolución de objeciones. | MVP |
| **Legal** | `/privacidad`, `/terminos`, `/cambios-y-garantia`, `/politica-envios`, `/contacto` | Cumplimiento Ley 1480 (Retracto/Reversión) y Ley 1581 (Habeas Data) + enlace SIC. | MVP |
| **Cuenta** | `/mi-cuenta` *(opcional post-compra)* | Historial de pedidos y direcciones guardadas (Wishlist en Fase 2). | Opcional / F2 |

### 2.3 Tabla Maestra del Panel Administrativo (`/admin`)

| Módulo | Ruta | Vistas Clave | Roles con Acceso |
| :--- | :--- | :--- | :--- |
| **Dashboard** | `/admin/dashboard` | KPIs del día/mes (COP), cola de pedidos pagados pendientes de despacho, alertas de stock bajo real. | Admin, Operador |
| **Productos** | `/admin/productos` | Tabla de productos padre, editor de variantes/SKUs (`AB-[CAT]-[LEY]-[REF]-[VAR]`), galería, guía de tallas, importación CSV. | Admin |
| **Inventario** | `/admin/inventario` | Stock disponible vs reservado (15 min), ajuste con motivo obligatorio, log de auditoría, lista "Avísame cuando vuelva". | Admin, Operador |
| **Pedidos** | `/admin/pedidos` | Filtros por estado/pago, detalle con CC/NIT y nota de regalo, carga de transportadora + guía, rótulo imprimible, botón WhatsApp 1-clic. | Admin, Operador |
| **Reportes** | `/admin/reportes` | Ventas brutas/netas COP, desglose Ley 925 vs 950, top SKUs, ventas por ciudad/departamento, exportación CSV/Excel. | Admin |
| **Clientes** | `/admin/clientes` | Directorio con CC/NIT, historial, ticket acumulado, etiquetas manuales (`VIP`, `Recurrente`), enlace WhatsApp. | Admin, Operador |
| **Cupones** | `/admin/cupones` | Reglas de vigencia, tope de usos, monto mínimo, 1 uso por documento/correo, reporte de redención. | Admin |
| **Configuración** | `/admin/configuracion` | Tarifas de envío por zona DIVIPOLA, pasarela (sandbox/prod), plantillas WhatsApp, régimen IVA, textos legales, usuarios/roles. | Admin |

---

## 3. Wireframes Estructurales (Desktop y Móvil)

### 3.1 Home — Desktop (`1440px`) y Móvil (`390px`)

```text
DESKTOP (1440px)                                              MÓVIL (390px)
+----------------------------------------------------------+  +-------------------------+
| [Barra anuncio #17191C: Envíos a toda Colombia | DEC-02] |  | [Envíos Colombia|DEC-02]|
+----------------------------------------------------------+  +-------------------------+
| [LOGO SVG]  Tienda  Anillos  Cadenas  Collares  Regalar  |  | [≡]   [LOGO SVG]  [🔍][🛍]|
|             Guía Plata  Historia           [🔍] [🛍 (2)] |  +-------------------------+
+----------------------------------------------------------+  |  HERO MÓVIL (05-hero)   |
|  HERO DESKTOP (04-hero-desktop.jpeg - espacio izq libre) |  |  (mitad superior limpia)|
|  PLATA LEY 925 Y 950                                     |  |  PLATA LEY 925 Y 950    |
|  Joyería en plata fina,                                  |  |  Joyería en plata fina, |
|  diseñada para permanecer.                               |  |  diseñada para...       |
|  [Explorar colecciones]  [Conocer nuestra plata]         |  |  [Explorar colecciones] |
+----------------------------------------------------------+  |  [Imagen joya inferior] |
|  [✓ Ley 925/950] [✓ Diseño] [✓ Empaque*] [✓ Colombia]    |  +-------------------------+
+----------------------------------------------------------+  | [✓ 925/950] [✓ Colombia]|
|  EXPLORA POR CATEGORÍA (Grid 3x2 — 06, 09, 07, 11, 08,10)|  +-------------------------+
|  +--------+  +--------+  +--------+                      |  |  CATEGORÍAS (Grid 2x3)  |
|  |Anillos |  | Aretes |  |Cadenas |                      |  |  +-------+  +-------+   |
|  +--------+  +--------+  +--------+                      |  |  |Anillos|  |Aretes |   |
|  +--------+  +--------+  +--------+                      |  |  +-------+  +-------+   |
|  |Collares|  |Pulseras|  | Dijes  |                      |  |  |Cadenas|  |Collar.|   |
|  +--------+  +--------+  +--------+                      |  |  +-------+  +-------+   |
+----------------------------------------------------------+  |  |Pulser.|  | Dijes |   |
|  CURADURÍA DESTACADA (4 Product Cards — Placeholder SKU) |  +-------------------------+
|  [Card SKU] [Card SKU] [Card SKU] [Card SKU]             |  |  CURADURÍA (Scroll 2col)|
+----------------------------------------------------------+  |  [Card SKU] [Card SKU]  |
|  BLOQUE PUREZA 925 vs 950 (#17191C + 15-macro-plata)     |  +-------------------------+
|  [Foto Macro Plata]   |  Metal noble, sin letras pequeñas|  |  PUREZA 925 vs 950      |
|                       |  [Card Ley 925]  [Card Ley 950]  |  |  [15-macro-plata]       |
+----------------------------------------------------------+  |  [Ley 925] [Ley 950]    |
|  EDITORIAL + REGALO (2 col: 12-editorial + 16-empaque*)  |  +-------------------------+
|  [Uso diario 12]      |  [Empaque y Regalo 16 + CTA]     |  |  EMPAQUE Y REGALO (16)  |
+----------------------------------------------------------+  +-------------------------+
|  HISTORIA DEL ÁGUILA BLANCA (19-historia-aguila)         |  |  HISTORIA ÁGUILA (19)   |
+----------------------------------------------------------+  +-------------------------+
|  NEWSLETTER (Consentimiento Ley 1581 + DEC-05 opcional)  |  |  NEWSLETTER + LEY 1581  |
+----------------------------------------------------------+  +-------------------------+
|  FOOTER (#17191C): Logo | Tienda | Ayuda | Legal CO      |  |  FOOTER (Acordeones)    |
+----------------------------------------------------------+  +-------------------------+
```
*(Nota visual de curaduría: en la grilla de categorías, `Cadenas (07)` y `Pulseras (08)` se ubican en filas/posiciones separadas para evitar similitud visual contigua, siguiendo la auditoría del Agente 3).*

---

### 3.2 Catálogo / Categoría (PLP) — Desktop y Móvil

```text
DESKTOP (1440px)                                              MÓVIL (390px)
+----------------------------------------------------------+  +-------------------------+
| Inicio / Catálogo / Anillos                              |  | Inicio / Anillos        |
| ANILLOS — Precisión en cada línea (intro SEO 2 líneas)   |  | ANILLOS                 |
+----------------------------------------------------------+  | Precisión en cada línea |
| [Sidebar Filtros 260px]  | Mostrando 6 ref. | [Ordenar v]|  +-------------------------+
|                          | [Chips activos: Ley 950 x]    |  | [Filtros (1)]|[Ordenar] |
| • Ley de Plata           +-------------------------------+  +-------------------------+
|   [x] Ley 950            | +----------+ +----------+     |  | [Ley 950 x] [Limpiar]   |
|   [ ] Ley 925            | |Badge 950 | |Badge 925 |     |  +-------------------------+
| • Precio (COP)           | |[Foto SKU | |[Foto SKU |     |  | +---------+ +---------+ |
|   [Min] — [Max]          | |pendiente]| |pendiente]|     |  | | 950     | | 925     | |
| • Talla de Anillo        | |Nombre    | |Nombre    |     |  | |[FotoSKU]| |[FotoSKU]| |
|   [5][6][7][8][9][Aju]   | |$ Ej. COP | |$ Ej. COP |     |  | |Nombre   | |Nombre   | |
| • Acabado                | +----------+ +----------+     |  | |$ Ej.COP | |$ Ej.COP | |
|   [ ] Pulido [ ] Satin.  | +----------+ +----------+     |  | +---------+ +---------+ |
| • Piedra                 | |  Card 3  | |  Card 4  |     |  | +---------+ +---------+ |
|   [ ] Sin  [ ] Con       | +----------+ +----------+     |  | |  Card 3 | |  Card 4 | |
| • [o] Solo disponibles   | [Cargar más / Paginación]     |  | +---------+ +---------+ |
+--------------------------+-------------------------------+  | [Botón WhatsApp sutil]  |
                                                              +-------------------------+
```

---

### 3.3 Ficha de Producto (PDP) — Desktop y Móvil

```text
DESKTOP (1440px)                                              MÓVIL (390px)
+----------------------------------------------------------+  +-------------------------+
| Inicio / Anillos / Anillo Banda Satinada (Referencia)    |  | < Volver a Anillos      |
+-----------------------------+----------------------------+  +-------------------------+
| GALERÍA (58%)               | PANEL COMPRA STICKY (42%)  |  | CARRUSEL SWIPEABLE 4:5  |
| +-------------------------+ | [LEY 950]  [PARA REGALAR]  |  | [Foto real SKU pendiente|
| |                         | | Anillo Banda Satinada      |  |  • • • •  (1/4)]        |
| |  [Fotografía real de    | | $240.000 COP (Ejemplo)     |  +-------------------------+
| |   SKU pendiente —       | | Impuestos según DEC-06     |  | [LEY 950] [PARA REGALAR]|
| |   Toma 1: Principal]    | | Descripción sobria 2-3 lin.|  | Anillo Banda Satinada   |
| |                         | |                            |  | $240.000 COP (Ejemplo)  |
| +-------------------------+ | Talla (US/CO) [Guía tallas]|  | Talla     [Guía tallas] |
| [Thumb1][Thumb2][Th3][Th4]  | [5] [6] [7*] [8] [9✗] [10] |  | [5][6][7*][8][9✗][10]   |
|  1:Prod  2:Macro 3:Uso 4:Cj | • Disponible para despacho |  | • Disponible despacho   |
|                             |                            |  | [  AGREGAR AL CARRITO  ]|
|                             | [   AGREGAR AL CARRITO   ] |  | [Consultar por WhatsApp]|
|                             | [Consultar por WhatsApp  ] |  +-------------------------+
|                             |                            |  | ✓ Plata auténtica 950   |
|                             | ✓ Plata auténtica Ley 950  |  | ✓ Empaque marca (DEC-07)|
|                             | ✓ Empaque de marca (DEC-07)|  | ✓ Envíos Colombia       |
|                             | ✓ Envíos a toda Colombia   |  +-------------------------+
|                             |                            |  | [+] Especificaciones    |
|                             | [v] Especificaciones técn. |  | [+] Cuidado de tu plata |
|                             | [+] Cuidado de tu plata    |  | [+] Envíos y garantía   |
|                             | [+] Envíos, cambios y gar. |  +-------------------------+
+-----------------------------+----------------------------+  | COMBÍNALO CON (Scroll)  |
| BLOQUE EMPAQUE (16-empaque-marca.jpeg)                   |  | [Card 1] [Card 2]       |
| COMBÍNALO CON (Cross-sell contextual: 3-4 tarjetas)      |  +-------------------------+
+----------------------------------------------------------+  | Sticky Bottom Bar (móv) |
                                                              | $240.000 [Agregar]      |
                                                              +-------------------------+
```

---

### 3.4 Carrito Slide-Over — Desktop y Móvil

```text
DESKTOP (Drawer derecho 440px sobre overlay grafito 45%)      MÓVIL (Full-screen drawer)
+-------------------------+--------------------------------+  +-------------------------+
|                         | TU BOLSA (2)              [✕]  |  | TU BOLSA (2)       [✕]  |
|                         +--------------------------------+  +-------------------------+
|                         | [Barra envío gratis: solo si   |  | [Info envío DEC-02]     |
|                         |  aplica según DEC-02]          |  +-------------------------+
|                         +--------------------------------+  | [Foto] Anillo Banda 950 |
|   (Contenido de fondo   | [Foto] Anillo Banda Satinada   |  | Talla 7 · Ley 950       |
|    atenuado y bloqueado | Talla 7 · Plata Ley 950        |  | [- 1 +]    $240.000 COP |
|    al scroll)           | [- 1 +]  [Eliminar] $240.000   |  +-------------------------+
|                         +--------------------------------+  | [Foto] Cadena Eslabón   |
|                         | [Foto] Cadena Eslabón Fino     |  | 45 cm · Ley 925         |
|                         | 45 cm · Plata Ley 925          |  | [- 1 +]    $165.000 COP |
|                         | [- 1 +]  [Eliminar] $165.000   |  +-------------------------+
|                         +--------------------------------+  | [x] ¿Es un regalo?      |
|                         | [x] ¿Es un regalo?             |  | [Nota hasta 200 car.]   |
|                         | [Campo dedicatoria 200 car.]   |  | [ ] Ocultar precio      |
|                         | [ ] Ocultar precio en recibo   |  +-------------------------+
|                         +--------------------------------+  | [Código cupón] [Aplicar]|
|                         | [Código de cupón]   [Aplicar]  |  +-------------------------+
|                         +--------------------------------+  | Subtotal   $405.000 COP |
|                         | Subtotal          $405.000 COP |  | Envío   [Por confirmar] |
|                         | Envío     [Calculado checkout] |  | [  FINALIZAR COMPRA   ] |
|                         | [     FINALIZAR COMPRA       ] |  | Seguir explorando       |
|                         | Ver carrito completo           |  +-------------------------+
+-------------------------+--------------------------------+
```

---

### 3.5 Checkout Colombia — Desktop y Móvil

```text
DESKTOP (1440px — 2 columnas: 60% Formulario / 40% Resumen)   MÓVIL (390px)
+----------------------------------------------------------+  +-------------------------+
| [LOGO SVG]            Checkout Seguro · Compra Invitado  |  | [LOGO SVG]  [🔒 Seguro] |
+-----------------------------------+----------------------+  +-------------------------+
| 1. CONTACTO                       | RESUMEN DEL PEDIDO   |  | [v] Ver resumen (2)     |
| Correo electrónico *              | [Miniatura] Item 1   |  |     Total: $405.000 COP |
| Celular / WhatsApp (+57 3XX...) * | [Miniatura] Item 2   |  +-------------------------+
|                                   |                      |  | 1. CONTACTO             |
| 2. IDENTIFICACIÓN Y FACTURACIÓN   | [Cupón]    [Aplicar] |  | Correo * | +57 3XX... * |
| Nombres * | Apellidos *           |                      |  +-------------------------+
| Tipo Doc [CC v] | Número Doc *    | Subtotal    $405.000 |  | 2. IDENTIFICACIÓN       |
| [ ] Factura a empresa (NIT)       | Envío    [Tarifa CO] |  | Nombres / Apellidos     |
|                                   | IVA     [Según DEC6] |  | [CC v] Número documento |
| 3. ENVÍO EN COLOMBIA (DIVIPOLA)   | -------------------- |  | [ ] Factura empresa NIT |
| Departamento * | Ciudad/Mun. *    | TOTAL   $405.000 COP |  +-------------------------+
| Dirección (Calle/Kra #...) *      |                      |  | 3. ENVÍO COLOMBIA       |
| Complemento (Apto/Torre/Casa) *   | 🔒 Pago protegido    |  | Depto * / Ciudad *      |
| Barrio *                          | 💬 ¿Dudas? WhatsApp  |  | Dirección * / Apto *    |
| [ ] Recibe otra persona (Regalo)  |                      |  | Barrio *                |
|                                   |                      |  +-------------------------+
| 4. MÉTODO DE ENVÍO                |                      |  | 4. MÉTODO DE ENVÍO      |
| (•) Envío Nacional [Tarifa DEC-02]|                      |  | (•) Nacional [DEC-02]   |
|                                   |                      |  +-------------------------+
| 5. MÉTODO DE PAGO (DEC-01)        |                      |  | 5. PAGO (Wompi/MP)      |
| (•) PSE / Nequi / Bancolombia     |                      |  | (•) PSE/Nequi ( ) Tarj. |
| ( ) Tarjeta Crédito / Débito      |                      |  +-------------------------+
|                                   |                      |  | [x] Ley 1581 + Términos |
| [x] Acepto Política de Datos      |                      |  | [x] Retracto Ley 1480   |
|     (Ley 1581 de 2012) y Términos |                      |  | [  CONFIRMAR Y PAGAR  ] |
| [ ] Deseo recibir novedades       |                      |  +-------------------------+
| [        CONFIRMAR Y PAGAR        ]                      |
+-----------------------------------+----------------------+
```

---

### 3.6 Confirmación de Pedido (`Thank You Page`) — Desktop y Móvil

```text
DESKTOP (1440px)                                              MÓVIL (390px)
+----------------------------------------------------------+  +-------------------------+
|                     [Ícono Águila / ✓]                   |  |        [✓]              |
|            Gracias por tu compra, [Nombre]               |  | Gracias por tu compra   |
|        Pedido #AB-2026-0001 · [Pago Aprobado]            |  | #AB-2026-0001           |
|   (o badge ámbar sobrio: [Pendiente confirmación PSE])   |  | [Pago Aprobado]         |
+-----------------------------+----------------------------+  +-------------------------+
| DETALLE DE ENTREGA          | RESUMEN DE PIEZAS          |  | QUÉ SIGUE AHORA         |
| • Estado: En preparación    | [Mini] Anillo Banda 950    |  | 1. Confirmación correo  |
| • Dirección DIVIPOLA        | [Mini] Cadena Eslabón 925  |  | 2. Alistamiento/Calidad |
| • Nota de regalo (si aplica)| Subtotal / Envío / Total   |  | 3. Guía por WhatsApp    |
| • Tiempo estimado [DEC-02]  | Método de pago usado       |  +-------------------------+
|                             |                            |  | [Recibir actualizaciones|
| [Recibir actualizaciones por WhatsApp]                   |  |  por WhatsApp]          |
| [Rastrear mi pedido]        | [Volver a la tienda]       |  +-------------------------+
+-----------------------------+----------------------------+  | DETALLE Y RESUMEN       |
| ¿Quieres guardar tus datos para futuras compras?         |  | (Dirección + Piezas)    |
| [Crear contraseña opcional]  [Guardar cuenta]            |  +-------------------------+
+----------------------------------------------------------+  | [Crear cuenta opcional] |
                                                              +-------------------------+
```

---

## 4. Sistema de Diseño Completo (Design Tokens)

### 4.1 Tokens de Color (Paleta Oficial Exacta + Semántica Armonizada)

```css
:root {
  /* === PALETA OFICIAL ÁGUILA BLANCA (coloreshexa.txt) === */
  --color-graphite:        #17191C; /* Negro grafito: fondos oscuros, nav, footer, texto principal */
  --color-pearl:           #F7F6F2; /* Blanco perla: fondo principal y espacios limpios */
  --color-metallic-silver: #C7CBD0; /* Plata metálica: bordes 1px, iconos, emblema sobre oscuro */
  --color-steel-gray:      #555B61; /* Gris acero: textos secundarios, metadatos, labels */
  --color-champagne:       #B7A18A; /* Champagne: acentos exclusivos (Ley 950, hover sutil) */
  --color-ice-silver:      #E8EEF1; /* Plata hielo: tarjetas destacadas, fondos suaves, skeletons */

  /* === SUPERFICIES Y BORDES DERIVADOS === */
  --bg-page:               var(--color-pearl);
  --bg-surface-soft:       var(--color-ice-silver);
  --bg-surface-dark:       var(--color-graphite);
  --border-hairline:       rgba(199, 203, 208, 0.70);
  --border-subtle-dark:    rgba(199, 203, 208, 0.22);
  --border-strong:         rgba(23, 25, 28, 0.28);

  /* === TEXTOS Y CONTRASTE (WCAG AA/AAA) === */
  --text-primary:          var(--color-graphite);       /* ~16.4:1 sobre #F7F6F2 (AAA) */
  --text-secondary:        var(--color-steel-gray);     /* ~6.3:1 sobre #F7F6F2 (AA+) */
  --text-on-dark:          var(--color-pearl);          /* ~16.4:1 sobre #17191C (AAA) */
  --text-muted-on-dark:    var(--color-metallic-silver);/* ~10.8:1 sobre #17191C (AAA) */

  /* === ESTADOS SEMÁNTICOS SOBRIOS (SIN SATURACIÓN ESTRIDENTE) === */
  --state-success-bg:      #EDF3EF;
  --state-success-text:    #254B36;
  --state-warning-bg:      #F5EFE6;
  --state-warning-text:    #6E4F26;
  --state-error-bg:        #F6ECEC;
  --state-error-text:      #7A2E2E;
  --state-info-bg:         var(--color-ice-silver);
  --state-info-text:       var(--color-graphite);
}
```

### 4.2 Tipografía (`Cormorant Garamond` + `Plus Jakarta Sans`)

```css
:root {
  --font-display: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  --font-sans:    'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

  /* Escala Tipográfica */
  --text-hero:    clamp(2.25rem, 4.2vw, 3.75rem); /* 36px -> 60px | line-height 1.08 */
  --text-h1:      clamp(1.875rem, 3vw, 2.75rem);  /* 30px -> 44px | line-height 1.12 */
  --text-h2:      clamp(1.5rem, 2.2vw, 2.125rem); /* 24px -> 34px | line-height 1.18 */
  --text-h3:      clamp(1.25rem, 1.5vw, 1.5rem);  /* 20px -> 24px | line-height 1.25 */
  --text-body-lg: 1.0625rem;                      /* 17px | line-height 1.65 */
  --text-body:    0.9375rem;                      /* 15px | line-height 1.60 */
  --text-sm:      0.8125rem;                      /* 13px | line-height 1.50 */
  --text-eyebrow: 0.6875rem;                      /* 11px | uppercase | tracking 0.18em */
}

.price-cop {
  font-family: var(--font-sans);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.01em;
}
```

### 4.3 Espaciado, Bordes, Elevación y Grillas

```css
:root {
  /* Escala de espaciado base 4px */
  --space-1: 4px;   --space-2: 8px;   --space-3: 12px;  --space-4: 16px;
  --space-5: 20px;  --space-6: 24px;  --space-8: 32px;  --space-10: 40px;
  --space-12: 48px; --space-16: 64px; --space-20: 80px; --space-24: 96px;

  /* Radios arquitectónicos (alta joyería: limpios, sin curvas infantiles) */
  --radius-none: 0px;
  --radius-xs:   2px;
  --radius-sm:   4px;
  --radius-pill: 999px; /* solo para chips de filtro o indicador de cantidad */

  /* Elevación mineral sutil */
  --shadow-none:   none;
  --shadow-card:   0 8px 24px rgba(23, 25, 28, 0.05);
  --shadow-drawer: -12px 0 36px rgba(23, 25, 28, 0.18);
  --shadow-modal:  0 24px 64px rgba(23, 25, 28, 0.24);

  /* Contenedor y transiciones */
  --container-max: 1320px;
  --ease-calm:     cubic-bezier(0.22, 1, 0.36, 1);
  --dur-fast:      180ms;
  --dur-base:      280ms;
}
```

| Breakpoint | Ancho | Columnas | Gutter | Margen Lateral | Uso Principal |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Mobile** | `< 768px` (base `390px`) | 4 | `16px` | `20px` | 2 col categorías/productos, 1 col PDP/checkout, bottom-sheet filtros. |
| **Tablet** | `768px – 1023px` | 8 | `20px` | `32px` | 3 col catálogo, 2 col editorial, drawer filtros. |
| **Desktop** | `>= 1024px` (diseño `1440px`) | 12 | `24px` | `48px` (max `1320px`) | 4 col destacados / 3 col catálogo + sidebar `260px`, PDP `7/5` col, Checkout `7/5` col. |

---

## 5. Especificaciones de Componentes Clave

### 5.1 Header y Barra de Anuncio
- **Barra superior (`#17191C`, `36px`):** Mensaje sobrio único sin marquesinas agresivas (ej. *"Plata auténtica Ley 925 y 950 · Envíos a toda Colombia · [Política de envío por confirmar — DEC-02]"*).
- **Header principal (`#17191C`, `72px` desktop / `60px` móvil, sticky):**
  - Izquierda: Wordmark + emblema SVG limpio en `#F7F6F2` / `#C7CBD0` (reemplaza el JPEG cuadriculado `01`).
  - Centro (Desktop): `Tienda` (abre megamenú), `Anillos`, `Cadenas`, `Collares`, `Para Regalar`, `Cuidado de la Plata`, `Historia`.
  - Derecha: Ícono de búsqueda (abre barra predictiva con sinónimos colombianos: *topos, manilla, gargantilla, argolla*), ícono de bolsa con contador numérico en `#B7A18A` / `#F7F6F2`.
  - Móvil: Botón hamburguesa (`44×44 px`) a la izquierda, logo centrado, búsqueda y bolsa a la derecha.

### 5.2 Megamenú (Desktop) y Drawer Móvil
- **Megamenú Desktop:** Desplegable sobre `#F7F6F2` con borde inferior `1px solid #C7CBD0`:
  - Columna 1: Las 6 categorías principales + `Cuidado y Empaque`.
  - Columna 2: Colecciones (`Alta Pureza 950`, `Esenciales 925`, `Para Regalar`, `Sets y Combinaciones`).
  - Columna 3: Tarjeta editorial destacada (`img/14-editorial-regalo.jpeg` o `img/15-macro-plata.jpeg`) con CTA sobrio.
- **Drawer Móvil:** Panel lateral izquierdo de `88vw` (máx. `340px`) en `#17191C` con texto `#F7F6F2`, acordeones limpios por categoría, acceso rápido a **Guía de Tallas**, **Rastrear Pedido** y **Asesoría por WhatsApp**.

### 5.3 Product Card (Tarjeta de Producto)
- **Regla estricta de imagen:** Mientras no existan fotos reales por SKU (`DEC-08`), muestra un **marco editorial `4:5` en `#E8EEF1` con filete `1px solid #C7CBD0`**, silueta sutil del águila en baja opacidad y etiqueta central clara: **`[Fotografía real de SKU pendiente]`** + sub-etiqueta de toma técnica (`Fondo mineral perla · 4:5`).
- **Regla de badges:** Máximo **2 badges simultáneos**:
  - Esquina superior izquierda: Badge de pureza (`LEY 950` en `#B7A18A` con texto `#17191C`, o `LEY 925` en `#17191C` con texto `#F7F6F2`).
  - Esquina superior derecha (opcional): `Para regalar` o `Nuevo` (en `#F7F6F2` con borde `#C7CBD0`). Si el stock es `0`, se reemplaza por `Agotado`.
- **Bloque de texto:**
  - Nombre de referencia (`Cormorant Garamond` `19px`, máx. 2 líneas).
  - Metadato técnico en 1 línea (`Plus Jakarta Sans` `12px`, `#555B61`): ej. `Acabado satinado · Peso ref. 4.2 g · Tallas 5–10`.
  - Precio en COP (`tabular-nums`, `15px` Medium, `#17191C`) con indicación de ejemplo en mockup (`$240.000 COP · Ref. ejemplo`).

### 5.4 Filtros Facetados (PLP)
- **Desktop:** Columna lateral izquierda fija de `260px` con secciones colapsables (`Ley de Plata`, `Precio COP`, `Talla / Largo` contextual a la categoría, `Acabado`, `Piedra`, toggle `Solo disponibles en stock`).
- **Móvil:** Botón `Filtros (N)` que abre un **Bottom Sheet** al `85vh` con botón inferior fijo `Ver resultados` y `Limpiar filtros`.
- **Chips activos:** Siempre visibles encima de la grilla para desactivar cualquier filtro en 1 toque.

### 5.5 Selector de Talla / Largo + Modal Guía de Tallas
- **Selector:** Botones cuadrangulares (`min-width: 44px`, `height: 44px`, `border-radius: 2px`) con 4 estados claros:
  - *Disponible:* fondo `#F7F6F2`, borde `1px solid #C7CBD0`, texto `#17191C`.
  - *Seleccionado:* fondo `#17191C`, texto `#F7F6F2`, borde `#17191C`.
  - *Hover:* borde `#17191C`.
  - *Agotado:* fondo `#E8EEF1`, texto `#555B61` con línea diagonal sutil; seleccionable para activar **"Avísame cuando vuelva"**.
- **Modal Guía de Tallas Contextual:** Pestañas internas (`Anillos`, `Cadenas y Collares`, `Pulseras`), tabla de equivalencias US/CO en `mm` (diámetro y circunferencia), instrucciones paso a paso sin tecnicismos y botón directo de consulta por WhatsApp si persiste la duda.

### 5.6 Botón WhatsApp Consultivo
- **En PDP:** Botón secundario de borde fino (`1px solid #17191C`) justo debajo de `Agregar al carrito`: *"Consultar esta pieza por WhatsApp"* (prellena nombre de referencia, ley y talla elegida).
- **Flotante global (Desktop/Móvil):** Botón discreto en `#17191C` con borde `#C7CBD0` y texto/ícono `#F7F6F2` (sin verde estridente ni animaciones saltarinas). En móvil PDP se oculta cuando aparece la barra sticky inferior para no tapar el CTA de compra.

### 5.7 Badges de Ley 925 y Ley 950
| Badge | Fondo | Texto | Borde | Uso |
| :--- | :---: | :---: | :---: | :--- |
| **`LEY 950`** | `#B7A18A` (Champagne) | `#17191C` | `1px solid #B7A18A` | Piezas de alta pureza (95% plata pura). Destaca sutilmente en catálogo y PDP. |
| **`LEY 925`** | `#17191C` (Grafito) | `#F7F6F2` | `1px solid #17191C` | Piezas en plata esterlina (92.5% plata pura). Sobrio y de alto contraste. |
| **`PARA REGALAR` / `NUEVO`** | `#F7F6F2` (Perla) | `#555B61` | `1px solid #C7CBD0` | Curaduría secundaria; nunca compite con el badge de ley. |
| **`AGOTADO`** | `#E8EEF1` (Plata hielo) | `#555B61` | `1px solid #C7CBD0` | Reemplaza badges comerciales y deshabilita CTA primario. |

---

## 6. Diseño de Estados (Vacío, Carga, Error y Confirmación)

### 6.1 Estados Vacíos
- **Carrito vacío:** Ícono minimalista de bolsa en `#C7CBD0`, titular *"Tu bolsa está vacía"*, subtítulo *"Explora nuestras piezas en plata ley 925 y 950 diseñadas para permanecer"* y 3 enlaces directos (`Ver Anillos`, `Ver Cadenas`, `Selección Para Regalar`).
- **Búsqueda sin resultados:** Titular *"No encontramos piezas para «[término]»"*, sugerencias de sinónimos colombianos frecuentes (`Anillos`, `Topos / Aretes`, `Cadenas`, `Pulseras`, `Plata Ley 950`) y botón consultivo *"Pregúntanos por WhatsApp si buscas una pieza específica"*.
- **Filtros sin coincidencias:** Mensaje limpio *"Ninguna referencia coincide con estos filtros"* + CTA primario `Limpiar todos los filtros`.

### 6.2 Estados de Carga (Skeletons)
- Superficies en `#E8EEF1` con animación suave de barrido (`#E8EEF1` → `#F7F6F2` → `#E8EEF1`, `1.6s ease-in-out infinite`), respetando exactamente la proporción `4:5` de tarjetas y bloques de texto para lograr `CLS = 0`.
- En botones de acción (`Agregar al carrito`, `Confirmar y pagar`): spinner fino de `16px` + estado deshabilitado para evitar envíos duplicados.

### 6.3 Estados de Error y Recuperación
- **Pago rechazado / expirado (Wompi / Mercado Pago):** Banner sobrio en `--state-error-bg` (`#F6ECEC`) con texto `#7A2E2E`: *"No pudimos confirmar tu pago. Tu selección sigue guardada en tu bolsa"*, botón `Intentar con otro medio de pago` (PSE, Nequi o Tarjeta) y enlace de soporte WhatsApp. Nunca vacía el carrito.
- **Variante sin stock (o agotada durante checkout):** Aviso claro junto a la variante + formulario inline `Avísame cuando vuelva` (correo o celular WhatsApp con consentimiento Ley 1581) + botón `Consultar piezas similares por WhatsApp`.
- **Validación en Checkout Colombia:** Mensajes inline debajo de cada campo con borde `#7A2E2E` y texto específico:
  - Celular: *"Ingresa un número celular colombiano válido de 10 dígitos (ej. 300 123 4567)."*
  - Documento: *"Ingresa tu número de CC, CE o NIT sin puntos ni espacios."*
  - DIVIPOLA: *"Selecciona tu departamento y ciudad para calcular el envío."*
  - Ley 1581: *"Debes aceptar la Política de Tratamiento de Datos Personales para procesar tu pedido."*

### 6.4 Estado de Confirmación de Pedido
- **Variante A — Pago Aprobado:** Badge `--state-success-bg` (`Pago confirmado`), número de pedido legible (`AB-2026-0001`), línea de tiempo visual de 3 pasos (*Confirmado → En preparación → Despachado con guía*), resumen de envío/piezas y CTA destacado `Recibir actualizaciones por WhatsApp`.
- **Variante B — Pendiente de Confirmación (ej. PSE en validación):** Badge `--state-warning-bg` (`Verificando pago PSE`), explicación transparente (*"Estamos esperando la confirmación de tu banco. Te enviaremos un correo apenas se apruebe."*), sin exigir un segundo pago inmediato.

---

## 7. Accesibilidad y Criterios de Calidad Pre-Programación

- **Contraste WCAG:** Todas las combinaciones de texto principal (`#17191C` / `#F7F6F2`, `16.4:1`) y texto secundario (`#555B61` / `#F7F6F2`, `6.3:1`) cumplen AA/AAA. Nunca se usa `#C7CBD0` ni `#B7A18A` como texto pequeño sobre `#F7F6F2`.
- **Navegación por teclado y foco:** Anillo de foco visible `2px solid #B7A18A` con `outline-offset: 2px` en todos los elementos interactivos.
- **Imágenes y activos:** Uso exclusivo de `img/01` a `img/20` (convertidas a WebP/AVIF en Fase 5) y logo SVG vectorizado (`DEC-09`). Prohibición total de los 4 `.jpg` de moodboard.
- **Decisiones pendientes visibles:** Los textos de envío (`DEC-02`), garantía (`DEC-03`), cambios (`DEC-04`), cupón (`DEC-05`), IVA (`DEC-06`) y empaque incluido (`DEC-07`) se mantienen parametrizados hasta aprobación formal del cliente.
