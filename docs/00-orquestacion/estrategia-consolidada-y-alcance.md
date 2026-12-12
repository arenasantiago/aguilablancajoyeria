# Fase 2 — Estrategia Consolidada, Resolución de Alineamientos y Alcance Aprobado
**Proyecto:** Águila Blanca Joyería (`https://aguilablancajoyeria.store/`)  
**Responsable:** Agente 1 — Orquestador / Product Owner  
**Fecha:** 2026-12-08  
**Mercado:** Colombia | **Idioma:** Español LATAM | **Moneda:** COP | **Producto:** Joyería en plata ley 925 y 950  

---

## 1. Consolidación de Hallazgos de Fase 1

Los entregables base de Fase 1 han sido revisados y aprobados como insumos oficiales para las Fases 3 y 4:
- **Mercado y Competencia (Agente 2):** `docs/01-investigacion-mercado/estudio-mercado.md`
- **Estrategia de Marca y Auditoría Visual (Agente 3):** `docs/02-marca/estrategia-marca.md`
- **Arquitectura Comercial y Producto (Agente 5):** `docs/03-ecommerce-producto/arquitectura-ecommerce.md`

### 1.1 Síntesis Estratégica Unificada
1. **Oportunidad de mercado (Colombia):** El e-commerce colombiano supera los COP $145,4B (CCCE 2025) con ticket promedio de ~COP $212.373, altamente compatible con joyería en plata ley 925/950. Entre el 87% y 90% de las compras ocurren en móvil y ~79%–84% de los compradores utilizan WhatsApp para resolver dudas antes o durante la compra.
2. **Posicionamiento aprobado:** **Lujo silencioso accesible en plata sólida ley 925 y 950**, con el **Águila Blanca** como símbolo de pureza, precisión y presencia atemporal. Diferenciación frente a competidores locales (rango objetivo sugerido a validar con costos reales: COP $85.000–$350.000) basada en transparencia total del metal (925 vs 950), educación sobre cuidado/oxidación, fotografía macro honesta y atención consultiva por WhatsApp.
3. **Arquitectura comercial base:** 6 categorías principales (`Anillos`, `Cadenas`, `Pulseras`, `Aretes`, `Dijes`, `Collares`) + categoría auxiliar de cuidado/empaque; modelo Padre → Variantes con SKU `AB-[CAT]-[LEY]-[REF]-[VAR]`; flujo Mobile-First con Guest Checkout adaptado a Colombia (DIVIPOLA, CC/CE/NIT, Ley 1581), pasarela principal recomendada **Wompi** (por cobertura PSE + Nequi + tarjetas + Bancolombia) sujeta a aprobación del cliente, y coordinación manual de envíos con notificación por WhatsApp Business Cloud API.

---

## 2. Resolución de Contradicciones y Reglas Obligatorias para Fases 3 y 4

Para evitar trabajo duplicado o contradicciones entre agentes, aplican las siguientes decisiones vinculantes del Orquestador:

1. **Activos visuales oficiales y prohibiciones (Auditoría Agente 3):**
   - **Prohibido usar** los 4 archivos `.jpg` de moodboard en mockups o producción (`estetica general.jpg`, `fotografia de producto.jpg`, `presentacion.jpg` —contiene marca de terceros "JAIRO JEWELRY"— y `simbolo de marca.jpg`).
   - **Usar únicamente** la paleta oficial de `coloreshexa.txt` (`#17191C`, `#F7F6F2`, `#C7CBD0`, `#555B61`, `#B7A18A`, `#E8EEF1`) y las imágenes `img/01` a `img/20` como activos de marca/categoría/editorial.
   - **No sustituir productos reales por imágenes conceptuales:** En catálogo y fichas de producto (PDP), las tarjetas de SKU deben mostrar claramente el espacio reservado para fotografía real de producto cuando aún no exista inventario fotografiado, sin inventar nombres de SKUs reales, pesos ni precios definitivos.
   - **Logo (`01-logo-aguila-blanca.jpeg`):** Se documenta como bloqueante pre-lanzamiento su vectorización en SVG y exportación a PNG transparente (el JPEG actual tiene fondo cuadriculado incrustado). En mockups se usará representación limpia del emblema/tipografía respetando el diseño oficial.
   - **Categorías Cadenas (`07`) y Pulseras (`08`):** Al ser visualmente casi idénticas, se registra la necesidad de una fotografía diferenciada de pulsera antes de producción.

