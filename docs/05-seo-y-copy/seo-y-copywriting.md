# Estrategia SEO y Conversion Copywriting — Águila Blanca Joyería

**Proyecto:** Águila Blanca Joyería (`https://aguilablancajoyeria.store/`)  
**Responsable:** Agente 7 — SEO & Conversion Copywriter (`seo-copywriter`)  
**Mercado:** Colombia (`es-CO`) | **Idioma:** Español LATAM | **Moneda:** COP  
**Producto:** Joyería fina en Plata Ley 925 y Plata Ley 950  
**Fecha:** 2026-12-08  

> **Reglas de honestidad comercial aplicadas en este documento:**
> - **Cero promesas no aprobadas:** Toda cifra o condición pendiente de confirmación del cliente (pasarela, tarifas/umbral de envío, garantía, cambios, cupón de bienvenida, IVA, empaque incluido, historia/origen real, contramarca/certificado) se señala explícitamente con marcadores `[Confirmar DEC-XX]` alineados al Registro Maestro en `docs/00-orquestacion/estrategia-consolidada-y-alcance.md`.
> - **Cero datos inventados:** No se fabrican volúmenes de búsqueda numéricos de herramientas no consultadas, ni SKUs ficticios, ni pesos reales no medidos, ni reseñas falsas, ni escasez artificial.
> - **Voz de marca:** Español LATAM (Colombia) sobrio, luminoso, preciso y consultivo, con tratamiento en **"tú"** `[Confirmar trato "tú" vs "usted" DEC-10]` y tagline recomendada *"Pureza en plata. Presencia atemporal."* `[Confirmar tagline DEC-10]`.

---

## 1. Estrategia SEO Inicial y Arquitectura SEO

El objetivo SEO de **Águila Blanca Joyería** en sus primeros 6 meses es captar demanda transaccional y comercial de alta intención en Colombia alrededor de la **plata ley 925 y 950**, posicionándose por claridad técnica (autenticidad, pureza, medidas y cuidado) frente a tiendas de bisutería genérica y joyerías tradicionales con arquitectura web obsoleta.

### 1.1 Estructura de URLs Limpias (Arquitectura Semántica)

Todas las URLs deben usar minúsculas, guiones medios (`-`), sin tildes, sin caracteres especiales y sin extensiones (`.html`).

| Tipo de página | Patrón de URL | Ejemplo real de ruta |
| :--- | :--- | :--- |
| **Home** | `/` | `https://aguilablancajoyeria.store/` |
| **Catálogo general** | `/catalogo` | `/catalogo` |
| **Categoría principal (6)** | `/catalogo/{categoria}` | `/catalogo/anillos`, `/catalogo/cadenas`, `/catalogo/pulseras`, `/catalogo/aretes`, `/catalogo/dijes`, `/catalogo/collares` |
| **Subcategoría** | `/catalogo/{categoria}/{subcategoria}` | `/catalogo/anillos/solitarios`, `/catalogo/aretes/topos` |
| **Categoría auxiliar** *(si aplica)* | `/catalogo/cuidado-y-empaque` | `/catalogo/cuidado-y-empaque` `[Confirmar si se vende aparte DEC-07]` |
| **Colecciones curadas (6)** | `/colecciones/{coleccion}` | `/colecciones/alta-pureza-950`, `/colecciones/esenciales-925`, `/colecciones/para-regalar`, `/colecciones/nuevos-lanzamientos`, `/colecciones/mas-elegidos`, `/colecciones/sets-y-combinaciones` |
| **Ficha de producto (PDP)** | `/producto/{slug-producto}` | `/producto/[tipo]-[nombre-modelo]-plata-[925-o-950]` |
| **Guías / Blog educativo** | `/guias` y `/guias/{slug-articulo}` | `/guias/diferencia-plata-925-y-950` |
| **Páginas institucionales y soporte** | `/{slug}` | `/nosotros`, `/cuidado-de-la-plata`, `/guia-de-tallas`, `/preguntas-frecuentes`, `/contacto` |
| **Páginas operativas y legales** | `/{slug}` | `/rastrear-pedido`, `/politica-de-envios`, `/politica-de-garantia-y-cambios`, `/politica-de-privacidad`, `/terminos-y-condiciones` |

> **Regla de URL de producto:** Mantener `/producto/{slug-producto}` en raíz (sin anidar la categoría dentro de la URL del producto) para evitar contenido duplicado si una joya pertenece a múltiples colecciones o cambia de subcategoría, e incluir la ley (`plata-925` o `plata-950`) al final del slug cuando aporte claridad semántica.

---

### 1.2 Taxonomía Indexable vs. No-Index (Control de Rastreo)

En e-commerce con filtros facetados, el principal riesgo SEO técnico es la indexación masiva de combinaciones vacías o duplicadas (*crawl budget bloat*).

| Tipo de página / URL | Directiva `robots` | Regla `rel="canonical"` | En `sitemap.xml` | Justificación |
| :--- | :--- | :--- | :---: | :--- |
| Home, 6 Categorías, Subcategorías con inventario, 6 Colecciones | `index, follow` | Autorreferencial | **Sí** | Páginas ancla para búsquedas transaccionales. |
| PDPs activas y **PDPs agotadas temporalmente** | `index, follow` | Autorreferencial | **Sí** *(solo activas y agotadas con reposición prevista)* | Mantener PDPs agotadas con CTA *"Avísame cuando vuelva"* protege el posicionamiento ganado. |
| Guías educativas (`/guias/*`), Nosotros, Cuidado, Tallas, FAQ | `index, follow` | Autorreferencial | **Sí** | Captura tráfico informacional y comercial de cola larga. |
| Filtros facetados con parámetros (`?ley=950`, `?precio_min=`, `?talla=7`, `?acabado=`, `?orden=`) | `noindex, follow` | Apuntar a la URL limpia de la categoría/colección base | **No** | Evita miles de URLs duplicadas. *(Excepción futura: solo convertir un filtro en landing indexable si demuestra volumen sostenido, ej. `/colecciones/anillos-plata-950`).* |
| Resultados de búsqueda interna (`/buscar?q=...`) | `noindex, follow` | No aplica | **No** | Contenido dinámico sin valor de aterrizaje orgánico. |
| Paginación de catálogo (`?page=2`, `?page=3`) | `index, follow` | Autorreferencial (`?page=2`) | **No** | Permite que Google descubra todos los productos del catálogo sin concentrar el sitemap en páginas secundarias. |
| Carrito, Checkout, Confirmación, Cuenta, `/rastrear-pedido`, `/admin` | `noindex, nofollow` | No aplica | **No** | Páginas privadas/transaccionales (además bloquear `/admin` y `/api` en `robots.txt`). |
| Páginas legales (Términos, Privacidad) | `noindex, follow` *(o `index, follow`)* | Autorreferencial | **Opcional** | Accesibles desde el footer para cumplimiento legal y confianza (E-E-A-T). |

---

### 1.3 Estrategia de Enlazado Interno (*Internal Linking*)

Arquitectura **Hub-and-Spoke** diseñada para distribuir autoridad desde la Home y las Guías hacia las categorías y fichas de producto (máximo **3 clics** desde la Home hasta cualquier producto):

1. **Home → Hubs principales:** Menú superior limpio hacia las 6 categorías y colecciones prioritarias (`Alta Pureza 950`, `Para Regalar`); bloque educativo de Home enlaza directo a `/colecciones/alta-pureza-950`, `/colecciones/esenciales-925` y `/guias/diferencia-plata-925-y-950`.
2. **Categorías (PLP) ↔ Subcategorías y Colecciones:** Chips horizontales de subcategorías en la parte superior de cada PLP y bloque SEO inferior con enlaces contextuales a la Guía de Tallas (`/guia-de-tallas`), Cuidado de la Plata (`/cuidado-de-la-plata`) y categorías complementarias (ej. de *Dijes* → *Cadenas*).
3. **PDPs → Venta cruzada y soporte:** Breadcrumbs clicables (`Inicio > Categoría > Producto`), módulo *"Combínalo con"* (enlazando productos compatibles, especialmente Dijes ↔ Cadenas) y enlaces a `/guia-de-tallas` y `/cuidado-de-la-plata`.
4. **Guías educativas (`/guias/*`) → Dinero (Categorías/Colecciones):** Cada artículo del blog incluye entre 2 y 4 enlaces internos contextuales con *anchor text* descriptivo hacia categorías, colecciones o guías relacionadas (ej. *"ver anillos en plata ley 950"* en lugar de *"haz clic aquí"*).

---

### 1.4 Datos Estructurados (Schema.org en JSON-LD)

Implementar JSON-LD limpio y validado con Rich Results Test de Google en las siguientes plantillas:

1. **`Organization` + `OnlineStore` (Home / Global):** Nombre oficial, URL, logotipo vectorizado `[Confirmar SVG DEC-09]`, moneda `COP`, área atendida `CO`, canal de contacto (`WhatsApp` / correo oficial) y perfiles sociales (`sameAs`) cuando estén activos.
2. **`BreadcrumbList` (PLP, Colecciones, PDP, Guías):** Refleja la ruta jerárquica exacta para mostrar migas de pan enriquecidas en los resultados de búsqueda.
3. **`Product` + `Offer` en COP (PDP):**
   - Campos obligatorios: `name`, `image[]` (fotos reales del SKU), `description`, `sku` (`AB-[CAT]-[LEY]-[REF]-[VAR]`), `brand` (`Águila Blanca Joyería`), `material` (`Plata Ley 925` o `Plata Ley 950`), `offers` con `priceCurrency: "COP"`, `price`, `availability` (`InStock` o `OutOfStock` reflejando inventario real), `itemCondition: "NewCondition"`, `url`.
   - **Regla ética sobre `AggregateRating` / `Review`:** **NO implementar** marcado de estrellas ni reseñas en el lanzamiento hasta que existan reseñas verificadas de compradores reales (Fase 2, RF-15).
