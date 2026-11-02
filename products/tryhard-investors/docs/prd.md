# PRD — TryHard Investors

Especificación definitiva del producto insignia de TryHard Investors.
Autor: Founder / Product Architect / Senior Software Engineer.
Fecha: 2026-11-01.

---

## 1. Qué problema resuelve

El inversor individual que gestiona su propio dinero enfrenta hoy una fragmentación insostenible:

- **Datos dispersos:** precios, gráficos, noticias y fundamentales viven en webs separadas (TradingView para gráficos, Seeking Alpha/GuruFocus para análisis, FinChat para transcripciones, Yahoo Finance para precios, la app del bróker para posiciones).
- **Sin portafolio unificado real:** el bróker muestra posiciones y poco más; no hay cálculo de rentabilidad ponderada por tiempo, exposición por sector, correlación, ni rendimiento vs. benchmark sin exportar a Excel a mano.
- **Watchlist sin contexto:** se pueden seguir activos, pero no se vinculan a una tesis de inversión escrita, ni se reciben alertas vinculadas a esa tesis.
- **Herramientas de "pro" son demasiado complejas o demasiado caras:** Terminal Bloomberg cuesta miles de dólares al año; TradingView cobra por funcionalidades avanzadas; la mayoría de herramientas de análisis exigen pagar anualidades para ver datos que el inversor individual solo consulta ocasionalmente.
- **Nada está hecho para desarrolladores:** no hay API propia para exportar/importar portafolio, no hay webhooks de alerta, no hay formato abierto (CSV/JSON) para llevar los datos a una hoja de cálculo o script propio.

**El problema en una frase:** el inversor individual técnico no tiene una herramienta ligera, unificada y programable que una portafolio + gráficos + watchlist + tesis de inversión + alertas sin cobrarle como si fuera un institucional.

TryHard Investors resuelve esto ofreciendo una sola aplicación web, rápida, orientada al desarrollador individual, que centralice lo esencial de la decisión de inversión sin ser una plataforma de ejecución de órdenes.

---

## 2. Qué la hace diferente

| Dimensión | TryHard Investors | TradingView | Seeking Alpha / GuruFocus | FinChat | Bróker tradicional |
|-----------|-------------------|-------------|---------------------------|---------|--------------------|
| Enfoque | Inversor individual, developer-first | Trader activo / analista técnico | Inversor fundamental / institucional | Transcripciones y Q&A con IA | Ejecución de órdenes |
| Gráficos | Esenciales, limpios, rápidos | Profesionales, complejos | Básicos | Básicos | Básicos |
| Portafolio unificado | Sí, con métricas de rendimiento vs. benchmark | No | No | No | Solo posiciones del bróker |
| Tesis de inversión vinculada al activo | Sí | No | No (artículos genéricos) | No | No |
| Alertas vinculadas a tesis | Sí | Sí (caro) | No | No | Limitadas |
| API / exportación abierta | CSV, JSON, webhooks | Limitado | No | No | No |
| Precio para individuo | Accesible, freemium | Suscripción anual cara | Suscripción cara | Suscripción | Gratis (pero limitado) |
| Ejecución de órdenes | No (intención deliberada) | No | No | No | Sí |
| Complejidad | Baja-media | Alta | Alta | Media | Media |

**Diferenciadores clave:**

1. **Portafolio + gráficos + tesis en un solo lugar.** El usuario anota por qué compró una acción, qué le haría vender, y esas notas quedan vinculadas al gráfico y al precio de entrada.
2. **Developer-first sin ser una API para traders.** Exportación e importación en CSV/JSON, webhooks de alerta, y una API REST para que el usuario construya sus propios dashboards o scripts. Pensado para quien sabe programar y quiere automatizar su propio seguimiento, no para fondos quant.
3. **Enfoque en la decisión, no en la ejecución.** No conectamos con brókeres para enviar órdenes en MVP ni V1 (evitamos regulación pesada y complejidad operativa). El usuario importa sus posiciones manualmente o por archivo.
4. **Simple por diseño.** Una sola aplicación web, mobile-first, sin decenas de pestañas ni sobrecarga de indicadores técnicos. Lo esencial, bien hecho.
5. **Datos del usuario, propiedad del usuario.** Se pueden exportar todos los datos en cualquier momento. No hay vendor lock-in.

