# Estrategia de Marketing Digital, Adquisición y Growth — Águila Blanca Joyería

- **Proyecto:** Águila Blanca Joyería (`https://aguilablancajoyeria.store/`)
- **Mercado objetivo inicial:** Colombia (`es-CO`) · **Moneda:** Peso Colombiano (`COP`)
- **Categoría:** Joyería fina contemporánea en Plata Ley 925 y Plata Ley 950
- **Responsable:** Agente 6 — Growth Marketing Strategist (`growth-marketing`)
- **Fecha:** 2026-12-08
- **Fase:** Fase 4 — Negocio, Marketing y Arquitectura (previa a implementación y aprobación del cliente)

> **Convención metodológica y reglas estrictas aplicadas en este documento:**
> 1. **Cero métricas inventadas ni retornos garantizados:** No se proyectan ventas, tasas de conversión ni ROAS/CAC garantizados para el lanzamiento. Los rangos orientativos de referencia de mercado se etiquetan explícitamente como **`[HIPÓTESIS DE BENCHMARK A VALIDAR]`** y sirven únicamente como marco de lectura inicial hasta acumular datos reales de `aguilablancajoyeria.store`.
> 2. **Privacidad y consentimiento (Ley 1581 de 2012 — Colombia):** Toda captura de leads, email marketing, mensajería por WhatsApp Business y remarketing exige autorización previa, expresa e informada (opt-in granular desmarcado por defecto), trazabilidad de consentimiento y mecanismo simple de revocatoria/baja.
> 3. **Cero tácticas engañosas (cero dark patterns):** Prohibidos los contadores regresivos falsos, la escasez artificial, las reseñas inventadas y los descuentos inflados. El incentivo de primera compra se diseña como opción modular condicionada a la aprobación del cliente (**`DEC-05`**).
> 4. **Alineación de marca y producto:** Todos los canales respetan el posicionamiento de **lujo silencioso accesible en plata sólida 925 y 950**, la paleta oficial (`#F7F6F2`, `#17191C`, `#E8EEF1`, `#555B61`, `#C7CBD0`, `#B7A18A`), la tipografía (`Cormorant Garamond` + `Plus Jakarta Sans`) y la prohibición de publicar los 4 archivos `.jpg` de moodboard (en particular `presentacion.jpg`). Ninguna promesa comercial pendiente (`DEC-01` a `DEC-12`) se presenta como hecho cerrado.

---

## 1. Estrategia de Lanzamiento (Plan a 90 Días)

El lanzamiento se estructura en **tres fases secuenciales durante 90 días**, evitando invertir pauta pagada antes de resolver los bloqueantes técnicos, visuales y de medición. El principio rector es **validar primero la propuesta y el embudo con tráfico controlado, y escalar solo sobre señales reales de conversión**.

### 1.1 Prerrequisitos Bloqueantes Previos al Día 1 (Gate de Salida)

Antes de abrir la tienda al tráfico masivo o activar presupuestos de pauta, deben quedar cerrados:
- **Identidad y activos (`DEC-08`, `DEC-09`):** Logotipo vectorizado en SVG/PNG transparente (eliminando el fondo cuadriculado de `01-logo-aguila-blanca.jpeg`), exclusión total de los 4 archivos `.jpg` de moodboard y fotografía real de cada SKU inicial (4 tomas estándar: fondo limpio, macro sello `925`/`950`, escala en piel/uso y empaque real confirmado en `DEC-07`).
- **Reglas comerciales y legales (`DEC-01` a `DEC-06`, `DEC-10`, `DEC-11`):** Pasarela activa y probada en producción (recomendación MVP: Wompi con PSE, Nequi y tarjetas), tarifas/tiempos de envío por zona, política de garantía y cambios (incluyendo retracto 5 días hábiles y reversión del pago — Ley 1480 de 2011), decisión sobre incentivo de primera compra (`DEC-05`) y política de tratamiento de datos personales (Ley 1581 de 2012).
- **Infraestructura de medición y canales (`DEC-12`):** GA4 + GTM, Meta Pixel + Conversions API (CAPI), TikTok Pixel/Events API, Google Ads Conversion Tracking, banner de consentimiento de cookies, cuenta comercial de WhatsApp Business con número dedicado y catálogo sincronizado, y aprobación del presupuesto de prueba en COP.

### 1.2 Hoja de Ruta de 90 Días por Fase

| Fase | Ventana | Objetivo Principal | Palancas Clave | Criterio de Avance a la Siguiente Fase |
| :--- | :---: | :--- | :--- | :--- |
| **Fase 1: Pre-lanzamiento** | **Días 1 – 21** | Construir audiencia calificada inicial, capturar lista de espera con consentimiento, validar medición y sembrar posicionamiento de lujo silencioso en plata 925/950. | Landing de lista de espera (`aguilablancajoyeria.store`), contenido orgánico editorial/educativo en Instagram y TikTok, activación de círculo cercano y micro-creadores locales, pruebas *end-to-end* de analítica y checkout. | Lista de espera operativa con opt-in validado, 100% de eventos GA4/CAPI verificados sin duplicados, 0 bloqueantes en checkout móvil (PSE/Nequi/Tarjeta) y catálogo real cargado. |
| **Fase 2: Lanzamiento** | **Días 22 – 45** | Convertir la demanda acumulada, generar las primeras compras reales verificadas, validar el embudo híbrido Web ↔ WhatsApp y detectar fricciones reales de UX, tallas, pagos o envíos. | Apertura anticipada (24–48 h) para lista de espera, encendido de pauta piloto (Meta Ads + Google Search de marca/alta intención + prueba controlada en TikTok), atención consultiva ágil por WhatsApp y seguimiento manual impecable de cada despacho. | Embudo con datos reales en cada paso (`view_item` → `add_to_cart` → `begin_checkout` → `purchase`), flujos de recuperación/post-compra activos y primeras compras entregadas sin incidentes críticos. |
| **Fase 3: Estabilización y Optimización** | **Días 46 – 90** | Reducir fricciones identificadas con datos reales, optimizar inversión publicitaria por categoría/ciudad/creativo, activar remarketing estructurado y sembrar la primera cohorte de recompra. | Iteración de creativos ganadores, activación de Google Shopping (si feed y margen lo justifican), remarketing segmentado con consentimiento, experimentos A/B priorizados (Sección 6.4) y activación de cross-sell/sets y fechas comerciales. | Estabilidad operativa en despachos, lectura clara de CAC/ROAS/MER real por canal, al menos 3–4 experimentos A/B ejecutados y backlog listo para escalar hacia el siguiente pico comercial de Colombia. |

### 1.3 Estrategia de Lista de Espera con Consentimiento (Fase 1)

- **Propuesta de valor sobria (sin descuentos engañosos):** Acceso anticipado de 24 a 48 horas a la primera colección de Águila Blanca Joyería (piezas en Plata Ley 925 y 950 en lotes curados), más acceso prioritario a la *Guía de Plata 925 vs. 950 y Tallas*.
  - *Opción condicionada a `DEC-05`:* Si el cliente aprueba un beneficio de bienvenida (ej. 10% en primera compra o envío sin costo en el primer pedido), se comunica de forma discreta y transparente en la landing; si `DEC-05` decide lanzar sin descuentos, el incentivo es estrictamente **acceso anticipado + asesoría personalizada**.
- **Diseño del formulario (cumplimiento Ley 1581 de 2012):**
  - Campos mínimos: Nombre, Correo electrónico (obligatorio), Celular WhatsApp `+57` (opcional) y categoría de mayor interés (selector opcional: Anillos / Cadenas / Collares / Pulseras / Aretes / Dijes — útil para segmentar el correo de apertura).
  - **Dos casillas separadas y desmarcadas por defecto:**
    1. `[ ]` *Autorizo a Águila Blanca Joyería el tratamiento de mis datos personales para recibir el aviso de lanzamiento y novedades por correo electrónico, conforme a la Política de Tratamiento de Datos Personales (Ley 1581 de 2012).*
    2. `[ ]` *Deseo recibir también el aviso de apertura y asesoría por WhatsApp (puedes cancelar en cualquier momento escribiendo SALIR).*
  - **Doble opt-in en email:** Correo inmediato de confirmación que valida la dirección, entrega la guía educativa de plata y mejora la reputación del dominio remitente desde el día 1.

### 1.4 Activación Orgánica y Pauta Inicial

