# Estrategia de Marca y Dirección Creativa — Águila Blanca Joyería

**Proyecto:** E-commerce Oficial — Águila Blanca Joyería  
**Dominio objetivo:** `https://aguilablancajoyeria.store/`  
**Mercado inicial:** Colombia (Español LATAM · Moneda: COP)  
**Categoría:** Joyería fina contemporánea en Plata Ley 925 y Plata Ley 950  
**Responsable:** Agente 3 — Brand Strategist / Director Creativo  
**Estado:** Fase 1 — Estrategia y Dirección Creativa (sujeta a validación de supuestos con el cliente)

---

## Resumen Ejecutivo

**Águila Blanca Joyería** se posiciona en Colombia como una casa de **lujo silencioso accesible** especializada en joyería atemporal de **plata ley 925 y plata ley 950**. La auditoría de los 24 activos visuales y de la paleta oficial en `coloreshexa.txt` revela una dirección estética madura, minimalista y arquitectónica —dominada por piedra travertino, mármol blanco, blanco perla (`#F7F6F2`), negro grafito (`#17191C`) y plata pulida (`#C7CBD0`)— que la aleja de la bisutería masiva y de la joyería tradicional recargada.

Esta estrategia sistematiza esa identidad para que el sitio web, las redes sociales, WhatsApp Business y el empaque hablen con una sola voz: **sobria, luminosa, precisa y confiable**, sin clichés publicitarios ni escasez artificial. Además, identifica **hallazgos técnicos críticos** sobre los archivos actuales (entre ellos un logo JPEG con fondo cuadriculado incrustado y una imagen de referencia de terceros con marca ajena) que deben resolverse antes de producción.

---

## 1. Auditoría de Activos Visuales Existentes

### 1.1 Auditoría de la Paleta Oficial (`coloreshexa.txt`)

La paleta oficial definida por el cliente es altamente coherente con el posicionamiento de lujo silencioso y permite construir una interfaz editorial con contraste accesible (WCAG AA/AAA) cuando se respeta su jerarquía de uso.

| Nombre Oficial | Código Hex | Rol Oficial (`coloreshexa.txt`) | Token CSS Sugerido | Proporción de Uso Sugerida | Regla de Contraste (WCAG) |
| :--- | :---: | :--- | :--- | :---: | :--- |
| **Blanco perla** | `#F7F6F2` | Fondo principal y espacios limpios | `--color-pearl` | **55% – 60%** | Base principal. Texto `#17191C` logra ratio **~16.4:1 (AAA)**; `#555B61` logra **~6.3:1 (AA+)**. |
| **Negro grafito** | `#17191C` | Fondos oscuros, navegación y footer | `--color-graphite` | **20% – 25%** | Header, footer, bloques de contraste, empaque y tipografía principal sobre claro. Texto `#F7F6F2` sobre `#17191C` logra **~16.4:1 (AAA)**. |
| **Plata hielo** | `#E8EEF1` | Fondos suaves y tarjetas destacadas | `--color-ice-silver` | **10%** | Tarjetas de producto, bloques de confianza, tablas de cuidado y fondos alternos de sección. |
| **Gris acero** | `#555B61` | Textos secundarios y componentes | `--color-steel-gray` | **5% – 8%** | Subtítulos, descripciones, metadatos de producto (ley 925/950, peso, medidas) e íconos secundarios sobre `#F7F6F2` o `#E8EEF1`. |
| **Plata metálica** | `#C7CBD0` | Detalles, iconos y elementos de marca | `--color-metallic-silver` | **3% – 5%** | Filetes divisorios (1px), bordes de tarjetas, emblema sobre fondo `#17191C`. **No usar como texto sobre `#F7F6F2`** (bajo contraste). |
| **Champagne** | `#B7A18A` | Acentos exclusivos y detalles puntuales | `--color-champagne` | **1% – 3%** | Etiquetas sutiles ("Plata Ley 950", "Edición Firma", "Ideal para regalo"), estados hover delicados y detalles de empaque. Usar con texto `#17191C` o como acento decorativo; evitar texto blanco pequeño sobre `#B7A18A`. |

> **Nota de dirección de color:** Nunca sustituir `#17191C` por negro puro `#000000` ni `#F7F6F2` por blanco clínico `#FFFFFF` en superficies amplias; la calidez mineral del blanco perla y la profundidad suave del grafito son el núcleo sensorial de la marca.

---

### 1.2 Inventario Completo y Evaluación de las 24 Imágenes en `img/`