---

## 3. Quién es el usuario ideal (ICP - Ideal Customer Profile)

**Perfil principal:** Inversor individual, entre 25 y 45 años, con conocimientos técnicos (desarrollador de software, ingeniero, analista de datos o persona alfabetizada digitalmente), que gestiona su propio portafolio de acciones, ETFs y criptoactivos (sin ejecución de órdenes dentro de la app inicialmente).

**Características:**
- Invierte a medio/largo plazo (value investing, crecimiento, dividendos), no es day trader.
- Tiene posiciones en uno o más brókeres y quiere una vista unificada.
- Lee análisis financiero, escribe tesis de inversión y quiere trazabilidad de por qué compró/vendió.
- Quiere gráficos limpios y datos de mercado en tiempo real o diferido sin pagar una suscripción institucional.
- Aprecia poder exportar sus datos a CSV/JSON para usarlos en Excel, Notion o sus propios scripts.
- Dispuesto a pagar entre $9 y $29 USD/mes por una herramienta que le ahorre tiempo y le dé claridad.

**Perfil secundario (V2):** Pequeños family offices, clubes de inversión y asesores financieros independientes que necesitan gestionar múltiples portafolios.

**No es para:**
- Day traders de alta frecuencia (necesitan ejecución de órdenes y datos de nivel 2).
- Instituciones que necesitan conectividad FIX con brókeres.
- Usuarios que no quieren gestionar sus propias inversiones (robo-advisor).

---

## 4. MVP inicial

El MVP es la versión mínima que valida el problema principal: un inversor individual puede ver sus precios, seguir su portafolio, seguir activos y recibir alertas básicas.

**Módulos del MVP:**

1. **Autenticación y cuenta de usuario.** Registro, login, recuperación de contraseña, MFA (TOTP), perfil y configuración.
2. **Gestión de portafolio manual.** Importación de posiciones (ticker, cantidad, precio promedio, fecha) vía CSV o captura manual. Cálculo de valor actual, rendimiento absoluto y porcentual.
3. **Datos de mercado.** Precios en tiempo real o diferido (según proveedor) para acciones y ETFs principales de EE. UU. Gráfico de precio histórico (1 día, 1 semana, 1 mes, 3 meses, 1 año, 5 años, todo).
4. **Watchlist.** Lista de activos seguidos con precio actual, variación del día y variación en el periodo.
5. **Alertas de precio básicas.** Alerta cuando un activo alcance un precio objetivo (notificación por email o push web).
6. **Panel principal (Dashboard).** Resumen del portafolio: valor total, rendimiento del día, rendimiento total, activos principales, watchlist reciente.

**Fuera de alcance del MVP (se deja para V1 o V2):**
- Conexión directa con brókeres (importación automática de posiciones).
- Ejecución de órdenes de compra/venta.
- Tesis de inversión vinculada a activos (V1).
- Datos fundamentales profundos (PE, ROE, flujo de caja, etc.) (V1).
- Predicciones de IA (V2).
- App móvil nativa (V2).
- Pagos y suscripciones (V1).

**Criterios de éxito del MVP (beta cerrada):**
- 50 usuarios activos registrados.
- Cada usuario gestiona al menos 1 portafolio con 5+ activos.
- Tiempo de carga del dashboard < 2 segundos.
- Disponibilidad > 99.5%.

---

## 5. Funcionalidades V1

Tras validar el MVP, V1 convierte la herramienta en una plataforma de decisión de inversión completa para el individuo.