4. **`FAQPage` (Página `/preguntas-frecuentes` y preguntas clave de categorías):** Preguntas y respuestas exactas visibles en pantalla, manteniendo coherencia total con políticas aprobadas y Ley 1480.
5. **`Article` (Guías educativas `/guias/*`):** `headline`, `datePublished`, `dateModified`, `author` (`Águila Blanca Joyería`), `publisher`, `image`.

#### Plantilla base JSON-LD para PDP (`Product` + `Offer` en COP)

```json
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "[Nombre comercial del producto] en Plata Ley [925/950]",
  "image": [
    "https://aguilablancajoyeria.store/media/productos/[slug]-principal.webp",
    "https://aguilablancajoyeria.store/media/productos/[slug]-en-uso.webp"
  ],
  "description": "[Descripción técnica y editorial de 2-3 líneas sin promesas no aprobadas]",
  "sku": "AB-[CAT]-[LEY]-[REF]-[VAR]",
  "material": "Plata Ley [925 / 950]",
  "brand": {
    "@type": "Brand",
    "name": "Águila Blanca Joyería"
  },
  "offers": {
    "@type": "Offer",
    "url": "https://aguilablancajoyeria.store/producto/[slug-producto]",
    "priceCurrency": "COP",
    "price": "[PRECIO_ENTERO_COP]",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "areaServed": {
      "@type": "Country",
      "name": "Colombia"
    }
  }
}
```

---

### 1.5 SEO Técnico y Core Web Vitals (Mobile-First Colombia)

Dado que entre el **87% y 90%** de las compras e-commerce en Colombia ocurren desde dispositivos móviles (a menudo en redes 4G con latencia variable), el rendimiento es tanto un factor SEO como de conversión:

- **Metas Core Web Vitals:** `LCP < 2.5 s` | `INP < 200 ms` | `CLS < 0.1`.
- **Optimización de imágenes (crítico):** Los 20 activos base en `img/` suman ~11.7 MB en JPEG (varios >800 KB). Convertir **todas** las imágenes a **WebP/AVIF** con atributos `width` y `height` explícitos (evita CLS), `srcset` responsivo (`480w`, `768w`, `1200w`, `1600w`), `loading="eager"` + `fetchpriority="high"` únicamente en la imagen del Hero (`05-hero-mobile` en móvil / `04-hero-desktop` en escritorio) y `loading="lazy"` en todo el contenido *below the fold*.
- **Tipografías:** Alojar localmente (self-host) o precargar solo los pesos usados de `Cormorant Garamond` (400, 500, 400i) y `Plus Jakarta Sans` (400, 500, 600) con `font-display: swap`.
- **Renderizado e indexabilidad:** Utilizar **SSR o SSG** (Renderizado del lado del servidor o estático incremental) para Home, Categorías, Colecciones, PDPs y Guías, garantizando que Googlebot reciba HTML completo (títulos, precios en COP, descripciones y JSON-LD) sin depender de ejecución pesada de JavaScript.
- **Internacionalización y metadatos base:** `<html lang="es-CO">`, etiqueta `<link rel="alternate" hreflang="es-CO" href="..." />` y `x-default`, `sitemap.xml` generado dinámicamente y `robots.txt` limpio.

---

### 1.6 SEO Nacional y Local en Colombia

- **Enfoque principal — SEO Nacional Colombia:** Optimizar títulos, encabezados y contenido con semántica natural colombiana: precios en **COP**, mención clara de **envíos a toda Colombia** (Bogotá, Medellín, Cali, Barranquilla, Bucaramanga, Cartagena y municipios) y uso natural de sinónimos locales (**topos**, **candongas**, **manillas**, **argollas**, **gargantillas**, **plata ley 925 y 950**).
- **SEO Local (condicional):**
  - Si la operación es **100% online sin atención presencial** `[Confirmar canal físico vs 100% online DEC-10]`: no crear un perfil de Google Business Profile con dirección ficticia (viola directrices de Google); concentrar la autoridad en SEO orgánico nacional, Google Merchant Center (listados gratuitos de Shopping en COP) y reseñas verificadas en el sitio.
  - Si existe **showroom, taller abierto al público o punto de recogida** `[Confirmar DEC-10]`: crear y verificar **Google Business Profile** con categoría principal *Joyería*, horario real, fotos propias, enlace a `aguilablancajoyeria.store` y Schema `JewelryStore` con dirección verificable.

---

## 2. Mapa de Palabras Clave (Colombia)

> **Nota metodológica:** No se incluyen cifras ficticias de volumen mensual ni dificultad (KD) de herramientas externas no consultadas. En su lugar, se clasifican la **intención**, la **demanda cualitativa estimada en Colombia** (basada en categorías activas y estructura de competidores locales) y la **prioridad de implementación**.

| Cluster / Intención | Palabra Clave Principal | Palabras Clave Secundarias y Sinónimos Colombia | Demanda Cualitativa | Prioridad | Página Destino |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **1. Transaccional — Tienda / Marca General** | joyería en plata 925 Colombia | joyería en plata ley 925 online, tienda de joyas en plata 950 Colombia, joyería plata fina Colombia, comprar plata 925 Colombia | Alta | **P1 (Lanzamiento)** | `/` (Home) |
| **2. Transaccional — Anillos** | anillos en plata 925 Colombia | anillos plata ley 950, anillos de plata minimalistas mujer, argollas en plata 950 Colombia, anillos solitarios en plata, anillos apilables plata | Alta | **P1 (Lanzamiento)** | `/catalogo/anillos` |
| **3. Transaccional — Cadenas** | cadenas de plata 925 Colombia | cadenas en plata ley 950, cadena de plata fina mujer, cadenas de plata hombre Colombia, cadenas delgadas en plata | Alta | **P1 (Lanzamiento)** | `/catalogo/cadenas` |
| **4. Transaccional — Pulseras** | pulseras de plata 925 Colombia | manillas en plata 925, brazaletes en plata 950, pulseras minimalistas de plata, esclavas de plata Colombia | Media-Alta | **P1 (Lanzamiento)** | `/catalogo/pulseras` |
| **5. Transaccional — Aretes** | aretes en plata 925 Colombia | topos en plata 925, candongas en plata ley 925, aretes plata 950, argollas pequeñas plata, ear cuffs plata Colombia | Alta | **P1 (Lanzamiento)** | `/catalogo/aretes` |
| **6. Transaccional — Dijes** | dijes en plata 925 Colombia | dijes plata ley 950, dijes simbólicos en plata, medallones de plata Colombia, dijes para cadena plata | Media | **P1 (Lanzamiento)** | `/catalogo/dijes` |
| **7. Transaccional — Collares** | collares en plata 925 Colombia | gargantillas de plata 925, collar punto de luz plata 925, collares minimalistas plata, collares con dije en plata | Alta | **P1 (Lanzamiento)** | `/catalogo/collares` |
| **8. Comercial — Alta Pureza 950 vs 925** | diferencia entre plata 925 y 950 | plata 925 vs 950 cuál es mejor, qué es plata ley 950, joyas en plata ley 950 Colombia, cómo saber si es plata 925 original | Media-Alta | **P1 (Lanzamiento)** | `/colecciones/alta-pureza-950` y `/guias/diferencia-plata-925-y-950` |
| **9. Comercial — Regalo y Ocasiones CO** | regalos en plata 925 Colombia | joyas de plata para regalar mujer, regalo aniversario plata 925, regalo día de la madre joyería plata, regalo amor y amistad plata, regalo grado plata 950 | Alta *(picos mayo, sep, dic)* | **P1 / Estacional** | `/colecciones/para-regalar` + Guías de regalo |
| **10. Informacional — Tallas y Medidas** | cómo saber mi talla de anillo Colombia | tabla de tallas de anillos en mm, cómo medir un anillo en casa, largos de cadenas de plata 45 cm 50 cm, medida de pulsera muñeca | Alta | **P1 (Lanzamiento)** | `/guia-de-tallas` |
| **11. Informacional — Cuidado y Oxidación** | cómo limpiar plata 925 en casa | por qué se oscurece la plata 925, cómo cuidar joyas de plata 950, cómo guardar joyas de plata para que no se pongan negras | Alta | **P1 (Lanzamiento)** | `/cuidado-de-la-plata` + Blog |
| **12. Informacional — Estilo y Combinaciones** | cómo combinar anillos de plata | layering cadenas de plata, cómo combinar collares minimalistas, joyas de plata para uso diario | Media | **P2 (Mes 2–3)** | `/guias/*` y `/colecciones/sets-y-combinaciones` |

---

## 3. Títulos SEO (Title Tags) y Meta Descripciones

> **Estándares aplicados:** Title Tags entre **48 y 60 caracteres** (marca al final cuando suma claridad); Meta Descripciones entre **135 y 155 caracteres**, orientadas a CTR sin clichés ni promesas no confirmadas.