Se inspeccionaron visual y técnicamente los 24 archivos ubicados en `d:\aguilasblancajoyeria\img\`. Se dividen en **20 activos del kit principal (`01` a `20`, `.jpeg`)** y **4 archivos de referencia/moodboard (`.jpg`)**.

| # | Archivo | Dimensiones (px) | Peso | Descripción Visual Auditada | Uso Recomendado en E-commerce / Canales | Estado y Observaciones Técnicas |
| :-: | :--- | :---: | :---: | :--- | :--- | :--- |
| 1 | `01-logo-aguila-blanca.jpeg` | 1024 × 1024 | 696.6 KB | Logotipo principal: águila frontal simétrica con alas desplegadas y pecho geométrico entrelazado en tono plata-blanco + texto `ÁGUILA BLANCA` (serif clásica) y `JOYERÍA` (sans geométrica con tracking amplio). | Cabecera, portada de catálogo, certificados, papelería y pie de página (tras vectorizar). | **BLOQUEANTE:** Tiene un **fondo cuadriculado falso de transparencia incrustado en el JPEG**. No es utilizable directamente en web ni impresión. **Requiere vectorización inmediata a SVG** y exportación en PNG transparente (versiones plata sobre oscuro y grafito sobre claro). |
| 2 | `02-isotipo-aguila.jpeg` | 1024 × 1024 | 379.3 KB | Isotipo lineal geométrico de águila frontal simétrica con plumaje detallado y garras, en plata metálica sobre fondo sólido `#17191C`. | Sellos de marca medianos, portada de historias destacadas, empaque (hot stamping plata), pantalla de carga, marcas de agua sutiles. | **Requiere SVG:** Convertir a SVG limpio con trazos uniformes para escalar sin compresión JPEG. Coherente con `01` y `03`. |
| 3 | `03-icono-aguila.jpeg` | 1024 × 1024 | 393.9 KB | Versión simplificada del águila frontal con trazos más gruesos y menos líneas internas sobre fondo `#17191C`. | **Favicon**, ícono de app/PWA, foto de perfil de WhatsApp Business, Instagram y TikTok, punzón o sello de autenticidad en formatos pequeños (< 48 px). | **Requiere SVG + Favicon set:** Excelente reducción óptica; exportar a `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` (180×180) y `512×512`. |
| 4 | `04-hero-desktop.jpeg` | 1376 × 768 | 605.8 KB | Composición horizontal sobre losa de piedra travertino: cadenas de eslabones en plata, tres anillos apilados (uno con piedra oscura), brazalete rígido abierto y escultura desenfocada de águila blanca al fondo derecho. Amplio espacio negativo a la izquierda. | **Hero principal de Home (Desktop)**. El tercio izquierdo libre permite titular serif + subtítulo + CTA con alta legibilidad sin tapar las joyas. | **Listo tras optimización:** Convertir a WebP/AVIF (< 150 KB). Validar que las piezas mostradas sean representativas del catálogo inicial. |
| 5 | `05-hero-mobile.jpeg` | 928 × 1152 | 486.3 KB | Composición vertical minimalista sobre superficie perla texturizada (`#F7F6F2`): cadena fina de plata y anillo solitario con engaste bisel en la mitad inferior; mitad superior limpia. | **Hero principal de Home (Mobile)** y fondo para Stories/Reels de lanzamiento. | **Listo tras optimización:** Convertir a WebP/AVIF (< 110 KB). Proporción vertical 4:5 ideal para mobile-first. |
| 6 | `06-categoria-anillos.jpeg` | 1024 × 1024 | 392.6 KB | Cinco anillos de plata minimalistas (argolla satinada, trenzado, solitario bisel, argolla pulida, delgado con piedra) en diagonal sobre superficie perla. | Tarjeta de categoría **Anillos** en Home y banner de colección. | **Aprobado (optimizar a WebP).** Alta coherencia con paleta y estilo minimalista. |
| 7 | `07-categoria-cadenas.jpeg` | 1024 × 1024 | 430.8 KB | Cadena fina de eslabones y cadena trenzada enrolladas en círculos concéntricos sobre piedra alabastro clara. | Tarjeta de categoría **Cadenas** en Home. | **Observación de diferenciación:** Visualmente **muy similar a `08-categoria-pulseras.jpeg`** (mismo encuadre, misma piedra, misma forma concéntrica). Recomendar reemplazo futuro por una toma que muestre caída/largo de cadena o contraste de eslabones (ej. tipo `04` o `15`). |
| 8 | `08-categoria-pulseras.jpeg` | 1024 × 1024 | 434.4 KB | Pulsera fina de eslabones con broche tipo langosta visible a la derecha y brazalete delgado trenzado sobre piedra alabastro clara. | Tarjeta de categoría **Pulseras** en Home. | **Aprobado con nota:** Funciona bien por el broche visible, pero vigilar su cercanía visual con `07` en la grilla de categorías (no colocarlas contiguas si es posible, o reemplazar una en sesión fotográfica real). |
| 9 | `09-categoria-aretes.jpeg` | 1024 × 1024 | 452.6 KB | Cuatro pares de aretes en plata (candongas trenzadas, topos bisel, gotas orgánicas, colgantes largos tipo hilo con esferas) alineados sobre piedra alabastro. | Tarjeta de categoría **Aretes** en Home. | **Aprobado (optimizar a WebP).** Muestra excelente variedad de siluetas dentro de la misma línea estética. |
| 10 | `10-categoria-dijes.jpeg` | 1024 × 1024 | 465.2 KB | Cinco dijes simbólicos en plata (concha, rosa de los vientos, corazón liso, llave, medallón calado) sobre piedra alabastro. | Tarjeta de categoría **Dijes** en Home. | **Aprobado (optimizar a WebP).** Aporta versatilidad emocional para regalos. |
| 11 | `11-categoria-collares.jpeg` | 1024 × 1024 | 504.0 KB | Collar delicado en plata con piedra solitaria en bisel dispuesto suavemente sobre piedra alabastro. | Tarjeta de categoría **Collares** en Home. | **Aprobado (optimizar a WebP).** Diferencia claramente "Collares" (con punto focal/dije) frente a "Cadenas" (sin dije). |
| 12 | `12-editorial-joyeria-en-uso.jpeg` | 928 × 1152 | 825.6 KB | Retrato editorial en luz natural: mujer con suéter tejido blanco perla luciendo collar solitario, tres anillos apilados y pulsera multicadena en plata. | Bloque editorial "Joyería para todos los días" en Home, PDP (referencia de escala en uso) y pauta/feed de Instagram. | **Aprobado (comprimir fuerte a WebP, actualmente pesa 825 KB).** Transmite exactamente el arquetipo de elegancia serena. |
| 13 | `13-editorial-detalle.jpeg` | 928 × 1152 | 864.1 KB | Retrato close-up de la misma modelo en tejido negro grafito (`#17191C`), destacando topo bisel y collar solitario en alto contraste. | Bloque editorial de contraste / lookbook / sección "Elegancia atemporal" y anuncios de retargeting. | **Aprobado (comprimir a WebP, pesa 864 KB).** Demuestra versatilidad de la plata sobre tonos oscuros. |
| 14 | `14-editorial-regalo.jpeg` | 928 × 1152 | 737.9 KB | Caja rígida negro grafito entreabierta con interior negro aterciopelado y collar solitario, acompañada de cinta satinada perla y sello de lacre plateado. | Sección **Regalos / Gift Guide**, módulo de "Listo para regalar" en Home y carrito. | **Observación de marca:** El sello de lacre tiene un motivo botánico (hoja) en lugar del águila. Útil como ambientación inicial, pero el empaque físico real debe unificarse con el ícono oficial del águila. |
| 15 | `15-macro-plata.jpeg` | 1376 × 768 | 452.3 KB | Fotografía macro extrema de eslabones ovalados en plata pulida sobre superficie perla. | Bloque de **Calidad y Materialidad (Plata Ley 925 y 950)** en Home y páginas informativas. | **Aprobado (optimizar a WebP).** Excelente recurso visual para respaldar el discurso de pureza, brillo y acabado. |
| 16 | `16-empaque-marca.jpeg` | 928 × 1152 | 807.4 KB | Mockup de empaque de marca: caja rígida grafito con filete plateado e ícono de águila en tapa, bolsa boutique negra con asas en espiga crema/champagne y tarjeta perla con borde plateado sobre travertino. | Sección **Experiencia de Empaque / Unboxing** y fichas de producto (bloque "Qué incluye tu compra"). | **ALERTA DE VALIDACIÓN:** (1) Confirmar con el cliente si este empaque ya existe físicamente o es una referencia conceptual (no prometer un empaque que aún no se produce). (2) El águila impresa en la tapa es una silueta en vuelo distinta al isotipo frontal `02/03`; unificar en producción real. |
| 17 | `17-cuidado-joyas.jpeg` | 1200 × 896 | 781.1 KB | Collar de plata sobre paño limpiador blanco/plata hielo junto a estuche abierto grafito. | Página y modal de **Guía de Cuidado de la Plata 925 y 950**. | **Aprobado (optimizar a WebP).** Confirmar si el paño limpiador se incluye en cada compra o se vende aparte. |
| 18 | `18-almacenamiento-joyas.jpeg` | 1200 × 896 | 863.6 KB | Estuche grafito abierto con cojín gris perla guardando collar, paño limpiador doblado debajo y cinta satinada con sello plateado. | Segunda imagen de la **Guía de Cuidado y Almacenamiento** y correos post-compra. | **Aprobado (optimizar a WebP).** Nota menor: mismo sello botánico que `14`. |
| 19 | `19-historia-aguila.jpeg` | 1376 × 768 | 376.8 KB | Águila blanca en vuelo sereno entre nubes luminosas y neblina perla, alas completamente extendidas. | Banner principal de **Nuestra Historia / El Simbolismo del Águila Blanca** y portada de manifiesto. | **Aprobado (optimizar a WebP).** Gran fuerza simbólica sin caer en agresividad; comunica claridad, elevación y pureza. |
| 20 | `20-universo-marca.jpeg` | 1376 × 768 | 715.0 KB | Escultura de águila en metal cepillado plateado sobre placa de mármol blanco acompañada de anillos martillados/lisos, cadena con dije cúbico y brazalete cepillado. | Sección **Universo Águila Blanca / Sobre Nosotros** en Home y encabezado de prensa/institucional. | **Aprobado (optimizar a WebP).** Pieza ancla que conecta el símbolo del águila con el lenguaje escultórico de las joyas. |
| 21 | `estetica general.jpg` | 1200 × 1200 | 101.0 KB | Escalones arquitectónicos blancos con aretes y collar escultóricos en plata pulida y sombras duras. | **Solo moodboard interno** de dirección de arte (inspiración para futuras sesiones de producto). | **NO PUBLICAR EN WEB:** Archivo de referencia externa (nomenclatura fuera del kit `01–20`, derechos y pertenencia a catálogo no confirmados). |
| 22 | `fotografia de producto.jpg` | 491 × 500 | 13.9 KB | Anillo doble unido por cadena con piedras sobre tela satinada blanca. | **Solo moodboard interno** (referencia de iluminación suave sobre textil). | **NO PUBLICAR EN WEB:** Resolución insuficiente (491×500 px, 13.9 KB), compresión alta y producto/derechos no confirmados. |
| 23 | `presentacion.jpg` | 1024 × 1024 | 76.7 KB | Cajas negras tipo gaveta con logotipo estampado de **"JAIRO JEWELRY"**. | **Solo referencia interna** de estructura de caja tipo gaveta. | **PROHIBIDO PUBLICAR:** Contiene marca de un tercero (**"JAIRO JEWELRY"**). Eliminar del directorio público de despliegue (`public/img`) antes de producción. |
| 24 | `simbolo de marca.jpg` | 1024 × 1024 | 26.8 KB | Silueta blanca minimalista de águila de perfil en vuelo sobre fondo negro puro `#000000`. | **Solo archivo histórico/conceptual** (alternativa de emblema). | **INCONSISTENCIA DE IDENTIDAD:** No coincide con el águila frontal simétrica de `01`, `02` y `03`. No mezclar ambos símbolos en la tienda ni en redes; definir el sistema frontal (`01/02/03`) como oficial salvo instrucción contraria del cliente. |