### 5.1 Portafolio avanzado
- Múltiples portafolios por usuario (ej. "A largo plazo", "Dividendos", "Especulativo").
- Importación automática de posiciones vía archivo CSV de brókeres comunes.
- Métricas de rendimiento: TWRR (Time-Weighted Rate of Return), MWRR (Money-Weighted), rendimiento anualizado.
- Comparación del portafolio vs. benchmark (S&P 500, Nasdaq 100, etc.).
- Exposición por sector, industria y activo individual.
- Dividendos recibidos y rendimiento por dividendo.
- Historial de valor del portafolio en el tiempo.

### 5.2 Gráficos y análisis técnico esencial
- Gráficos de velas (candlestick) y línea.
- Indicadores básicos: SMA (20, 50, 200), EMA, RSI, MACD, volumen.
- Varios timeframes: intradía, diario, semanal, mensual.
- Dibujado de líneas horizontales de alerta/objetivo en el gráfico.
- Comparación de múltiples activos en un mismo gráfico.

### 5.3 Watchlist inteligente
- Watchlists múltiples por usuario.
- Noticias y eventos relevantes por activo (ganancias, dividendos, splits).
- Tarjeta de cada activo: precio, variación, capitalización, P/E, dividend yield, rango 52 semanas.

### 5.4 Tesis de inversión (diferenciador principal)
- Cada usuario puede escribir una tesis de inversión por activo (por qué comprar, qué condiciones harían vender, precio objetivo, stop loss).
- La tesis se muestra vinculada al activo en watchlist y portafolio.
- Historial de tesis: versión anterior vs. actual (qué cambió en la tesis y por qué).
- Checklist de revisión de tesis: recordatorios periódicos para revisar si la tesis sigue vigente.

### 5.5 Alertas avanzadas
- Alertas de precio (alcanzar, subir X%, bajar X%).
- Alertas técnicas (cruce de medias móviles, RSI sobrecomprado/sobrevendido).
- Alertas de noticias (resultados trimestrales, cambios de analistas).
- Notificaciones: email, push web, webhook (para que el usuario integre con sus propias herramientas).

### 5.6 Datos fundamentales
- Perfil de empresa: descripción, sector, industria, país, empleados.
- Métricas clave: P/E, P/B, ROE, ROA, deuda/equity, dividend yield, payout ratio.
- Estados de resultados resumidos (últimos 4 trimestres y anuales).
- Flujo de caja libre y tendencia.

### 5.7 Cuenta y facturación
- Plan gratuito (portafolio limitado, watchlist limitada, datos diferidos).
- Plan de pago mensual/anual (portafolios ilimitados, datos en tiempo real, más alertas, tesis ilimitadas).
- Integración con pasarela de pagos (Stripe).
- Gestión de suscripciones y facturas.

---

## 6. Funcionalidades V2

V2 apunta a inteligencia aplicada y acceso programático.

### 6.1 Agentes de IA para inversión
- Asistente de IA para redactar y revisar tesis de inversión (basado en datos fundamentales del activo).
- Resumen de noticias y eventos por activo con sentimiento (positivo/negativo/neutral).
- Detección de anomalías en el portafolio (concentración excesiva, activo con caída prolongada sin noticia).
- Preguntas en lenguaje natural sobre el portafolio (ej. "¿Cuánto tengo expuesto al sector tecnología?").

### 6.2 Backtesting ligero
- Simulación histórica de una estrategia simple basada en la tesis del usuario (ej. "comprar cuando RSI < 30 y vender cuando > 70").
- Métricas de backtest: retorno total, máximo drawdown, Sharpe ratio aproximado, número de operaciones.
- Exportación de resultados del backtest.

### 6.3 API pública para el usuario
- API REST autenticada para leer/escribir portafolio, watchlist, alertas y tesis.
- Webhooks para alertas (el usuario recibe un POST en su URL cuando se dispara una alerta).
- Límites de rate limiting por plan.