- **Activación orgánica (Días 1–90):**
  - **Instagram y TikTok:** Publicación consistente desde el Día 1 de Pre-lanzamiento (ver calendario de 30 días en Sección 5) mostrando la materialidad real (brillo natural, contraste 925 vs. 950, escala en piel, empaque sobrio y simbolismo del Águila Blanca).
  - **SEO fundacional:** Indexación limpia de categorías (`/catalogo/anillos`, `/catalogo/cadenas`, etc.), colecciones (`/colecciones/alta-pureza-950`) y guías evergreen (*Guía de cuidado de la plata*, *Guía de tallas de anillos Colombia*, *Diferencia entre plata 925 y 950*).
  - **Micro-creadores / Embajadores en Colombia (5 a 10 perfiles en Fase 1–2):** Perfiles de estilo minimalista, moda cotidiana y lifestyle en Bogotá, Medellín, Cali y Barranquilla (audiencias entre 5.000 y 40.000 seguidores con alta afinidad estética). Esquema recomendado: envío de pieza real para reseña honesta (*seeding* sin guion forzado) + código rastreable opcional (`DEC-05`) y transparencia de colaboración.
- **Pauta inicial (encendido gradual):**
  - **Días 1–21 (Pre-lanzamiento):** 100% de la pauta piloto inicial (si se aprueba en `DEC-12`) enfocada en reconocimiento de marca y captación de lista de espera calificada en ciudades principales (Meta Ads).
  - **Días 22–45 (Lanzamiento):** Cambio a campañas de conversión (`Purchase` / `InitiateCheckout` / `ViewContent` según volumen de eventos para aprendizaje del algoritmo) en Meta Ads + activación de Google Search de alta intención en Colombia + prueba creativa controlada en TikTok Ads.
  - **Días 46–90 (Estabilización):** Redistribución de presupuesto hacia los conjuntos de anuncios, categorías y ciudades con mejor costo por carrito/compra real verificada; activación formal de remarketing web/social y evaluación de Google Shopping.

---

## 2. Embudo de Adquisición y Conversión (Full-Funnel)

En Colombia, entre el **87% y el 90%** de las compras e-commerce ocurren en móvil y entre el **79% y el 84%** de los compradores usan **WhatsApp** para resolver dudas antes o durante la compra (`estudio-mercado.md`). Por ello, el embudo de Águila Blanca es **mobile-first e híbrido**: permite tanto la compra autónoma en `aguilablancajoyeria.store` como la conversión asistida por WhatsApp Business sin perder trazabilidad.

```mermaid
flowchart TD
    subgraph TOFU["TOFU — Descubrimiento y Atracción"]
        T1["Instagram Reels / Feed<br/>(Orgánico + Meta Ads)"]
        T2["TikTok Orgánico<br/>+ TikTok Ads"]
        T3["Google SEO / Guías<br/>(925 vs 950, Tallas)"]
        T4["Micro-creadores<br/>Colombia"]
    end

    subgraph MOFU["MOFU — Consideración y Confianza"]
        M1["Catálogo y PDP Mobile-First<br/>aguilablancajoyeria.store"]
        M2["Guía de Tallas, Ley 925/950<br/>y Pruebas Visuales"]
        M3["Asesoría Consultiva<br/>WhatsApp Business"]
        M4["Lista de Espera / Newsletter<br/>(Opt-in Ley 1581)"]
    end

    subgraph BOFU["BOFU — Conversión y Cierre"]
        B1["Carrito + Opción Regalo<br/>+ Cross-sell Contextual"]
        B2["Checkout Colombia<br/>Guest + DIVIPOLA + Wompi"]
        B3["Cierre Asistido WhatsApp<br/>(Link de Pago / Carrito)"]
        B4["Remarketing y Recuperación<br/>(Ads + Email + WA Opt-in)"]
    end

    subgraph RET["RETENCIÓN — Post-Compra y Recompra"]
        R1["Seguimiento Manual + Guía<br/>(Email + WhatsApp)"]
        R2["Onboarding de Cuidado<br/>Plata 925 y 950"]
        R3["Cross-sell / Sets y<br/>Fechas Comerciales CO"]
    end

    T1 --> M1
    T2 --> M1
    T3 --> M1
    T4 --> M1
    T1 --> M3
    T2 --> M3
    M1 --> M2
    M1 --> M3
    M1 --> M4
    M2 --> B1
    M3 --> B3
    M4 --> B1
    B1 --> B2
    B1 -. "Abandono con opt-in" .-> B4
    B4 --> B2
    B2 --> R1
    B3 --> R1
    R1 --> R2
    R2 --> R3
    R3 --> M1
```

### 2.1 Matriz Full-Funnel Integrada (Web + Redes + Google + WhatsApp)

| Etapa | Objetivo | Canales Activos | Mensaje / Oferta de Valor | Objeción Colombiana que Resuelve | Acción / Evento Principal |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TOFU**<br>*(Descubrimiento)* | Captar atención de compradores de auto-regalo, regalos y amantes de la plata fina en Colombia. | Instagram (Reels/Carruseles), TikTok, Meta Ads (alcance/tráfico calificado), Google SEO informativo, micro-creadores. | Estética serena en plata sólida 925 y 950; diferencia real frente a bisutería o baños; simbolismo del Águila Blanca. | Desconocimiento de marca y saturación de tiendas de bisutería genérica. | Visita calificada a Home/PLP/PDP (`session_start`, `view_item_list`, `view_item`). |
| **MOFU**<br>*(Consideración)* | Construir confianza técnica, resolver dudas de talla/largo/regalo y capturar demanda con consentimiento. | `aguilablancajoyeria.store` (PDP, filtros, Guía de Tallas, Guía 925/950), Google Search (búsqueda de categoría), WhatsApp Business (consulta contextual), Email/Lista de espera. | Ficha técnica completa (ley, gramos, mm, pasa-cadena), fotos macro y en piel real, asesoría humana por WhatsApp sin presión. | *"¿Sí es plata real?"*, *"¿Me quedará la talla?"*, *"¿Cómo se ve puesta?"*. | `open_size_guide`, `filter_catalog`, `click_whatsapp_assist`, `generate_lead`, `notify_back_in_stock`. |
| **BOFU**<br>*(Conversión)* | Facilitar compra sin fricción desde celular en COP con métodos locales y transparencia legal. | Tienda web (Carrito Slide-Over + Guest Checkout Colombia), Meta/TikTok/Google Remarketing (con consentimiento), Email/WA recuperación de carrito, WhatsApp cierre con link de pago. | Pagos locales (PSE, Nequi, Tarjetas; Addi a futuro `DEC-01`), opción de regalo con dedicatoria, políticas claras (Ley 1480), envío nacional transparente (`DEC-02`). | Miedo a estafa, fricción de registro obligatorio, duda sobre fecha de llegada o cambio de talla. | `add_to_cart`, `select_gift_option`, `begin_checkout`, `add_shipping_info`, `add_payment_info`, `purchase`. |
| **Retención**<br>*(Fidelización y Recompra)* | Convertir la primera compra en relación de largo plazo, prevenir reclamos por oxidación y elevar el LTV. | Email transaccional/editorial, WhatsApp Business (actualizaciones de guía + broadcast solo opt-in), CRM ligero del panel admin. | Entrega cuidada con guía de despacho, educación post-compra sobre limpieza de plata, sugerencias compatibles (dije + cadena, anillos apilables) y recordatorios en fechas clave CO. | Ansiedad por el envío y desconocimiento del oscurecimiento natural de la plata. | Segunda compra (`purchase` con `order_count >= 2`), redención en campañas estacionales, respuesta a encuesta post-entrega. |

### 2.2 Protocolo Operativo del Embudo Híbrido Web ↔ WhatsApp Business

Para que WhatsApp no se convierta en un "agujero negro" de atribución ni genere sobreventa:
1. **Botón contextual desde la PDP:** Cada ficha incluye el CTA secundario *"Consultar esta pieza por WhatsApp"* con mensaje prellenado que incluye **Nombre del producto, SKU/variante seleccionada y URL** (dispara `click_whatsapp_assist` con `context: "pdp"` e `item_id`).
2. **Atención consultiva sin presión:** El asesor responde con tono sobrio Águila Blanca (envío de foto/video real adicional si el cliente lo pide, confirmación de talla/largo y tiempo estimado de entrega a su ciudad).
3. **Cierre preferente vía tienda o carrito prellenado:** Siempre que sea posible, el asesor envía el enlace directo al producto o al checkout de `aguilablancajoyeria.store` con parámetros UTM (`utm_source=whatsapp&utm_medium=assisted_chat&utm_campaign=asesoria_pdp`) para que el pago quede conciliado automáticamente vía pasarela y descuente stock en tiempo real.
4. **Registro de venta externa:** Si un cliente excepcionalmente cierra mediante link de pago directo fuera del carrito, el operador registra la orden inmediatamente en el panel administrativo (motivo `Venta externa/WhatsApp`) para descontar el SKU y atribuir el ingreso en el tablero.