### 1.3 Acciones Técnicas Prioritarias Derivadas de la Auditoría

1. **Vectorización obligatoria del sistema de marca (`01`, `02`, `03`):** Generar maestros en `.svg`, `.pdf` (impresión) y `.png` con canal alfa real en 3 variantes cromáticas: **Plata (`#C7CBD0`/`#F7F6F2`) sobre oscuro**, **Grafito (`#17191C`) sobre claro**, y **Monocromo para grabado/hot stamping**.
2. **Limpieza del repositorio de despliegue:** Separar los 4 archivos de moodboard (`estetica general.jpg`, `fotografia de producto.jpg`, `presentacion.jpg`, `simbolo de marca.jpg`) en una carpeta interna no pública (p. ej. `assets-referencia/`) para evitar que `presentacion.jpg` ("JAIRO JEWELRY") llegue a producción.
3. **Optimización de rendimiento web:** Las 20 imágenes del kit suman ~11.7 MB en JPEG (varias superan los 800 KB). Convertirlas a **WebP y AVIF** con tamaños responsivos (`480w`, `768w`, `1200w`, `1600w`) para cumplir Core Web Vitals (`LCP < 2.5s`) en redes móviles 4G en Colombia.
4. **Plan de fotografía real de catálogo:** Las imágenes `04`–`20` son excelentes activos editoriales y de categoría, pero cada SKU real en la tienda deberá fotografiarse siguiendo la guía de la Sección 6.3 para garantizar fidelidad 1:1 con la pieza que recibe el cliente.