2. **Tono, ética comercial y cumplimiento legal (Colombia):**
   - **Cero dark patterns:** Prohibidas las reseñas falsas, descuentos inventados, contadores regresivos falsos o escasez artificial. Solo se mostrará stock bajo real cuando el inventario configurado esté por debajo del umbral real.
   - **Sin promesas no aprobadas:** No afirmar "envío gratis desde $X", "garantía de por vida", "10% en primera compra" ni "certificado físico incluido" como hechos cerrados; en textos y mockups usar marcadores configurables (ej. `[Política de envío por confirmar]`) o etiquetarlos explícitamente como `[PROPUESTA PENDIENTE DE APROBACIÓN]`.
   - **Marco legal obligatorio Colombia:** Visibilidad de Ley 1480 de 2011 (Derecho de Retracto 5 días hábiles y Reversión del Pago), Ley 1581 de 2012 (Habeas Data y consentimiento explícito para marketing/WhatsApp/cookies) y enlaces de SIC / PQRS.

3. **Tipografía y sistema visual unificado:**
   - Títulos/Display: `Cormorant Garamond` (armonizada con la serif del logotipo oficial).
   - Cuerpo/UI: `Plus Jakarta Sans` (legibilidad móvil y precios en COP con dígitos tabulares `tabular-nums`).

---

## 3. Registro Maestro de Decisiones Pendientes del Cliente (Consolidado)

Se unifican las decisiones de los Agentes 2, 3 y 5 en una lista única sin duplicados que el Orquestador presentará al cliente antes de iniciar la Fase 5 (Implementación):

| ID | Decisión Comercial / Operativa | Opciones / Recomendación | Impacto |
| :--- | :--- | :--- | :--- |
| **DEC-01** | **Pasarela de pagos principal** | **Wompi** (recomendada MVP: PSE, Nequi, Tarjetas, Bancolombia) vs **Mercado Pago** vs híbrido + evaluación futura de **Addi** (BNPL). | Checkout, backend, webhooks, costos por transacción. |
| **DEC-02** | **Política de envíos y ciudad de despacho** | Tarifas por zona (principal/intermedia/especial), si habrá envío gratis y desde qué monto (sugerido mercado: $180.000–$200.000 COP), ciudad base y transportadoras. | Carrito, checkout, barra de anuncios, legales. |
| **DEC-03** | **Política de garantía en plata 925/950** | Duración y alcance exacto (ej. autenticidad del metal + 3 o 6 meses por defectos de fabricación; exclusión de oxidación natural/mal uso). | PDP, FAQ, legales, tarjeta de garantía. |
| **DEC-04** | **Cambios, devoluciones y tallas** | Plazo para cambio de talla (ej. 15–30 días), quién asume fletes, restricción de higiene en aretes, más retracto legal obligatorio (5 días hábiles Ley 1480). | PDP, FAQ, legales, operación postventa. |
| **DEC-05** | **Incentivo de primera compra y cupones** | Definir si se activa cupón de bienvenida (ej. 10% con consentimiento de email/WhatsApp) o lanzamiento sin descuentos permanentes. | Pop-up/captura leads, checkout, campañas Ads. |
| **DEC-06** | **Régimen tributario y facturación DIAN** | Responsable de IVA (19%, precios IVA incluido) vs No Responsable de IVA; mecanismo de emisión de factura electrónica. | Checkout, emails de confirmación, contabilidad. |
| **DEC-07** | **Empaque incluido vs complementos** | Qué incluye cada pedido sin costo (caja, bolsa, tarjeta, paño limpiador) y qué es upsell opcional. | PDP, carrito, fotografía, margen. |
| **DEC-08** | **Inventario inicial y fotos reales por SKU** | Operación 100% stock listo vs bajo pedido; entrega de catálogo real (SKUs, ley 925/950, peso, tallas, precios COP y fotos reales). | Carga de catálogo, lanzamiento. |
| **DEC-09** | **Identidad: vectorización del logo y emblema único** | Aprobar el águila frontal (`01/02/03`) como emblema único oficial y entregar editables (AI/SVG) o autorizar vectorización limpia. | Header, footer, favicon, empaque, redes. |
| **DEC-10** | **Historia real, origen y canal** | Operación 100% online vs punto físico/recogida; historia real de marca/taller en Colombia; aprobación de tagline y trato ("tú" vs "usted"). | Página Nosotros, copy, WhatsApp. |
| **DEC-11** | **Contramarca física y certificado** | Confirmar si las piezas llevan sello físico `925`/`950` y si se entregará certificado físico y/o digital. | Confianza en PDP, empaque. |
| **DEC-12** | **Presupuesto de pauta y activos Meta/Google/WhatsApp** | Presupuesto mensual de prueba para lanzamiento y disponibilidad de número exclusivo para WhatsApp Business Cloud API + cuentas Meta/Google. | Fase 4 y despliegue Fase 5. |