| Página / Ruta | Title Tag (SEO) | Meta Descripción (SEO) |
| :--- | :--- | :--- |
| **Home** (`/`) | `Águila Blanca Joyería \| Plata Ley 925 y 950 en Colombia` | `Joyería atemporal en plata ley 925 y 950. Anillos, cadenas, aretes, pulseras, dijes y collares con diseño limpio y envíos a toda Colombia.` |
| **Anillos** (`/catalogo/anillos`) | `Anillos en Plata Ley 925 y 950 \| Águila Blanca Colombia` | `Descubre anillos en plata 925 y 950: argollas limpias, solitarios y diseños apilables con guía de tallas clara. Envíos a toda Colombia.` |
| **Cadenas** (`/catalogo/cadenas`) | `Cadenas de Plata Ley 925 y 950 \| Águila Blanca Colombia` | `Cadenas de plata ley 925 y 950 en distintos largos y calibres para usar solas o con dijes. Diseño sobrio y duradero con envíos en Colombia.` |
| **Pulseras** (`/catalogo/pulseras`) | `Pulseras y Brazaletes en Plata 925 y 950 \| Águila Blanca` | `Pulseras, manillas y brazaletes rígidos en plata ley 925 y 950. Piezas atemporales de acabado limpio para uso diario o regalo en Colombia.` |
| **Aretes** (`/catalogo/aretes`) | `Aretes, Topos y Candongas en Plata 925 \| Águila Blanca` | `Aretes en plata ley 925 y 950: topos discretos, candongas minimalistas y diseños colgantes ligeros para cada día. Envíos a toda Colombia.` |
| **Dijes** (`/catalogo/dijes`) | `Dijes en Plata Ley 925 y 950 \| Águila Blanca Colombia` | `Dijes simbólicos y minimalistas en plata ley 925 y 950 para combinar con tus cadenas. Conoce medidas exactas y compatibilidad en cada ficha.` |
| **Collares** (`/catalogo/collares`) | `Collares y Gargantillas en Plata 925 y 950 \| Águila Blanca` | `Collares punto de luz, gargantillas y piezas con dije integrado en plata ley 925 y 950. Elegancia serena pensada para permanecer.` |
| **Alta Pureza 950** (`/colecciones/alta-pureza-950`) | `Joyería en Plata Ley 950 en Colombia \| Águila Blanca` | `Explora nuestra colección en plata ley 950: 95% plata pura, brillo luminoso y siluetas atemporales hechas para perdurar. Envíos en Colombia.` |
| **Esenciales 925** (`/colecciones/esenciales-925`) | `Esenciales en Plata Ley 925 \| Águila Blanca Joyería` | `Piezas versátiles en plata ley 925 creadas para el uso diario. Resistencia, diseño limpio y acabados precisos con despacho a toda Colombia.` |
| **Para Regalar** (`/colecciones/para-regalar`) | `Joyas de Plata para Regalar en Colombia \| Águila Blanca` | `Encuentra regalos en plata ley 925 y 950 para aniversario, cumpleaños o fechas especiales. Asesoría de talla y presentación cuidada.` |
| **Nuevos Lanzamientos** (`/colecciones/nuevos-lanzamientos`) | `Nuevas Joyas en Plata 925 y 950 \| Águila Blanca` | `Conoce los lanzamientos más recientes de Águila Blanca Joyería en plata ley 925 y 950. Diseños contemporáneos disponibles en Colombia.` |
| **Más Elegidos** (`/colecciones/mas-elegidos`) | `Joyas de Plata Más Elegidas \| Águila Blanca Colombia` | `Las piezas favoritas en plata ley 925 y 950 de nuestra comunidad. Anillos, cadenas, aretes y collares de diseño atemporal.` |
| **Sets y Combinaciones** (`/colecciones/sets-y-combinaciones`) | `Sets y Combinaciones en Plata 925 y 950 \| Águila Blanca` | `Combina cadenas, dijes, anillos y pulseras en plata ley 925 y 950 con armonía y sobriedad. Ideas curadas para ti o para regalar.` |
| **Nosotros** (`/nosotros`) | `Nuestra Historia y Filosofía \| Águila Blanca Joyería` | `Conoce la visión de Águila Blanca Joyería: el simbolismo del águila blanca y nuestro compromiso con la transparencia en plata ley 925 y 950.` |
| **Cuidado de la Plata** (`/cuidado-de-la-plata`) | `Cómo Cuidar y Limpiar Plata Ley 925 y 950 \| Águila Blanca` | `Guía práctica para cuidar, limpiar y guardar tus joyas de plata 925 y 950. Aprende por qué se oscurece naturalmente y cómo devolverle el brillo.` |
| **Guía de Tallas** (`/guia-de-tallas`) | `Guía de Tallas de Anillos y Largos de Cadenas \| Águila Blanca` | `Aprende a medir tu talla de anillo en milímetros y elige el largo ideal de cadena o pulsera en Colombia sin equivocarte.` |
| **Preguntas Frecuentes** (`/preguntas-frecuentes`) | `Preguntas Frecuentes sobre Plata, Envíos y Cambios \| Águila Blanca` | `Resuelve tus dudas sobre plata ley 925 y 950, tallas, pagos en Colombia, envíos, cambios, garantía y tus derechos como consumidor.` |
| **Plantilla PDP** (`/producto/{slug}`) | `[Nombre Producto] en Plata Ley [925/950] \| Águila Blanca` | `[Nombre Producto] en plata auténtica ley [925/950]. Acabado [acabado], [medida/peso clave]. Compra segura en COP con envíos a toda Colombia.` |

---

## 4. Textos Completos de la Tienda (Conversion Copywriting)

### 4.1 Home (`https://aguilablancajoyeria.store/`)

#### A. Barra de anuncios superior (Top Bar — Fondo `#17191C`, texto `#F7F6F2`)
- **Versión base (sin condiciones pendientes):**
  > `Plata auténtica ley 925 y 950 · Envíos a toda Colombia · Asesoría personalizada por WhatsApp`
- **Versión condicional si se aprueba envío gratis `[Confirmar umbral DEC-02]`:**
  > `Envío sin costo en compras desde $[MONTO_DEC-02] COP · Plata ley 925 y 950 · Envíos a toda Colombia`

#### B. Hero Principal
- **Eyebrow:** `PLATA LEY 925 Y 950 · COLOMBIA`
- **Titular (H1):** `Pureza en plata. Presencia atemporal.` *(Alternativa editorial: `Joyería en plata ley 925 y 950, diseñada para permanecer.` `[Confirmar tagline DEC-10]`)*
- **Subtítulo:** `Siluetas limpias y precisas en metal noble, creadas para acompañarte con ligereza cada día y cobrar significado en los momentos que importan.`
- **CTA Primario:** `Explorar colecciones`
- **CTA Secundario:** `Conocer Plata 925 y 950`

#### C. Cinta de Beneficios de Marca (4 pilares honestos)
1. **Plata auténtica 925 y 950** — `Cada ficha detalla la ley exacta, las dimensiones y el acabado de la pieza, sin baños sobre bisutería.`
2. **Diseño para permanecer** — `Formas limpias pensadas para combinar con libertad y trascender las tendencias pasajeras.`
3. **Envíos a toda Colombia** — `Despachos asegurados a nivel nacional con seguimiento paso a paso. [Confirmar tiempos y tarifas DEC-02]`
4. **Asesoría directa por WhatsApp** — `Te acompañamos para elegir talla, largo de cadena o el detalle adecuado antes de comprar.`

#### D. Bloque de Categorías (6 Categorías Principales)
- **Eyebrow:** `COLECCIÓN PERMANENTE`
- **Título (H2):** `Explora por categoría`
- **Tarjetas:**
  - **Anillos** — `Argollas limpias, texturas sutiles y solitarios para usar solos o apilados.` → `Ver anillos`
  - **Cadenas** — `Eslabones equilibrados en distintos largos y calibres para llevar cada día.` → `Ver cadenas`
  - **Pulseras** — `Cadenas delicadas y brazaletes rígidos con movimiento sutil en la muñeca.` → `Ver pulseras`
  - **Aretes** — `Topos discretos, candongas y siluetas orgánicas que iluminan el rostro.` → `Ver aretes`
  - **Dijes** — `Símbolos precisos en plata fina para personalizar tus cadenas.` → `Ver dijes`
  - **Collares** — `Puntos de luz y diseños equilibrados listos para elevar cualquier atuendo.` → `Ver collares`

#### E. Bloque Educativo: Plata Ley 925 y Plata Ley 950 (Sobre `15-macro-plata`)
- **Eyebrow:** `TRANSPARENCIA EN EL METAL`
- **Título (H2):** `Metal noble, sin letras pequeñas.`
- **Cuerpo:** `En Águila Blanca trabajamos exclusivamente con plata sólida ley 925 y plata ley 950. Creemos que conocer lo que llevas es parte esencial del lujo real:`
- **Columna 1 — Plata Ley 925 (92,5% plata pura):** `Su aleación de 7,5% le aporta mayor firmeza estructural. Es la elección ideal para cadenas de uso diario, broches, anillos finos y piezas con engastes que acompañan tu ritmo cotidiano.` → `Explorar Esenciales 925`
- **Columna 2 — Plata Ley 950 (95% plata pura):** `Ofrece una pureza superior y un brillo naturalmente más blanco y sereno. La reservamos para piezas de carácter escultórico, ediciones especiales y detalles pensados para perdurar.` → `Explorar Alta Pureza 950`

#### F. Bloque de Colecciones Destacadas
- **Eyebrow:** `CURADURÍA`
- **Título (H2):** `Piezas seleccionadas para cada momento`
- **Subtítulo:** `Descubre nuestras selecciones curadas por pureza, versatilidad o intención de regalo.`
- **3 tarjetas destacadas:**
  1. **Alta Pureza 950** — `La expresión más luminosa de nuestra plata.` → `Ver colección`
  2. **Esenciales 925** — `Siluetas limpias diseñadas para llevar todos los días.` → `Ver colección`
  3. **Para Regalar** — `Detalles atemporales listos para marcar una fecha especial.` → `Ver selección`

#### G. Bloque Editorial: La Historia del Águila Blanca (Sobre `19-historia-aguila` / `20-universo-marca`, fondo `#17191C`)
- **Eyebrow:** `NUESTRO SÍMBOLO`
- **Título (H2):** `La belleza que permanece no necesita levantar la voz.`
- **Cuerpo:** `El águila blanca encarna lo que guía cada pieza que creamos: la pureza del metal, la precisión en cada proporción y la serenidad de una presencia que no pasa de moda. Diseñamos joyería en plata 925 y 950 sin artificios, pensada para acompañarte durante años.`
- **CTA:** `Conocer nuestra historia`

#### H. Bloque Empaque y Regalo (Sobre `14-editorial-regalo` y `16-empaque-marca`)
- **Eyebrow:** `EXPERIENCIA DE ENTREGA`
- **Título (H2):** `Un detalle sobrio, pensado para ser recordado.`
- **Cuerpo:** `Cada pedido se prepara con cuidado para proteger tu joya desde el primer momento y ofrecer una presentación limpia, lista para entregar o conservar.`  
  `[Confirmar qué incluye sin costo cada compra (caja rígida, bolsa, tarjeta de dedicatoria, paño limpiador, certificado) y qué es complemento opcional DEC-07 y DEC-11]`