---

## 2. Plataforma de Marca

### 2.1 Propósito
**Acompañar momentos significativos y la elegancia cotidiana con piezas honestas de plata ley 925 y 950 diseñadas para permanecer.**

### 2.2 Visión
Consolidarse como una de las casas digitales de joyería en plata más admiradas de Colombia y Latinoamérica, reconocida por su diseño atemporal, la transparencia en la pureza de sus metales y una experiencia de compra tan cuidada como cada pieza que entrega.

### 2.3 Misión
Diseñar, curar y llevar a todo Colombia joyería fina en plata ley 925 y 950 con estética contemporánea y sobria, combinando claridad técnica sobre los materiales, presentación lista para regalar y una asesoría cercana que haga de cada compra una decisión segura y memorable.

### 2.4 Valores de Marca

| Valor | Qué significa en Águila Blanca | Cómo se demuestra al cliente |
| :--- | :--- | :--- |
| **Pureza** | Honestidad total en el metal y en la forma. | Especificación clara de ley (`925` o `950`), peso aproximado, acabados y cuidados reales en cada ficha de producto. |
| **Precisión** | Atención obsesiva al detalle, las proporciones y el acabado. | Diseño limpio sin excesos, guías de talla claras, fotografías nítidas y control de calidad antes de cada despacho. |
| **Presencia** | Elegancia serena que no necesita gritar para ser notada. | Piezas versátiles que elevan tanto un atuendo diario como una ocasión especial, acompañadas de un empaque sobrio. |
| **Atemporalidad** | Resistencia a las modas pasajeras. | Colecciones pensadas para usarse durante años y combinarse entre sí, priorizando la durabilidad sobre el volumen efímero. |
| **Cercanía respetuosa** | Trato cálido, profesional y transparente en cada punto de contacto. | Asesoría genuina por WhatsApp y web, tiempos de envío honestos en Colombia y políticas claras sin letra pequeña. |

### 2.5 Arquetipo de Marca

- **Arquetipo principal — El Gobernante Sereno (70%):** Representa estándar, orden, distinción, confianza y autoridad estética. No impone ostentación ni distancia fría; lidera desde la calma, el criterio impecable y la solidez de lo bien hecho.
- **Arquetipo secundario — El Sabio / Creador (30%):** Aporta maestría técnica, claridad educativa (explicar sin tecnicismos vacíos la diferencia entre plata 925 y 950, cómo cuidarla y cómo elegir tallas) y sensibilidad escultórica en cada línea.

### 2.6 El Simbolismo del Águila Blanca

El **Águila Blanca** no es un adorno decorativo: es la metáfora central de la marca.
- **Pureza:** El blanco luminoso evoca la claridad natural de la plata fina recién pulida y la transparencia con la que se relaciona la marca con su comunidad.
- **Precisión:** La visión aguda y el trazo simétrico del emblema reflejan la exactitud de cada engaste, eslabón y proporción.
- **Presencia:** Las alas extendidas simbolizan porte, carácter y seguridad silenciosa: una joya que acompaña sin abrumar.
- **Elevación atemporal:** Mirar desde lo alto implica trascender lo pasajero; diseñar piezas que conservan su vigencia más allá de una temporada.

---

## 3. Propuesta de Valor Diferenciada (Mercado Colombia)

En Colombia, quien busca joyería en plata online suele enfrentarse a dos extremos frustrantes:
1. **Tiendas de bisutería o "baño de plata"** con estética saturada, ofertas agresivas permanentes y poca transparencia sobre la durabilidad real del metal.
2. **Joyerías tradicionales** con sitios web anticuados, precios poco claros, atención lenta o estética rígida que no conecta con el estilo de vida contemporáneo.

