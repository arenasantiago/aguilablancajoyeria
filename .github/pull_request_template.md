## Resumen del cambio

<!-- Describe brevemente qué se hizo y por qué -->

- **Tipo de cambio:**
  - [ ] `feat` — Nueva funcionalidad
  - [ ] `fix` — Corrección de error
  - [ ] `docs` — Documentación / estrategia
  - [ ] `style` / `ui` — Diseño visual o UX
  - [ ] `refactor` — Refactorización sin cambio funcional
  - [ ] `chore` — Configuración, dependencias o infraestructura
  - [ ] `security` — Seguridad / OWASP / cumplimiento legal

## Alcance afectado

- [ ] Storefront (`src/app/(store)`, `src/components/store`)
- [ ] Panel Administrativo (`src/app/admin`, `src/components/admin`)
- [ ] APIs / Backend (`src/app/api/v1`, `src/lib`)
- [ ] Base de datos / Prisma (`prisma/schema.prisma`, `prisma/seed.ts`)
- [ ] Integraciones (Wompi / WhatsApp Business Cloud API / Analítica)
- [ ] SEO / Copy / Legales Colombia (Ley 1480 / Ley 1581 / IVA 19%)

## Checklist de Seguridad y Privacidad (Obligatorio antes de push/merge)

- [ ] Verifiqué con `git status` y `git diff --cached` que **NO** se incluyen `.env`, `.env.local`, llaves reales de Wompi/WhatsApp ni archivos `prisma/*.db`.
- [ ] Si agregué nuevas variables de entorno, solo documenté placeholders ficticios en `.env.example`.
- [ ] Precios, IVA (19%), cupones y stock se validan en el servidor (nunca confiando solo en el cliente).
- [ ] No se agregaron imágenes no autorizadas (excluidos los moodboards `.jpg` y marcas de terceros).

## Checklist Técnico y QA

- [ ] `npm run typecheck` (`tsc --noEmit`) pasa sin errores.
- [ ] `npm test` (Vitest) pasa sin errores.
- [ ] `npm run build` (Next.js) compila correctamente.
- [ ] Probado en vista móvil y escritorio (si aplica a UI).

## Aprobación del Propietario antes de Push / Merge

- [ ] Revisé el diff completo de este PR/rama y **apruebo** el cambio para subir a producción / `main`.