- **Bullets de regalo:**
  - `Opción de incluir mensaje personal en tarjeta al finalizar tu compra.` `[Confirmar DEC-07]`
  - `Posibilidad de ocultar el precio en el comprobante físico si es un obsequio.`
  - `Asesoría por WhatsApp para elegir talla o largo si no estás seguro.`
- **CTA:** `Explorar selección para regalar`

#### I. Bloque de Confianza y Compra Segura en Colombia
- **Título (H2):** `Compra con claridad y respaldo en Colombia`
- **4 tarjetas sobrias:**
  1. **Pagos locales seguros:** `Paga en pesos colombianos (COP) a través de pasarela certificada con PSE, tarjetas y billeteras digitales. [Confirmar pasarela y métodos finales: Wompi/Mercado Pago/Addi DEC-01]`
  2. **Envíos con seguimiento:** `Despachamos a todo el país con transportadoras confiables y compartimos tu número de guía por correo y WhatsApp. [Confirmar tiempos y tarifas DEC-02]`
  3. **Respaldo y garantía clara:** `Autenticidad garantizada en plata ley 925 y 950, junto a cobertura por defectos de fabricación conforme a nuestra política vigente. [Confirmar plazo y alcance DEC-03]`
  4. **Cambios y derechos claros:** `Política transparente de cambios y cumplimiento integral del Derecho de Retracto (5 días hábiles, Ley 1480 de 2011). [Confirmar plazo de cambio de talla y fletes DEC-04]`

#### J. Bloque de Captura de Leads (Newsletter / Comunidad — Cumplimiento Ley 1581)
- **Eyebrow:** `COMUNIDAD ÁGUILA BLANCA`
- **Título (H2):** `Recibe lanzamientos y guías de cuidado`
- **Subtítulo (Opción A — Sin cupón por defecto):** `Te escribimos solo cuando vale la pena: nuevas piezas en plata 925 y 950, ediciones limitadas y consejos para conservar tus joyas.`
- **Subtítulo (Opción B — Si se aprueba incentivo `[Confirmar DEC-05]`):** `Únete a nuestra comunidad y recibe [Confirmar beneficio de bienvenida DEC-05] en tu primera compra, además de acceso anticipado a nuevas piezas.`
- **Campo de entrada:** `Tu correo electrónico` | **Botón:** `Suscribirme`
- **Checkbox obligatorio (desmarcado por defecto):**
  > `Autorizo a Águila Blanca Joyería el tratamiento de mis datos personales para enviarme novedades y comunicaciones comerciales, de acuerdo con la Política de Tratamiento de Datos Personales (Ley 1581 de 2012). Puedo cancelar mi suscripción en cualquier momento.`

#### K. Diccionario de CTAs Optimizados (Consistencia UI)

| Contexto | Texto del CTA | Nota de tono |
| :--- | :--- | :--- |
| Hero principal | `Explorar colecciones` | Invita sin presionar. |
| Tarjeta de producto (hover/rápido) | `Ver pieza` | Editorial y limpio. |
| PDP — Botón primario | `Agregar al carrito` | Directo y claro. |
| PDP — Variante agotada | `Avísame cuando vuelva` | Captura demanda real. |
| PDP — Asistencia | `Consultar esta pieza por WhatsApp` | Consultivo y contextual. |
| Carrito Slide-Over | `Finalizar compra` | Estándar de alta conversión. |
| Checkout — Pago | `Pagar de forma segura` | Refuerza confianza antes de pasarela. |
| Guía de tallas | `Consultar guía de tallas` | Resuelve objeción en el punto exacto. |

---

### 4.2 Introducciones SEO para las 6 Categorías

Cada categoría incluye un **Copy Superior** (corto, sobre la grilla de productos) y un **Bloque SEO Inferior** (debajo de la grilla para aportar contexto semántico y enlazado interno).

#### 1. Anillos (`/catalogo/anillos`)
- **H1:** `Anillos en Plata Ley 925 y 950`
- **Copy Superior:** `Argollas sobrias, bandas texturizadas y solitarios de perfil limpio diseñados para llevar solos o en combinación. Elige entre la firmeza de la plata ley 925 y la pureza luminosa de la plata ley 950.`
- **Bloque SEO Inferior:** `Nuestra selección de anillos en plata ley 925 y 950 en Colombia reúne siluetas atemporales creadas para el uso cotidiano y ocasiones memorables. Desde anillos delgados apilables hasta solitarios con engaste bisel y bandas satinadas, cada ficha especifica el ancho de banda, el acabado y la ley exacta del metal. Si tienes dudas antes de elegir tu medida, consulta nuestra [Guía de tallas de anillos](/guia-de-tallas) en milímetros o escríbenos por WhatsApp para asesorarte paso a paso. Para conservar su brillo natural con el paso de los años, revisa nuestras recomendaciones en [Cuidado de la plata](/cuidado-de-la-plata).`

#### 2. Cadenas (`/catalogo/cadenas`)
- **H1:** `Cadenas en Plata Ley 925 y 950`
- **Copy Superior:** `La base de cualquier combinación. Eslabones equilibrados, caídas fluidas y distintos largos y calibres en plata auténtica, pensados para usarse solos o acompañar tus dijes favoritos.`
- **Bloque SEO Inferior:** `Las cadenas en plata ley 925 y 950 de Águila Blanca están seleccionadas por su proporción, resistencia de broche y versatilidad. Encontrarás largos clásicos desde 40 cm hasta 60 cm y calibres que van desde cadenas sutiles hasta eslabones con mayor presencia, ideales para crear capas (layering) o combinar con nuestra colección de [Dijes en plata](/catalogo/dijes). Cada ficha detalla el largo exacto, el grosor en milímetros y el tipo de cierre para que elijas con total seguridad. Consulta la caída aproximada según tu estatura en la [Guía de tallas y largos](/guia-de-tallas).`

#### 3. Pulseras (`/catalogo/pulseras`)
- **H1:** `Pulseras en Plata Ley 925 y 950`
- **Copy Superior:** `Movimiento sutil y proporciones limpias en la muñeca. Desde pulseras de eslabones finos hasta brazaletes rígidos y diseños trenzados en plata ley 925 y 950.`
- **Bloque SEO Inferior:** `Descubre pulseras, manillas y brazaletes en plata ley 925 y 950 pensados para complementar tu estilo diario sin excesos. Ya sea que prefieras una pulsera delgada con cadena extensora o un brazalete rígido de acabado pulido o cepillado, cada diseño está pensado para resistir el uso cotidiano y combinarse fácilmente con relojes o con nuestros [Anillos en plata](/catalogo/anillos). En cada ficha encontrarás la medida exacta en centímetros y la ley del metal. Aprende cómo medir tu muñeca correctamente en nuestra [Guía de tallas](/guia-de-tallas).`

#### 4. Aretes (`/catalogo/aretes`)
- **H1:** `Aretes en Plata Ley 925 y 950`
- **Copy Superior:** `Luz serena cerca del rostro. Topos minimalistas, candongas limpias y siluetas colgantes diseñadas para ofrecer ligereza, comodidad y un acabado impecable durante todo el día.`
- **Bloque SEO Inferior:** `Nuestra colección de aretes en plata ley 925 y 950 incluye topos discretos para uso diario, argollas pequeñas, candongas y diseños colgantes de líneas orgánicas. Especificamos con transparencia el diámetro, el peso aproximado y el tipo de cierre de cada par para que sepas exactamente cómo se verán y sentirán puestos. Combínalos con un diseño de nuestra colección de [Collares en plata](/catalogo/collares) para un conjunto equilibrado. *(Por razones de higiene, revisa las condiciones aplicables a aretes en nuestra política de cambios y devoluciones [Confirmar política higiene aretes DEC-04]).*`

#### 5. Dijes (`/catalogo/dijes`)
- **H1:** `Dijes en Plata Ley 925 y 950`
- **Copy Superior:** `Símbolos sobrios y detalles con significado en plata fina, pensados para personalizar tus cadenas y llevar cerca lo que representa tu historia.`
- **Bloque SEO Inferior:** `Los dijes en plata ley 925 y 950 de Águila Blanca transforman una cadena clásica en una pieza personal o en un regalo con intención. En cada ficha te indicamos con total claridad si la pieza incluye o no cadena, sus dimensiones exactas en milímetros y el diámetro interno del pasa-cadena para asegurar compatibilidad con nuestras [Cadenas en plata](/catalogo/cadenas). Explora también nuestra selección [Para regalar](/colecciones/para-regalar) si buscas un obsequio listo para entregar.`

#### 6. Collares (`/catalogo/collares`)
- **H1:** `Collares en Plata Ley 925 y 950`
- **Copy Superior:** `Un punto de luz atemporal. Collares y gargantillas con diseño central o dije integrado en plata ley 925 y 950, listos para elevar cualquier atuendo sin esfuerzo.`
- **Bloque SEO Inferior:** `A diferencia de nuestras cadenas individuales, cada collar de esta categoría integra un detalle protagonista —como puntos de luz en engaste bisel, colgantes minimalistas o gargantillas estructuradas— listo para usar desde el primer momento. Disponibles en plata ley 925 y 950 con largos pensados para reposar con naturalidad sobre la clavícula, son una de las opciones favoritas tanto para autorregalo como para obsequios en fechas especiales. Revisa los largos disponibles en nuestra [Guía de tallas](/guia-de-tallas) o combínalos con nuestros [Aretes en plata](/catalogo/aretes).`

---

### 4.3 Página Nosotros (`/nosotros`) — Estructura Modular