---

## 3. Plan de Campañas Pagas (Meta Ads, TikTok Ads y Google Ads)

La inversión publicitaria se concentra en los tres ecosistemas de mayor impacto para joyería digital en Colombia, comenzando por donde la intención o la eficiencia de descubrimiento móvil es más alta (**Meta Ads + Google Search**), e incorporando **TikTok Ads** y **Google Shopping** de forma escalonada.

### 3.1 Estructura de Campañas por Plataforma

#### A. Meta Ads (Instagram + Facebook — Motor Principal de Descubrimiento y Conversión)
- **Requisitos técnicos previos:** Dominio `aguilablancajoyeria.store` verificado en Business Manager, Meta Pixel + Conversions API (CAPI) con deduplicación vía `event_id`, catálogo de productos sincronizado (para Advantage+ Catalog Ads en remarketing) y respeto del consentimiento de cookies.
- **Arquitectura de campañas:**
  1. **`AB_CO_META_TOFU_PRELAUNCH`** *(Solo Fase 1)*: Objetivo *Leads* (formulario nativo con enlace a política Ley 1581 o conversión a landing de lista de espera `generate_lead`).
  2. **`AB_CO_META_PROSPECTING_SALES`** *(Fases 2 y 3)*: Objetivo *Ventas (Sales)* optimizado a `Purchase` (o inicialmente a `AddToCart` / `ViewContent` si el volumen semanal de compras aún es insuficiente para salir de fase de aprendizaje, migrando a `Purchase` apenas se estabilice la señal).
     - *Conjunto 1 (Amplio / Advantage+ Audience Colombia Tier 1):* Sin sobrecarga de intereses para permitir aprendizaje del algoritmo con creativos que filtren por estética.
     - *Conjunto 2 (Intereses Joyería, Moda Minimalista y Regalos):* Mujeres y hombres 23–48 años en ciudades principales.
     - *Conjunto 3 (Ángulo Regalo / Fechas Especiales o Línea Masculina-Unisex):* Activado según calendario comercial o colección.
  3. **`AB_CO_META_RETARGETING_MOFU_BOFU`** *(Fases 2 y 3)*: Objetivo *Ventas*, dirigido a visitantes web de últimos 15–30 días (con consentimiento), usuarios que agregaron al carrito sin comprar (últimos 7–14 días) e interactuantes de Instagram/Facebook (últimos 30 días), excluyendo compradores recientes de los últimos 14–30 días.

#### B. Google Ads (Captura de Demanda Activa en Colombia)
- **Arquitectura de campañas:**
  1. **`AB_CO_GADS_SEARCH_BRAND`** *(Desde Día 22)*: Protección y captura de búsquedas de marca (`aguila blanca joyeria`, `aguila blanca plata`). Presupuesto bajo y controlado.
  2. **`AB_CO_GADS_SEARCH_GENERIC_INTENT`** *(Desde Día 22)*: Búsquedas de alta intención transaccional en Colombia, agrupadas por intención limpia (concordancia de frase y exacta, lista estricta de palabras negativas como *gratis, bisutería, fantasía, mayorista barato, empeño, comprar plata usada*):
     - Grupo 1: *Plata Ley 950 Colombia* (`joyas plata 950 colombia`, `anillos plata 950`, `cadenas plata ley 950`).
     - Grupo 2: *Anillos y Cadenas Plata 925* (`anillos plata 925 bogota/medellin/colombia`, `cadenas plata 925 hombre/mujer`).
     - Grupo 3: *Regalos en Plata* (`regalos joyeria plata colombia`, `collares plata para regalar`).
  3. **`AB_CO_GADS_SHOPPING_STD`** *(Desde Fase 3 — Días 46–90, sujeto a feed limpio en Google Merchant Center)*: Campaña Shopping Estándar segmentada por categoría/ley (`925` vs `950`) antes de evaluar Performance Max (PMax), para mantener control total sobre términos de búsqueda y evitar gasto desperdiciado en búsquedas irrelevantes.

#### C. TikTok Ads (Descubrimiento Visual y Validación Creativa)
- **Arquitectura de campañas:**
  1. **`AB_CO_TT_SPARK_DISCOVERY`** *(Fases 2 y 3)*: Uso de **Spark Ads** amplificando los videos orgánicos que hayan demostrado mejor retención (tiempo medio de visualización y guardados) en el perfil oficial de Águila Blanca.
  2. **`AB_CO_TT_CONVERSION_TEST`** *(Fase 3)*: Objetivo *Website Conversions* (`AddToCart` / `CompletePayment` vía TikTok Pixel + Events API), probando videos nativos de producto (macro brillo, guía de tallas, empaque real y combinaciones diarias).

### 3.2 Segmentaciones y Audiencias para Colombia

| Nivel de Audiencia | Detalle de Segmentación (Colombia) | Cuándo Activar | Notas de Cumplimiento y Escala |
| :--- | :--- | :--- | :--- |
| **Geografía Tier 1** *(Foco inicial)* | Bogotá D.C., Medellín y Área Metropolitana (Envigado, Sabaneta, Bello, Itagüí), Cali, Barranquilla, Bucaramanga y Cartagena. | Fases 1 y 2 | Concentra mayor densidad de compradores e-commerce, mejores tiempos logísticos y menor costo de flete. |
| **Geografía Tier 2** *(Expansión)* | Pereira, Manizales, Armenia, Santa Marta, Cúcuta, Ibagué, Villavicencio, Montería, Pasto, Popayán y resto de cabeceras con cobertura confirmada (`DEC-02`). | Fase 3 | Activar tras validar tiempos reales de transportadora y costos de envío en Fase 2. |
| **Demografía e Intereses** | **Auto-regalo:** Mujeres 23–42 años (intereses: joyería fina, moda minimalista, accesorios, cuidado personal, compras online).<br>**Regalo pareja/familia:** Hombres y mujeres 25–48 años (intereses: regalos, aniversarios, cumpleaños, marcas de joyería).<br>**Unisex/Masculino:** Hombres 24–45 años (anillos, cadenas de plata, relojería, moda masculina). | Fases 1–3 | Evitar hiper-segmentar audiencias demasiado pequeñas en Meta; combinar intereses limpios con señales amplias. |
| **Audiencias Personalizadas (First-Party)** | Visitantes web (7/15/30 días), `view_item`, `add_to_cart` sin `purchase`, interactuantes IG/TikTok (30 días), suscriptores/clientes con hash SHA-256. | Fases 2–3 | **Obligatorio:** Incluir en audiencias web y listas de clientes únicamente usuarios que otorgaron consentimiento conforme a Ley 1581 de 2012. |
| **Lookalikes (Audiencias Similares)** | Lookalike 1% y 2% Colombia basados en: (1) Compradores reales (`purchase`), (2) Top 25% clientes por valor en COP, (3) Usuarios que iniciaron checkout. | Fase 3+ *(solo con masa crítica)* | **No crear Lookalikes con pocos datos:** Esperar al menos 100–300 eventos semilla de calidad para que el modelo sea estadísticamente útil. |

### 3.3 Formatos Creativos por Plataforma (Alineados a Dirección de Arte)

Todos los creativos siguen la guía de `estrategia-marca.md`: luz natural lateral, piedra travertino/alabastro, fondo `#F7F6F2` o `#17191C`, sin stickers ruidosos, sin música estridente ni textos con signos de exclamación repetidos.

