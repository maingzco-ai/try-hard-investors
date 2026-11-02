# Arquitectura — TryHard Investors

## Dominio

- [x] SaaS
- [x] FinTech ligero (datos de mercado, portafolio, alertas, facturación)
- [ ] IA (V2)
- [x] Web
- [ ] Móvil (V2)

## Capas

1. **Capa de presentación:** SPA Next.js (React, TypeScript, App Router), mobile-first, desplegada en CDN/edge. Consume la API REST.
2. **Capa de API:** REST autenticada, versionada (`/api/v1/`), stateless, lógica de negocio centralizada en Node.js + TypeScript.
3. **Capa de negocio:** Servicios de dominio (usuarios, portafolios, watchlists, tesis, alertas, datos de mercado, facturación).
4. **Capa de datos:** PostgreSQL (fuente de verdad transaccional), Redis (caché de datos de mercado, sesiones, rate limiting), almacenamiento de objetos S3/R2 (exportaciones CSV/JSON, backups).
5. **Capa de infraestructura:** Contenedores Docker, CI/CD con GitHub Actions, despliegue en plataforma gestionada (Railway / Render / Fly.io o AWS), monitoreo, logs, traces.
6. **Capa de seguridad:** OAuth2/JWT con refresh tokens, MFA (TOTP), cifrado en tránsito (TLS 1.3) y en reposo, rate limiting, auditoría de acciones críticas, cumplimiento GDPR.

## Principios de diseño

- **API-first:** Toda funcionalidad expuesta por API antes que por UI.
- **Seguridad por diseño:** Cifrado en tránsito y en reposo, MFA obligatorio para cuentas de pago.
- **Observabilidad:** Logs, métricas y traces en todos los servicios.
- **Escalabilidad horizontal:** Servicios stateless, auto-scaling, base de datos replicada.
- **Resiliencia:** Circuit breakers, reintentos con backoff, degradación graceful.
- **Monolito modular:** Un backend modular que puede particionarse en servicios si el crecimiento lo justifica; evita microservicios prematuros.

## Decisiones de arquitectura (ADRs)

Las decisiones importantes se registran en `docs/architecture/adrs/` con el formato:

```
ADR-001: Título de la decisión
Estado: Aceptado / Propuesto / Obsoleto
Contexto: Por qué se necesita la decisión
Decisión: Qué se eligió y por qué
Consecuencias: Impacto positivo y negativo
```

## Stack tecnológico

| Capa | Tecnología |
|------|------------|
| Frontend | Next.js (React, TypeScript, App Router) |
| Estilos / UI | Tailwind CSS + shadcn/ui |
| Gráficos | Lightweight Charts (TradingView) o Apache ECharts |
| Estado | TanStack Query + Zustand |
| Backend | Node.js + TypeScript (NestJS o Fastify) |
| Base de datos | PostgreSQL (gestionado) |
| Caché | Redis |
| Almacenamiento de objetos | AWS S3 o Cloudflare R2 |
| Autenticación | NextAuth.js o proveedor propio con JWT + MFA |
| Datos de mercado | Proveedor externo (Polygon.io, Twelve Data, Finnhub o similar) |
| Pagos | Stripe |
| Email / notificaciones | Resend o SendGrid |
| Workers | BullMQ (Redis) o funciones serverless con cron |
| Contenedores | Docker |
| Despliegue | Railway / Render / Fly.io (o AWS ECS/Fargate) |
| CI/CD | GitHub Actions |
| Monitoreo | Sentry + Grafana/Prometheus o equivalente gestionado |
| Formularios / validación | React Hook Form + Zod |
| Documentación de API | OpenAPI / Swagger |

## Estructura de datos (resumen)

- **Usuarios:** perfil, autenticación, MFA, suscripción, preferencias.
- **Portafolios:** nombre, usuario dueño, moneda base, fecha de creación.
- **Posiciones:** ticker, cantidad, precio promedio, fecha de compra, portafolio.
- **Watchlists:** nombre, usuario, activos seguidos.
- **Tesis de inversión:** activo, usuario, texto, precio objetivo, stop loss, versión, fecha de revisión.
- **Alertas:** tipo (precio, técnica, noticia), activo, umbral, canal de notificación, usuario, activa.
- **Suscripciones:** plan, estado, ID de cliente Stripe, fecha de renovación.
- **Datos de mercado:** caché de precios, fundamentales, eventos (ganancias, dividendos).