#### Módulo 1: Hero Editorial (Sobre `20-universo-marca`)
- **Eyebrow:** `SOBRE ÁGUILA BLANCA`
- **H1:** `Plata noble, diseño honesto y presencia duradera.`
- **Bajada:** `Creemos en la joyería que no depende del ruido para destacar: piezas en plata ley 925 y 950 concebidas para acompañarte durante años.`

#### Módulo 2: Manifiesto de Marca
> **La belleza que permanece no necesita levantar la voz.**  
> Águila Blanca Joyería nació con una convicción clara: la joyería en plata merece la misma precisión, transparencia y cuidado que las piezas hechas para durar toda la vida.  
> En lugar de perseguir modas pasajeras o esconder la calidad detrás de artificios, elegimos siluetas limpias, acabados cuidados y total claridad sobre cada metal que trabajamos. Cada anillo, cadena, arete o dije está pensado para integrarse con ligereza a tu rutina diaria y adquirir mayor valor con el tiempo.

#### Módulo 3: El Simbolismo del Águila Blanca (Sobre `19-historia-aguila`)
- **H2:** `Por qué el Águila Blanca`
- **3 pilares:**
  - **Pureza:** `La claridad luminosa de la plata fina y la honestidad en cada detalle que compartimos contigo.`
  - **Precisión:** `El cuidado en el trazo, el engaste, la proporción y el acabado de cada pieza.`
  - **Presencia:** `Una elegancia serena y atemporal que acompaña sin abrumar.`

#### Módulo 4: Nuestro Origen y Oficio *(Bloque modular con campos a confirmar por el cliente)*
- **H2:** `Nuestro origen en Colombia`
- **Texto base (completar con hechos verificables):**
  > `Águila Blanca Joyería opera desde [Confirmar ciudad base en Colombia DEC-10], llevando nuestras piezas a hogares en todo el país a través de nuestra tienda oficial [Confirmar si es 100% online o cuenta con punto físico/showroom DEC-10].`  
  > `[Confirmar año de inicio e historia real de fundación / relación con talleres orfebres o curaduría de joyeros aliados DEC-10 — no publicar datos de trayectoria que no sean 100% verificables.]`

#### Módulo 5: Compromiso Técnico con la Plata 925 y 950
- **H2:** `Transparencia en cada pieza`
- **Cuerpo:** `Todas nuestras joyas son elaboradas en plata sólida ley 925 o ley 950. En cada ficha de producto detallamos la ley exacta, las dimensiones aproximadas y el cuidado recomendado. [Confirmar si las piezas llevan contramarca física 925/950 y si se entrega certificado físico o digital DEC-11]`
- **CTA:** `Explorar el catálogo`

---

### 4.4 Página Cuidado de la Plata 925 y 950 (`/cuidado-de-la-plata`)

- **Eyebrow:** `GUÍA DE CONSERVACIÓN`
- **H1:** `Cómo cuidar y limpiar tus joyas de plata ley 925 y 950`
- **Introducción:** `La plata es un metal noble hecho para acompañarte durante años. Conocer su comportamiento natural y dedicarle cuidados sencillos mantendrá su brillo limpio y sereno por mucho más tiempo.`

#### 1. ¿Por qué la plata real se oscurece con el tiempo?
`El oscurecimiento (oxidación o sulfuración superficial) es una reacción química completamente natural de la plata auténtica al entrar en contacto con el aire, la humedad, el pH de la piel o compuestos de azufre presentes en el ambiente. No significa que la joya esté dañada ni que pierda su pureza: de hecho, es un comportamiento característico de la plata fina ley 925 y 950 y es totalmente reversible con una limpieza adecuada.`

#### 2. Hábitos diarios para proteger tus piezas
- **Póntelas al final:** `Aplica perfumes, cremas, bloqueador solar o fijadores antes de ponerte tus joyas y espera a que se absorban por completo.`
- **Evita químicos y agua tratada:** `Retira tus piezas antes de entrar a piscinas (cloro), el mar (salinidad), saunas, termales o al usar productos de limpieza doméstica.`
- **Actividad física:** `El sudor intenso puede acelerar la oxidación superficial; te recomendamos retirar tus joyas antes de entrenar.`
- **Diferencia entre 925 y 950 en el uso:** `La plata ley 950 tiene mayor proporción de plata pura (95%), por lo que es ligeramente más maleable que la ley 925 (92,5%). Evita golpes fuertes o presión innecesaria, especialmente en anillos delgados o brazaletes abiertos.`

#### 3. Cómo limpiar tus joyas de plata en casa (Paso a paso)
1. **Limpieza rutinaria en seco:** `Después de usarlas, frota suavemente cada pieza con un paño de microfibra o paño especial para plata para retirar restos de grasa o humedad. [Confirmar si se incluye paño limpiador en cada compra DEC-07]`
2. **Limpieza suave con agua tibia:** `Si la pieza necesita una limpieza más profunda, sumérgela unos minutos en agua tibia con unas gotas de jabón líquido neutro (sin cloro ni abrasivos).`
3. **Cepillado delicado (opcional):** `En cadenas o zonas con textura, usa un cepillo de cerdas ultra suaves sin presionar en exceso.`
4. **Secado completo:** `Enjuaga con agua limpia y seca muy bien con una toalla suave o paño de microfibra antes de guardarla. Nunca guardes una pieza húmeda.`

> **Importante:** `Evita pasta dental, bicarbonato seco en exceso o químicos abrasivos sobre piezas con acabado satinado, oxidado intencional o con piedras, ya que pueden rayar la superficie o alterar el acabado original.`

#### 4. Cómo guardar tu plata correctamente (Sobre `18-almacenamiento-joyas`)
- `Guarda cada pieza por separado en su estuche individual o en bolsas cerradas para evitar rayones entre joyas y reducir el contacto continuo con el aire.`
- `Conserva tus joyas en un lugar fresco y seco, lejos de la humedad directa del baño.`
- `En cadenas y collares, abrocha el broche antes de guardarlos para evitar nudos.`

- **Bloque de cierre:** `¿Tienes dudas sobre cómo limpiar una pieza específica con piedra o acabado satinado?` → **CTA:** `Consultar por WhatsApp`

---

### 4.5 Página Preguntas Frecuentes — FAQ (`/preguntas-frecuentes`)

*Estructurada para marcado Schema `FAQPage` y alineada con el Estatuto del Consumidor de Colombia (Ley 1480 de 2011) y Ley 1581 de 2012.*

#### Bloque 1: Plata Ley 925, Ley 950 y Autenticidad
1. **¿Todas las joyas de Águila Blanca son en plata sólida?**  
   `Sí. En Águila Blanca Joyería trabajamos exclusivamente con plata ley 925 (92,5% plata pura) y plata ley 950 (95% plata pura). No vendemos bisutería ni bronce con baño de plata. Cada ficha de producto indica de forma explícita la ley de la pieza.`
2. **¿Cuál es la diferencia entre plata ley 925 y plata ley 950?**  
   `La diferencia está en el porcentaje de plata pura de la aleación. La plata ley 925 contiene 92,5% de plata pura y 7,5% de aleación, lo que le da mayor dureza para el uso diario continuo. La plata ley 950 contiene 95% de plata pura y 5% de aleación, ofreciendo mayor pureza y un brillo naturalmente más blanco.`
3. **¿Las piezas traen sello de ley o certificado de autenticidad?**  
   `[Confirmar si las piezas cuentan con contramarca física 925/950 y si el pedido incluye certificado físico y/o digital de autenticidad DEC-11]`
4. **¿La plata se puede oscurecer con el tiempo?**  
   `Sí, es un proceso natural de la plata auténtica por contacto con el aire, la humedad o el pH de la piel. No es un defecto de calidad y puedes devolverle su brillo limpiándola con un paño suave para plata. Consulta nuestra [Guía de cuidado de la plata](/cuidado-de-la-plata).`

#### Bloque 2: Tallas y Medidas
5. **¿Cómo sé cuál es mi talla de anillo o el largo ideal de cadena?**  
   `En cada ficha de producto y en nuestra [Guía de tallas](/guia-de-tallas) encontrarás tablas en milímetros e instrucciones sencillas para medir un anillo que ya uses o calcular la caída de una cadena en centímetros. Si prefieres, escríbenos por WhatsApp y te guiamos antes de comprar.`

#### Bloque 3: Pagos y Facturación en Colombia
6. **¿Qué métodos de pago aceptan?**  
   `Todos nuestros precios están expresados en pesos colombianos (COP). Aceptamos pagos seguros en línea a través de nuestra pasarela certificada [Confirmar pasarela y métodos habilitados: PSE, tarjetas débito/crédito, Nequi, Bancolombia, Addi DEC-01].`
7. **¿Los precios incluyen IVA y emiten factura electrónica?**  
   `[Confirmar régimen tributario (Responsable de IVA 19% con precios IVA incluido vs No responsable de IVA) y procedimiento de emisión de factura electrónica DIAN con CC o NIT DEC-06]`

#### Bloque 4: Envíos y Seguimiento
8. **¿Hacen envíos a toda Colombia y cuánto tarda mi pedido?**  
   `Sí, despachamos a ciudades principales, intermedias y municipios de Colombia desde [Confirmar ciudad de despacho DEC-02]. Los tiempos estimados de alistamiento y entrega son de [Confirmar días hábiles por zona DEC-02], y las tarifas se calculan según tu ciudad en el checkout [Confirmar si existe envío gratis y desde qué monto en COP DEC-02].`
9. **¿Cómo puedo rastrear mi pedido?**  
   `Una vez despachemos tu compra, recibirás un correo electrónico y una notificación con el nombre de la transportadora y tu número de guía. También podrás consultar el estado en cualquier momento en nuestra sección [Rastrear pedido](/rastrear-pedido).`

#### Bloque 5: Garantía, Cambios y Derechos del Consumidor (Ley 1480 de 2011)
10. **¿Qué cubre la garantía de las joyas?**  
    `Garantizamos la autenticidad de la plata ley 925 y 950 de cada pieza. Nuestra garantía por defectos de fabricación tiene una vigencia de [Confirmar plazo exacto de garantía DEC-03] a partir de la entrega. No cubre daños ocasionados por golpes, mal uso, exposición a químicos abrasivos ni la oxidación natural propia de la plata.`