| Plataforma | Formatos Prioritarios | Ángulos Creativos a Testear (Sin Escasez Falsa) |
| :--- | :--- | :--- |
| **Meta Ads (IG/FB)** | - **Reels 9:16 (10–20 s):** Macro del brillo natural de la plata + pieza puesta en mano/cuello.<br>- **Carrusel editorial 4:5 (4–6 tarjetas):** Comparativa visual *"Plata Ley 925 vs. Plata Ley 950"* o *"3 formas de combinar tus anillos"*.<br>- **Imagen estática limpia 4:5:** Pieza sobre piedra con precio claro en COP y sello de pureza.<br>- **Catálogo Dinámico (DPA):** Para remarketing de productos vistos. | 1. **Autenticidad y Materialidad:** Por qué plata sólida 925/950 y no baños que se pelan.<br>2. **Escala real y uso diario:** Cómo se ve puesta en piel real con ropa cotidiana.<br>3. **Listo para regalar:** Experiencia de apertura sobria (mostrando solo empaque real confirmado en `DEC-07`).<br>4. **Resolución de objeción:** Guía fácil de tallas y asesoría directa por WhatsApp. |
| **TikTok Ads** | - **Spark Ads verticales 9:16 (12–25 s):** Videos nativos grabados con estética limpia (ASMR suave de apertura/estuche, prueba de brillo, "cómo medir tu talla de anillo en 30 segundos").<br>- **UGC sobrio de micro-creadores:** Uso real en rutina diaria con subtítulos limpios. | 1. **Educación rápida:** *"Lo que debes mirar antes de comprar plata en Colombia (925 vs. 950)"*.<br>2. **Detrás del detalle:** Revisión de calidad, cierre/broche, limpieza con paño.<br>3. **Styling minimalista:** Capas de cadenas (*layering*) 40 cm + 45 cm + 50 cm. |
| **Google Ads** | - **Anuncios de Búsqueda Responsivos (RSA):** Títulos con ley (`925`/`950`), envíos a Colombia, precios transparentes en COP y extensiones de enlaces de sitio (Anillos, Cadenas, Guía de Tallas, Plata 950).<br>- **Google Shopping (Fase 3):** Foto principal nítida sobre fondo claro, título estructurado (`[Categoría] [Nombre] Plata Ley [925/950] — Águila Blanca`), precio exacto en COP. | Captura directa de intención comercial exacta, resaltando diferenciadores verificables (ley exacta, envíos Colombia, pagos PSE/Nequi/tarjetas, respaldo legal). |

### 3.4 Presupuestos de Prueba Escalonados en COP (Sujeto a Aprobación `DEC-12`)

> **Advertencia metodológica:** Los siguientes montos son **presupuestos de inversión de prueba** para validar canales y aprender del mercado colombiano. **No garantizan un volumen específico de ventas ni un ROAS determinado.** La inversión solo se escala si el costo por evento de calidad y el margen real por pedido validan el canal.

| Escenario de Prueba (Mensual) | Inversión Mensual Sugerida (COP) | Distribución Recomendada por Plataforma | Distribución por Etapa del Embudo | Perfil de Uso |
| :--- | :---: | :--- | :--- | :--- |
| **Escenario A — Piloto Conservador** *(Mínimo viable de aprendizaje)* | **COP $2.000.000 – $3.000.000 / mes**<br>*(~COP $65.000 – $100.000 / día)* | - Meta Ads: **65%**<br>- Google Search: **35%**<br>- TikTok Ads: **0%** *(solo orgánico)* | - Prospección (TOFU/MOFU): **75%**<br>- Remarketing (BOFU): **25%** | Ideal para validar los primeros 30–45 días sin dispersar presupuesto en demasiadas plataformas. |
| **Escenario B — Base Recomendado** *(Lanzamiento equilibrado)* | **COP $4.000.000 – $6.000.000 / mes**<br>*(~COP $133.000 – $200.000 / día)* | - Meta Ads: **55%**<br>- Google Ads (Search + prueba Shopping): **25%**<br>- TikTok Ads (Spark Ads): **20%** | - Prospección: **70%**<br>- Remarketing: **20%**<br>- Pruebas creativas / audiencias: **10%** | Permite comparar eficiencia real entre Meta, Google y TikTok con suficiente volumen de clics para iterar cada 14 días. |
| **Escenario C — Acelerado / Temporada Alta** *(Solo tras validar embudo en Fase 3)* | **COP $8.000.000 – $12.000.000 / mes**<br>*(~COP $265.000 – $400.000 / día)* | - Meta Ads: **50%**<br>- Google Ads (Search + Shopping): **30%**<br>- TikTok Ads: **20%** | - Prospección: **65%**<br>- Remarketing + Retención: **25%**<br>- Experimentación: **10%** | Recomendado únicamente después de comprobar conversión estable y para picos estacionales (Madre, Amor y Amistad, Black Friday/Navidad). |

**Reglas operativas de control presupuestal (sin especulación):**
- **Ventana mínima de evaluación:** No apagar ni editar un conjunto de anuncios antes de 5 a 7 días de datos (o gasto equivalente al menos a 1–1.5 veces el ticket promedio objetivo sin señales de `view_item` / `add_to_cart` relevantes).
- **Criterios de pausa:** Creativos con CTR muy por debajo del promedio de la propia cuenta tras 1.500–2.000 impresiones, o campañas con gasto acumulado sin generación de eventos intermedios (`add_to_cart`, `begin_checkout`, `click_whatsapp_assist`).
- **Criterios de escala:** Incrementos graduales de **15% a 20% cada 4 a 7 días** sobre conjuntos rentables verificados contra ventas reales conciliadas en el panel admin (no solo atribuidas por plataforma).

---

## 4. Estrategia de Remarketing, Recuperación de Carritos y Retención/Recompra

### 4.1 Marco de Privacidad y Consentimiento (Ley 1581 de 2012 — Colombia)

Toda comunicación automatizada o de remarketing debe cumplir estrictamente con la **Ley 1581 de 2012** y el **Decreto 1377 de 2013**:
1. **Autorización previa, expresa e informada:** Ningún correo de marketing ni mensaje promocional de WhatsApp puede enviarse sin casilla de consentimiento explícita, separada de los términos y condiciones, y **desmarcada por defecto**.
2. **Prueba de consentimiento auditable:** El backend debe almacenar `consent_type` (`email_marketing`, `whatsapp_marketing`, `analytics_cookies`, `ads_cookies`), `granted` (`true`/`false`), `timestamp_utc`, `source_url` y versión de la política aceptada.
3. **Diferenciación estricta entre transaccional y comercial:**
   - *Mensajes transaccionales* (confirmación de pago, factura, número de guía, actualización de estado del pedido): amparados en la ejecución de la relación contractual.
   - *Mensajes comerciales / recuperación / broadcast*: requieren opt-in comercial explícito.
4. **Derecho de supresión y baja sin fricción:**
   - En **Email:** Enlace visible *"Cancelar suscripción"* en un clic en el footer de todo correo comercial.
   - En **WhatsApp Business:** Instrucción clara de baja (ej. *"Responde SALIR si no deseas recibir más novedades"*), procesada automáticamente como opt-out permanente.
   - **Horario respetuoso Colombia:** Enviar comunicaciones comerciales únicamente entre **8:00 a.m. y 8:00 p.m. (UTC-5)**, evitando domingos por la noche o festivos a deshoras.
5. **Cookies y Remarketing Web:** Los scripts de Meta Pixel, TikTok Pixel y Google Ads Remarketing solo se disparan tras aceptación explícita de cookies de marketing en el banner de consentimiento.

### 4.2 Flujos Autorizados (Email + WhatsApp Business Opt-In)