### 6.4 App móvil nativa (React Native o similar)
- iOS y Android.
- Sincronización en tiempo real con la web.
- Notificaciones push nativas.
- Modo offline con sincronización posterior.

### 6.5 Criptoactivos
- Seguimiento de precios de criptomonedas principales.
- Portafolio mixto (acciones + cripto).
- Métricas unificadas de rendimiento.

### 6.6 Colaboración ligera
- Compartir una tesis de inversión o un portafolio de solo lectura con otro usuario (enlace público opcional).
- Comentarios en tesis.

---

## 7. Arquitectura recomendada

Arquitectura web SaaS monolítica modular en el backend, frontend SPA, despliegue en la nube con contenedores. Pensada para crecer de 1 a miles de usuarios sin reescritura.

### 7.1 Capas

1. **Capa de presentación (Frontend):** Aplicación web SPA, mobile-first, desplegada en CDN/edge. Consume la API REST.
2. **Capa de API (Backend):** API REST autenticada, versionada (/api/v1/), stateless, lógica de negocio centralizada.
3. **Capa de negocio:** Servicios de dominio (portafolio, watchlist, tesis, alertas, datos de mercado, usuarios, facturación).
4. **Capa de datos:** Base de datos relacional principal (usuarios, portafolios, tesis, alertas, suscripciones). Caché (Redis) para sesiones y datos de mercado frecuentes. Almacén de objetos (S3-compatible) para exportaciones CSV/JSON y backups.
5. **Capa de integración externa:** Proveedor de datos de mercado (API de precios), proveedor de email (notificaciones), pasarela de pagos (Stripe), proveedor de autenticación (OAuth2 / proveedor propio).
6. **Capa de workers (segundo plano):** Jobs para actualización de precios, envío de alertas, generación de reportes, procesamiento de CSV.
7. **Capa de infraestructura:** Contenedores (Docker), orquestación (Kubernetes o plataforma gestionada tipo Railway/Render/Fly.io), CI/CD, monitoreo, logs, traces.

### 7.2 Patrón de datos

- **Base de datos relacional (PostgreSQL):** modelo de datos transaccional. Única fuente de verdad para usuarios, portafolios, activos, tesis, alertas, suscripciones.
- **Caché (Redis):** datos de mercado en tiempo real/diferido (TTL corto), sesiones, rate limiting.
- **Almacén de objetos (S3/R2):** archivos exportados por el usuario, backups programados.

### 7.3 Seguridad

- Autenticación OAuth2/JWT con refresh tokens.
- MFA obligatorio (TOTP) para cuentas de pago; recomendado para gratuitas.
- Cifrado en tránsito (TLS 1.3) y en reposo (base de datos cifrada).
- Rate limiting por IP y por usuario.
- Auditoría de acciones críticas (cambio de contraseña, exportación de datos, cambio de suscripción).
- Cumplimiento GDPR (derecho al olvido, exportación de datos, consentimiento).

### 7.4 Observabilidad

- Logs estructurados en todos los servicios.
- Métricas de aplicación (requests, latencia, errores, usuarios activos).
- Traces distribuidos para debugging.
- Health checks y alertas de infraestructura.

### 7.5 Despliegue

- Entornos: desarrollo, staging, producción.
- CI/CD automático con pruebas en cada push.
- Despliegue azul/verde o rolling updates.
- Backups diarios de la base de datos.

---

## 8. Stack tecnológico recomendado

Seleccionado por productividad de un solo desarrollador fundador, madurez, ecosistema y capacidad de escalar años sin reescritura.