11. **¿Puedo cambiar una talla o solicitar un cambio?**  
    `Sí. Puedes solicitar un cambio de talla o referencia dentro de los [Confirmar plazo en días DEC-04] siguientes a la recepción, siempre que la pieza esté sin uso y en su empaque original. [Confirmar quién asume los fletes de cambio y confirmar restricción por higiene en aretes salvo defecto de fabricación DEC-04]`
12. **¿Cómo aplica el Derecho de Retracto y la Reversión del Pago en Colombia?**  
    `De acuerdo con el artículo 47 de la Ley 1480 de 2011 (Estatuto del Consumidor), cuentas con un plazo máximo de cinco (5) días hábiles contados a partir de la entrega del producto para ejercer tu Derecho de Retracto, devolviendo la pieza en las mismas condiciones en que la recibiste (los costos de transporte de devolución son asumidos por el consumidor según la ley; el reembolso se realiza en los plazos legales vigentes). Asimismo, conforme al artículo 51 de la Ley 1480 y el Decreto 587 de 2016, puedes solicitar la Reversión del Pago cuando se configure alguna de las causales legales aplicables a pagos electrónicos.`

#### Bloque 6: Regalos y Atención Personalizada
13. **¿Cómo llegan empacados los pedidos? ¿Puedo enviarlo como regalo?**  
    `[Confirmar exactamente qué incluye el empaque estándar sin costo —caja rígida, bolsa, paño, tarjeta— DEC-07]. En el carrito puedes marcar la opción "¿Es un regalo?" para añadir una dedicatoria personalizada y solicitar que no se incluya el precio en el comprobante físico.`
14. **¿Cómo protegen mis datos personales?**  
    `Tratamos tu información personal exclusivamente para gestionar tus pedidos, envíos y —solo si nos das autorización expresa— enviarte novedades, cumpliendo la Ley 1581 de 2012 de Protección de Datos Personales en Colombia.`

---

## 5. Plantillas de Fichas de Producto (PDP)

### 5.1 Anatomía Maestra Reutilizable (Todas las Categorías)

```markdown
[Badge Pureza]: Plata Ley [925 / 950]   |   [Badge Estado opcional]: [Nuevo / Destacado / Para regalar]
[H1]: [Tipo de pieza] [Nombre del modelo] en Plata Ley [925 / 950]
[Precio]: $[PRECIO_COP] COP  ([Nota fiscal según DEC-06])

[Descripción breve — 2 a 3 líneas]:
[Frase 1: sensación estética y silueta de la pieza sin adjetivos vacíos.]
[Frase 2: detalle técnico clave — acabado, comodidad o forma de combinarla — y mención natural de la ley 925/950.]

[Selector de variante]: [Talla / Largo / Acabado] + enlace [Guía de tallas]
[Disponibilidad real]: Disponible para despacho | [Solo si stock real <= umbral: Quedan X unidades disponibles]
[CTA Primario]: Agregar al carrito
[CTA Secundario]: Consultar esta pieza por WhatsApp
  → Mensaje prellenado: "Hola, Águila Blanca. Me interesa [Nombre del producto] (Plata Ley [925/950], variante [Variante]). ¿Me puedes ayudar con una consulta?"

[Micro-bloque de confianza]:
- Plata sólida ley [925 / 950] · [Confirmar sello/certificado DEC-11]
- Presentación Águila Blanca · [Confirmar empaque incluido DEC-07]
- Envíos a toda Colombia · [Confirmar tiempos/umbral DEC-02]
```

### 5.2 Plantillas Específicas por Categoría (Especificaciones Reales)

| Categoría | Fórmula de Descripción Corta (Ejemplo estructural) | Campos Obligatorios en Acordeón "Especificaciones Técnicas" | Aviso / Microcopy Obligatorio de Categoría |
| :--- | :--- | :--- | :--- |
| **Anillos** | `Anillo [estilo: banda / solitario / trenzado] en plata ley [925/950] con acabado [pulido espejo / satinado / texturizado]. Diseñado con perfil equilibrado para acompañarte a diario, solo o apilado.` | • **Material:** Plata sólida ley `[925 / 950]`<br>• **Peso aproximado:** `[X,X g]` *(±0,2 g artesanal)*<br>• **Ancho de banda:** `[X,X mm]`<br>• **Acabado:** `[Pulido espejo / Satinado / Texturizado]`<br>• **Piedra:** `[Sin piedra / Tipo, engaste y tamaño en mm]`<br>• **Tallas disponibles:** `[5 a 10 / Ajustable]`<br>• **Qué incluye:** `[Confirmar empaque DEC-07]` | Enlace directo a **Guía de tallas de anillos** junto al selector. |
| **Cadenas** | `Cadena de eslabón [tipo de tejido] en plata ley [925/950] con caída limpia y broche [mosquetón / reasa]. Versátil para llevar sola o combinar con dijes de nuestra colección.` | • **Material:** Plata sólida ley `[925 / 950]`<br>• **Peso aproximado:** `[X,X g]` *(según largo)*<br>• **Largo:** `[40 / 45 / 50 / 55 / 60 cm]` *(+ extensión si aplica)*<br>• **Calibre / Grosor:** `[X,X mm]`<br>• **Acabado:** `[Pulido espejo / Satinado]`<br>• **Tipo de cierre:** `[Mosquetón / Reasa]`<br>• **Qué incluye:** `[Confirmar empaque DEC-07]` | Referencia visual de caída de largos (40 a 60 cm) en **Guía de tallas**. |
| **Pulseras** | `Pulsera [de eslabones / brazalete rígido / trenzada] en plata ley [925/950] con acabado [acabado]. Un trazo sobrio y ligero pensado para aportar presencia sutil en la muñeca.` | • **Material:** Plata sólida ley `[925 / 950]`<br>• **Peso aproximado:** `[X,X g]`<br>• **Largo / Diámetro interno:** `[16–19 cm / Ajustable]` *(indicar extensión si aplica)*<br>• **Grosor / Ancho:** `[X,X mm]`<br>• **Acabado:** `[Pulido / Cepillado / Texturizado]`<br>• **Tipo de cierre:** `[Mosquetón / Abierto rígido / Ajustable]`<br>• **Qué incluye:** `[Confirmar empaque DEC-07]` | Indicar claramente si cuenta con **cadena extensora** (+2/+3 cm). |
| **Aretes** | `Aretes tipo [topo / candonga / colgante] en plata ley [925/950] con acabado [acabado]. Ligeros y precisos, diseñados para iluminar el rostro con comodidad durante todo el día.` | • **Material:** Plata sólida ley `[925 / 950]`<br>• **Peso aproximado (par):** `[X,X g]`<br>• **Dimensiones:** `[Alto × Ancho / Diámetro en mm]`<br>• **Acabado:** `[Pulido espejo / Satinado / Texturizado]`<br>• **Tipo de cierre:** `[Presión / Mariposa / Huggie click / Gancho]`<br>• **Piedra:** `[Sin piedra / Detalle]`<br>• **Qué incluye:** `[Par de aretes + empaque DEC-07]` | Nota clara de higiene: `[Confirmar restricción de cambios en aretes DEC-04]`. |
| **Dijes** | `Dije [símbolo / forma] en plata ley [925/950] con acabado [acabado]. Una pieza significativa de proporciones limpias creada para complementar tu cadena favorita.` | • **Material:** Plata sólida ley `[925 / 950]`<br>• **Peso aproximado:** `[X,X g]`<br>• **Dimensiones:** `[Alto × Ancho en mm]`<br>• **Diámetro interno pasa-cadena:** `[X,X mm]`<br>• **Acabado:** `[Pulido / Satinado / Calado]`<br>• **¿Incluye cadena?:** `No (se vende solo el dije)` *(o `Sí` si aplica)*<br>• **Qué incluye:** `[Confirmar empaque DEC-07]` | **Aviso destacado obligatorio:** *"Esta pieza corresponde únicamente al dije (no incluye cadena). Compatible con cadenas de hasta `[X,X mm]` de grosor."* + módulo *"Combínalo con"* (cadenas compatibles). |
| **Collares** | `Collar en plata ley [925/950] con [punto de luz / dije integrado] en acabado [acabado]. Listo para usar, ofrece un punto focal delicado que eleva cualquier atuendo.` | • **Material:** Plata sólida ley `[925 / 950]`<br>• **Peso aproximado:** `[X,X g]`<br>• **Largo de cadena:** `[40 / 45 / 50 cm]` *(+ extensión si aplica)*<br>• **Dimensión del detalle central:** `[X × X mm]`<br>• **Acabado:** `[Pulido espejo / Satinado]`<br>• **Tipo de cierre:** `[Mosquetón / Reasa]`<br>• **¿Incluye cadena?:** `Sí, pieza completa lista para usar`<br>• **Qué incluye:** `[Confirmar empaque DEC-07]` | Enlace a **Guía de largos** y sugerencia de combinación con aretes o cadenas de otro largo. |

> **Acordeones estándar en toda PDP:**
> - **Cuidado de tu plata:** Resumen de 4 puntos (evitar cloro/perfumes, secar bien, limpiar con paño suave, guardar por separado) + enlace a `/cuidado-de-la-plata`.
> - **Envíos, cambios y garantía:** Resumen con `[Confirmar tiempos/tarifas DEC-02]`, `[Confirmar garantía DEC-03]`, `[Confirmar cambios DEC-04]` y mención al Derecho de Retracto (5 días hábiles, Ley 1480 de 2011).

---

## 6. Plan Editorial (Blog / Guías Educativas — `/guias/`)

12 artículos SEO priorizados para construir autoridad temática (*Topical Authority*) en Colombia alrededor de la plata ley 925 y 950, reducir objeciones de compra y alimentar redes sociales y email marketing.