| Flujo | Disparador | Canal(es) | Secuencia y Tiempos | Contenido / Enfoque (Tono Águila Blanca) | Condiciones / Dependencias |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Bienvenida y Primera Compra** | Suscripción a newsletter o lista de espera con opt-in confirmado. | Email *(primario)* + WhatsApp *(solo si dio opt-in WA)*. | **E1 (Inmediato):** Bienvenida + historia breve + guía 925 vs 950.<br>**E2 (+3 días):** Cómo elegir talla/largo sin error + piezas esenciales.<br>**E3 (+7 días):** Recordatorio sutil de colecciones (solo si no compró). | **Variante A (si `DEC-05` = sin descuento):** Enfoque en valor, guía de pureza y asesoría personalizada.<br>**Variante B (si `DEC-05` aprueba incentivo):** Entrega de código único de primera compra (1 uso por correo/documento, vigencia clara y honesta, sin contador falso). | Sujeto a **`DEC-05`** y doble opt-in. |
| **2. Recuperación de Carrito Abandonado** | Usuario inicia checkout o deja carrito con correo/celular registrado (y con opt-in) sin completar `purchase`. | Email *(1h, 24h, 72h)* + WhatsApp plantilla aprobada Meta *(solo 1 toque a las 2–4h si tiene opt-in WA y no compró)*. | **Toque 1 (1–2 h):** Recordatorio limpio de las piezas guardadas + enlace directo al carrito.<br>**Toque 2 (24 h):** Resolución de dudas frecuentes (guía de tallas, tiempos de envío Colombia, pagos PSE/Nequi) + botón de asesoría WhatsApp.<br>**Toque 3 (72 h):** Cierre cortés recordando que su selección sigue sujeta a disponibilidad real. | **Cero presión ni escasez falsa.** No ofrecer descuentos automáticos por abandonar carrito (evita entrenar al cliente a abandonar para pedir rebaja). | Requiere opt-in válido y supresión inmediata si el pedido pasa a `pagado` o `pendiente_pago`. |
| **3. Aviso de Reposición (`notify_back_in_stock`)** | Variante agotada vuelve a tener `stock > 0` en panel admin. | Email o WhatsApp *(según canal elegido por el usuario en la PDP)*. | **Inmediato** al reingresar inventario real. | *"La pieza [Nombre / Talla] en Plata Ley [925/950] ya se encuentra disponible nuevamente."* + enlace directo a la variante. | Alineado a `RF-07` (`arquitectura-ecommerce.md`). |
| **4. Post-Compra y Onboarding de Cuidado** | Pedido cambia a `pagado` → `despachado` → `entregado`. | Email transaccional + WhatsApp seguimiento (`RF-11` / `RF-17`). | **T0 (Pagado):** Confirmación y qué esperar.<br>**T1 (Despachado):** Transportadora + número de guía + enlace `/rastrear-pedido`.<br>**T2 (+5 días post-entrega):** Guía práctica *"Cómo conservar el brillo de tu plata 925/950"*.<br>**T3 (+12 días post-entrega):** Solicitud amable de feedback / reseña verificada (Fase 2). | Convierte la oxidación natural en educación preventiva, reduce reclamos postventa y fortalece la percepción de casa de joyería. | `T0` y `T1` son transaccionales; `T2` y `T3` respetan preferencias de comunicación. |
| **5. Cross-Sell, Sets y Recompra** | 35–45 días tras entrega (o 15 días antes de una fecha comercial Colombia). | Email segmentado + WhatsApp Broadcast *(estrictamente opt-in)*. | **Día +40:** Recomendación contextual según categoría comprada.<br>**Día +75:** Invitación a descubrir colección *Alta Pureza 950* o piezas nuevas.<br>**Estacional:** Recordatorios 15–21 días antes de fechas clave. | **Lógica de combinación real:**<br>- Compró **Dije** → sugerir **Cadenas** compatibles (`calibre_mm <= pasa_cadena_mm`).<br>- Compró **Cadena** → sugerir **Dijes** o segunda cadena de distinto largo para *layering*.<br>- Compró **Anillo** → sugerir anillos apilables o **Pulsera** del mismo acabado.<br>- Compró **Aretes** → sugerir **Collar** de la misma línea. | Basado en historial real del CRM ligero y atributos técnicos del catálogo. |

### 4.3 Estrategia de Recompra en Fechas Comerciales de Colombia

La recompra en joyería fina no ocurre semanalmente, sino en **hitos emocionales, renovaciones de estilo y quincenas**. Para maximizar el valor de vida del cliente (LTV) sin saturar:
- **Segmentación por intención previa:** Diferenciar en el CRM a compradores de **auto-regalo** (activar en lanzamientos de cápsulas, sets apilables y quincenas 15/30) frente a compradores de **regalo** (activar con recordatorios anticipados antes de Día de la Mujer, Madre, Padre, Amor y Amistad y Navidad).
- **Frecuencia máxima de contacto comercial:** Máximo **1 a 2 correos semanales** y **1 a 2 mensajes mensuales de WhatsApp Broadcast opt-in** (excepto campañas puntuales de temporada alta claramente anunciadas), para mantener tasas de baja mínimas y cuidar la reputación de marca.

---

## 5. Calendario Comercial Anual (Colombia) y Calendario de Contenidos (Primeros 30 Días)

### 5.1 Calendario Comercial Anual — Colombia

Basado en los datos verificados de Fenalco (`estudio-mercado.md`) y el comportamiento estacional local:

| Mes | Hito / Temporada Colombia | Relevancia Joyería | Preparación (Inicio) | Enfoque de Catálogo y Ángulo Comercial |
| :--- | :--- | :---: | :--- | :--- |
| **Enero** | Renovación de año / Quincena 15 y 30 | Media | Dic (sem. 4) | *Esenciales 925* de uso diario; auto-regalo sobrio de inicio de año. |
| **Febrero** | San Valentín (14 feb — nicho urbano) + Pre-Día de la Mujer | Media-Baja | Ene (sem. 3) | Anillos solitarios, collares punto de luz y dijes simbólicos. |
| **Marzo** | **Día de la Mujer (8 mar)** | **Alta** | Feb (sem. 2) | Auto-regalo y reconocimiento femenino; aretes, collares y sets en plata 925/950. |
| **Abril** | Semana Santa / Temporada de transición + Preparación Madre | Media-Baja | Mar (sem. 3) | Contenido educativo (cuidado de la plata, 925 vs 950) y preventa/lista VIP Día de la Madre. |
| **Mayo** | **Día de la Madre (2.º domingo)** *(2.º pico del año CO)* | **Muy Alta** | Abr (sem. 2) | **Campaña ancla #1 del primer semestre:** Collares, aretes, pulseras, *Alta Pureza 950*, presentación de regalo y corte claro de fechas de envío nacional. |
| **Junio** | **Día del Padre (3.er domingo)** + **Grados I** + **Prima de servicios** | **Alta** | May (sem. 3) | Línea masculina/unisex (cadenas tejidas, anillos sello, pulseras) y regalos de grado en plata 950. |
| **Julio** | Post-prima / Mitad de año | Media | Jun (sem. 4) | *Layering* de cadenas y anillos apilables; activación de compradores del primer semestre. |
| **Agosto** | Preparación Amor y Amistad + Mes de cometas/viento *(vínculo simbólico Águila)* | Media | Jul (sem. 4) | Narrativa de marca (El Águila Blanca) y adelanto de colección para septiembre. |
| **Septiembre** | **Amor y Amistad (3.er sábado)** *(3.er pico del año CO)* | **Muy Alta** | Ago (sem. 3) | **Campaña ancla #2:** Regalos de pareja y amistad, dijes simbólicos, anillos, sets y asesoría rápida por WhatsApp para regalos de última semana. |
| **Octubre** | Transición Q4 + Planeación Black Friday | Media | Sep (sem. 4) | Captación de leads (opt-in) para acceso anticipado a noviembre; piezas insignia 950. |
| **Noviembre** | **Black Friday (último viernes)** + Cyberlunes + **Grados II** | **Muy Alta** | Oct (sem. 3) | **Campaña ancla #3:** Adelanto de compras navideñas (tendencia confirmada Fenalco); beneficios transparentes definidos por el negocio (sin precios inflados previos). |
| **Diciembre** | **Navidad (24 dic)** + **Prima navideña** + Fin de año | **Máxima** | Nov (sem. 2) | **Pico máximo anual:** *Gift Guide* por rango de presupuesto en COP, piezas en Plata 950, tiempos límite de despacho nacional por ciudad y seguimiento intensivo. |

*Nota transversal:* En todos los meses, reforzar pauta y recordatorios suaves alrededor de las **quincenas colombianas (días 13–17 y 28–02)**, cuando la liquidez de pago por PSE y Nequi es más alta `[HIPÓTESIS]`.

### 5.2 Pilares de Contenido y Frecuencia por Canal

| Pilar de Contenido | Peso del Mix | Objetivo Estratégico | Ejemplos de Piezas |
| :--- | :---: | :--- | :--- |
| **1. Producto y Materialidad (925 / 950)** | **35%** | Mostrar calidad real, brillo, peso, acabados y transparencia del metal. | Macro de eslabones (`15`), comparativa visual 925 vs 950, detalle de cierres y sellos de contraste. |
| **2. Uso Diario y Styling (*En Piel Real*)** | **25%** | Ayudar a visualizar escala real y cómo combinar piezas del día a la noche. | Retratos en luz natural (`12`/`13`), guía de *layering* de cadenas (40/45/50 cm), apilado de anillos. |
| **3. Educación y Confianza** | **20%** | Derribar las principales objeciones de compra online en Colombia. | Cómo medir tu talla de anillo en casa, por qué se oscurece la plata y cómo limpiarla en 1 minuto (`17`/`18`), pagos seguros en COP y envíos nacionales. |
| **4. Universo de Marca y Regalo** | **15%** | Construir diferenciación emocional y posicionamiento de lujo silencioso. | Simbolismo del Águila Blanca (`19`/`20`), experiencia de empaque real (`14`/`16` validado en `DEC-07`), curaduría para regalar. |
| **5. Comunidad y Conversación** | **5%** | Activar interacción, recoger preguntas frecuentes y nutrir WhatsApp. | Encuestas sobrias en Stories (*"¿Plata pulida o satinada?"*), Q&A de tallas y cuidados, testimonios verificados (cuando existan). |