**Águila Blanca Joyería ocupa el espacio intermedio de alto valor: lujo silencioso en plata auténtica, nativo digital y con estándar de boutique.**

### Los 4 Pilares de Diferenciación

1. **Claridad real en Plata Ley 925 y Plata Ley 950:**  
   Explicamos con transparencia qué compra el cliente y por qué importa:
   - **Plata Ley 925 (92,5% plata pura + 7,5% aleación):** Mayor firmeza estructural, ideal para uso diario continuo, cadenas, anillos con engaste, broches y piezas con detalle fino.
   - **Plata Ley 950 (95% plata pura + 5% aleación):** Pureza superior y brillo ligeramente más blanco y luminoso, valorada en piezas de autor, argollas y ediciones especiales de mayor nobleza metálica.
2. **Estética arquitectónica y atemporal:**  
   Siluetas limpias pensadas para apilar, combinar y llevar del día a la noche —de una camiseta blanca o suéter perla a un traje negro grafito— sin quedar obsoletas la siguiente temporada.
3. **Experiencia pensada para autorregalo y regalo:**  
   Desde la presentación cuidada y la guía para elegir talla/largo sin error, hasta la opción de dedicatoria y asesoría directa por WhatsApp para elegir el detalle exacto.
4. **Compra digital sin fricción en Colombia (COP):**  
   Precios transparentes en pesos colombianos, medios de pago locales confiables, información clara de envíos nacionales y acompañamiento real antes y después de la compra *(condiciones específicas de envío, tiempos y garantía sujetas a confirmación del cliente en la Sección 7)*.

---

## 4. Personalidad, Tono y Narrativa de Marca

### 4.1 Rasgos de Personalidad
Si Águila Blanca fuera una persona, sería alguien **sereno, observador, refinado y confiable**: habla con claridad, elige bien cada palabra, conoce a fondo su oficio, nunca presiona para vender y cuida los pequeños gestos.

| Dimensión | Águila Blanca ES | Águila Blanca NO ES |
| :--- | :--- | :--- |
| **Estética verbal** | Sobria, precisa, evocadora con medida | Barroca, cursi, exagerada o llena de adjetivos vacíos |
| **Relación con el cliente** | Cercana, respetuosa, consultiva | Invasiva, urgente, paternalista o fría |
| **Autoridad** | Técnica y clara (explica con sencillez) | Pedante o llena de jerga inaccesible |
| **Emoción** | Sereno orgullo, significado duradero | Euforia artificial, drama o manipulación por miedo a perderse algo |

### 4.2 Guía de Voz y Tono (Español LATAM — Colombia)

- **Tratamiento recomendado:** **"Tú"** natural y elegante para web, redes sociales y correos (ej. *"Encuentra la pieza que te acompaña cada día"*), con flexibilidad a **"Usted"** en WhatsApp únicamente si el cliente inicia la conversación tratándonos de usted. *(Validar preferencia final con el cliente).*
- **Puntuación y ritmo:** Frases limpias, de longitud media-corta. Evitar signos de exclamación repetidos (`¡¡¡...!!!`), MAYÚSCULAS SOSTENIDAS en párrafos y exceso de emojis (máximo 1–2 sobrios en WhatsApp/redes cuando aporten claridad; 0 emojis en titulares de la web).
- **Cero escasez falsa y cero clichés:** Prohibido usar temporizadores falsos, mensajes de "¡ÚLTIMAS 2 UNIDADES!" inventados, "¡NO TE QUEDES SIN EL TUYO!", "¡LO MÁS VIRAL!" o descuentos permanentes tachados que erosionen el valor de la plata fina.

### 4.3 Tabla Práctica: Qué Decir vs. Qué Evitar

| Contexto | Qué Decir (Voz Águila Blanca) | Qué Evitar |
| :--- | :--- | :--- |
| **Hero / Bienvenida** | *Plata ley 925 y 950 diseñada para permanecer.* | *¡Las joyas más espectaculares y virales de Colombia!* |
| **Descripción de producto** | *Anillo solitario en plata ley 925 con acabado pulido a espejo y engaste bisel de perfil bajo. Ligero para uso diario y fácil de combinar.* | *Hermoso anillo súper top que te hará brillar como nunca antes!!* |
| **Disponibilidad / Stock** | *Piezas en producción limitada. Disponible para despacho inmediato.* | *¡CORRE QUE SE AGOTAN! Solo quedan 3 en todo el país 🔥🔥🔥* |
| **Precio y valor** | *Inversión duradera en plata fina. Precio en COP.* | *¡Ganga imperdible! ¡Aprovecha esta locura de precios!* |
| **Regalo** | *Un detalle sobrio, listo para entregar y pensado para perdurar.* | *¡El regalo perfecto que dejará a todos con la boca abierta!* |
| **WhatsApp / Asesoría** | *Hola, gracias por escribir a Águila Blanca. Cuéntame qué pieza o talla buscas y con gusto te asesoro.* | *Holaaa!! 😍✨ Qué gusto tenerte por acá, cuéntame qué te antoja hoy!!* |
| **Cuidados de la plata** | *La plata fina puede oscurecerse de forma natural con el tiempo; guárdala seca en su estuche y límpiala con un paño suave para devolverle su brillo.* | *Nunca se daña ni cambia de color pase lo que pase.* *(Falso técnicamente).* |

### 4.4 Narrativa Corta de Marca (Manifiesto para "Sobre Nosotros")