---

## 4. Decisiones Aprobadas por el Cliente (2026-12-09) — Luz Verde para Fase 5

El cliente revisó y aprobó los mockups de alta fidelidad y autorizó el inicio de la **Fase 5 (Implementación)** con las siguientes definiciones confirmadas:
- **Mockups y UX/UI:** Aprobados (`docs/04-diseno-ux-ui/mockups/index.html`).
- **DEC-01 (Pasarela de pagos):** **Wompi** confirmado con **PSE + Nequi + Tarjetas**.
- **DEC-03 (Garantías):** **Aplican garantías** en plata ley 925/950 (+ cumplimiento Ley 1480 retracto 5 días hábiles); texto/plazo exacto configurable desde el Panel Admin.
- **DEC-05 (Primera compra / Cupón):** **Activado cupón de bienvenida con opt-in** (consentimiento explícito Ley 1581; código y porcentaje configurables desde el Panel Admin).
- **DEC-06 (Régimen tributario):** **Responsable de IVA (19%)** — precios mostrados en COP con IVA incluido y desglose de base gravable + IVA 19% en checkout, pedidos y datos de facturación electrónica (CC/CE/NIT).
- **DEC-08 (Catálogo):** **Catálogo aplicado y funcional** en las 6 categorías oficiales (`Anillos`, `Cadenas`, `Pulseras`, `Aretes`, `Dijes`, `Collares`) con variantes Padre → SKU en plata ley 925/950 y gestión completa desde Panel Admin.
- **DEC-02 (Envíos):** Coordinación manual de envíos con tarifas y umbral opcional de envío gratis **100% configurables desde el Panel Admin** (sin inventar promesas fijas no confirmadas).

---

## 5. Alcance Aprobado para Fases 3 y 4 (Completadas) y Fase 5 (En Curso)

Ningún agente debe programar la tienda completa todavía. El objetivo inmediato es completar el paquete integral de propuesta empresarial, diseño y arquitectura para aprobación del cliente:

- **Fase 3 — Diseño (Agentes 3, 4 y 7):**
  - **Agente 4 (`ux-ui-designer`):** Sitemap, wireframes desktop/móvil, sistema de diseño, especificaciones de componentes, estados (vacío, carga, error, confirmación) y **mockups visuales interactivos de alta fidelidad** (`docs/04-diseno-ux-ui/`).
  - **Agente 7 (`seo-copywriter`):** Mapa de palabras clave Colombia, estrategia SEO técnica y on-page, textos completos de la tienda, plantillas de fichas de producto, FAQ, plan editorial y copys publicitarios (`docs/05-seo-y-copy/`).
  - **Agente 3 (`brand-strategist`):** Soporte de revisión visual y de tono a demanda en el tablero.
- **Fase 4 — Negocio, Marketing y Arquitectura Técnica (Agentes 5, 6, 7 y 8):**
  - **Agente 6 (`growth-marketing`):** Estrategia de lanzamiento, embudo de adquisición (Instagram, TikTok, Google, Meta Ads), segmentaciones, remarketing con consentimiento, calendario de contenidos, presupuestos de prueba sin inventar resultados esperados, KPIs y tablero de medición (`docs/06-marketing-growth/`).
  - **Agente 8 (`arquitecto-qa`):** Arquitectura frontend/backend escalable, modelo de datos relacional, especificación de APIs, evaluación técnica Wompi vs Mercado Pago, diseño de integración WhatsApp Business Cloud API, flujo de envíos manuales, plan de seguridad OWASP, plan de pruebas funcionales/integración, plan de implementación por fases y checklist de producción (`docs/07-arquitectura-tecnica/`).
  - **Agente 5 (`ecommerce-pm`):** Soporte de validación funcional a Agentes 4, 6 y 8 en el tablero.