**Frecuencia recomendada por canal (equipo ágil de 1–2 personas):**
- **Instagram:** 3–4 publicaciones de feed/Reels por semana (mínimo 2 Reels + 1–2 Carruseles/Fotos editoriales) + 4–6 días de Stories a la semana (sobrias, con enlaces directos a PDP o WhatsApp).
- **TikTok:** 3–4 videos cortos por semana (reaprovechando grabaciones verticales de producto/educación con ritmo nativo y subtítulos limpios).
- **Email Marketing (opt-in):** 1 envío semanal en lanzamiento (y 1 quincenal en estabilización), más flujos automatizados.
- **WhatsApp Broadcast (estrictamente opt-in):** Máximo 1 a 2 envíos al mes (apertura de colección, reposición destacada o campaña estacional), manteniendo el canal libre de spam.

### 5.3 Calendario de Contenidos — Primeros 30 Días (Pre-lanzamiento y Apertura)

*Los activos `04`–`20` son recursos editoriales/de categoría aprobados (`estrategia-marca.md`); toda publicación de SKU específico requiere foto/video real del inventario (`DEC-08`).*

| Día | Semana | Canal Principal | Formato | Pilar | Tema / Contenido Concreto | Activo / Recurso | CTA (Sin Promesas No Aprobadas) |
| :---: | :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | S1 | IG + TikTok | Reel / Video 15 s | Universo de Marca | Teaser: *"Pureza en plata. Presencia atemporal."* Presentación del emblema y la estética. | `19`, `20`, logo SVG (`DEC-09`) | Enlace en bio: lista de espera (opt-in). |
| **2** | S1 | Instagram | Carrusel 4:5 (5 slides) | Educación | *"Plata Ley 925 vs. Plata Ley 950: ¿cuál es la diferencia real?"* | `15-macro-plata` + texto editorial | Guarda esta guía y regístrate para la apertura. |
| **3** | S1 | TikTok + IG Stories | Video 20 s + Encuesta | Producto | Macro de brillo natural en luz de día: cómo reconocer plata sólida frente a baños. | Video real de producto (`DEC-08`) | ¿Qué usas más a diario: anillos o cadenas? |
| **5** | S1 | Instagram | Post editorial 4:5 | Uso Diario | Joyería diseñada para acompañar todos los días, del día a la noche. | `12-editorial-joyeria-en-uso` | Descubre el universo Águila Blanca (bio). |
| **6** | S1 | Email (Lista espera) | Correo editorial | Educación | Envío a inscritos confirmados: manifiesto de marca + adelanto de las 6 categorías. | Plantilla `#F7F6F2`/`#17191C` | Responde qué categoría esperas primero. |
| **7** | S1 | TikTok + IG Reels | Video 25 s | Educación | *"Cómo medir tu talla de anillo en 30 segundos desde casa."* | Video demostrativo real | Guarda este video antes del lanzamiento. |
| **9** | S2 | Instagram | Carrusel 4:5 | Producto | Presentación de categoría **Anillos** (*Precisión en cada línea*). | `06` + fotos reales SKU | Explora la lista de espera en bio. |
| **10** | S2 | TikTok | Video ASMR 15 s | Producto | Sonido y textura real del metal y detalle de broches/acabados. | Video real de taller/piezas | Activa recordatorio de apertura. |
| **12** | S2 | Instagram | Post + Stories | Uso Diario | Plata sobre tonos oscuros: contraste y presencia serena. | `13-editorial-detalle` | Cuéntanos qué pieza no falta en tu rutina. |
| **13** | S2 | TikTok + IG Reels | Video 20 s | Educación | *"¿Por qué se oscurece la plata real y cómo devolverle el brillo en 1 minuto?"* | `17-cuidado-joyas` + video real | Comparte con alguien que ame la plata. |
| **14** | S2 | Email (Lista espera) | Correo curado | Producto | Presentación de la línea **Alta Pureza 950** vs **Esenciales 925**. | `15`, fotos reales SKU | Prepárate para el acceso anticipado. |
| **16** | S3 | Instagram | Carrusel 4:5 | Producto | Presentación de **Cadenas y Collares**: guía visual de largos (40, 45, 50 cm). | `11` + fotos reales en cuello | Guarda la guía de largos. |
| **17** | S3 | TikTok + IG Reels | Video 20 s | Universo / Regalo | Cómo empacamos cada pedido (*unboxing* sobrio con empaque real confirmado en `DEC-07`). | Video empaque real | Regístrate para acceso anticipado. |
| **19** | S3 | Instagram | Post editorial | Producto | Presentación de **Aretes y Dijes**: ligereza y símbolos con significado. | `09`, `10` + fotos reales | Acceso anticipado en 48 h (lista de espera). |
| **20** | S3 | IG Stories | Secuencia 4 slides | Comunidad | Q&A abierto: respondemos dudas sobre plata 925/950, envíos en Colombia y tallas. | Fondo `#F7F6F2` / `#17191C` | Déjanos tu pregunta o escríbenos por WhatsApp. |
| **21** | S3 | Email + WA (opt-in) | Aviso Apertura VIP | Conversión | **Apertura anticipada 24 h** exclusiva para lista de espera con consentimiento. | Enlace UTM `prelaunch_vip` | Explora el catálogo disponible ahora. |
| **22** | S4 | IG + TikTok + Email | Reel + Post + Correo | Lanzamiento | **Lanzamiento oficial de `aguilablancajoyeria.store`** en Colombia. | `04`/`05` + video piezas reales | Visita la tienda oficial (link en bio). |
| **23** | S4 | TikTok + IG Reels | Video 15 s | Uso Diario | *"3 combinaciones minimalistas en plata 925 para uso diario."* | Video real en modelo | Encuentra cada pieza en la web. |
| **24** | S4 | Instagram | Carrusel 4:5 | Educación | Compra segura en Colombia: pagos locales (PSE, Nequi, tarjetas), envíos y asesoría WhatsApp. | Gráfica limpia paleta oficial | ¿Dudas con tu talla? Escríbenos por WhatsApp. |
| **26** | S4 | TikTok + IG Reels | Video 20 s | Producto | Enfoque en **Plata Ley 950**: brillo, pureza y piezas insignia. | Fotos/video real 950 | Explora la colección Alta Pureza 950. |
| **27** | S4 | Instagram | Post + Stories | Regalo | *"Un detalle que trasciende la fecha"*: cómo agregar nota personal de regalo en el carrito. | `14` / empaque real | Explora la selección Para Regalar. |
| **28** | S4 | Email (Opt-in) | Newsletter #1 | Producto | Las categorías más consultadas de la primera semana + recordatorio de guía de tallas. | Fotos reales catálogo | Ver catálogo en `aguilablancajoyeria.store`. |
| **29** | S4 | TikTok | Video 20 s | Educación | Almacenamiento correcto de tus joyas para evitar rayones y humedad. | `18` + video real | Lee la Guía de Cuidado en nuestra web. |
| **30** | S4 | IG + WA Broadcast (opt-in) | Reel resumen + 1 mensaje | Comunidad / Conversión | Cierre de primer mes (quincena): piezas destacadas en stock real + invitación a asesoría de tallas. | Video real de mejores piezas | Explora disponibilidad real en la tienda. |

---

## 6. KPIs, Experimentos de Crecimiento y Tablero de Medición

### 6.1 Arquitectura de Medición y Convención de UTMs