| # | Prioridad | Título SEO Propuesto (H1) | URL Sugerida | Keyword Objetivo | Intención | Enlace Interno Principal |
| :-: | :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **P1** | Plata ley 925 vs. plata ley 950: diferencias reales y cuál elegir según tu uso | `/guias/diferencia-plata-925-y-950` | diferencia entre plata 925 y 950 | Comercial / Educativa | `/colecciones/alta-pureza-950` y `/colecciones/esenciales-925` |
| 2 | **P1** | Cómo saber tu talla de anillo en Colombia sin equivocarte (guía en milímetros) | `/guias/como-saber-talla-anillo-colombia` | cómo saber mi talla de anillo Colombia | Informacional / Conversión | `/catalogo/anillos` y `/guia-de-tallas` |
| 3 | **P1** | ¿Por qué se oscurece la plata real y cómo devolverle el brillo en casa? | `/guias/por-que-se-oscurece-la-plata` | por qué se oscurece la plata 925 | Informacional / Objeción | `/cuidado-de-la-plata` |
| 4 | **P1** | Cómo elegir el largo de cadena de plata ideal (40, 45, 50, 55 y 60 cm) | `/guias/guia-largos-cadenas-plata` | largos de cadenas de plata | Informacional / Conversión | `/catalogo/cadenas` y `/catalogo/collares` |
| 5 | **P2** | Plata sólida vs. baño de plata: 5 señales para identificar una joya que sí dura | `/guias/plata-solida-vs-bano-de-plata` | cómo saber si es plata 925 original | Comercial / Confianza | `/nosotros` y `/catalogo` |
| 6 | **P2** | Regalos en plata ley 925 y 950 en Colombia: cómo elegir según la ocasión y presupuesto | `/guias/regalos-en-plata-colombia` | regalos en plata 925 Colombia | Comercial / Regalo | `/colecciones/para-regalar` |
| 7 | **P2** | Cómo guardar tus joyas de plata para evitar rayones y retrasar la oxidación | `/guias/como-guardar-joyas-de-plata` | cómo guardar joyas de plata | Informacional | `/cuidado-de-la-plata` |
| 8 | **P2** | Guía de *stacking*: cómo combinar anillos de plata minimalistas con equilibrio | `/guias/como-combinar-anillos-de-plata` | cómo combinar anillos de plata | Inspiracional / Comercial | `/catalogo/anillos` y `/colecciones/sets-y-combinaciones` |
| 9 | **P2** | *Layering* de cadenas y collares en plata: proporciones y largos que siempre funcionan | `/guias/layering-cadenas-collares-plata` | cómo combinar collares de plata | Inspiracional / Comercial | `/catalogo/cadenas` y `/catalogo/collares` |
| 10 | **P3** | Qué regalar en el Día de la Madre: joyas atemporales en plata 925 y 950 | `/guias/regalo-dia-de-la-madre-plata` | regalo día de la madre joyería plata | Estacional (Abril–Mayo) | `/colecciones/para-regalar` y `/catalogo/collares` |
| 11 | **P3** | Joyas en plata para Amor y Amistad y aniversarios: símbolos que trascienden la fecha | `/guias/regalos-plata-amor-y-amistad` | regalo amor y amistad plata Colombia | Estacional (Agosto–Sep) | `/catalogo/dijes` y `/catalogo/anillos` |
| 12 | **P3** | Cómo elegir topos, argollas y aretes en plata 925 para uso diario sin molestias | `/guias/elegir-aretes-plata-uso-diario` | topos en plata 925 Colombia | Comercial / Educativa | `/catalogo/aretes` |

---

## 7. Copys Publicitarios y Redes Sociales

### 7.1 Banco de Anuncios — Meta Ads (Instagram y Facebook)

> **Regla de pauta:** Cero urgencia falsa, cero descuentos inventados y cero promesas de envío gratis o garantía no confirmadas. Usar las piezas visuales aprobadas (`04`, `05`, `12`, `13`, `14`, `15`, `16`) o fotografía real de catálogo cuando esté disponible `[Confirmar fotos reales DEC-08]`.

#### Anuncio 1 — Prospección / Descubrimiento de Marca (Lujo Silencioso)
- **Visual sugerido:** Carrusel o video editorial con `12-editorial-joyeria-en-uso` y `15-macro-plata`.
- **Texto principal:**  
  `La elegancia que permanece no necesita excesos.`  
  `En Águila Blanca Joyería diseñamos piezas atemporales en plata sólida ley 925 y ley 950: siluetas limpias, acabados precisos y total transparencia sobre el metal que llevas.`  
  `Descubre anillos, cadenas, aretes, pulseras, dijes y collares creados para acompañarte cada día. Envíos a toda Colombia.`
- **Titular:** `Joyería en Plata Ley 925 y 950`
- **Descripción:** `Pureza en plata. Presencia atemporal.`
- **CTA:** `Ver catálogo`

#### Anuncio 2 — Educación / Objeción de Autenticidad (925 vs. 950)
- **Visual sugerido:** Toma macro de eslabones/anillos (`15-macro-plata`) con texto limpio en pantalla: *"925 vs. 950: ¿sabes qué plata llevas?"*.
- **Texto principal:**  
  `No toda la plata es igual, y no debería haber dudas sobre lo que compras.`  
  `• Plata Ley 925: 92,5% plata pura. Mayor firmeza para piezas de uso diario.`  
  `• Plata Ley 950: 95% plata pura. Pureza superior y brillo naturalmente más blanco.`  
  `En Águila Blanca trabajamos exclusivamente con plata sólida —sin baños sobre bisutería— y te mostramos las medidas y la ley exacta en cada ficha.`
- **Titular:** `Plata auténtica 925 y 950 en Colombia`
- **Descripción:** `Conoce cada detalle antes de comprar.`
- **CTA:** `Explorar colecciones`

#### Anuncio 3 — Ocasión de Regalo (Gift-Ready Colombia)
- **Visual sugerido:** `14-editorial-regalo` o video corto de apertura de estuche *(ajustado al empaque real confirmado en `DEC-07`)*.
- **Texto principal:**  
  `Un regalo sobrio trasciende la fecha.`  
  `Si buscas un detalle duradero en plata ley 925 o 950 para aniversario, cumpleaños o una ocasión especial, te ayudamos a elegir la pieza y la talla o el largo adecuado.`  
  `Agrega una dedicatoria personal en el carrito y recíbelo en cualquier ciudad de Colombia. [Confirmar detalle de empaque incluido DEC-07]`
- **Titular:** `Regalos atemporales en plata fina`
- **Descripción:** `Asesoría de talla por WhatsApp.`
- **CTA:** `Ver ideas para regalar`

#### Anuncio 4 — Remarketing / Consideración Suave (Visitantes de PDP / Carrito)
- **Visual sugerido:** Fotografía limpia de la pieza visitada (Catálogo Dinámico DPA) o `13-editorial-detalle`.
- **Texto principal:**  
  `¿Te quedó alguna duda sobre la talla, el largo o el acabado de la pieza que viste?`  
  `En nuestra tienda encuentras la guía de medidas en milímetros y las especificaciones completas de cada joya en plata ley 925 y 950. Y si prefieres una recomendación directa, nuestro equipo te atiende por WhatsApp sin compromiso.`
- **Titular:** `Tu pieza en plata 925 y 950 te espera`
- **Descripción:** `Compra segura en COP · Envíos en Colombia.`
- **CTA:** `Volver a la tienda` *(o `Enviar mensaje` para campaña de cierre por WhatsApp)*

---

### 7.2 Guiones Cortos — TikTok e Instagram Reels (30–45 segundos)

#### Guión 1: "Plata 925 vs. 950 en 30 segundos" *(Educativo / Autoridad)*
- **0–3 s (Gancho visual + voz en off):** Plano macro de dos piezas sobre piedra clara.  
  *Voz:* `"¿Cuál es la diferencia real entre plata ley 925 y plata ley 950?"`
- **3–18 s (Desarrollo):** Corte limpio a cadena/anillo en uso y luego a pieza insignia 950.  
  *Voz:* `"La plata 925 tiene 92,5% de plata pura y un 7,5% de aleación que le da mayor resistencia: es perfecta para cadenas, broches y piezas que usas todos los días. La plata 950 tiene 95% de plata pura: es aún más noble, con un brillo naturalmente más blanco."`
- **18–28 s (Diferenciador):** Plano del sitio web mostrando ficha con ley y medidas.  
  *Voz:* `"En Águila Blanca trabajamos con ambas leyes en plata sólida —nunca baño— y te decimos exactamente cuál estás llevando."`
- **28–33 s (Cierre / CTA):** Logotipo limpio sobre `#17191C`.  
  *Voz:* `"Explora la colección en aguilablancajoyeria.store."`

#### Guión 2: "Por qué se oscurece la plata real (y por qué es buena señal)" *(Objeción / Confianza)*
- **0–3 s (Gancho):** Toma de un paño limpiador devolviendo el brillo a una joya de plata.  
  *Voz:* `"Si alguien te dice que la plata real nunca se oscurece, desconfía."`
- **3–20 s (Desarrollo):** Toma de manos limpiando suavemente un collar y guardándolo en su estuche.  
  *Voz:* `"La plata auténtica ley 925 y 950 reacciona de forma natural al aire, la humedad o el pH de la piel. No es un daño: es prueba de que es metal noble y vuelve a su brillo original en segundos con un paño suave."`
- **20–30 s (Cierre / CTA):**  
  *Voz:* `"Guarda este video para cuidar tus joyas y lee nuestra guía completa en el enlace del perfil."`

#### Guión 3: "Cómo saber tu talla de anillo en casa en 1 minuto" *(Utilidad / Conversión)*
- **0–3 s (Gancho):** Regla milimetrada y un anillo sobre superficie perla.  
  *Voz:* `"¿Quieres comprar un anillo online sin adivinar tu talla? Haz esto en un minuto."`