| Capa | Tecnología | Justificación |
|------|------------|---------------|
| Frontend | Next.js (React, TypeScript, App Router) | Renderizado híbrido, SEO, ecosistema maduro, excelente DX |
| Estilos / UI | Tailwind CSS + shadcn/ui | Diseño consistente, accesible, rápido de construir |
| Gráficos | Lightweight Charts (TradingView) o Apache ECharts | Gráficos financieros ligeros y profesionales |
| Estado | TanStack Query (React Query) + Zustand | Sincronización servidor-cliente y estado local simple |
| Backend | Node.js + TypeScript (NestJS o Fastify) | Un solo lenguaje en todo el stack, rendimiento suficiente, ecosistema |
| Base de datos | PostgreSQL (gestionado: Supabase, Neon o RDS) | Relacional, maduro, extensible, excelente para datos financieros |
| Caché / sesiones | Redis (Upstash o similar) | Velocidad para datos de mercado y rate limiting |
| Almacenamiento de objetos | AWS S3 o Cloudflare R2 | Exportaciones, backups |
| Autenticación | NextAuth.js o Auth0, o proveedor propio con JWT + MFA | Rápido de integrar, MFA soportado |
| Datos de mercado | Proveedor externo (Polygon.io, Twelve Data, Finnhub, Yahoo Finance sin oficial) | No construimos infraestructura de datos desde cero |
| Pagos | Stripe | Estándar de pagos SaaS, gestión de suscripciones, facturación |
| Email / notificaciones | Resend o SendGrid | Email transaccional y de alertas |
| Workers / jobs | BullMQ (Redis) o Vercel Cron + funciones serverless | Jobs en segundo plano para precios y alertas |
| Contenedores | Docker | Portabilidad y despliegue consistente |
| Infraestructura / despliegue | Railway, Render o Fly.io (o AWS ECS/Fargate si se necesita más control) | Simplicidad para un fundador, escalable |
| CI/CD | GitHub Actions | Estándar, gratuito para repositorios públicos, maduro |
| Monitoreo | Sentry (errores) + Grafana/Prometheus o plataforma gestionada | Visibilidad de errores y métricas |
| Formularios | React Hook Form + Zod | Validación tipada en frontend y backend |
| API documentation | OpenAPI / Swagger | Documentar la API para el propio usuario y terceros |

**Nota:** El stack evita microservicios innecesarios. Un backend monolítico modular es suficiente para los primeros años y se puede particionar después si el crecimiento lo justifica.

---

## 9. Estructura completa del proyecto

El producto vive en `products/try-hard-investors/` (o `products/tryhard-investors/`) siguiendo el template de la empresa.

```
products/try-hard-investors/
├── README.md                     # Visión corta del producto
├── docs/
│   ├── vision.md                 # Misión, visión, valores, alcance
│   ├── prd.md                    # Esta especificación (los 10 puntos)
│   ├── roadmap.md                # Roadmap trimestral
│   ├── architecture.md           # Decisiones de arquitectura (ADRs)
│   └── design/
│       ├── user-flows.md         # Flujos de usuario (UI/UX)
│       ├── design-system.md      # Tokens, componentes, accesibilidad
│       └── wireframes.md         # Esbozos de pantallas principales
├── src/
│   ├── web/                      # Frontend Next.js
│   │   ├── app/                  # Rutas de Next.js (App Router)
│   │   ├── components/           # Componentes UI (shadcn/ui)
│   │   ├── lib/                  # Utilidades, clientes de API
│   │   ├── hooks/                # Hooks personalizados
│   │   └── types/                # Tipos TypeScript compartidos con API
│   ├── api/                      # Backend (Node.js + TypeScript)
│   │   ├── src/
│   │   │   ├── modules/          # Módulos de dominio (users, portfolios, watchlists, thesis, alerts, market-data, billing)
│   │   │   ├── shared/           # Middleware, auth, validación, errores
│   │   │   └── config/           # Configuración por entorno
│   │   ├── tests/                # Pruebas unitarias e integración del backend
│   │   └── prisma/ o drizzle/    # Esquema y migraciones de base de datos
│   ├── shared/                   # Tipos y esquemas compartidos (Zod) entre web y api
│   └── worker/                   # Jobs en segundo plano (precios, alertas, reportes)
├── tests/
│   ├── e2e/                      # Pruebas end-to-end (Playwright o Cypress)
│   └── fixtures/                 # Datos de prueba
├── config/
│   ├── package.json              # Dependencias raíz (monorepo tool: turbo, pnpm workspaces o npm workspaces)
│   ├── tsconfig.json
│   └── eslint / prettier
├── infra/
│   ├── docker-compose.yml        # Desarrollo local
│   ├── Dockerfile                # Imagen de producción
│   └── k8s/ o terraform/         # Infraestructura como código (opcional, según proveedor)
└── scripts/
    ├── seed.ts                   # Datos semilla para desarrollo
    └── backup-db.sh              # Backup de base de datos
```

