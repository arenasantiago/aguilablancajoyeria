# Arquitectura Técnica, Modelo de Datos y Plan de Seguridad (OWASP)

**Proyecto:** Águila Blanca Joyería (`https://aguilablancajoyeria.store/`)  
**Mercado:** Colombia (`es-CO`, zona horaria `America/Bogota`) | **Moneda:** COP (enteros sin decimales)  
**Línea de producto:** Joyería en plata ley 925 y plata ley 950  
**Responsable:** Agente 8 — Arquitecto Técnico / Security QA  
**Fase:** Fase 4 — Diseño Arquitectónico y Seguridad (Previo a Implementación)  
**Estado:** Propuesta técnica para revisión y aprobación del cliente *(no se ha programado código de producción todavía)*

---

## 1. Resumen Ejecutivo y Principios Arquitectónicos

Esta especificación define la arquitectura técnica, el modelo de datos relacional, los contratos de API, la estrategia de pagos para Colombia, la integración con WhatsApp Business Cloud API, el flujo operativo de envíos manuales y el marco de seguridad (**OWASP Top 10 / OWASP ASVS Nivel 2**) para la tienda online de **Águila Blanca Joyería**.

### 1.1 Principios de Diseño Técnico
1. **Integridad financiera y de inventario en servidor (Zero Client Trust):** Precios en COP, descuentos por cupón, cálculo de impuestos (`DEC-06`), tarifas de envío por código DIVIPOLA (`DEC-02`) y validación/reserva de stock se calculan y verifican **exclusivamente en el backend**.
2. **Mobile-First y SEO Técnico nativo:** Dado que el 87%–90% de las compras e-commerce en Colombia ocurren en móvil, las páginas públicas (Home, PLP, Colecciones, PDP, Guías) se entregan mediante **SSG/ISR** con imágenes **AVIF/WebP**, carga rápida en redes 4G y marcado estructurado (`JSON-LD`).
3. **Monolito Modular Escalable:** Se evita la complejidad prematura de microservicios en MVP, estructurando el backend como un **monolito modular por dominios** (Catálogo, Inventario, Carrito, Checkout, Pagos, Envíos, Notificaciones, Admin) con interfaces desacopladas (`PaymentProvider`, `NotificationProvider`) listas para crecer sin reescrituras.
4. **Idempotencia y Resiliencia en Pagos:** Toda notificación de pasarela (webhook) y confirmación de pedido opera bajo llaves de idempotencia y transacciones ACID en PostgreSQL, evitando cobros duplicados o sobreventa en piezas de inventario reducido.
5. **Seguridad y Privacidad por Diseño (Colombia):** Cumplimiento técnico de **Ley 1581 de 2012** (registro auditable de consentimientos, minimización y cifrado de PII, flujos ARCO) y **Ley 1480 de 2011** (trazabilidad de pedidos, retracto y reversión). Ningún control se declarará "cumplido" hasta superar las pruebas ejecutables definidas en [plan-implementacion-y-qa.md](file:///d:/aguilasblancajoyeria/docs/07-arquitectura-tecnica/plan-implementacion-y-qa.md).

---

## 2. Arquitectura Frontend, Backend e Infraestructura

### 2.1 Stack Tecnológico Recomendado y Justificación

| Capa | Tecnología Recomendada | Alternativa Evaluada | Justificación para Águila Blanca Joyería |
| :--- | :--- | :--- | :--- |
| **Frontend + BFF** | **Next.js (App Router) + React + TypeScript estricto** | Remix / Astro + API separada | Unifica SSR/ISR para SEO de catálogo y PDP, Server Actions/Route Handlers con tipado end-to-end y optimización nativa de imágenes/fuentes (`Cormorant Garamond` + `Plus Jakarta Sans`). |
| **Estilos y UI** | **Tailwind CSS + Radix UI (primitivos accesibles)** | Material UI / Chakra | Cero peso innecesario en bundle móvil, control total sobre la paleta oficial (`#17191C`, `#F7F6F2`, `#C7CBD0`, `#555B61`, `#B7A18A`, `#E8EEF1`) y accesibilidad WCAG 2.1 AA en modales (Guía de tallas, Drawer de carrito). |
| **Validación de Contratos** | **Zod** | Joi / Yup | Esquemas compartidos entre formularios (UX rápida) y servidor (fuente de verdad), validando formatos colombianos (CC/CE/NIT, `+57 3XXXXXXXXX`, DIVIPOLA). |
| **Base de Datos Principal** | **PostgreSQL 16 (gestionado: Neon / Supabase / AWS RDS)** | MySQL / MongoDB | Transacciones ACID estrictas, bloqueo pesimista (`SELECT ... FOR UPDATE`) indispensable para reservas de stock, índices parciales, `CHECK` constraints y soporte nativo de JSONB para atributos extensibles. |
| **ORM y Migraciones** | **Prisma ORM** *(con consultas parametrizadas o `$queryRaw` tipado para locks)* | Drizzle ORM | Migraciones declarativas reproducibles, excelente ergonomía para equipos pequeños y tipado automático del esquema. *(Nota: Drizzle es alternativa válida si se busca menor overhead en edge/serverless).* |
| **Caché, Rate Limiting y Tareas** | **Upstash Redis (TLS) + Cron / Colas (Vercel Cron o QStash)** | Redis autogestionado | Rate limiting distribuido en checkout/login/rastreo, caché de catálogo DIVIPOLA y ejecución confiable del job de liberación de reservas de stock (cada 1–2 min) y conciliación de pagos PSE. |
| **Almacenamiento Multimedia y CDN** | **Cloudflare R2 + Cloudflare CDN (o S3 + CloudFront) + Next/Image** | Cloudinary | En joyería la fotografía macro es el activo de conversión más importante. R2 elimina costos de egreso y, combinado con CDN y transformación **AVIF/WebP** + `srcset` responsivo, garantiza alta nitidez con peso mínimo en 4G. |
| **Autenticación** | **Auth.js (v5) o Lucia/sesiones DB propias con cookies HttpOnly + TOTP MFA** | Clerk / Auth0 | Control total de sesiones en PostgreSQL (revocación inmediata), sin costo por MAU al escalar, MFA obligatorio para `/admin` y soporte fluido para Guest Checkout. |
| **Correo Transaccional** | **Resend o Postmark** | Amazon SES | Alta entregabilidad inmediata en Gmail/Outlook Colombia, plantillas React Email y webhooks de rebote; requiere DNS SPF/DKIM/DMARC en `aguilablancajoyeria.store`. |
| **Despliegue Cloud** | **Vercel (Pro) + PostgreSQL gestionado en región `us-east-1` (baja latencia hacia Colombia ~55–75 ms)** | Railway / AWS ECS | Despliegue continuo con entornos de preview, ISR en Edge CDN global (PoPs en Bogotá/Miami), TLS automático y escalado sin administración de servidores en MVP. |

### 2.2 Estrategia de Renderizado (SSR / ISR / CSR)

| Ruta / Superficie | Estrategia | Caché / Revalidación | Propósito |
| :--- | :--- | :--- | :--- |
| `/` (Home) | **ISR** | Revalidación bajo demanda (`revalidateTag('home')`) + TTL 15 min | Máxima velocidad de carga inicial y SEO. |
| `/catalogo/[categoria]`, `/colecciones/[slug]` | **ISR / SSR ligero** | ISR base para rutas canónicas; SSR rápido con caché corta para combinaciones de filtros facetados | Indexación SEO de categorías limpias + disponibilidad real. |
| `/producto/[slug]` (PDP) | **ISR + Isla dinámica de stock** | HTML/SEO/fotos en ISR (`revalidateTag('product:{id}')`); disponibilidad exacta por variante consultada en vivo (SWR/fetch sin caché) | SEO óptimo y cero riesgo de mostrar stock desactualizado. |
| `/guias/*`, `/politicas/*`, `/nosotros` | **SSG / ISR** | Revalidación al editar contenido | Rendimiento instantáneo y cumplimiento legal (Ley 1480/1581). |
| `/carrito`, `/checkout`, `/confirmacion/[ref]` | **SSR dinámico (`no-store`)** | Sin caché en CDN ni navegador | Datos privados, totales en tiempo real y reservas de stock. |
| `/rastrear-pedido` | **SSR + API protegida** | Sin caché (`no-store`) | Consulta puntual protegida con rate limiting y verificación. |
| `/admin/*` | **SSR autenticado (`no-store`)** | Bloqueado para crawlers (`noindex`, `robots.txt`) | Operación interna protegida por RBAC + MFA. |

### 2.3 Diagrama de Arquitectura del Sistema

```mermaid
flowchart TB
    subgraph Cliente["Cliente (Mobile-First 87-90% / Desktop)"]
        Browser["Navegador Web (Storefront + /admin)"]
        WAUser["WhatsApp del Cliente"]
    end

    subgraph Edge["Borde y Entrega (CDN / WAF)"]
        CDN["Cloudflare / Edge CDN + WAF + TLS 1.3"]
        MediaCDN["CDN Multimedia (AVIF/WebP desde R2/S3)"]
    end

    subgraph App["Aplicación Next.js App Router (Monolito Modular)"]
        SSR["Pages & RSC (ISR/SSR)"]
        API["Route Handlers & Server Actions (Zod + Auth/RBAC)"]
        Domain["Capa de Dominio: Catálogo | Inventario | Checkout | Pedidos | Envíos | Cupones"]
        PayAdapter["PaymentProvider Adapter (Wompi / Mercado Pago)"]
        WAAdapter["WhatsApp Cloud API Adapter"]
        Cron["Jobs Programados: Expirar Reservas 15m | Conciliar PSE"]
    end

    subgraph Data["Persistencia y Estado"]
        PG[("PostgreSQL 16 (ACID + Locks + Auditoría)")]
        Redis[("Upstash Redis (Rate Limit + Caché DIVIPOLA)")]
        R2[("Cloudflare R2 / S3 (Originales de Producto)")]
    end

    subgraph External["Servicios Externos"]
        Wompi["Wompi / Mercado Pago (Checkout + Webhooks)"]
        MetaWA["Meta WhatsApp Business Cloud API"]
        Email["Resend / Postmark (Correos Transaccionales)"]
        Obs["Sentry + Logs Estructurados + Uptime"]
    end

    Browser -->|HTTPS| CDN
    Browser -->|Imágenes| MediaCDN
    CDN --> SSR
    CDN --> API
    SSR --> Domain
    API --> Domain
    Domain --> PG
    Domain --> Redis
    Domain --> PayAdapter
    Domain --> WAAdapter
    Domain --> Email
    Domain --> R2
    R2 --> MediaCDN
    Cron --> Domain
    PayAdapter <-->|REST + Webhooks Firmados| Wompi
    WAAdapter <-->|Graph API + Webhook HMAC| MetaWA
    WAUser <--> MetaWA
    App --> Obs
```

### 2.4 Separación de Capas Interna (Estructura Lógica del Proyecto)
- `presentation/` (App Router, componentes UI, formularios): nunca accede directamente a Prisma ni contiene lógica de precios/stock.
- `application/` (casos de uso / servicios orquestadores: `createCheckoutOrder`, `confirmPaymentFromWebhook`, `dispatchOrder`, `adjustInventory`): valida permisos RBAC, abre transacciones DB y coordina adaptadores.
- `domain/` (entidades, máquinas de estado, calculadoras puras de totales COP, impuestos, descuentos, compatibilidad pasa-cadena): 100% testeable con pruebas unitarias puras sin DB.
- `infrastructure/` (repositorios Prisma, adaptadores `WompiProvider`, `MercadoPagoProvider`, `MetaWhatsAppClient`, `ResendMailer`, `R2Storage`, `CryptoService`): encapsula dependencias externas.

---

## 3. Modelo de Datos Completo (PostgreSQL)

### 3.1 Convenciones de Datos
- **Claves primarias:** `UUID` (preferiblemente `UUIDv7` para orden cronológico y mejor localidad en índices B-Tree).
- **Valores monetarios:** Siempre enteros `INTEGER` o `BIGINT` en **COP** (ej. `185000` representa `$185.000 COP`). Prohibido usar `FLOAT`/`DOUBLE` para dinero. La conversión a centavos (`amount_cop * 100`) ocurre únicamente dentro del adaptador de Wompi.
- **Fechas:** `TIMESTAMPTZ` almacenadas en UTC; formateo a `America/Bogota` en capa de presentación y reportes.
- **PII sensible:** Documentos de identidad (`doc_number`) y datos sensibles cifrados a nivel de aplicación (`*_encrypted`) + hash determinístico con clave secreta (`*_hash` vía HMAC-SHA256) para búsquedas exactas y control de 1 cupón por cliente sin exponer texto plano.

### 3.2 Diagrama Entidad-Relación (ER)

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : has
    USERS ||--o| CUSTOMERS : links
    CATEGORIES ||--o{ CATEGORIES : parent_of
    CATEGORIES ||--o{ PRODUCTS : classifies
    PRODUCTS ||--o{ PRODUCT_VARIANTS : has
    PRODUCTS ||--o{ PRODUCT_MEDIA : has
    PRODUCTS }o--o{ COLLECTIONS : grouped_in
    PRODUCT_VARIANTS ||--o{ INVENTORY_MOVEMENTS : logs
    PRODUCT_VARIANTS ||--o{ STOCK_RESERVATIONS : locks
    PRODUCT_VARIANTS ||--o{ BACK_IN_STOCK_SUBSCRIPTIONS : notifies
    CARTS ||--o{ CART_ITEMS : contains
    PRODUCT_VARIANTS ||--o{ CART_ITEMS : referenced_by
    CUSTOMERS ||--o{ ORDERS : places
    CUSTOMERS ||--o{ CONSENTS : grants
    COUPONS ||--o{ COUPON_REDEMPTIONS : tracks
    ORDERS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--o{ PAYMENT_TRANSACTIONS : paid_by
    ORDERS ||--o| SHIPMENTS : fulfilled_by
    SHIPMENTS ||--o{ SHIPMENT_STATUS_HISTORY : tracks
    ORDERS ||--o{ WHATSAPP_MESSAGES : triggers
    USERS ||--o{ AUDIT_LOGS : performs
```

### 3.3 Especificación de Entidades, Claves, Restricciones e Índices

#### A. Identidad, Usuarios y Roles
1. **`users`**
   - `id` (UUID PK), `email` (VARCHAR UNIQUE NOT NULL, normalizado lowercase), `password_hash` (TEXT NOT NULL — Argon2id), `full_name` (VARCHAR), `role` (ENUM: `SUPER_ADMIN`, `ORDER_OPERATOR`, `CATALOG_EDITOR`, `CUSTOMER`), `mfa_enabled` (BOOLEAN DEFAULT false), `mfa_secret_encrypted` (TEXT NULL), `is_active` (BOOLEAN DEFAULT true), `last_login_at` (TIMESTAMPTZ), `created_at`, `updated_at`.
   - Índices: `UNIQUE (email)`, `INDEX (role, is_active)`.
2. **`sessions`**
   - `id` (UUID PK), `user_id` (UUID FK → `users.id` ON DELETE CASCADE), `token_hash` (VARCHAR(64) UNIQUE NOT NULL), `ip_hash` (VARCHAR(64)), `user_agent` (TEXT), `expires_at` (TIMESTAMPTZ NOT NULL), `revoked_at` (TIMESTAMPTZ NULL), `created_at`.
   - Índices: `UNIQUE (token_hash)`, `INDEX (user_id, expires_at)`.

#### B. Catálogo, Plata 925/950 y Multimedia
3. **`categories`**
   - `id` (UUID PK), `parent_id` (UUID FK → `categories.id` NULL), `name` (VARCHAR(80) NOT NULL), `slug` (VARCHAR(100) UNIQUE NOT NULL), `description` (TEXT), `image_url` (TEXT), `sort_order` (INT DEFAULT 0), `is_active` (BOOLEAN DEFAULT true).
   - Índices: `UNIQUE (slug)`, `INDEX (parent_id, sort_order)`.
4. **`collections`** y **`product_collections`**
   - `collections`: `id` (UUID PK), `name`, `slug` (UNIQUE), `description`, `banner_url`, `is_active`, `sort_order`.
   - `product_collections`: PK compuesta `(product_id, collection_id)`, `sort_order`.
5. **`products`** (Producto Padre)
   - `id` (UUID PK), `category_id` (UUID FK → `categories.id` NOT NULL), `subcategory_id` (UUID FK → `categories.id` NULL), `name` (VARCHAR(120) NOT NULL), `slug` (VARCHAR(140) UNIQUE NOT NULL), `short_description` (TEXT), `description` (TEXT), `status` (ENUM: `DRAFT`, `PUBLISHED`, `ARCHIVED`).
   - **Atributos técnicos de joyería en plata:**
     - `silver_purity` (ENUM: `925`, `950` NOT NULL)
     - `finish` (ENUM: `POLISHED`, `SATIN_MATTE`, `TEXTURED`, `OXIDIZED`, `RHODIUM_PLATED` NOT NULL)
     - `has_stone` (BOOLEAN DEFAULT false), `stone_details` (JSONB NULL — `{type, color, setting, size_mm}`)
     - `dimensions_mm` (JSONB NULL — `{height, width, thickness}`)
     - `caliber_mm` (NUMERIC(5,2) NULL — grosor cadena/banda)
     - `bail_diameter_mm` (NUMERIC(5,2) NULL — diámetro pasa-cadena en dijes para cross-sell)
     - `clasp_type` (VARCHAR(40) NULL), `includes_chain` (BOOLEAN NULL), `is_hypoallergenic` (BOOLEAN NULL)
     - `size_guide_type` (ENUM: `RINGS`, `CHAINS_NECKLACES`, `BRACELETS`, `NONE` NOT NULL)
     - `care_guide_template` (VARCHAR(60) NOT NULL), `packaging_content` (TEXT NOT NULL)
     - `badges` (TEXT[] DEFAULT `{}` — `PARA_REGALAR`, `NUEVO`, `DESTACADO`)
     - `seo_title` (VARCHAR(70)), `seo_description` (VARCHAR(160)), `created_at`, `updated_at`.
   - Índices: `UNIQUE (slug)`, `INDEX (status, category_id, silver_purity)`, `GIN (badges)`, índice trigram (`pg_trgm`) en `name` y `short_description` para búsqueda rápida con sinónimos colombianos.
6. **`product_variants`** (Variantes / SKUs)
   - `id` (UUID PK), `product_id` (UUID FK → `products.id` ON DELETE CASCADE), `sku` (VARCHAR(40) UNIQUE NOT NULL — patrón `AB-[CAT]-[LEY]-[REF]-[VAR]`), `option_type` (ENUM: `RING_SIZE`, `LENGTH_CM`, `UNIQUE`, `ADJUSTABLE`), `option_value` (VARCHAR(30) NOT NULL — ej. `7`, `45 cm`, `Ajustable`), `extension_cm` (NUMERIC(4,1) NULL), `weight_grams` (NUMERIC(6,2) NOT NULL), `price_cop` (INTEGER NOT NULL CHECK `price_cop > 0`), `compare_at_price_cop` (INTEGER NULL CHECK `compare_at_price_cop IS NULL OR compare_at_price_cop > price_cop`), `stock_on_hand` (INTEGER NOT NULL DEFAULT 0 CHECK `stock_on_hand >= 0`), `stock_reserved` (INTEGER NOT NULL DEFAULT 0 CHECK `stock_reserved >= 0 AND stock_reserved <= stock_on_hand`), `low_stock_threshold` (INTEGER NOT NULL DEFAULT 2), `is_active` (BOOLEAN DEFAULT true), `created_at`, `updated_at`.
   - Stock disponible calculado: `available_stock = stock_on_hand - stock_reserved`.
   - Índices: `UNIQUE (sku)`, `INDEX (product_id, is_active)`, `INDEX (option_type, option_value)`.
7. **`product_media`**
   - `id` (UUID PK), `product_id` (UUID FK → `products.id` ON DELETE CASCADE), `variant_id` (UUID FK → `product_variants.id` NULL), `media_type` (ENUM: `IMAGE`, `VIDEO`), `storage_key` (TEXT NOT NULL), `alt_text` (VARCHAR(180) NOT NULL), `sort_order` (INT DEFAULT 0), `is_primary` (BOOLEAN DEFAULT false).
   - Índices: `INDEX (product_id, sort_order)`.

#### C. Inventario, Reservas Temporales y Demanda
8. **`stock_reservations`**
   - `id` (UUID PK), `variant_id` (UUID FK → `product_variants.id` NOT NULL), `order_id` (UUID FK → `orders.id` NULL), `cart_id` (UUID FK → `carts.id` NULL), `quantity` (INTEGER NOT NULL CHECK `quantity > 0`), `status` (ENUM: `ACTIVE`, `CONFIRMED`, `RELEASED`, `EXPIRED` NOT NULL), `expires_at` (TIMESTAMPTZ NOT NULL), `created_at`, `updated_at`.
   - Índices: `INDEX (expires_at) WHERE status = 'ACTIVE'` (índice parcial para que el cron de liberación sea instantáneo), `INDEX (order_id)`, `INDEX (variant_id, status)`.
9. **`inventory_movements`** (Kardex inmutable — sin `UPDATE` ni `DELETE`)
   - `id` (UUID PK), `variant_id` (UUID FK → `product_variants.id` NOT NULL), `delta` (INTEGER NOT NULL), `stock_after` (INTEGER NOT NULL), `reason` (ENUM: `TALLER_IN`, `ONLINE_SALE`, `EXTERNAL_WHATSAPP_SALE`, `MANUAL_ADJUSTMENT`, `RETURN`, `ORDER_CANCEL_RELEASE`), `order_id` (UUID NULL), `actor_user_id` (UUID FK → `users.id` NULL), `note` (TEXT NOT NULL), `created_at` (TIMESTAMPTZ NOT NULL).
   - Índices: `INDEX (variant_id, created_at DESC)`, `INDEX (order_id)`.
10. **`back_in_stock_subscriptions`**
    - `id` (UUID PK), `variant_id` (UUID FK → `product_variants.id` NOT NULL), `email` (VARCHAR NULL), `phone_e164` (VARCHAR(20) NULL), `consent_id` (UUID FK → `consents.id` NOT NULL), `notified_at` (TIMESTAMPTZ NULL), `created_at`.
    - Constraint: `CHECK (email IS NOT NULL OR phone_e164 IS NOT NULL)`.

#### D. Carritos, Clientes, DIVIPOLA y Envíos
11. **`carts`** y **`cart_items`**
    - `carts`: `id` (UUID PK), `session_token_hash` (VARCHAR(64) UNIQUE NULL), `customer_id` (UUID FK → `customers.id` NULL), `coupon_code` (VARCHAR(40) NULL), `is_gift` (BOOLEAN DEFAULT false), `gift_message` (VARCHAR(200) NULL), `hide_price_on_receipt` (BOOLEAN DEFAULT false), `expires_at` (TIMESTAMPTZ), `created_at`, `updated_at`.
    - `cart_items`: `id` (UUID PK), `cart_id` (UUID FK → `carts.id` ON DELETE CASCADE), `variant_id` (UUID FK → `product_variants.id`), `quantity` (INTEGER NOT NULL CHECK `quantity > 0`), `UNIQUE (cart_id, variant_id)`.
12. **`customers`**
    - `id` (UUID PK), `user_id` (UUID FK → `users.id` UNIQUE NULL — soporta Guest Checkout), `email` (VARCHAR NOT NULL), `email_hash` (VARCHAR(64) NOT NULL), `full_name` (VARCHAR(120) NOT NULL), `phone_e164` (VARCHAR(20) NOT NULL), `doc_type` (ENUM: `CC`, `CE`, `NIT`, `PAS`), `doc_number_encrypted` (TEXT NOT NULL), `doc_number_hash` (VARCHAR(64) NOT NULL), `tags` (TEXT[] DEFAULT `{}` — `VIP`, `RECURRENTE`, `MAYORISTA`), `internal_notes` (TEXT NULL), `created_at`, `updated_at`.
    - Índices: `UNIQUE (email_hash)`, `INDEX (doc_number_hash)`, `INDEX (phone_e164)`.
13. **`divipola_locations`** y **`shipping_rates`**
    - `divipola_locations`: `code` (CHAR(5) PK — código oficial DANE), `department_code` (CHAR(2)), `department_name` (VARCHAR(80)), `city_name` (VARCHAR(80)), `zone_type` (ENUM: `PRINCIPAL`, `INTERMEDIA`, `ESPECIAL`, `LOCAL_PICKUP_ELIGIBLE`).
    - `shipping_rates`: `id` (UUID PK), `zone_type` (ENUM UNIQUE), `rate_cop` (INTEGER NOT NULL CHECK `rate_cop >= 0`), `free_shipping_threshold_cop` (INTEGER NULL — configurable según `DEC-02`), `estimated_min_days` (INT), `estimated_max_days` (INT), `is_active` (BOOLEAN).

#### E. Pedidos, Pagos, Envíos Manuales y Cupones
14. **`coupons`** y **`coupon_redemptions`**
    - `coupons`: `id` (UUID PK), `code` (VARCHAR(40) UNIQUE NOT NULL — uppercase), `type` (ENUM: `PERCENTAGE`, `FIXED_COP`, `FREE_SHIPPING`), `value` (INTEGER NOT NULL), `min_order_cop` (INTEGER DEFAULT 0), `max_uses_total` (INTEGER NULL), `max_uses_per_customer` (INTEGER DEFAULT 1), `used_count` (INTEGER DEFAULT 0), `applicable_purities` (TEXT[] NULL), `applicable_category_ids` (UUID[] NULL), `starts_at` (TIMESTAMPTZ), `ends_at` (TIMESTAMPTZ), `is_active` (BOOLEAN DEFAULT false).
    - `coupon_redemptions`: `id` (UUID PK), `coupon_id` (UUID FK), `order_id` (UUID FK UNIQUE), `email_hash` (VARCHAR(64)), `doc_number_hash` (VARCHAR(64)), `discount_cop` (INTEGER), `created_at`.
    - Índices: `INDEX (coupon_id, email_hash)`, `INDEX (coupon_id, doc_number_hash)`.
15. **`orders`**
    - `id` (UUID PK), `order_number` (VARCHAR(20) UNIQUE NOT NULL — ej. `AB-2026-0001`), `customer_id` (UUID FK → `customers.id` NOT NULL), `idempotency_key` (VARCHAR(100) UNIQUE NOT NULL).
    - **Estados:** `status` (ENUM: `PENDING_PAYMENT`, `PAID`, `IN_PREPARATION`, `DISPATCHED`, `DELIVERED`, `CANCELLED`, `REFUNDED`, `EXCHANGE_IN_PROGRESS`), `payment_status` (ENUM: `PENDING`, `APPROVED`, `DECLINED`, `VOIDED`, `EXPIRED`, `REFUNDED`).
    - **Totales inmutables (COP):** `subtotal_cop`, `discount_cop`, `shipping_cop`, `tax_cop`, `total_cop` (todos `INTEGER NOT NULL`), `tax_regime_snapshot` (ENUM: `IVA_INCLUDED_19`, `NON_IVA_RESPONSIBLE` — refleja `DEC-06` al momento de compra).
    - **Snapshots de envío y facturación (JSONB cifrado/estructurado):** `shipping_address_snapshot` (departamento, ciudad, código DIVIPOLA, dirección, complemento, barrio, receptor), `billing_snapshot` (nombre/razón social, tipo doc, doc cifrado, correo facturación), `is_gift` (BOOLEAN), `gift_message` (VARCHAR(200)), `hide_price_on_receipt` (BOOLEAN), `internal_notes` (TEXT).
    - `created_at`, `updated_at`.
    - Índices: `UNIQUE (order_number)`, `INDEX (status, created_at DESC)`, `INDEX (customer_id, created_at DESC)`, `INDEX (payment_status, created_at)`.
16. **`order_items`**
    - `id` (UUID PK), `order_id` (UUID FK → `orders.id` ON DELETE CASCADE), `variant_id` (UUID FK → `product_variants.id`), `sku_snapshot` (VARCHAR(40) NOT NULL), `product_name_snapshot` (VARCHAR(120) NOT NULL), `silver_purity_snapshot` (VARCHAR(10) NOT NULL), `variant_label_snapshot` (VARCHAR(60) NOT NULL), `quantity` (INTEGER NOT NULL CHECK `quantity > 0`), `unit_price_cop` (INTEGER NOT NULL), `line_total_cop` (INTEGER NOT NULL).
17. **`payment_transactions`**
    - `id` (UUID PK), `order_id` (UUID FK → `orders.id` NOT NULL), `provider` (ENUM: `WOMPI`, `MERCADO_PAGO`), `provider_reference` (VARCHAR(120) UNIQUE NOT NULL), `provider_tx_id` (VARCHAR(120) UNIQUE NULL), `payment_method` (VARCHAR(40) NULL — `PSE`, `NEQUI`, `CARD`, `BANCOLOMBIA`, `EFECTY`), `amount_cop` (INTEGER NOT NULL), `status` (ENUM: `PENDING`, `APPROVED`, `DECLINED`, `VOIDED`, `ERROR`, `REFUNDED`), `status_message` (TEXT NULL), `sanitized_metadata` (JSONB — sin PAN, CVV ni tokens), `created_at`, `updated_at`.
    - Índices: `INDEX (order_id)`, `INDEX (provider, status, created_at)` (para reconciliación de PSE pendientes).
18. **`shipments`** y **`shipment_status_history`**
    - `shipments`: `id` (UUID PK), `order_id` (UUID FK → `orders.id` UNIQUE NOT NULL), `carrier` (ENUM: `SERVIENTREGA`, `COORDINADORA`, `INTERRAPIDISIMO`, `ENVIA`, `DEPRISA`, `LOCAL_COURIER`, `PICKUP`), `tracking_number` (VARCHAR(80) NULL), `tracking_url` (TEXT NULL), `status` (ENUM: `PENDING_DISPATCH`, `DISPATCHED`, `IN_TRANSIT`, `DELIVERED`, `ISSUE`), `dispatched_at` (TIMESTAMPTZ NULL), `delivered_at` (TIMESTAMPTZ NULL), `dispatched_by_user_id` (UUID FK → `users.id` NULL), `notes` (TEXT NULL).
    - `shipment_status_history`: `id` (UUID PK), `shipment_id` (UUID FK → `shipments.id` ON DELETE CASCADE), `from_status`, `to_status`, `note`, `actor_user_id` (UUID FK → `users.id`), `created_at`.

#### F. Cumplimiento Legal (Ley 1581), Webhooks Idempotentes, WhatsApp y Auditoría
19. **`consents`** (Ley 1581 de 2012 — Evidencia de Habeas Data)
    - `id` (UUID PK), `customer_id` (UUID FK → `customers.id` NULL), `email_hash` (VARCHAR(64) NOT NULL), `phone_hash` (VARCHAR(64) NULL), `purpose` (ENUM: `DATA_PROCESSING_MANDATORY`, `MARKETING_EMAIL`, `MARKETING_WHATSAPP`, `BACK_IN_STOCK`), `policy_version` (VARCHAR(20) NOT NULL), `granted` (BOOLEAN NOT NULL), `source` (VARCHAR(40) — `CHECKOUT`, `NEWSLETTER`, `PDP_BACK_IN_STOCK`, `ARCO_REQUEST`), `ip_hash` (VARCHAR(64)), `user_agent` (TEXT), `created_at` (TIMESTAMPTZ NOT NULL).
    - Índices: `INDEX (email_hash, purpose, created_at DESC)`, `INDEX (customer_id)`.
20. **`webhook_events`** (Idempotencia Criptográfica)
    - `id` (UUID PK), `provider` (ENUM: `WOMPI`, `MERCADO_PAGO`, `WHATSAPP_META`), `external_event_id` (VARCHAR(160) NOT NULL), `event_type` (VARCHAR(80)), `signature_valid` (BOOLEAN NOT NULL), `payload_sha256` (CHAR(64) NOT NULL), `processing_status` (ENUM: `RECEIVED`, `PROCESSED`, `FAILED`, `IGNORED`), `error_message` (TEXT NULL), `received_at` (TIMESTAMPTZ NOT NULL), `processed_at` (TIMESTAMPTZ NULL).
    - Constraint clave: `UNIQUE (provider, external_event_id)` — garantiza que un reenvío del webhook nunca se procese dos veces.
21. **`whatsapp_messages`**
    - `id` (UUID PK), `order_id` (UUID FK → `orders.id` NULL), `customer_id` (UUID FK → `customers.id` NULL), `wamid` (VARCHAR(120) UNIQUE NULL), `direction` (ENUM: `OUTBOUND_TEMPLATE`, `INBOUND_USER`, `MANUAL_LINK_CLICK`), `template_name` (VARCHAR(80) NULL), `delivery_status` (ENUM: `QUEUED`, `SENT`, `DELIVERED`, `READ`, `FAILED`), `error_code` (VARCHAR(40) NULL), `created_at`, `updated_at`.
22. **`audit_logs`** (Trazabilidad Administrativa Inmutable)
    - `id` (UUID PK), `actor_user_id` (UUID FK → `users.id` NOT NULL), `actor_role` (VARCHAR(30) NOT NULL), `action` (VARCHAR(80) NOT NULL — ej. `ORDER_DISPATCHED`, `PRICE_UPDATED`, `STOCK_ADJUSTED`, `COUPON_CREATED`), `resource_type` (VARCHAR(50)), `resource_id` (UUID), `diff_sanitized` (JSONB), `ip_hash` (VARCHAR(64)), `created_at` (TIMESTAMPTZ NOT NULL).

---

## 4. Especificación de APIs y Contratos Clave

### 4.1 Convenciones de API
- **Prefijo REST:** `/api/v1/...` (JSON UTF-8). Las mutaciones internas de `/admin` pueden usar **Server Actions** tipadas o Route Handlers equivalentes, aplicando exactamente la misma capa de validación Zod + RBAC + auditoría.
- **Formato de errores (RFC 7807 simplificado):**
  ```json
  {
    "error": {
      "code": "INSUFFICIENT_STOCK",
      "message": "La variante seleccionada no cuenta con unidades suficientes.",
      "details": [{ "variantId": "uuid", "available": 1 }],
      "requestId": "req_01J..."
    }
  }
  ```
- **Idempotencia:** `POST /api/v1/checkout/orders` exige header `Idempotency-Key` (UUID generado por sesión de intento de pago).

### 4.2 Catálogo de Endpoints

| Dominio | Método y Ruta | Acceso | Propósito y Reglas Clave |
| :--- | :--- | :--- | :--- |
| **Catálogo** | `GET /api/v1/products` | Público | Lista paginada con filtros (`category`, `subcategory`, `collection`, `purity=925\|950`, `minPrice`, `maxPrice`, `size`, `finish`, `hasStone`, `inStockOnly`, `q`, `sort`). Incluye expansión de sinónimos colombianos (*topos*, *manilla*, *gargantilla*, *argolla*). |
| **Catálogo** | `GET /api/v1/products/[slug]` | Público | Detalle de PDP, variantes con disponibilidad real (`availableStock`, `lowStockWarning` solo si `0 < available <= threshold`), especificaciones y recomendaciones compatibles (`caliber_mm <= bail_diameter_mm`). |
| **Demanda** | `POST /api/v1/products/variants/[id]/notify` | Público (RL) | Registra "Avísame cuando vuelva" con consentimiento explícito Ley 1581. |
| **Envíos** | `GET /api/v1/geo/divipola` | Público (Cache) | Departamentos y municipios oficiales DIVIPOLA + cálculo de tarifa y días hábiles estimados. |
| **Carrito** | `GET/POST/PATCH/DELETE /api/v1/cart` | Público (Cookie HttpOnly) | Gestión de ítems, cantidad validada contra stock disponible, opción de regalo (`isGift`, `giftMessage`, `hidePriceOnReceipt`) y pre-validación de cupón. |
| **Checkout** | `POST /api/v1/checkout/orders` | Público (RL + Idempotency-Key) | **Transacción atómica:** valida DIVIPOLA, consentimiento Ley 1581 obligatorio, recalcula precios/cupones/envío en backend, bloquea variantes (`FOR UPDATE`), crea `stock_reservations` (TTL **15 min**), crea `order` (`PENDING_PAYMENT`) y solicita sesión/firma a `PaymentProvider`. |
| **Pagos** | `POST /api/v1/webhooks/payments/[provider]` | Pasarela (Firma Criptográfica) | Verifica firma criptográfica, inserta en `webhook_events` (idempotente), actualiza `payment_transactions` y `orders`, convierte reserva en descuento definitivo (`PAID`) o libera stock (`CANCELLED`), dispara correo y notificación. |
| **Rastreo** | `POST /api/v1/orders/track` | Público (RL estricto) | Recibe `{ orderNumber, verificationValue }` (correo o últimos 4 dígitos del celular). Retorna estado del pedido, historial de envío, transportadora, guía y URL de rastreo **sin exponer dirección completa ni documento**. |
| **WhatsApp** | `GET/POST /api/v1/webhooks/whatsapp` | Meta Cloud API (HMAC-SHA256) | `GET`: verificación inicial (`hub.verify_token`). `POST`: recepción de estados de entrega (`sent/delivered/read/failed`) y mensajes entrantes para handoff a asesor. |
| **Admin Pedidos** | `GET /api/v1/admin/orders` / `PATCH /api/v1/admin/orders/[id]/status` | `SUPER_ADMIN`, `ORDER_OPERATOR` | Listado filtrado, cambio de estado validado contra máquina de estados y registro en `audit_logs`. |
| **Admin Despacho** | `POST /api/v1/admin/orders/[id]/dispatch` | `SUPER_ADMIN`, `ORDER_OPERATOR` | Carga `carrier`, `trackingNumber`, valida formato, auto-genera `trackingUrl`, transiciona a `DISPATCHED`, envía correo al cliente y genera enlace `wa.me` / dispara plantilla Cloud API. |
| **Admin Inventario** | `POST /api/v1/admin/inventory/adjust` | `SUPER_ADMIN`, `CATALOG_EDITOR`, `ORDER_OPERATOR` | Ajuste manual de stock con `reason` obligatorio (ej. venta externa por WhatsApp, ingreso de taller) y registro inmutable en `inventory_movements`. |
| **Admin Catálogo** | `POST/PATCH /api/v1/admin/products` & `.../variants` | `SUPER_ADMIN`, `CATALOG_EDITOR` | CRUD completo + invalidación de tags ISR (`revalidateTag`) + importación CSV validada. |

### 4.3 Ejemplos de Contratos Críticos

#### `POST /api/v1/checkout/orders` (Request → Response)
```json
// Request (Headers: Idempotency-Key: "7b9f8c2a-...")
{
  "cartId": "0194f0a1-...",
  "customer": {
    "email": "cliente@ejemplo.com",
    "fullName": "Camila Rojas",
    "phoneE164": "+573001234567",
    "docType": "CC",
    "docNumber": "1012345678"
  },
  "billingCompany": null,
  "shippingAddress": {
    "divipolaCode": "11001",
    "addressLine": "Calle 85 # 15-40",
    "complement": "Apto 402, Torre B",
    "neighborhood": "Chicó",
    "recipientName": "Camila Rojas",
    "recipientPhoneE164": "+573001234567"
  },
  "consents": {
    "dataProcessingAccepted": true,
    "policyVersion": "2026-v1",
    "marketingEmailOptIn": false,
    "marketingWhatsappOptIn": true
  },
  "couponCode": null
}
```
```json
// Response 201 Created
{
  "orderId": "0194f0b2-...",
  "orderNumber": "AB-2026-0001",
  "status": "PENDING_PAYMENT",
  "reservationExpiresAt": "2026-12-09T03:25:00Z",
  "totals": {
    "subtotalCop": 240000,
    "discountCop": 0,
    "shippingCop": 14000,
    "taxCop": 0,
    "totalCop": 254000
  },
  "payment": {
    "provider": "WOMPI",
    "reference": "AB-2026-0001-TX1",
    "amountInCents": 25400000,
    "currency": "COP",
    "integritySignature": "<sha256_calculado_en_servidor>",
    "checkoutUrl": "https://checkout.wompi.co/p/..."
  }
}
```

---

## 5. Evaluación Técnica: Wompi vs Mercado Pago y Adaptador Desacoplado

### 5.1 Comparativa Técnica Objetiva (Colombia)

| Dimensión Técnica | Wompi (Bancolombia) | Mercado Pago Colombia | Análisis Técnico para Águila Blanca |
| :--- | :--- | :--- | :--- |
| **Métodos de pago Colombia** | **PSE**, **Nequi** (push directo), **Tarjetas** Visa/Mastercard/Amex, **Botón Bancolombia**, **QR Bancolombia**, corresponsal Bancolombia. | **PSE**, **Tarjetas**, **Nequi**, **Efecty** (efectivo), dinero en cuenta Mercado Pago, cuotas con bancos aliados. | Wompi cubre el 100% de los métodos digitales preferidos en joyería de ticket medio-alto (PSE + Nequi + Bancolombia + tarjetas) con menor fricción de redirección. Mercado Pago suma Efecty si el cliente decide habilitar efectivo. |
| **Experiencia de Checkout y SDK** | Web Checkout / Widget embebible ligero o redirección rápida; API REST limpia y documentación clara para Colombia. | Checkout Pro (redirección a dominio MP) o Checkout Bricks / API (embebido con mayor carga de configuración). | Wompi ofrece integración más limpia y estética sobria compatible con lujo silencioso, sin exigir cuenta del comprador. |
| **Integridad de Monto (Anti-tampering)** | **Firma de integridad SHA-256** generada en backend: `SHA256(reference + amount_in_cents + currency + integrity_secret)`. | Preferencia creada servidor-a-servidor (`POST /checkout/preferences`) devolviendo `preference_id` inmutable. | Ambos modelos impiden manipulación del monto desde el navegador si se implementan correctamente en backend. |
| **Verificación de Webhooks** | Header/campo `signature.checksum` (SHA-256 concatenando propiedades indicadas en `signature.properties` + `timestamp` + `events_secret`). | Header `x-signature` (`ts`, `v1`) validado con HMAC-SHA256 usando `webhook_secret` + consulta obligatoria `GET /v1/payments/{id}` para confirmar estado real. | Ambos soportan verificación criptográfica sólida; en ambos casos **nunca se confía en la URL de retorno del navegador** para marcar un pedido como pagado. |
| **Manejo de PSE Pendiente** | Estado `PENDING` hasta confirmación bancaria vía webhook `transaction.updated` (puede tardar de segundos a ~20 min). | Estado `pending` / `in_process` hasta webhook `payment` actualizado. | Requiere estado `PENDING_PAYMENT`, ventana de reserva de stock y **job de conciliación activa** (consultar API de estado si pasan >15 min sin webhook). |
| **Formato de Moneda** | Entero en centavos (`amount_in_cents = amount_cop * 100`). | Entero/numérico en COP (`transaction_amount`). | El dominio trabaja siempre en `amount_cop` entero; el adaptador traduce al formato de cada proveedor. |
| **Comisiones / Costos** | Modelo de tarifa por transacción (% + tarifa fija + IVA) según volumen y método (PSE/Nequi/tarjetas). `[A VERIFICAR CON TARIFARIO OFICIAL VIGENTE DE WOMPI AL CONTRATAR]` | Modelo escalonado por plazo de liberación de dinero (inmediato vs días) + IVA. `[A VERIFICAR CON TARIFARIO OFICIAL VIGENTE DE MERCADO PAGO AL CONTRATAR]` | Validar tiempos de dispersión a cuenta bancaria colombiana y tarifa efectiva en `DEC-01` antes de Sprint 3. |

### 5.2 Recomendación y Diseño del Adaptador Desacoplado (`PaymentProvider`)

Se recomienda **Wompi como pasarela principal para el MVP** (alineado con `DEC-01`), encapsulado detrás de una interfaz agnóstica `PaymentProvider` para que activar **Mercado Pago** (o migrar) no modifique el motor de pedidos ni el checkout:

```typescript
// Especificación de interfaz (diseño arquitectónico)
export interface PaymentProvider {
  readonly providerId: 'WOMPI' | 'MERCADO_PAGO';
  createCheckoutSession(input: {
    orderId: string;
    orderNumber: string;
    reference: string;
    amountCop: number;
    customerEmail: string;
    redirectUrl: string;
    expiresAt: Date;
  }): Promise<CheckoutSessionOutput>;

  verifyAndParseWebhook(input: {
    rawBody: string;
    headers: Record<string, string | undefined>;
  }): Promise<NormalizedPaymentEvent>; // Lanza SignatureError si falla verificación

  getTransactionStatus(providerTxIdOrRef: string): Promise<NormalizedPaymentStatus>;
}
```

### 5.3 Flujo de Reserva de Inventario, Pago y Conciliación (Secuencia)

```mermaid
sequenceDiagram
    actor Cliente
    participant API as Backend Checkout
    participant DB as PostgreSQL
    participant Pay as Wompi / Mercado Pago
    participant Cron as Job Reconciliación

    Cliente->>API: POST /checkout/orders (Idempotency-Key)
    API->>DB: BEGIN TX + SELECT variant FOR UPDATE
    alt Stock insuficiente
        DB-->>API: available < qty
        API-->>Cliente: 409 INSUFFICIENT_STOCK
    else Stock disponible
        API->>DB: stock_reserved += qty, INSERT stock_reservations (+15m), INSERT order (PENDING_PAYMENT)
        DB-->>API: COMMIT
        API->>Pay: Generar firma / sesión de pago
        API-->>Cliente: 201 + datos/URL de pasarela
    end

    Cliente->>Pay: Paga con PSE / Nequi / Tarjeta
    Pay-->>Cliente: Redirección a /confirmacion/[ref] (solo informativa)

    Pay->>API: POST /webhooks/payments/wompi (firmado)
    API->>API: Verificar firma criptográfica (timingSafeEqual)
    API->>DB: INSERT webhook_events (UNIQUE provider+event_id)
    alt Pago APPROVED
        API->>DB: TX: order=PAID, stock_on_hand -= qty, stock_reserved -= qty, reservation=CONFIRMED, INSERT inventory_movements
        API->>Cliente: Email confirmación + (Fase 2) Plantilla WhatsApp
    else Pago DECLINED / VOIDED / EXPIRED
        API->>DB: TX: order=CANCELLED, stock_reserved -= qty, reservation=RELEASED
    end

    Note over Cron,Pay: Cada 2 min: busca reservas vencidas >15m.<br/>Si hay pago PSE en curso, consulta API de pasarela antes de liberar.
```

---

## 6. Integración WhatsApp Business Cloud API (Meta Oficial)

### 6.1 Estrategia Progresiva (MVP → Fase 2)
Para no bloquear el lanzamiento si el proceso de verificación de Meta Business Manager (`DEC-12`) toma tiempo, la arquitectura soporta **dos modos operables bajo un mismo adaptador**:
- **Modo MVP Operativo (Día 1):**
  - En PDP, Carrito y Confirmación: botones de asistencia con enlaces `https://wa.me/57XXXXXXXXXX?text=...` prellenados con nombre de la pieza, SKU, talla/largo y número de pedido.
  - En `/admin/orders`: botón **"Notificar envío por WhatsApp"** que abre WhatsApp Business con mensaje prellenado (nombre, número de pedido, transportadora, guía y enlace `/rastrear-pedido`).
- **Modo Automatizado (Meta WhatsApp Business Cloud API — listo para activar al aprobar `DEC-12`):**
  - Integración directa con Meta Graph API (`POST /{phone-number-id}/messages`) usando un **número celular exclusivo** registrado en WABA (WhatsApp Business Account) y un **System User Token** con permisos mínimos (`whatsapp_business_messaging`), almacenado únicamente en el gestor de secretos.

### 6.2 Catálogo de Plantillas Oficiales (HSM) a Aprobar en Meta

| Nombre de Plantilla | Categoría Meta | Disparador | Variables | Regla de Privacidad (Ley 1581) |
| :--- | :--- | :--- | :--- | :--- |
| `ab_pedido_confirmado_v1` | `UTILITY` | Webhook pago `APPROVED` | `{{1}}` Nombre, `{{2}}` N° Pedido, `{{3}}` Total COP, `{{4}}` URL rastreo | Transaccional derivada de la compra. |
| `ab_pedido_despachado_v1` | `UTILITY` | Admin carga guía (`DISPATCHED`) | `{{1}}` Nombre, `{{2}}` N° Pedido, `{{3}}` Transportadora, `{{4}}` N° Guía, `{{5}}` URL rastreo | Transaccional derivada de la compra. |
| `ab_reposicion_stock_v1` | `UTILITY` / `MARKETING` | Variante pasa de stock `0` a `>0` | `{{1}}` Nombre pieza + ley, `{{2}}` Variante, `{{3}}` URL PDP | **Requiere `consent` explícito** (`BACK_IN_STOCK`). |
| `ab_carrito_recordatorio_v1` | `MARKETING` | Carrito abandonado > 2h sin pedido | `{{1}}` Nombre, `{{2}}` URL recuperación | **Estrictamente con `MARKETING_WHATSAPP` opt-in previo**; máximo 1 recordatorio por carrito. |

### 6.3 Seguridad de Webhook y Handoff a Asesor Humano
- **Verificación inicial (`GET /api/v1/webhooks/whatsapp`):** valida `hub.mode === 'subscribe'` y `hub.verify_token` (comparación en tiempo constante) devolviendo `hub.challenge`.
- **Verificación de autenticidad (`POST /api/v1/webhooks/whatsapp`):** valida header `X-Hub-Signature-256` calculando `HMAC-SHA256(rawBody, META_APP_SECRET)` con `crypto.timingSafeEqual`. Cualquier payload sin firma válida responde `401` y se descarta antes de parsear negocio.
- **Handoff a asesor humano:**
  - La tienda **no implementa un bot conversacional complejo que bloquee al cliente**. Cuando un cliente responde a una plantilla o inicia chat (abriendo la ventana de servicio gratuita de 24h de Meta), el webhook registra el evento y notifica al canal operativo del asesor (bandeja compartida / WhatsApp Business / alerta interna con enlace directo al pedido o SKU consultado).
  - Si el cliente responde palabras clave de baja (`STOP`, `BAJA`, `NO MAS`), el webhook revoca automáticamente el consentimiento `MARKETING_WHATSAPP` en la tabla `consents` (cumplimiento Ley 1581).

---

## 7. Coordinación Manual de Envíos y Trazabilidad

### 7.1 Máquina de Estados de Pedido y Envío

```mermaid
stateDiagram-v2
    [*] --> PENDING_PAYMENT : Checkout iniciado (Reserva 15m)
    PENDING_PAYMENT --> PAID : Webhook APPROVED (Descuenta stock)
    PENDING_PAYMENT --> CANCELLED : Pago rechazado / Reserva expirada (Libera stock)
    PAID --> IN_PREPARATION : Operador inicia alistamiento
    IN_PREPARATION --> DISPATCHED : Operador carga Transportadora + Guía
    DISPATCHED --> DELIVERED : Confirmación de entrega
    PAID --> REFUNDED : Reembolso antes de despacho (Libera stock)
    DELIVERED --> EXCHANGE_IN_PROGRESS : Solicitud cambio talla / garantía
    DELIVERED --> REFUNDED : Retracto Ley 1480 (5 días hábiles)
    EXCHANGE_IN_PROGRESS --> DELIVERED : Cambio cerrado
```

**Reglas de transición en backend:**
- Ningún pedido puede pasar a `IN_PREPARATION` o `DISPATCHED` si `payment_status !== 'APPROVED'`.
- La transición a `DISPATCHED` exige obligatoriamente `carrier` y `tracking_number` no vacíos (salvo `PICKUP` si aplica según `DEC-10`).
- Toda transición registra registro inmutable en `shipment_status_history` y `audit_logs`.

### 7.2 Flujo Operativo en `/admin/orders` y Rastreo Público
1. **Cola de despacho:** Vista filtrada por `status = 'PAID'` ordenada por antigüedad (FIFO), destacando pedidos con `is_gift = true` (para incluir tarjeta con `gift_message` y omitir precio en el comprobante físico).
2. **Orden de empaque imprimible:** Vista limpia en HTML/CSS `@media print` con SKU, ley (`925`/`950`), variante/talla, peso, dirección DIVIPOLA, barrio, complemento y nota de regalo.
3. **Auto-generación de URL de rastreo por transportadora:** El sistema mantiene una tabla configurable de plantillas de URL para Servientrega, Coordinadora, Interrapidísimo, Envía y Deprisa, permitiendo edición manual si la transportadora cambia su formato.
4. **Rastreo público (`/rastrear-pedido`):**
   - Exige **dos factores**: `orderNumber` (ej. `AB-2026-0001`) + correo electrónico o últimos 4 dígitos del celular registrado.
   - Muestra línea de tiempo visual (Recibido → Pagado → En preparación → Despachado → Entregado), transportadora, número de guía, botón a rastreo de transportadora y resumen de piezas.
   - **Privacidad:** Nunca muestra dirección exacta, documento de identidad ni teléfono completo en la vista pública.

---

## 8. Autenticación, RBAC y Plan de Seguridad (OWASP)

### 8.1 Matriz de Control de Acceso Basado en Roles (RBAC)

| Capacidad / Recurso | `SUPER_ADMIN` | `ORDER_OPERATOR` | `CATALOG_EDITOR` | `CUSTOMER` (Autenticado / Invitado) |
| :--- | :---: | :---: | :---: | :---: |
| Navegar tienda, carrito, checkout | Sí | Sí | Sí | Sí |
| Ver/rastrear solo sus propios pedidos | Sí | Sí | Sí | Sí (aislado por `customer_id` / verificación) |
| Dashboard operativo y cola de despacho | Sí | Sí | Solo lectura básica | No |
| Gestionar pedidos, estados y cargar guías | Sí | Sí | No | No |
| CRUD de productos, variantes, fotos y precios | Sí | No | Sí | No |
| Ajustes de inventario (con motivo auditado) | Sí | Sí (solo devolución/venta externa) | Sí | No |
| Ver clientes y exportar reportes contables | Sí | Lectura operativa (sin export masivo PII) | No | No |
| Cupones, tarifas envío, pasarela, usuarios/roles | Sí | No | No | No |

### 8.2 Seguridad de Sesiones y Autenticación
- **Hashing de contraseñas:** `Argon2id` (parámetros OWASP: memoria ≥ 19 MiB, iteraciones ≥ 2, paralelismo 1).
- **MFA obligatorio para `/admin`:** TOTP (Google Authenticator / Authy) requerido para `SUPER_ADMIN`, `ORDER_OPERATOR` y `CATALOG_EDITOR`.
- **Cookies de sesión:** `HttpOnly`, `Secure`, `SameSite=Lax`, prefijo `__Host-` en producción, token aleatorio de 256 bits almacenado hasheado (`SHA-256`) en PostgreSQL.
- **Expiración y rotación:** Rotación de ID de sesión al autenticarse y al elevar privilegios; expiración por inactividad en `/admin` de 30 minutos y absoluta de 8 horas.

### 8.3 Controles OWASP Top 10 / ASVS

| Riesgo OWASP | Control Arquitectónico Obligatorio | Mecanismo de Verificación (Fase 5) |
| :--- | :--- | :--- |
| **A01 Broken Access Control** | Guardas de autorización server-side en cada Route Handler/Server Action (deny-by-default). Validación de propiedad en pedidos de clientes (anti-IDOR). | Pruebas de integración con matriz de roles (`401`/`403`) y tests IDOR. |
| **A02 Cryptographic Failures** | TLS 1.3 obligatorio, HSTS (`max-age=31536000; includeSubDomains`). Cifrado AES-256-GCM para PII sensible (`doc_number`, `mfa_secret`) con llaves en gestor de secretos. Cero datos de tarjeta almacenados (alcance PCI SAQ-A). | Revisión de DB en staging, SSL Labs / headers check y escaneo de secretos. |
| **A03 Injection (SQLi / XSS)** | Queries 100% parametrizadas vía Prisma. Validación estricta Zod en toda entrada. Escape automático de React; prohibido `dangerouslySetInnerHTML` sobre contenido de usuario (ej. `gift_message`, notas). | SAST (Semgrep) + pruebas de payloads XSS/SQLi en checkout y búsqueda. |
| **A04 Insecure Design** | Precios, descuentos, IVA y envío calculados **siempre en backend**. Transacciones ACID con `FOR UPDATE` en reserva de stock. Máquina de estados estricta. | Pruebas de manipulación de payload en checkout + test de concurrencia de stock. |
| **A05 Security Misconfiguration** | Headers obligatorios: `Content-Security-Policy` (estricto con allowlist para Wompi/MP, GA4, Meta), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`. | Validación automatizada de headers en CI/E2E y DAST (OWASP ZAP). |
| **A06 Vulnerable Components** | Lockfile estricto, Dependabot/Renovate activo, bloqueo de build ante vulnerabilidades críticas/altas sin mitigación documentada. | `npm audit --audit-level=high` en pipeline CI. |
| **A07 Auth & Brute Force** | Rate limiting en Upstash Redis (sliding window): Login (5 intentos/15 min), `/rastrear-pedido` (10 req/10 min por IP), validación de cupones (10 req/10 min), checkout (5 órdenes/10 min). Protección CSRF nativa en Server Actions y validación `Origin`/`Host` en POST. | Pruebas de integración de rate limiting (`429 Too Many Requests`). |
| **A08 Integrity Failures** | Verificación criptográfica obligatoria en webhooks de pago y WhatsApp usando `timingSafeEqual`. Idempotencia en `webhook_events`. | Pruebas de integración con firmas alteradas, replays y payloads corruptos. |
| **A09 Logging & Monitoring** | Logs estructurados JSON (Pino) con `requestId` y redacción automática de `password`, `token`, `authorization`, `docNumber`, `email`. Auditoría inmutable en `audit_logs`. | Revisión automatizada de salida de logs en staging verificando ausencia de PII. |
| **A10 SSRF** | Allowlist de hosts externos (Wompi, Mercado Pago, Meta Graph API, Resend). Ningún endpoint hace fetch a URLs arbitrarias enviadas por usuarios. | Revisión de código y reglas SAST. |

### 8.4 Cumplimiento Técnico de Ley 1581 de 2012 (Colombia)
- **Consentimiento granular y auditable:** Checkout exige aceptación explícita de la Política de Tratamiento de Datos (`DATA_PROCESSING_MANDATORY`), mientras que marketing por email y WhatsApp son checkboxes independientes **desmarcados por defecto**. Cada acción inserta un registro inmutable en `consents` con versión de política y timestamp.
- **Derechos ARCO (Acceso, Rectificación, Cancelación/Supresión):** Procedimiento administrativo documentado en `/admin` (solo `SUPER_ADMIN`) para exportar datos de un titular o ejecutar **anonimización selectiva** (reemplazar nombre, correo, teléfono y documento por valores anonimizados, conservando únicamente los totales contables y SKUs exigidos por normativa tributaria colombiana).
- **Retención y minimización:** Los carritos abandonados sin compra se purgan automáticamente tras 60 días; las sesiones expiradas se limpian periódicamente.

> [!IMPORTANT]
> **Declaración de Alcance QA:** Los controles descritos en esta sección constituyen la **especificación arquitectónica objetivo**. Ningún requisito de seguridad ni de integración se considerará cumplido hasta que sea implementado y verificado mediante las pruebas ejecutables definidas en [plan-implementacion-y-qa.md](file:///d:/aguilasblancajoyeria/docs/07-arquitectura-tecnica/plan-implementacion-y-qa.md).