- **3–22 s (Desarrollo):** Demostración real midiendo el diámetro interno (sin incluir los bordes).  
  *Voz:* `"Toma un anillo que te quede cómodo en ese dedo, ponlo sobre una regla y mide solo el diámetro interno en milímetros. Luego busca esa medida en nuestra tabla en la web."`
- **22–32 s (Cierre / CTA):**  
  *Voz:* `"Si estás entre dos tallas o es un regalo sorpresa, escríbenos por WhatsApp y te ayudamos a elegir."`

#### Guión 4: "El silencio de los detalles" *(ASMR / Estética / Empaque)*
- **0–5 s (Gancho):** Sonido real y limpio de abrir la caja rígida grafito sobre piedra travertino (sin música estridente). Texto en pantalla: `Pureza en plata. Presencia atemporal.`
- **5–20 s (Desarrollo):** Planos lentos en luz natural: textura de la piedra, reflejo sutil de eslabones en plata, broche cerrando con precisión, tarjeta sobria. `[Ajustar a elementos reales del empaque confirmados en DEC-07]`
- **20–25 s (Cierre):** Texto en pantalla: `Plata Ley 925 y 950 · Envíos a toda Colombia · aguilablancajoyeria.store`.

---

### 7.3 Anuncios Google Search Ads (Responsive Search Ads — RSA)

#### Grupo 1: Joyería en Plata 925 y 950 Colombia (Genérico / Alta Intención)
- **Titulares (máx. 30 car.):**
  1. `Joyería en Plata 925 y 950` (26)
  2. `Águila Blanca Joyería CO` (24)
  3. `Plata Sólida Ley 925 y 950` (26)
  4. `Diseño Atemporal en Plata` (25)
  5. `Envíos a Toda Colombia` (22)
  6. `Anillos, Cadenas y Aretes` (25)
  7. `Asesoría por WhatsApp` (21)
  8. `Compra Segura en COP` (20)
- **Descripciones (máx. 90 car.):**
  1. `Piezas atemporales en plata ley 925 y 950. Especificaciones claras y envíos en Colombia.` (88)
  2. `Sin baños ni bisutería. Descubre anillos, cadenas, aretes y collares hechos para durar.` (87)
  3. `¿Dudas con tu talla o largo? Consulta nuestra guía en línea o escríbenos por WhatsApp.` (86)

#### Grupo 2: Categorías Principales (Anillos / Cadenas / Aretes / Collares)
- **Titulares (máx. 30 car.):**
  1. `Anillos en Plata 925 y 950` (26)
  2. `Cadenas de Plata Ley 925` (24)
  3. `Aretes y Topos en Plata` (23)
  4. `Collares Punto de Luz Plata` (27)
  5. `Guía de Tallas y Medidas` (24)
  6. `Águila Blanca Joyería` (21)
- **Descripciones (máx. 90 car.):**
  1. `Anillos, cadenas, aretes y collares en plata sólida 925 y 950 con acabado impecable.` (84)
  2. `Conoce la ley, medidas y peso aproximado en cada ficha. Despachos a toda Colombia.` (82)

#### Grupo 3: Regalos en Plata Colombia
- **Titulares (máx. 30 car.):**
  1. `Regalos en Plata 925 y 950` (26)
  2. `Joyas de Plata para Regalar` (27)
  3. `Detalles que Permanecen` (23)
  4. `Incluye Dedicatoria Personal` (28)
  5. `Te Ayudamos a Elegir Talla` (26)
  6. `Envíos a Toda Colombia` (22)
- **Descripciones (máx. 90 car.):**
  1. `Sorprende con joyería fina en plata ley 925 y 950. Presentación cuidada lista para dar.` (87)
  2. `¿No sabes qué talla elegir? Escríbenos por WhatsApp y te asesoramos según tu presupuesto.` (88)

- **Extensiones sugeridas (Sitelinks):** `Colección Plata 950` | `Esenciales Plata 925` | `Selección Para Regalar` | `Guía de Tallas y Cuidado`.

---

### 7.4 Plantillas de Respuesta Consultiva — WhatsApp Business

> **Tono:** Cercano, sereno, respetuoso y sin presión comercial. Si el cliente escribe de *"usted"*, adaptar las plantillas a *"usted"* `[Confirmar trato base DEC-10]`.

#### 1. Bienvenida / Primer contacto
> Hola, gracias por escribir a **Águila Blanca Joyería**.  
> Cuéntame qué pieza estás buscando (anillo, cadena, pulsera, aretes, dije o collar) o si necesitas ayuda con una talla o un regalo, y con gusto te asesoro.

#### 2. Consulta llegada desde una PDP (Producto específico)
> Hola, gracias por tu interés en **[Nombre del producto]** en **Plata Ley [925/950]**.  
> Esta pieza tiene **[medida / peso / acabado clave]** y su valor es de **$[Precio] COP**.  
> ¿Te gustaría que revisemos la talla o el largo ideal para ti, o quieres que te comparta más detalles antes de pedirla?

#### 3. Asesoría de talla de anillo
> Con gusto te ayudo a encontrar tu talla sin margen de error.  
> La forma más precisa es tomar un anillo que te quede cómodo en ese dedo, apoyarlo sobre una regla y medir el **diámetro interno en milímetros** (solo el espacio interior, sin contar los bordes).  
> Si me envías una foto o la medida en milímetros, te indico de inmediato tu talla exacta. También puedes ver nuestra guía aquí: `https://aguilablancajoyeria.store/guia-de-tallas`

#### 4. Asesoría de largo de cadena o collar
> Para elegir el largo de cadena, esta referencia suele ayudar mucho:  
> • **40 cm:** Cerca del cuello (estilo gargantilla).  
> • **45 cm:** Justo sobre la clavícula (el largo más versátil y habitual).  
> • **50 cm:** Un poco debajo de la clavícula (ideal para usar con dijes o en capas).  
> • **55–60 cm:** Caída media sobre el pecho.  
> ¿La vas a usar sola o con algún dije? Así te recomiendo también el calibre más equilibrado.

#### 5. Recomendación para regalo según presupuesto
> Qué buen detalle. Para recomendarte las mejores opciones en plata ley 925 o 950, cuéntame tres cosas rápidas:  
> 1. ¿Para quién es y qué ocasión celebran?  
> 2. ¿Suele usar piezas discretas/minimalistas o con más presencia?  
> 3. ¿En qué rango de presupuesto en COP te gustaría moverte?  
> Con eso te comparto 2 o 3 opciones curadas con enlace directo.

#### 6. Confirmación de pedido y próximos pasos
> Hola **[Nombre]**, confirmamos que recibimos tu pedido **#[Número de pedido]** en **Águila Blanca Joyería**.  
> Ya estamos revisando y preparando tu pieza con todo el cuidado. El tiempo estimado de entrega a **[Ciudad]** es de **[Confirmar días hábiles DEC-02]**.  
> Apenas la entreguemos a la transportadora te comparto por aquí tu número de guía para que puedas hacer seguimiento.

#### 7. Notificación de despacho con número de guía
> Hola **[Nombre]**, tu pedido **#[Número de pedido]** ya salió rumbo a **[Ciudad]**.  
> • **Transportadora:** `[Nombre transportadora]`  
> • **Número de guía:** `[Número de guía]`  
> • **Enlace de seguimiento:** `[URL de rastreo]`  
> Cualquier duda durante el trayecto, escríbeme por este mismo chat.

#### 8. Seguimiento post-entrega y cuidado de la plata
> Hola **[Nombre]**, veo que tu pedido **#[Número de pedido]** ya fue entregado. Espero que la pieza te haya encantado.  
> Te comparto nuestra guía rápida para conservar el brillo de tu plata ley 925 y 950 durante años: `https://aguilablancajoyeria.store/cuidado-de-la-plata`  
> Si necesitas algo más o tienes alguna pregunta sobre tu joya, estoy aquí para ayudarte.

---

## 8. Matriz de Validación Pre-Publicación (Decisiones Pendientes del Cliente)

Antes de pasar estos textos a producción en `aguilablancajoyeria.store`, reemplazar los marcadores `[Confirmar DEC-XX]` una vez el cliente apruebe las siguientes decisiones:

| Marcador | Qué textos actualiza directamente |
| :--- | :--- |
| **`DEC-01`** | Bloque de confianza en Home, FAQ de pagos y Google/Meta Ads (pasarela y métodos exactos: PSE, Nequi, Tarjetas, Addi). |
| **`DEC-02`** | Barra superior de anuncios, bloque de envíos en Home/PDP, FAQ de envíos y plantilla WhatsApp de confirmación (ciudad base, tiempos hábiles, tarifas y si hay envío gratis). |
| **`DEC-03`** | Bloque de confianza Home, acordeón PDP y FAQ de garantía (plazo exacto de cobertura por defectos de fabricación). |
| **`DEC-04`** | Acordeón PDP, intro SEO de Aretes y FAQ de cambios (plazo cambio de talla, fletes y política de higiene en aretes). |
| **`DEC-05`** | Bloque de suscripción/Newsletter en Home (activar Opción A sin cupón u Opción B con beneficio de bienvenida). |
| **`DEC-06`** | Nota de impuestos junto al precio en PDP y FAQ de facturación DIAN (IVA incluido vs No responsable de IVA). |
| **`DEC-07`** | Bloque Empaque/Regalo en Home, "Qué incluye" en PDP, FAQ de empaque y guión de Reels de unboxing. |
| **`DEC-08`** | Sustitución de placeholders de PDP con SKUs, pesos, medidas, precios COP y fotos reales del inventario inicial. |
| **`DEC-10`** | Página Nosotros (ciudad base, año/historia real, canal 100% online vs punto físico), aprobación final del tagline y trato *"tú"* vs *"usted"*. |
| **`DEC-11`** | Micro-bloque de confianza en PDP, página Nosotros y FAQ de autenticidad (contramarca física `925`/`950` y certificado físico/digital). |