**Convenciones:**
- Monorepo con TypeScript en todo el stack para compartir tipos entre frontend y backend.
- API REST versionada bajo `/api/v1/`.
- Esquema de base de datos versionado con migraciones.
- Variables de entorno por entorno (`.env.development`, `.env.production`).

---

## 10. Roadmap de desarrollo

Roadmap de 12 meses, alineado con el roadmap corporativo de `docs/roadmap.md`, adaptado al producto insignia.

### Fase 0 — Descubrimiento (completada)
- Definición del problema, usuario ideal y diferenciadores.
- Análisis de competencia (TradingView, Seeking Alpha, GuruFocus, FinChat).

### Fase 1 — Definición (esta especificación)
- PRD aprobado, user stories, criterios de aceptación, priorización MoSCoW.
- Métricas de éxito definidas.

### Fase 2 — Diseño
- User flows, wireframes, design system, accesibilidad.

### Fase 3 — Arquitectura
- API design, esquema de base de datos, infraestructura, seguridad.

### Fase 4 — Implementación (MVP)
**Mes 1:** Autenticación, base de datos, estructura del monorepo.
**Mes 2:** Gestión de portafolio manual, datos de mercado básicos, watchlist.
**Mes 3:** Dashboard, alertas de precio básicas, UI principal.

### Fase 5 — Calidad (QA)
**Mes 4:** Plan de pruebas, automatización, pruebas de regresión, corrección de bugs críticos.

### Fase 6 — Seguridad
**Mes 4 (paralelo):** Threat model, revisión de penetración inicial, MFA, cumplimiento GDPR básico.

### Fase 7 — Lanzamiento beta cerrado
**Mes 4-5:** 50 usuarios activos, feedback, iteración rápida.

### Fase 8 — V1 (Portafolio avanzado + Tesis + Facturación)
**Mes 5-8:** Múltiples portafolios, gráficos con indicadores, tesis de inversión, alertas avanzadas, datos fundamentales, plan de pago con Stripe.

### Fase 9 — Lanzamiento oficial (GA)
**Mes 8:** Producto disponible públicamente, primera campaña de marketing.

### Fase 10 — V2 (IA + API pública + App móvil)
**Mes 9-12:** Asistente de IA para tesis, backtesting ligero, API pública para el usuario, webhooks, app móvil nativa, criptoactivos.

### Criterios de éxito por trimestre (OKRs del producto)

| Trimestre | Objetivo | Resultados clave clave |
|-----------|----------|------------------------|
| Q1 | Lanzar MVP y validar con usuarios reales | 50 usuarios activos, dashboard < 2s, disponibilidad > 99.5% |
| Q2 | Lanzar V1 con facturación | Primeros usuarios de pago, portafolios ilimitados, tesis de inversión |
| Q3 | Lanzar V2 con IA y API | Agente de tesis con IA, API pública, app móvil MVP |
| Q4 | Consolidar y crecer | 1,000 usuarios activos mensuales, internacionalización (multiidioma) |

---

**Fin de la especificación.**

Este documento es el contrato de producto. Ningún componente, pantalla ni línea de código se genera hasta que este PRD esté aprobado por el fundador y el flujo de trabajo de TryHard Investors (CEO → PM → UI/UX → Arquitectura → Implementación → QA → Seguridad → Marketing) se haya iniciado formalmente.