> **La belleza que permanece no necesita levantar la voz.**  
> Águila Blanca nació con una convicción simple: la joyería en plata merece la misma precisión, nobleza y cuidado que las piezas hechas para durar toda la vida.  
> Inspirados en la pureza y la serenidad del águila blanca, trabajamos con plata ley 925 y 950 en siluetas limpias y atemporales. Cada anillo, cadena o dije está pensado para acompañarte con ligereza en lo cotidiano y cobrar valor en los momentos que importan.  
> Sin excesos. Sin artificios. Solo metal noble, diseño honesto y presencia duradera.

---

## 5. Mensajes Clave y Arquitectura de Copy

### 5.1 Propuestas de Tagline / Eslogan

Se proponen 3 opciones alineadas al posicionamiento y una **recomendación principal**:

1. **Opción Principal Recomendada:**  
   **`Pureza en plata. Presencia atemporal.`**  
   *Por qué funciona:* Conecta directamente los dos pilares centrales del Águila Blanca (pureza del metal 925/950 y presencia duradera), es breve, suena natural en español LATAM y convive con elegancia junto al logotipo serif.
2. **Opción Alternativa 2 (más poética/editorial):**  
   **`Plata noble, diseñada para permanecer.`**  
   *Ideal si el cliente prioriza el foco en materialidad y longevidad sobre el simbolismo.*
3. **Opción Alternativa 3 (más breve/impacto digital):**  
   **`Elegancia serena en plata fina.`**  
   *Ideal para biografías de Instagram, meta-descripciones y pauta de reconocimiento.*

### 5.2 Mensajes Clave por Sección y Punto de Contacto

#### A. Home (Portada `aguilablancajoyeria.store`)
- **Titular Hero (H1):** *Joyería en plata ley 925 y 950, diseñada para permanecer.*
- **Subtítulo Hero:** *Siluetas limpias y atemporales creadas para acompañarte cada día con ligereza, brillo y precisión.*
- **CTA Principal:** `Explorar colecciones` · **CTA Secundario:** `Conocer nuestra plata`
- **Cinta de propuesta de valor (3–4 micro-mensajes):**
  - `Plata auténtica ley 925 y 950`
  - `Diseño atemporal para uso diario`
  - `Presentación cuidada lista para regalar` *(sujeto a validación de empaque)*
  - `Envíos a toda Colombia`

#### B. Colecciones (6 Categorías del Kit Visual)
| Categoría | Titular Corto | Micro-descripción de Colección (1 línea) |
| :--- | :--- | :--- |
| **Anillos** | *Precisión en cada línea* | Argollas limpias, texturas sutiles y solitarios en plata 925 y 950 pensados para usar solos o apilados. |
| **Cadenas** | *La base de todo estilo* | Eslabones equilibrados y caídas versátiles en distintos largos y calibres para llevar cada día. |
| **Pulseras** | *Movimiento sutil en la muñeca* | Desde cadenas delicadas hasta brazaletes rígidos minimalistas con acabado pulido o cepillado. |
| **Aretes** | *Luz serena cerca del rostro* | Topos discretos, candongas limpias y siluetas orgánicas diseñadas para ofrecer ligereza y porte. |
| **Dijes** | *Símbolos que cuentan tu historia* | Piezas significativas en plata fina para personalizar tus cadenas y guardar recuerdos cerca. |
| **Collares** | *Un punto de luz atemporal* | Diseños equilibrados con detalles sutiles que elevan cualquier atuendo sin esfuerzo. |

#### C. Empaque y Regalo
- **Titular Empaque:** *Cada pieza llega como merece ser recibida.*
- **Mensaje Empaque:** *Nuestras joyas se entregan en una presentación sobria diseñada para proteger la plata desde el primer día y convertir cada apertura en un momento especial.* *(Ajustar detalle de caja, bolsa, paño y tarjeta según confirmación del cliente).*
- **Titular Regalo:** *El detalle que trasciende la fecha.*
- **Mensaje Regalo:** *Si buscas un obsequio sobrio y duradero, te ayudamos a elegir la pieza, el largo o la talla ideal y a incluir una nota personal.*

#### D. Confianza, Materialidad y Cuidado
- **Titular Plata 925 y 950:** *Metal noble, sin letras pequeñas.*
- **Mensaje Materialidad:** *Trabajamos exclusivamente con plata ley 925 y plata ley 950. En cada ficha encontrarás la ley exacta, las dimensiones y recomendaciones claras para conservar su brillo natural durante años.*
- **Mensaje Asesoría:** *¿Dudas con tu talla o con el largo de una cadena? Escríbenos por WhatsApp y te guiamos paso a paso.*

---

## 6. Dirección Artística y Guía de Aplicación Visual

### 6.1 Sistema Cromático y Reglas de Aplicación

- **Modo predominante (Light Editorial):** El 80%+ de la experiencia web ocurre sobre `#F7F6F2` (Blanco perla) y `#E8EEF1` (Plata hielo) con tipografía en `#17191C` (Negro grafito) y `#555B61` (Gris acero). Esto hace que la plata pulida y las fotografías sobre piedra respiren con limpieza.
- **Bloques de contraste (Dark Signature):** Reservar `#17191C` (Negro grafito) para la barra de anuncios superior, el footer, secciones editoriales clave (como "El Simbolismo del Águila Blanca" o "Plata Ley 950") y la identidad del empaque. Sobre este fondo, el emblema se aplica en `#C7CBD0` (Plata metálica) o `#F7F6F2` (Blanco perla).
- **Acento Champagne (`#B7A18A`):** Usarlo con máxima moderación (máximo 1–2 puntos focales por pantalla): badges de "Plata 950", subrayados finos de navegación activa o acento en tarjetas de regalo. El exceso de champagne vuelve la interfaz beige y le resta frescura a la plata.
- **Bordes y divisores:** Preferir líneas ultra-finas de `1px solid #C7CBD0` (o con opacidad 40–60%) y radios de esquina mínimos (`0px` a `4px`) para mantener un aire arquitectónico de alta joyería, evitando tarjetas excesivamente redondeadas o sombras difusas pesadas.