Para evitar decisiones basadas en cifras infladas por las plataformas publicitarias, la medición se apoya en **tres capas sincronizadas**:
1. **Capa de Comportamiento (GA4 + GTM):** Mide tráfico, embudo completo y micro-interacciones (`open_size_guide`, `filter_catalog`, `click_whatsapp_assist`, `notify_back_in_stock`).
2. **Capa de Atribución Publicitaria (Meta Pixel + CAPI, TikTok Pixel + Events API, Google Ads):** Envía eventos server-side deduplicados (`event_id`) respetando el consentimiento de cookies.
3. **Capa Financiera / Fuente de Verdad (Panel Admin + Webhook Pasarela):** Toda decisión de CAC real, ROAS real, MER y Ticket Promedio se concilia contra **pedidos en estado `pagado` / `entregado` en COP** (excluyendo pedidos `cancelado`, `pendiente_pago` no conciliados o `reembolsado`).

**Convención obligatoria de UTMs (minúsculas, sin tildes ni espacios):**
- `utm_source`: `meta`, `google`, `tiktok`, `instagram_org`, `tiktok_org`, `email`, `whatsapp`, `creator`
- `utm_medium`: `paid_social`, `cpc`, `organic_social`, `email_flow`, `email_campaign`, `assisted_chat`, `broadcast_optin`, `seeding`
- `utm_campaign`: `{fase}_{objetivo}_{categoria_o_fecha}` (ej. `lanzamiento_sales_anillos950`, `madre2027_search_collares`)
- `utm_content`: `{formato}_{angulo}_{v1}` (ej. `reel_macro950_v1`, `carrusel_925vs950_v2`)

### 6.2 Diccionario Maestro de los 13 KPIs Obligatorios

> **Nota:** Los rangos en la columna de referencia están etiquetados como **`[HIPÓTESIS DE BENCHMARK A VALIDAR]`**; no representan metas garantizadas ni proyecciones comprometidas para Águila Blanca.

| # | KPI | Definición Exacta y Fórmula | Eventos Técnicos / Fuente | Frecuencia | Referencia Orientativa `[HIPÓTESIS DE BENCHMARK A VALIDAR]` |
| :-: | :--- | :--- | :--- | :---: | :--- |
| 1 | **Sesiones** | Total de sesiones únicas iniciadas en `aguilablancajoyeria.store` (filtrando bots y tráfico interno de pruebas). | `session_start` (GA4) | Semanal | Establecer línea base real en Días 22–45 (crecimiento progresivo según pauta y orgánico). |
| 2 | **Fuentes de tráfico** | Distribución porcentual de sesiones y compras por canal (`Default Channel Group` + `utm_source`/`utm_medium`).<br>`% Canal = (Sesiones Canal / Sesiones Totales) × 100` | `session_start` + UTMs (GA4) | Semanal | Evitar dependencia >70% de un solo canal a mediano plazo; diversificar entre Meta, Google, Orgánico y WhatsApp/Email. |
| 3 | **Visitas a producto** | Volumen de visualizaciones de PDP y tasa de paso desde sesión:<br>`Tasa PDP = (Sesiones con view_item / Sesiones Totales) × 100` | `view_item` (GA4 / CAPI) | Semanal | `40% – 60%` de sesiones con visita a producto `[HIPÓTESIS DE BENCHMARK A VALIDAR]`. |
| 4 | **Añadir al carrito** | Número de eventos de adición al carrito y tasa sobre visitas a PDP:<br>`ATC Rate = (Sesiones con add_to_cart / Sesiones con view_item) × 100` | `add_to_cart` (GA4 / CAPI) | Semanal | `6% – 12%` sobre sesiones con visita a producto `[HIPÓTESIS DE BENCHMARK A VALIDAR]`. |
| 5 | **Inicio de checkout** | Número de sesiones que inician el proceso de pago y tasa sobre carrito:<br>`Checkout Rate = (Sesiones con begin_checkout / Sesiones con add_to_cart) × 100` | `begin_checkout` (GA4 / CAPI) | Semanal | `40% – 60%` de quienes agregan al carrito `[HIPÓTESIS DE BENCHMARK A VALIDAR]`. |
| 6 | **Compras** | Número total de pedidos únicos con pago aprobado y conciliado (web + asistidas registradas). | `purchase` (deduplicado por `transaction_id`) + **Panel Admin (`pagado`)** | Diaria / Semanal | Sin proyección inventada; medir volumen real semanal y desglose por ley (`925` vs `950`) y ciudad. |
| 7 | **Conversión (CVR)** | Porcentaje de sesiones que terminan en compra aprobada:<br>`CVR = (Compras Conciliadas / Sesiones Totales) × 100` | `purchase` / `session_start` (conciliado con Admin) | Semanal | `0,8% – 2,2%` en joyería fina/e-commerce nuevo móvil `[HIPÓTESIS DE BENCHMARK A VALIDAR]`. |
| 8 | **Ticket promedio (AOV)** | Ingreso neto promedio por pedido aprobado en COP (excluyendo envío o reportando bruto vs neto):<br>`AOV = Ingresos por Productos (COP) / Compras Conciliadas` | **Panel Admin** (`value - shipping`) + `purchase` | Semanal | Zona objetivo alineada al mercado Colombia (`COP $180.000 – $280.000`) `[HIPÓTESIS DE BENCHMARK A VALIDAR]`. |
| 9 | **Abandono de carrito** | Porcentaje de usuarios que agregan al carrito (o inician checkout) y no completan la compra:<br>`Abandono Carrito = (1 - (Compras / Sesiones con add_to_cart)) × 100` | `add_to_cart`, `begin_checkout`, `purchase` (GA4) | Semanal | `65% – 80%` en e-commerce móvil LATAM `[HIPÓTESIS DE BENCHMARK A VALIDAR]`. Vigilar caída específica entre `add_shipping_info` y `add_payment_info`. |
| 10 | **CAC** | Costo promedio de adquirir un cliente nuevo:<br>- **CAC Pagado** = `Inversión Pauta (COP) / Nuevos Clientes Atribuidos a Pauta`<br>- **CAC Mezclado (Blended)** = `Inversión Total Marketing (COP) / Total Nuevos Clientes` | Plataformas Ads + **Panel Admin** (clientes nuevos únicos por CC/email) | Quincenal / Mensual | Validar contra el margen bruto real por pedido (`DEC-06`, `DEC-08`); regla sana: `CAC Pagado < Margen Bruto de 1.ª compra` en fase de escala `[HIPÓTESIS DE BENCHMARK A VALIDAR]`. |
| 11 | **ROAS y MER** | Retorno sobre gasto publicitario:<br>- **ROAS Canal** = `Ingresos Atribuidos Canal (COP) / Gasto Ads Canal (COP)`<br>- **MER (ROAS Mezclado)** = `Ingresos Totales Tienda (COP) / Gasto Total Ads (COP)` | Plataformas Ads + **Panel Admin** (fuente de verdad) | Semanal / Mensual | Calcular **ROAS de punto de equilibrio** (`1 / % Margen Bruto Real`) antes de fijar meta comercial `[HIPÓTESIS DE BENCHMARK A VALIDAR]`. |
| 12 | **Recompra** | Porcentaje de clientes que realizan 2 o más pedidos en una ventana (90 / 180 / 365 días):<br>`Tasa de Recompra = (Clientes con >= 2 compras / Total Clientes Únicos) × 100` | **Panel Admin / CRM** (identificador único cliente) | Mensual / Trimestral | `15% – 25%` a 12 meses en joyería de plata `[HIPÓTESIS DE BENCHMARK A VALIDAR]`. Medir por cohortes mensuales. |
| 13 | **Contactos por WhatsApp** | Volumen de clics al canal consultivo y tasa de cierre asistido:<br>- `Tasa Contacto WA = (Sesiones con click_whatsapp_assist / Sesiones Totales) × 100`<br>- `Cierre Asistido WA = (Pedidos Atribuidos WA / Conversaciones Comerciales WA) × 100` | `click_whatsapp_assist` (GA4, con `context` e `item_id`) + registro en WhatsApp Business / Panel Admin | Semanal | Medir desde Día 22 qué porcentaje de dudas corresponden a talla, envío o autenticidad para retroalimentar la PDP. |

### 6.3 Estructura del Tablero de Medición (Looker Studio / BI Ligero)

