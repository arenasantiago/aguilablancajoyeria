# Plan de Implementación por Fases, Estrategia QA y Checklist de Producción

**Proyecto:** Águila Blanca Joyería (`https://aguilablancajoyeria.store/`)  
**Responsable:** Agente 8 — Arquitecto Técnico / Security QA  
**Fase:** Fase 4 — Planificación Técnica y Aseguramiento de Calidad (Previo a Fase 5 de Programación)  
**Referencia Arquitectónica:** [arquitectura-tecnica-y-seguridad.md](file:///d:/aguilasblancajoyeria/docs/07-arquitectura-tecnica/arquitectura-tecnica-y-seguridad.md)

---

## 1. Mapa de Dependencias respecto a `DEC-01..DEC-12`

Antes y durante la Fase 5 (Implementación), las decisiones consolidadas del cliente en [estrategia-consolidada-y-alcance.md](file:///d:/aguilasblancajoyeria/docs/00-orquestacion/estrategia-consolidada-y-alcance.md) condicionan hitos específicos. Ninguna decisión sin aprobar se "hardcodea": se parametriza por configuración o bloquea únicamente el sprint indicado.

| ID | Decisión del Cliente | Cuándo se necesita (Hito Bloqueante) | Estrategia Técnica mientras se aprueba |
| :--- | :--- | :--- | :--- |
| **DEC-01** | Pasarela principal (Wompi vs Mercado Pago) y cuentas comerciales | **Inicio Sprint 3** (Pagos y Checkout) | Se construye la interfaz `PaymentProvider`; al aprobar, se implementa primero el adaptador elegido y sus credenciales sandbox. |
| **DEC-02** | Tarifas de envío por zona DIVIPOLA, umbral envío gratis, ciudad base | **Antes de fin Sprint 3** (Checkout) | Tablas `divipola_locations` y `shipping_rates` editables desde `/admin`; barra de envío gratis oculta si `free_shipping_threshold_cop` es `NULL`. |
| **DEC-03** | Política de garantía en plata 925/950 | **Antes de Sprint 5** (Contenido legal y PDP) | Páginas legales y acordeón PDP gestionados como contenido estructurado editable. |
| **DEC-04** | Cambios, devoluciones, tallas y restricción en aretes | **Antes de Sprint 5** (Contenido legal y PDP) | Igual que `DEC-03`; se garantiza visibilidad obligatoria de Retracto Ley 1480 (5 días hábiles). |
| **DEC-05** | Incentivo de primera compra / cupones | **Antes de Go-Live (Sprint 5)** | Motor de cupones implementado en Sprint 3 con cupón de primera compra **desactivado por defecto** (`is_active = false`). |
| **DEC-06** | Régimen tributario (IVA 19% incluido vs No responsable) y facturación DIAN | **Inicio Sprint 3** (Motor de totales y comprobantes) | Enum configurable `tax_regime` (`IVA_INCLUDED_19` / `NON_IVA_RESPONSIBLE`) en configuración global; obligatorio definir antes de emitir comprobantes reales. |
| **DEC-07** | Empaque incluido vs complementos upsell | **Sprint 2 / Sprint 3** (PDP y Carrito) | Campo `packaging_content` por producto y soporte opcional de ítems add-on en carrito. |
| **DEC-08** | Inventario real inicial (SKUs, ley 925/950, pesos, precios COP, fotos reales) | **Sprint 5** (Carga de catálogo real y QA final) | Sprints 1–4 se desarrollan y prueban exclusivamente con fixtures sintéticos claramente marcados en `staging`; **prohibido lanzar con datos de prueba**. |
| **DEC-09** | Vectorización de logo (SVG/PNG transparente) y foto diferenciada de Pulseras | **Sprint 2 / Sprint 5** (Header, favicon, emails, catálogo) | Bloqueante para producción; en `staging` se usa placeholder limpio hasta recibir activos oficiales. |
| **DEC-10** | Historia real, punto físico/recogida (`PICKUP`) y trato | **Antes de Sprint 4 / Sprint 5** | Si confirman punto físico, se activa opción `PICKUP` en checkout; si es 100% online, queda deshabilitada. |
| **DEC-11** | Contramarca física `925`/`950` y certificado físico/digital | **Antes de Sprint 5** (Copy PDP y empaque) | Atributos informativos configurables en PDP. |
| **DEC-12** | Número exclusivo WhatsApp Business Cloud API + cuentas Meta/Google | **Sprint 4** (Analítica y WhatsApp) | MVP lanza con enlaces `wa.me` + plantillas manuales en `/admin`; la automatización Cloud API se activa en cuanto Meta verifique WABA y plantillas HSM. |

---

## 2. Plan de Implementación por Sprints (Fase 5)

Duración estimada para un MVP completo, seguro y verificable: **6 Sprints (10–12 semanas)** con un equipo ágil (1–2 desarrolladores Full-Stack + revisión QA/Seguridad por sprint).

```mermaid
flowchart LR
    S0["Sprint 0<br/>Fundación & Seguridad<br/>(1 sem)"] --> S1["Sprint 1<br/>Catálogo & Admin Base<br/>(2 sem)"]
    S1 --> S2["Sprint 2<br/>Storefront, PLP & PDP<br/>(2 sem)"]
    S2 --> S3["Sprint 3<br/>Carrito, Checkout & Pagos<br/>(2 sem)"]
    S3 --> S4["Sprint 4<br/>Despacho Manual, Email & WA<br/>(2 sem)"]
    S4 --> S5["Sprint 5<br/>Hardening QA & Go-Live<br/>(1-2 sem)"]
```

### Sprint 0 — Fundación, Infraestructura y Seguridad Base (Semana 1)
- **Alcance:** Repositorio Git con ramas protegidas (`main`, `staging`), pipeline CI (lint, typecheck, tests, `npm audit`, Semgrep), aprovisionamiento de PostgreSQL 16, Upstash Redis, Cloudflare R2/CDN y Vercel (`staging` + `production`). Esquema inicial Prisma, autenticación con Argon2id + sesiones DB + MFA TOTP para `/admin`, middleware RBAC y headers HTTP de seguridad (CSP, HSTS).
- **Criterio de salida:** Despliegue automático a `staging`, `/api/health` operativo, login `/admin` con MFA verificado y pruebas unitarias de RBAC pasando en CI.

### Sprint 1 — Catálogo Plata 925/950, Variantes e Inventario Admin (Semanas 2–3)
- **Alcance:** CRUD de categorías, subcategorías, colecciones, productos padre (atributos técnicos 925/950, dimensiones, pasa-cadena, acabado, piedra), variantes/SKUs (`AB-[CAT]-[LEY]-[REF]-[VAR]`), carga optimizada de medios a R2 con ordenamiento drag-and-drop, módulo de inventario con kardex inmutable (`inventory_movements`), importación/exportación CSV y seed oficial DIVIPOLA (32 departamentos + municipios).
- **Dependencias:** Ninguna bloqueante (usa datos de prueba en `staging`).
- **Criterio de salida:** Operador puede crear un producto con variantes y fotos, ajustar stock con motivo obligatorio y verificar registro en `audit_logs` e `inventory_movements`.

### Sprint 2 — Storefront Mobile-First, PLP, Búsqueda y PDP (Semanas 4–5)
- **Alcance:** Home editorial, menú de navegación, PLP con filtros facetados (ley 925/950, precio COP, talla/largo, acabado, piedra, disponibilidad) y ordenamiento, buscador instantáneo con diccionario de sinónimos colombianos, PDP completa (galería AVIF/WebP, selector de variantes, stock bajo real sin falsa escasez, modal de guía de tallas, acordeones técnicos, "Combínalo con" por compatibilidad de pasa-cadena, "Avísame cuando vuelva" con consentimiento Ley 1581, botón WhatsApp prellenado), páginas informativas/legales y SEO técnico (`JSON-LD`, `sitemap.xml`, `robots.txt`, ISR).
- **Dependencias:** `DEC-07`, `DEC-09` (para activos finales).
- **Criterio de salida:** Lighthouse Mobile ≥ 90 en Performance y SEO sobre `staging`; pruebas E2E de navegación, filtros y aviso de reposición en verde.

### Sprint 3 — Carrito, Checkout Colombia, Reservas de Stock y Pagos (Semanas 6–7)
- **Alcance:** Carrito slide-over + `/carrito` (opción regalo, mensaje tarjeta, cupones), Checkout Guest Colombia (DIVIPOLA, CC/CE/NIT, facturación empresa opcional, consentimientos Ley 1581), reserva temporal de stock de **15 minutos** con bloqueo `SELECT ... FOR UPDATE`, job cron de liberación y conciliación PSE, adaptador `PaymentProvider` (Wompi o Mercado Pago según `DEC-01`), endpoint webhook con verificación criptográfica e idempotencia (`webhook_events`), página de confirmación `/confirmacion/[ref]`.
- **Dependencias bloqueantes:** **`DEC-01`** (pasarela + credenciales sandbox), **`DEC-02`** (tarifas de envío), **`DEC-06`** (régimen IVA).
- **Criterio de salida:** Pruebas de integración de concurrencia de stock, webhooks idempotentes y compra real en sandbox (PSE, Nequi, Tarjeta) 100% verificadas.

### Sprint 4 — Despacho Manual, Rastreo Público, Correos, WhatsApp y Analítica (Semanas 8–9)
- **Alcance:** Módulo `/admin/orders` con cola de despacho, máquina de estados estricta, vista imprimible de orden de empaque, carga de transportadora + guía con auto-URL, página pública `/rastrear-pedido` protegida contra enumeración, correos transaccionales (Resend/Postmark con SPF/DKIM/DMARC), integración WhatsApp (modo MVP `wa.me` + endpoints/adaptador Cloud API listos si `DEC-12` está aprobado), módulo de reportes COP (por categoría y ley 925 vs 950) y CRM ligero + instrumentación GA4 / Meta Pixel respetando consentimiento.
- **Dependencias:** `DEC-10`, `DEC-12`.
- **Criterio de salida:** Ciclo completo desde compra sandbox hasta despacho con guía, correo real recibido y consulta exitosa en `/rastrear-pedido`.

### Sprint 5 — Hardening de Seguridad, QA Integral, Carga de Inventario Real y Go-Live (Semanas 10–11)
- **Alcance:** Ejecución completa del plan de pruebas (E2E Playwright, carga/concurrencia k6, SAST/DAST OWASP ZAP, verificación de headers y PII), carga del inventario real y fotografías finales (`DEC-08`, `DEC-09`), validación legal final (`DEC-03`, `DEC-04`, `DEC-05`, `DEC-11`), configuración DNS/SSL de `aguilablancajoyeria.store`, prueba de restauración de backup DB y **protocolo de verificación real de pagos en producción**.
- **Criterio de salida:** Checklist de producción (Sección 4) 100% aprobado con evidencias ejecutables; cero hallazgos críticos o altos abiertos.

### Fase 6 — Evolución Post-MVP (Backlog Controlado)
- Automatización completa de plantillas WhatsApp Cloud API (si no entró en lanzamiento).
- Bundles dinámicos con descuento por componente (`RF-16`).
- Reseñas verificadas post-entrega (`RF-15`) y cuenta de cliente con wishlist (`RF-14`).
- Integración API con agregador logístico colombiano (`RF-18`) y facturación electrónica DIAN (`RF-19`).

---

## 3. Plan de Pruebas (QA Funcional, Integración, Seguridad y Rendimiento)

> [!IMPORTANT]
> **Política de Verificación:** Ninguna funcionalidad ni control de seguridad se marcará como "terminado" por inspección visual únicamente. Cada bloque exige evidencia automatizada en CI o reporte ejecutable en `staging`.

### 3.1 Pruebas Unitarias (`Vitest`)
- **Motor financiero COP:** suma de subtotales, redondeo entero, cálculo de IVA incluido (19%) vs No responsable (0%), aplicación de cupones (`%`, monto fijo COP, envío gratis) sin generar totales negativos.
- **Reglas de negocio de joyería:** validación de formato SKU `AB-[CAT]-[LEY]-[REF]-[VAR]`, compatibilidad `calibre_mm <= diametro_pasa_cadena_mm` en dijes, umbral de stock bajo real (nunca mostrar alerta si `available > threshold`).
- **Validadores Colombia:** teléfonos `+57 3XXXXXXXXX`, documentos CC/CE/NIT (incluyendo dígito de verificación NIT), códigos DIVIPOLA y transiciones válidas/inválidas de la máquina de estados de pedido/envío.
- **Meta de cobertura:** ≥ 85% en la capa `domain/`.

### 3.2 Pruebas de Integración (`Vitest` + `Supertest` + PostgreSQL real en contenedor)
1. **Concurrencia de inventario (prueba crítica):**
   - Variante con `stock_on_hand = 1`. Disparar 5 solicitudes simultáneas a `POST /api/v1/checkout/orders`.
   - **Resultado esperado:** Exactamente **1** orden creada (`201`) con `stock_reserved = 1`; las otras **4** responden `409 INSUFFICIENT_STOCK`; `stock_reserved` nunca supera `stock_on_hand`.
2. **Expiración y liberación automática de reserva (15 min):**
   - Crear reserva con `expires_at` vencido, ejecutar job de limpieza → orden pasa a `CANCELLED`, reserva a `EXPIRED`, `stock_reserved` vuelve a `0`.
3. **Webhooks de pago (Wompi / Mercado Pago):**
   - Firma inválida o alterada → `401 Unauthorized`, sin modificar pedido ni stock.
   - Reenvío del mismo evento (`event_id` repetido 3 veces) → primer evento procesa (`PAID`, descuenta `stock_on_hand`, 1 correo), eventos 2 y 3 responden `200` idempotente sin doble descuento ni correos duplicados.
   - Secuencia PSE: `PENDING` (mantiene reserva) → `APPROVED` (confirma venta) y `PENDING` → `DECLINED` (libera reserva).
4. **Webhook WhatsApp Cloud API:**
   - `GET` con `hub.verify_token` correcto vs incorrecto.
   - `POST` con `X-Hub-Signature-256` válido actualiza `delivery_status` en `whatsapp_messages` y procesa palabra clave `STOP` revocando consentimiento `MARKETING_WHATSAPP`; firma inválida responde `401`.
5. **Cupones anti-abuso:**
   - Intentar redimir un cupón de 1 uso por cliente dos veces usando mismo correo o mismo número de documento → segundo intento rechazado (`400 COUPON_ALREADY_USED`).

### 3.3 Pruebas End-to-End (`Playwright` — Viewport Mobile `390×844` y Desktop `1440×900`)
- **E2E-01 (Compra Guest exitosa):** Home → `/catalogo/anillos` → filtro `Ley 950` → PDP → abrir Guía de tallas → elegir talla → Agregar al carrito → activar opción de regalo con mensaje → Checkout con DIVIPOLA y consentimiento Ley 1581 → pago sandbox aprobado → página de confirmación con `AB-YYYY-NNNN`.
- **E2E-02 (Operación manual de despacho y rastreo):** Login `/admin` con MFA → abrir pedido pagado → pasar a `IN_PREPARATION` → cargar transportadora + número de guía (`DISPATCHED`) → abrir `/rastrear-pedido` como cliente con `orderNumber` + correo → verificar estado y enlace de guía (y verificar que NO se expone la dirección exacta).
- **E2E-03 (Pago rechazado):** Checkout → pago sandbox rechazado → verificar liberación inmediata de stock en PDP.
- **E2E-04 (Variante agotada):** Seleccionar talla agotada → botón cambia a "Avísame cuando vuelva" → registrar correo con consentimiento → verificar creación en DB.

### 3.4 Pruebas de Seguridad (OWASP Checklist Ejecutable)
- **SAST y dependencias en CI:** Semgrep (reglas TypeScript/Next.js/OWASP) + `npm audit --audit-level=high` + escaneo de secretos (`gitleaks`) en cada PR.
- **Pruebas de autorización y manipulación (automatizadas en integración):**
  - Manipulación de precio: enviar `unitPriceCop: 100` o `totalCop: 100` en request de checkout → backend ignora el valor y cobra el precio real de DB.
  - Escalación de privilegios: usuario `CUSTOMER` intentando `GET/POST /api/v1/admin/*` → `403`; `ORDER_OPERATOR` intentando modificar configuración o crear cupones → `403`.
  - Anti-IDOR: cliente A intentando consultar detalle de pedido de cliente B → `403`/`404`.
  - Rate limiting: superar umbral en `/api/v1/orders/track` y `/api/v1/auth/login` → respuesta `429`.
  - XSS almacenado: inyectar `<script>alert(1)</script>` en `gift_message` y `internal_notes` → verificar escape completo tanto en storefront como en `/admin` y vista imprimible.
- **DAST pre-producción:** Escaneo automatizado con **OWASP ZAP** (baseline + active scan controlado) contra entorno `staging` + auditoría de headers HTTP (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`).

### 3.5 Pruebas de Rendimiento y Carga
- **Core Web Vitals (Lighthouse CI en perfil Mobile 4G lento):**
  - `LCP <= 2.5 s` en Home, PLP y PDP.
  - `INP <= 200 ms`.
  - `CLS <= 0.1`.
  - `TTFB <= 600 ms` en rutas ISR/SSR públicas.
  - Peso inicial de imágenes optimizado (AVIF/WebP servido por CDN, lazy-loading debajo del pliegue).
- **Prueba de carga controlada (`k6` contra `staging`):** Simular pico promocional de lanzamiento (ej. 100 usuarios concurrentes navegando catálogo + 15 checkouts simultáneos) validando tasa de error `< 0.5%`, p95 de API `< 500 ms` y cero inconsistencias de inventario.

---

## 4. Checklist de Producción, Monitoreo y Protocolo de Go-Live

Ningún despliegue a producción en `https://aguilablancajoyeria.store/` podrá declararse **"Listo"** hasta completar y firmar cada ítem de las siguientes categorías:

### 4.1 Dominio, DNS y SSL (`aguilablancajoyeria.store`)
- [ ] Registros DNS (`A`/`ALIAS` y `CNAME www`) apuntando al borde de producción con redirección canónica `301` (`www` → apex o viceversa, consistente con `sitemap.xml`).
- [ ] Certificado TLS 1.3 activo y renovación automática verificada; redirección estricta `HTTP → HTTPS` y header `HSTS` activo.
- [ ] Registros DNS de correo transaccional verificados (`SPF`, `DKIM`, `DMARC` en modo `p=quarantine` o `p=reject`) para evitar caída a spam en Gmail/Outlook Colombia.
- [ ] Acceso `/admin` excluido en `robots.txt` y con cabecera `X-Robots-Tag: noindex, nofollow`.

### 4.2 Variables de Entorno y Gestión de Secretos
- [ ] Separación absoluta de cuentas, bases de datos y llaves entre `staging` (sandbox) y `production` (live).
- [ ] Cero credenciales o llaves en el repositorio Git (verificado con `gitleaks`).
- [ ] Secretos obligatorios cargados en gestor de secretos del proveedor cloud:
  - `DATABASE_URL` (conexión TLS `sslmode=require`, usuario de aplicación con mínimos privilegios, sin rol `SUPERUSER`).
  - `REDIS_URL` / token TLS.
  - `PII_ENCRYPTION_KEY` (256-bit para AES-256-GCM) y `PII_HASH_PEPPER`.
  - `PAYMENT_PROVIDER`, `WOMPI_PUBLIC_KEY`, `WOMPI_PRIVATE_KEY`, `WOMPI_INTEGRITY_SECRET`, `WOMPI_EVENTS_SECRET` *(o equivalentes de Mercado Pago según `DEC-01`)*.
  - `EMAIL_API_KEY`, `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_APP_SECRET`, `WHATSAPP_VERIFY_TOKEN` *(si aplica Cloud API)*.
  - `SENTRY_DSN` y `CRON_SECRET` (autenticación de endpoints de cron).

### 4.3 Base de Datos y Backups
- [ ] Migraciones Prisma aplicadas en producción de forma controlada (`prisma migrate deploy`), nunca `db push`.
- [ ] Backups automáticos diarios habilitados con retención mínima de 30 días y **PITR (Point-in-Time Recovery)** activo.
- [ ] **Prueba real de restauración ejecutada** antes del lanzamiento: restaurar un snapshot de `staging` en una instancia limpia y verificar integridad de pedidos, inventario y auditoría.

### 4.4 Observabilidad, Alertas y Operación
- [ ] Logs estructurados JSON en producción con `requestId`, nivel adecuado y redacción verificada de PII/tokens.
- [ ] **Sentry** configurado (frontend + backend) con source maps subidos y alertas hacia el responsable técnico.
- [ ] Monitoreo de uptime externo (ej. Better Stack / Checkly) cada 1–5 min sobre: `/`, `/catalogo/anillos`, `/api/health` (verifica conectividad DB + Redis).
- [ ] Alertas operativas críticas configuradas:
  - Error `5xx` en `/api/v1/webhooks/payments/*` (alerta inmediata).
  - Más de 3 fallos consecutivos del cron de liberación de stock / conciliación PSE.
  - Acumulación inusual de pedidos `PENDING_PAYMENT` > 45 minutos.

### 4.5 Verificación Real de Pagos (Sandbox y Producción) — Obligatoria
- [ ] **En Sandbox (`staging`):**
  - [ ] Pago aprobado con Tarjeta, PSE y Nequi → webhook firmado recibido → pedido `PAID` → stock descontado → correo recibido.
  - [ ] Pago rechazado / cancelado → pedido `CANCELLED` → reserva liberada.
  - [ ] Reenvío manual de webhook → procesado idempotente sin duplicados.
- [ ] **En Producción (`aguilablancajoyeria.store`, con SKU de prueba controlado o monto real bajo antes de anunciar apertura):**
  - [ ] Ejecutar al menos **1 transacción real** con dinero real (Nequi/PSE y/o Tarjeta) usando credenciales **Live**.
  - [ ] Confirmar recepción de webhook firmado en logs de producción, actualización del pedido a `PAID`, registro en panel de Wompi/Mercado Pago y recepción real del correo de confirmación en bandeja de entrada.
  - [ ] Ejecutar flujo de despacho de prueba, validar `/rastrear-pedido` y realizar anulación/reembolso real en la pasarela para verificar el ciclo completo.
  - [ ] Retirar/archivar el SKU de prueba antes de abrir tráfico público.

### 4.6 Plan de Rollback ante Incidentes en Lanzamiento
1. **Rollback de aplicación:** Reversión instantánea al deployment anterior en Vercel/cloud (< 2 min).
2. **Migraciones DB seguras (Expand & Contract):** Toda migración en producción será retrocompatible durante el despliegue (evitar `DROP COLUMN` destructivos sin ventana previa) para permitir rollback sin pérdida de datos.
3. **Modo contingencia:** Flag de entorno `CHECKOUT_MAINTENANCE_MODE=true` que pausa únicamente la creación de nuevos pedidos mostrando aviso transparente y botón directo de compra asistida por WhatsApp mientras se resuelve un incidente de pasarela.