### 6.2 Sistema Tipográfico (Armonizado con `01-logo-aguila-blanca.jpeg`)

El logotipo oficial combina una **serif romana clásica con contraste elegante** (`ÁGUILA BLANCA`) y una **sans-serif geométrica en mayúsculas con espaciado amplio** (`JOYERÍA`). La web debe honrar exactamente esa dupla:

| Rol | Familia Recomendada (Google Fonts / Web) | Alternativa de Respaldo | Pesos | Estilo y Uso |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Títulos Editoriales (H1, H2, Citas)** | **`Cormorant Garamond`** | `Playfair Display` o `Cinzel` *(solo para sellos cortos en mayúsculas)* | Regular (400), Medium (500), Italic (400i) | Títulos de Hero, nombres de colección, manifiesto de marca. Tracking ligeramente ajustado (`-0.01em` a `0`), interlineado `1.1–1.2`. |
| **UI, Subtítulos, Navegación y Cuerpo** | **`Plus Jakarta Sans`** | `Inter` o `DM Sans` | Light (300), Regular (400), Medium (500), SemiBold (600) | Navegación, botones, fichas de producto, precios en COP, tablas técnicas y párrafos. |
| **Etiquetas / Eyebrows (estilo `JOYERÍA`)** | **`Plus Jakarta Sans`** (Mayúsculas) | `Montserrat` | Medium (500) | `11px–12px`, `letter-spacing: 0.16em–0.20em`, color `#555B61` o `#B7A18A`. Replica el ADN del subtítulo del logo. |

- **Regla para precios en COP:** Usar `font-variant-numeric: tabular-nums` en `Plus Jakarta Sans` Regular/Medium, formato claro de Colombia sin decimales innecesarios: `$185.000 COP` (o `$185.000` dentro de tarjetas con indicador de moneda visible en el sitio).

### 6.3 Estilo Fotográfico y Dirección de Arte

Basado en el lenguaje visual ya establecido en `04`–`20`:
1. **Iluminación:** Luz natural lateral suave y difusa, con reflejos limpios y controlados sobre el metal (nunca flash frontal duro ni destellos artificiales añadidos en edición).
2. **Superficies y props:** Piedra travertino, mármol blanco veteado, alabastro mate, yeso mineral perla (`#F7F6F2`), terciopelo/cartón texturizado grafito (`#17191C`) y tejidos naturales (punto acanalado crema o negro mate). Evitar flores recargadas, espejos desordenados o fondos de colores saturados.
3. **Encuadre y aire:** Dejar entre 30% y 45% de espacio negativo en fotos editoriales y de hero para permitir composición limpia de texto. En fotos de producto (PDP), mantener relación uniforme `1:1` o `4:5` con fondo mineral consistente y al menos 4 tomas por SKU:
   - Toma 1: Pieza limpia sobre piedra/superficie perla (principal).
   - Toma 2: Macro de detalle (engaste, broche, textura o sello `925`/`950`).
   - Toma 3: Pieza en uso (escala real en mano, cuello u oreja).
   - Toma 4: Presentación en estuche / combinación sugerida.
4. **Tratamiento de color:** Temperatura neutra-cálida en las pieles y piedras, manteniendo la plata fiel a su tono plateado real (sin tintes azulados ni amarillentos).

### 6.4 Reglas de Uso del Logotipo, Isotipo e Ícono

| Variante | Archivo Base Actual (requiere SVG) | Cuándo Usarla | Tamaño Mínimo Sugerido |
| :--- | :--- | :--- | :--- |
| **Logotipo completo** (Águila + `ÁGUILA BLANCA JOYERÍA`) | `01-logo-aguila-blanca.jpeg` → `logo-principal.svg` | Header desktop (o versión horizontal simplificada), portada de catálogo, facturas, certificados, correos. | 140 px de ancho en digital / 35 mm en impreso. |
| **Isotipo detallado** (Águila lineal con garras) | `02-isotipo-aguila.jpeg` → `isotipo-aguila.svg` | Estampado en cajas rígidas, tarjetas de agradecimiento, marcas de agua, separadores editoriales. | 48 px de ancho en digital / 15 mm en impreso. |
| **Ícono simplificado** (Águila de trazo grueso) | `03-icono-aguila.jpeg` → `icono-aguila.svg` | Favicon, avatar de Instagram/TikTok/WhatsApp, botones pequeños, sello/punzón de marca. | 16 px – 48 px en digital / 8 mm en impreso. |

- **Zona de respeto:** Mantener un margen libre alrededor del logotipo equivalente al menos a la altura de la letra `A` de `ÁGUILA` en los cuatro lados.
- **Usos prohibidos:**
  - Usar `01-logo-aguila-blanca.jpeg` con el fondo cuadriculado visible.
  - Mezclar el águila frontal (`01–03`) con el águila de perfil (`simbolo de marca.jpg`) en una misma pieza o plataforma.
  - Deformar proporciones, aplicar sombras paralelas fuertes, contornos de neón o degradados de colores fuera de la paleta oficial.
  - Colocar el logotipo claro sobre fotografías brillantes sin suficiente contraste.