Se recomienda un tablero único conectado a **GA4 + Meta Ads + Google Ads + TikTok Ads + exportación/BD del Panel Admin**, dividido en 4 vistas:
1. **Vista Ejecutiva (Revisión semanal — 10 min):** Ventas netas COP, Pedidos conciliados, AOV, Inversión total en pauta, MER, CAC mezclado y evolución semanal.
2. **Vista de Adquisición y Pauta:** Rendimiento por plataforma, campaña, creativo y ciudad (Tier 1 vs Tier 2): gasto COP, CTR, CPC, `add_to_cart`, `purchase`, ROAS plataforma vs ROAS conciliado.
3. **Vista de Embudo y UX Móvil:** Embudo paso a paso (`session_start` → `view_item` → `add_to_cart` → `begin_checkout` → `add_shipping_info` → `add_payment_info` → `purchase`), uso de `open_size_guide`, búsquedas sin resultados (`search` con `results_count = 0`) y desglose por método de pago (PSE, Nequi, Tarjeta).
4. **Vista de Retención y WhatsApp:** Desempeño de flujos Email/WA (tasa de apertura, clic, baja/opt-out), recuperación de carritos, ventas por cohorte de recompra, volumen de `click_whatsapp_assist` por página y motivos de consulta más frecuentes.

### 6.4 Backlog de 8 Experimentos A/B Priorizados (Matriz ICE)

Escala ICE de **1 a 10** en **Impacto (I)**, **Confianza (C)** y **Facilidad (E)**; puntaje `ICE = (I + C + E) / 3`. Cada experimento corre un mínimo de 14 días (o hasta alcanzar volumen estadísticamente interpretable) sin cambiar múltiples variables críticas a la vez.

| Prioridad | ID | Experimento A/B | Hipótesis Falsable | Métrica Primaria | Guardrail | I | C | E | ICE | Dependencia |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| **1** | **EXP-01** | **CTA contextual de WhatsApp en PDP de Anillos y Cadenas** (*A: solo botón flotante genérico* vs *B: botón contextual bajo "Agregar al carrito" con texto "Consultar talla o largo por WhatsApp"*) | Al ofrecer asesoría contextual justo en el punto de duda de talla/largo, aumentará el inicio de conversaciones calificadas y la conversión total (web + asistida). | Tasa de conversión total (Web + WA) y `click_whatsapp_assist` | Tiempo de respuesta operativa en WA (< 15 min horario laboral). | 9 | 8 | 9 | **8,7** | Operación WhatsApp (`DEC-12`) |
| **2** | **EXP-02** | **Orden de galería en PDP** (*A: foto producto fondo piedra en 1.ª posición* vs *B: foto en piel/uso real en 2.ª posición con indicador de escala visible desde el primer scroll*) | Mostrar la escala real de la joya en mano/cuello de forma inmediata reduce la incertidumbre de tamaño y eleva la tasa de `add_to_cart`. | `add_to_cart` / `view_item` | Tasa de devoluciones/cambios por percepción de tamaño. | 8 | 8 | 9 | **8,3** | Fotos reales en uso (`DEC-08`) |
| **3** | **EXP-03** | **Bloque educativo "Plata 925 vs 950" visible en PDP** (*A: solo badge técnico* vs *B: micro-módulo expandible con explicación de pureza, peso en gramos y sello de contraste*) | Explicar claramente la pureza y el peso en gramos en la PDP mitiga el miedo a bisutería/baños y aumenta el paso a carrito, especialmente en piezas 950. | `add_to_cart` en SKUs Ley 950 y tiempo en PDP | Velocidad de carga móvil (`LCP < 2.5s`). | 8 | 8 | 8 | **8,0** | Atributos reales y contramarca (`DEC-08`, `DEC-11`) |
| **4** | **EXP-04** | **Creativos Meta Ads: Macro + Uso Real vs. Editorial Estático** (*A: foto estática editorial* vs *B: Reel corto 12 s con luz natural + mano en movimiento + precio en COP*) | Los Reels cortos que muestran brillo real y escala en movimiento lograrán menor costo por `view_item` y `add_to_cart` que las imágenes estáticas en audiencias frías de Colombia. | Costo por `add_to_cart` (COP) y CTR | Calidad de tráfico (tasa de rebote y duración media). | 9 | 8 | 7 | **8,0** | Producción de video real (`DEC-08`) |
| **5** | **EXP-05** | **Cross-sell contextual en Carrito Slide-Over** (*A: carrito sin sugerencias* vs *B: 1–2 sugerencias compatibles: cadena para dije o kit/paño de cuidado*) | Sugerir un complemento técnico relevante dentro del carrito lateral incrementará el ticket promedio (AOV) sin deteriorar el paso al checkout. | Ticket promedio (AOV en COP) | `begin_checkout` / `add_to_cart` (no debe caer). | 8 | 7 | 8 | **7,7** | Catálogo complementos (`DEC-07`) |
| **6** | **EXP-06** | **Barra de progreso de envío gratis en Carrito** (*A: tarifa informativa simple* vs *B: barra limpia indicando monto restante en COP para envío sin costo*) | Visualizar con claridad cuánto falta para alcanzar el umbral aprobado incentivará añadir una segunda pieza y elevará el AOV. | AOV (COP) y tasa de conversión de checkout | Margen neto descontando subsidio de envío. | 9 | 8 | 6 | **7,7** | Condicionado a aprobación de umbral en **`DEC-02`** |
| **7** | **EXP-07** | **Visibilidad de métodos de pago locales en PDP y Carrito** (*A: logos solo en checkout* vs *B: cinta sobria "Paga con PSE, Nequi o Tarjetas" bajo el CTA principal*) | Anticipar los métodos locales de pago más usados en Colombia reduce el abandono temprano en carrito y aumenta el paso a `begin_checkout`. | `begin_checkout` / `add_to_cart` | Coherencia estética (sin saturar la ficha). | 7 | 8 | 8 | **7,7** | Pasarela confirmada (`DEC-01`) |
| **8** | **EXP-08** | **Captura de leads: Acceso Anticipado / Guía vs. Incentivo Primera Compra** (*A: suscripción por acceso a lanzamientos + Guía de Cuidado* vs *B: incentivo de bienvenida aprobado*) | Evaluar si ofrecer un incentivo transaccional genera mayor tasa de registro y conversión a 30 días sin erosionar el margen frente a una propuesta puramente editorial. | Tasa de suscripción opt-in y conversión de suscriptores a 30 días | Margen promedio de 1.ª compra y tasa de baja (opt-out). | 8 | 7 | 7 | **7,3** | **Estrictamente condicionado a `DEC-05`** |

---

## 7. Matriz de Dependencias con Decisiones del Cliente (`DEC-01` a `DEC-12`)

Para activar esta estrategia sin prometer condiciones no aprobadas, las siguientes decisiones del Registro Maestro (`estrategia-consolidada-y-alcance.md`) impactan directamente en marketing y growth:

| ID | Decisión Pendiente | Impacto en Marketing y Growth |
| :---: | :--- | :--- |
| **DEC-01** | Pasarela de pagos (Wompi vs Mercado Pago + Addi futuro) | Define copys de confianza en anuncios/PDP y futura palanca de conversión en tickets >COP $200.000 (Addi). |
| **DEC-02** | Política de envíos, ciudad base y umbral de envío gratis | Define segmentación geográfica inicial, tiempos límite en campañas de Madre/Amor y Amistad/Navidad y activación de `EXP-06`. |
| **DEC-03 / DEC-04** | Garantía en plata 925/950 y política de cambios/tallas | Define argumentos de confianza en anuncios BOFU, correos de recuperación y guiones consultivos de WhatsApp. |
| **DEC-05** | Incentivo de primera compra y cupones | Define la Variante A vs Variante B del flujo de bienvenida, la lista de espera, códigos de micro-creadores y `EXP-08`. |
| **DEC-06** | Régimen tributario (IVA 19% vs No responsable) | Necesario para calcular el margen bruto real y el ROAS de punto de equilibrio en el tablero financiero. |
| **DEC-07** | Empaque incluido vs complementos (paño/estuche) | Determina qué puede mostrarse en anuncios de "Listo para regalar" y qué se usa como upsell en carrito (`EXP-05`). |
| **DEC-08 / DEC-09** | Fotos/videos reales por SKU y logo SVG vectorizado | Bloqueante para publicar anuncios de catálogo, Google Shopping y creativos de producto reales. |
| **DEC-10 / DEC-11** | Historia real, trato ("tú"/"usted"), contramarca y certificado | Define el guion del manifiesto en redes/email y las pruebas visuales de autenticidad en anuncios. |
| **DEC-12** | Presupuesto mensual de pauta y activos Meta/Google/WA | Habilita el escenario de inversión (A, B o C) y la conexión oficial de WhatsApp Business Cloud API / CAPI. |