### 6.5 Guía de Consistencia Omnicanal

| Canal | Identidad Visual | Tono y Contenido Prioritario |
| :--- | :--- | :--- |
| **Web (`aguilablancajoyeria.store`)** | Fondo `#F7F6F2`, header y footer `#17191C`, tipografía `Cormorant Garamond` + `Plus Jakarta Sans`, fotos `04`–`20` optimizadas en WebP. | Experiencia de boutique digital: claridad en ley 925/950, guía de tallas, fotos limpias, checkout transparente en COP. |
| **Instagram** | Avatar: `03-icono-aguila` vectorizado sobre `#17191C`. Feed con alternancia 60% luz perla/piedra, 25% joyería en uso (`12`/`13`), 15% acentos oscuros/empaque (`14`/`16`). Historias destacadas con íconos en `#C7CBD0` sobre `#17191C`. | Inspiración atemporal, combinaciones diarias, educación breve (925 vs 950, cuidados), unboxing y enlaces directos a colección. |
| **TikTok** | Mismo avatar y tipografía sobria en subtítulos (sin stickers ruidosos). Videos en luz natural: macro de brillo de plata, cómo combinar anillos/cadenas, detrás del empaque, guía de cuidados. | Educativo, aspiracional sereno y cercano; ASMR visual/sonoro del empaque y textura del metal. |
| **WhatsApp Business** | Perfil con `03-icono-aguila` sobre `#17191C`, catálogo sincronizado con fotos `1:1` limpias y precios en COP. | Asesoría consultiva (tallas, largos, regalos, estado de pedido). Respuestas claras, educadas y sin presión agresiva. |
| **Empaque Físico** | Caja rígida mate en `#17191C` con filete e isotipo `02` en hot stamping plata; interior perla o grafito; bolsa negra con cinta espiga perla/champagne; tarjeta en papel algodón `#F7F6F2` con cuidados y dedicatoria. | Experiencia táctil de alta joyería desde la apertura. Unificar el sello de lacre y tapa con el isotipo oficial `02/03`. |

---

## 7. Supuestos y Decisiones Pendientes de Validación del Cliente

Para mantener la integridad de la marca y no inventar hechos ni promesas no autorizadas, los siguientes puntos deben ser confirmados por el cliente antes del lanzamiento comercial:

| ID | Tema / Supuesto | Estado Actual | Decisión Requerida del Cliente | Impacto |
| :-: | :--- | :--- | :--- | :--- |
| **D-01** | **Vectorización y emblema oficial único** | `01-logo-aguila-blanca.jpeg` tiene fondo cuadriculado; `simbolo de marca.jpg` y `16-empaque-marca.jpeg` muestran un águila distinta a `01–03`. | Confirmar si el cliente posee archivos editables (`.ai`/`.svg`) del logo frontal `01–03` y aprobar el sistema frontal como único emblema oficial. | Bloqueante para UI, favicon, empaque y redes. |
| **D-02** | **Empaque físico real y paño limpiador** | `16-empaque-marca.jpeg`, `17` y `18` muestran caja rígida con logo, bolsa, paño limpiador, cinta y sello de lacre. | Confirmar exactamente qué incluye cada compra hoy (caja, bolsa, paño, tarjeta de cuidados, certificado impreso) para no prometer elementos conceptuales. | Alto (confianza y expectativas de entrega). |
| **D-03** | **Origen, historia real y fabricación** | No hay datos confirmados de año de fundación, ciudad base en Colombia, taller propio vs. curaduría de joyeros aliados ni certificaciones formales. | Proveer hechos reales verificables (ciudad de origen, año de inicio, proceso artesanal/selección) para enriquecer "Sobre Nosotros" sin inventar trayectoria. | Alto (autenticidad de marca). |
| **D-04** | **Política de garantía, cambios y devoluciones** | No definida aún por el cliente. | Definir plazo y cobertura de garantía en plata 925/950, política de cambio de talla y devoluciones conforme al Estatuto del Consumidor en Colombia (Ley 1480). | Crítico (legal y conversión). |
| **D-05** | **Tagline oficial y tratamiento verbal ("tú" vs. "usted")** | Propuesto: *"Pureza en plata. Presencia atemporal."* y uso de **"tú"** sobrio en web/redes. | Aprobar tagline principal (o elegir entre las 3 opciones) y confirmar tratamiento verbal preferido. | Medio (copywriting de todo el sitio). |
| **D-06** | **Fotografía de catálogo real y diferenciación de Cadenas vs. Pulseras** | `06`–`11` son imágenes conceptuales de categoría; `07` y `08` son muy similares; los 4 archivos `.jpg` son moodboard (incluyendo `presentacion.jpg` con marca de terceros). | Confirmar disponibilidad de fotos reales por SKU y autorizar el archivo/exclusión de los 4 `.jpg` del entorno web. | Crítico (fidelidad de catálogo y riesgo legal). |
| **D-07** | **Diferenciación comercial entre colecciones 925 y 950** | Ambas leyes están definidas en el alcance del negocio. | Confirmar qué porcentaje del catálogo inicial será 925 vs. 950 y si la línea 950 tendrá un sello visual diferenciado (ej. etiqueta Champagne `#B7A18A`). | Medio (arquitectura de colecciones y pricing). |
