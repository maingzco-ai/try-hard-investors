# Hoja de Ruta de Ingeniería — TryHard Investors MVP

Fase de ingeniería. Producto y diseño ya definidos.
Autor: CTO / Principal Software Architect.
Fecha: 2026-11-01.
Estado: Listo para empezar a programar.

---

## 1. Resumen ejecutivo (CTO)

No construiremos una plataforma de ejecución de órdenes, ni un terminal Bloomberg, ni una red social de inversores. Construiremos **una pantalla de Análisis de Empresa excelente**, porque esa es la pantalla que se usará el 80% del tiempo.

**Decisión crítica para un desarrollador en solitario:** Monorepo simplificado. Un solo repositorio. Next.js App Router para frontend y API routes para backend. No se separa el backend en NestJS/Fastify por ahora: añade complejidad de despliegue, CORS, autenticación distribuida y mantenimiento que un solo desarrollador no puede permitirse en el MVP.

**Stack final del MVP:**

| Capa | Tecnología | Justificación |
|------|------------|---------------|
| Framework | Next.js 14+ (App Router) | SSR/ISR, API routes integradas, excelente DX |
| Lenguaje | TypeScript | Tipado compartido frontend/backend |
| Estilos | Tailwind CSS + shadcn/ui | Componentes accesibles, rápido de construir |
| Gráficos | Lightweight Charts (TradingView) | Gráficos financieros ligeros, profesionales |
| Estado servidor | TanStack Query (React Query) | Caché, sincronización, mutaciones |
| Estado cliente | Zustand | Simple, ligero, sin boilerplate |
| Formularios | React Hook Form + Zod | Validación tipada en frontend y backend |
| ORM | Prisma | Migraciones, cliente tipado, excelente DX con Next.js |
| Base de datos | PostgreSQL (Neon o Supabase) | Gestionado, sin operar infraestructura |
| Autenticación | NextAuth.js (Credentials + Email) | Rápido de integrar, sesiones seguras |
| Datos de mercado | Proveedor externo (Polygon.io / Twelve Data / Finnhub) | No construimos infraestructura de datos |
| Email | Resend | Notificaciones y alertas |
| Jobs en segundo plano | Vercel Cron + Next.js route handlers | Simple, sin infraestructura extra para MVP |
| Despliegue | Vercel (frontend + API) + Neon (DB) | Cero configuración de servidores para empezar |
| CI/CD | GitHub Actions | Tests en cada push |
| Monitoreo | Sentry (errores) + Vercel Analytics | Visibilidad mínima necesaria |

---

## 2. Arquitectura técnica final del MVP

### Patrón: Monolito modular dentro de Next.js

```
Cliente (Navegador)
     │
     ▼
Next.js App Router (Frontend + API Routes)
     │
     ├─► Server Components (páginas, SEO)
     ├─► Client Components (gráficos, formularios interactivos)
     ├─► API Routes (/api/empresas, /api/tesis, /api/alertas, /api/auth)
     │
     ▼
Prisma ORM
     │
     ▼
PostgreSQL (Neon/Supabase)
```

### Flujo de datos

1. Usuario busca una empresa → `/api/empresas/buscar?q=AAPL`
2. Next.js obtiene datos del proveedor externo y los cachea en PostgreSQL (TTL: fundamentales 24h, precio 60s).
3. Página `/empresas/[ticker]` renderiza en servidor (SSR) con datos iniciales.
4. Cliente hidrata con TanStack Query para actualizaciones de precio cada 60 segundos.
5. Usuario escribe tesis → `POST /api/tesis` → Prisma → PostgreSQL.
6. Usuario genera informe → función serverless → PDF → descarga.

---

## 3. Modelo de datos (MVP mínimo)

Entidades estrictamente necesarias para la pantalla de Análisis de Empresa + Tesis + Watchlist simple.

```
Usuario
├── id (UUID, PK)
├── email (String, único)
├── password_hash (String)
├── nombre (String, opcional)
├── creado_en (Timestamp)
└── actualizado_en (Timestamp)

Empresa
├── id (UUID, PK)
├── ticker (String, único, mayúsculas)
├── nombre (String)
├── sector (String)
├── industria (String)
├── pais (String)
├── descripcion (Text)
├── mercado_capitalizacion (Decimal, nullable)
├── creado_en (Timestamp)
└── actualizado_en (Timestamp)

PrecioMercado (caché, se sobreescribe cada 60s)
├── id (UUID, PK)
├── empresa_id (FK)
├── precio (Decimal)
├── variacion_dia (Decimal)
├── volumen (BigInt, nullable)
├── actualizado_en (Timestamp)

Fundamentales (instantánea trimestral/anual)
├── id (UUID, PK)
├── empresa_id (FK)
├── periodo (String, ej. "2026-Q2")
├── ingresos (Decimal, nullable)
├── beneficio_neto (Decimal, nullable)
├── flujo_caja_libre (Decimal, nullable)
├── pe_ratio (Decimal, nullable)
├── pb_ratio (Decimal, nullable)
├── roe (Decimal, nullable)
├── roic (Decimal, nullable)
├── deuda_equity (Decimal, nullable)
├── current_ratio (Decimal, nullable)
├── dividend_yield (Decimal, nullable)
├── beta (Decimal, nullable)
├── creado_en (Timestamp)

TesisInversion
├── id (UUID, PK)
├── usuario_id (FK)
├── empresa_id (FK)
├── motivo_compra (Text)
├── valor_intrinseco_estimado (Decimal, nullable)
├── precio_objetivo (Decimal, nullable)
├── riesgos_principales (Text, nullable)
├── catalizadores (Text, nullable)
├── condiciones_venta (Text, nullable)
├── invalidacion_tesis (Text, nullable)
├── precio_entrada (Decimal, nullable)
├── estado (Enum: borrador, activa, cerrada)
├── proxima_revision_en (Timestamp, nullable)
├── creado_en (Timestamp)
└── actualizado_en (Timestamp)

WatchlistItem (una watchlist por usuario en MVP)
├── id (UUID, PK)
├── usuario_id (FK)
├── empresa_id (FK)
├── fecha_agregado (Timestamp)
├── precio_al_agregar (Decimal)
└── notas (Text, nullable)

AlertaPrecio
├── id (UUID, PK)
├── usuario_id (FK)
├── empresa_id (FK)
├── tipo (Enum: precio_arriba, precio_abajo)
├── umbral (Decimal)
├── activo (Boolean, default true)
├── creado_en (Timestamp)
└── actualizado_en (Timestamp)
```

---

## 4. Diseño de API (REST, versionada /api/v1)

| Endpoint | Método | Descripción | Auth |
|----------|--------|-------------|------|
| `/api/v1/auth/session` | GET | Sesión actual | No (pública) |
| `/api/v1/auth/login` | POST | Login email/password | No |
| `/api/v1/auth/register` | POST | Registro | No |
| `/api/v1/auth/logout` | POST | Cerrar sesión | Sí |
| `/api/v1/empresas/buscar` | GET | Búsqueda por ticker o nombre | Sí |
| `/api/v1/empresas/[ticker]` | GET | Detalle empresa con precio y fundamentales | Sí |
| `/api/v1/empresas/[ticker]/grafico` | GET | Serie temporal para gráfico (1D/1M/1Y) | Sí |
| `/api/v1/tesis` | GET | Listar tesis del usuario | Sí |
| `/api/v1/tesis` | POST | Crear tesis | Sí |
| `/api/v1/tesis/[id]` | GET | Detalle de tesis | Sí |
| `/api/v1/tesis/[id]` | PATCH | Editar tesis | Sí |
| `/api/v1/watchlist` | GET | Lista de watchlist del usuario | Sí |
| `/api/v1/watchlist` | POST | Agregar empresa a watchlist | Sí |
| `/api/v1/watchlist/[itemId]` | DELETE | Remover de watchlist | Sí |
| `/api/v1/alertas` | GET | Listar alertas de precio | Sí |
| `/api/v1/alertas` | POST | Crear alerta de precio | Sí |
| `/api/v1/alertas/[id]` | PATCH | Activar/desactivar alerta | Sí |
| `/api/v1/alertas/[id]` | DELETE | Eliminar alerta | Sí |
| `/api/v1/informe/[ticker]` | GET | Generar informe PDF | Sí |

---

## 5. Epicas y tareas de desarrollo

### Épica 1: Fundación y Autenticación (Semanas 1-2)

- Configurar repositorio Next.js + TypeScript + Tailwind + shadcn/ui
- Configurar Prisma + PostgreSQL (Neon/Supabase)
- Implementar autenticación (registro, login, logout, sesión)
- Middleware de protección de rutas
- Diseño system base (tokens, componentes, modo claro/oscuro)
- Página de login y registro
- Página de perfil básico

### Épica 2: Análisis de Empresa — Lectura (Semanas 3-4)

- Página de búsqueda de empresas (ticker o nombre)
- Página principal `/empresas/[ticker]`
- Integración con proveedor de datos de mercado (precio + variación)
- Integración con proveedor de fundamentales (últimos 4 trimestres)
- Gráfico de precio (1D, 1M, 1Y) con Lightweight Charts
- Tarjetas de métricas clave (10 métricas)
- Cálculo de valor intrínseco (DCF simplificado)
- Cálculo de margen de seguridad
- Puntuación total 0-100 con bandas de veredicto

### Épica 3: Tesis de Inversión (Semanas 5-6)

- Formulario de creación de tesis (7 campos obligatorios)
- Guardar tesis (borrador / activa)
- Editar tesis existente
- Vincular tesis a empresa
- Mostrar tesis en pantalla de análisis de empresa
- Historial simple de versiones (sin diff complejo en MVP)

### Épica 4: Watchlist y Alertas de Precio (Semanas 7-8)

- Watchlist única por usuario
- Agregar/quitar empresa de watchlist
- Ver watchlist con precios y variación
- Crear alerta de precio (arriba / abajo de umbral)
- Notificación por email (Resend) cuando se dispare alerta
- Página de gestión de alertas

### Épica 5: Informe PDF y Despliegue (Semana 9-10)

- Generar informe PDF (resumen ejecutivo, fundamentales, valoración, tesis, riesgos)
- Botón "Descargar informe" en pantalla de empresa
- Despliegue en Vercel + Neon
- Configurar Sentry para errores
- Tests críticos (autenticación, creación de tesis, cálculo de valoración)
- Lanzamiento beta cerrado (10-20 usuarios)

---

## 6. Plan por fases

### Fase 1 — Fundación y Análisis de Empresa (Semanas 1-4)

| Dominio | Qué se construye |
|---------|------------------|
| **Frontend** | Login/registro, búsqueda de empresas, página de empresa con header, gráfico de precio, tarjetas de métricas, diseño system base |
| **Backend (API Routes)** | Auth (registro/login/logout), búsqueda de empresas, detalle de empresa, series de precios |
| **Base de datos** | Usuario, Empresa, PrecioMercado, Fundamentales |
| **APIs externas** | Proveedor de datos de mercado (precio + fundamentales) |
| **Integraciones** | NextAuth.js, Prisma, Neon/PostgreSQL |

**Resultado de Fase 1:** Usuario puede autenticarse, buscar una empresa, ver su precio, fundamentales clave, gráfico simple y puntuación 0-100.

---

### Fase 2 — Tesis de Inversión y Valoración (Semanas 5-6)

| Dominio | Qué se construye |
|---------|------------------|
| **Frontend** | Formulario de tesis (7 campos), vista de tesis en pantalla de empresa, botón editar tesis, estado borrador/activa |
| **Backend** | CRUD de tesis, validación con Zod, vinculación tesis-empresa-usuario |
| **Base de datos** | TesisInversion |
| **APIs externas** | Ninguna nueva |
| **Integraciones** | React Hook Form + Zod, TanStack Query |

**Resultado de Fase 2:** Usuario puede escribir su tesis de inversión para cualquier empresa, guardarla y verla vinculada al análisis.

---

### Fase 3 — Watchlist, Alertas e Informe PDF (Semanas 7-10)

| Dominio | Qué se construye |
|---------|------------------|
| **Frontend** | Página de watchlist, agregar/quitar empresas, página de alertas, botón descargar informe PDF |
| **Backend** | CRUD de watchlist, CRUD de alertas de precio, generación de PDF, endpoint de informe |
| **Base de datos** | WatchlistItem, AlertaPrecio |
| **APIs externas** | Resend (email para alertas) |
| **Integraciones** | Vercel Cron (verificar alertas), Resend, librería PDF (pdfkit o similar) |

**Resultado de Fase 3:** Usuario puede seguir empresas, recibir alertas de precio por email y descargar un informe de inversión en PDF.

---

## 7. Qué desarrollar PRIMERO (Semana 1, día 1)

**No empieces por el portafolio, ni por el dashboard, ni por las watchlists.**

Empieza por esto, en orden exacto:

1. **Día 1-2:** Repositorio, Next.js, TypeScript, Tailwind, shadcn/ui, Prisma, conexión a PostgreSQL.
2. **Día 3-4:** Autenticación (registro, login, logout, sesión, protección de rutas).
3. **Día 5:** Página de búsqueda de empresas + integración con proveedor de datos de mercado (solo precio y nombre).
4. **Fin de semana 1:** Usuario autenticado puede buscar "AAPL" y ver el precio actual.

Si al final de la semana 1 un usuario no puede buscar una empresa y ver su precio, el proyecto está desviado.

---

## 8. Backlog técnico completo (priorizado)

### P0 — Crítico (sin esto no hay producto)

1. Configurar repositorio Next.js + TypeScript + Tailwind + shadcn/ui
2. Configurar Prisma + PostgreSQL + migraciones iniciales
3. Implementar autenticación NextAuth.js (email/password)
4. Middleware de sesión y protección de rutas API
5. Componente de layout (sidebar, header, modo claro/oscuro)
6. Página de login y registro
7. Integración con proveedor de datos de mercado (precio actual + búsqueda por ticker)
8. Página de detalle de empresa `/empresas/[ticker]`
9. Tarjetas de métricas clave (10 métricas fundamentales)
10. Gráfico de precio simple (Lightweight Charts, 1D/1M/1Y)
11. Cálculo de valor intrínseco (DCF simplificado)
12. Cálculo de margen de seguridad
13. Puntuación total 0-100 con bandas de color
14. Formulario de tesis de inversión (7 campos)
15. Guardar y editar tesis vinculada a empresa
16. Mostrar tesis en pantalla de empresa

### P1 — Importante (semanas 7-8)

17. Watchlist única (agregar/quitar/ver)
18. Alerta de precio (arriba/abajo umbral)
19. Notificación por email al disparar alerta (Resend)
20. Página de gestión de alertas
21. Verificación automática de alertas (Vercel Cron)

### P2 — Deseable (semana 9-10)

22. Generar informe PDF de inversión
23. Botón descargar PDF en pantalla de empresa
24. Configurar Sentry para monitoreo de errores
25. Tests de integración críticos (auth, tesis, cálculo valoración)
26. Despliegue en Vercel + Neon
27. Documentación de API básica (OpenAPI opcional)

---

## 9. Estructura de carpetas y archivos (Primera versión)

```
products/try-hard-investors/          # o tryhard-investors
├── README.md
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
├── prisma/
│   ├── schema.prisma                 # Modelo de datos completo
│   └── migrations/                   # Migraciones generadas
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Layout raíz (proveedores, fonts)
│   │   ├── page.tsx                  # Landing / Dashboard de empresas buscadas
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── register/
│   │   │   └── page.tsx
│   │   ├── dashboard/                # Watchlist simple del usuario
│   │   │   └── page.tsx
│   │   ├── empresas/
│   │   │   ├── page.tsx              # Buscador de empresas
│   │   │   └── [ticker]/
│   │   │       ├── page.tsx          # PANTALLA PRINCIPAL: Análisis de empresa
│   │   │       └── informe/
│   │   │           └── page.tsx      # Generar/ver informe PDF
│   │   ├── tesis/
│   │   │   ├── page.tsx              # Mis tesis
│   │   │   └── [id]/
│   │   │       └── page.tsx          # Editar tesis
│   │   ├── alertas/
│   │   │   └── page.tsx              # Gestión de alertas
│   │   └── api/                      # API Routes
│   │       ├── auth/
│   │       │   ├── [...nextauth]/route.ts
│   │       │   ├── login/route.ts
│   │       │   ├── register/route.ts
│   │       │   └── session/route.ts
│   │       ├── empresas/
│   │       │   ├── buscar/route.ts
│   │       │   └── [ticker]/route.ts
│   │       ├── grafico/
│   │       │   └── [ticker]/route.ts
│   │       ├── tesis/
│   │       │   ├── route.ts          # GET/POST
│   │       │   └── [id]/route.ts     # GET/PATCH
│   │       ├── watchlist/
│   │       │   ├── route.ts          # GET/POST
│   │       │   └── [itemId]/route.ts # DELETE
│   │       ├── alertas/
│   │       │   ├── route.ts          # GET/POST
│   │       │   └── [id]/route.ts     # PATCH/DELETE
│   │       └── informe/
│   │           └── [ticker]/route.ts # GET (PDF)
│   ├── components/
│   │   ├── ui/                       # shadcn/ui components (button, input, card, etc.)
│   │   ├── charts/                   # Lightweight Charts wrapper
│   │   ├── tesis-form.tsx
│   │   ├── empresa-card.tsx
│   │   ├── metrica-card.tsx          # Tarjeta de métrica individual
│   │   ├── puntuacion-badge.tsx      # Badge de puntuación 0-100
│   │   └── alerta-item.tsx
│   ├── lib/
│   │   ├── prisma.ts                 # Cliente Prisma singleton
│   │   ├── auth.ts                   # Configuración NextAuth
│   │   ├── validations.ts            # Esquemas Zod
│   │   ├── calculos.ts               # Cálculos: DCF, margen seguridad, puntuación
│   │   └── market-data.ts            # Cliente proveedor de datos externos
│   ├── hooks/
│   │   ├── use-empresa.ts            # TanStack Query para empresa
│   │   ├── use-tesis.ts              # TanStack Query para tesis
│   │   └── use-watchlist.ts          # TanStack Query para watchlist
│   ├── types/
│   │   └── index.ts                  # Tipos compartidos
│   └── middleware.ts                 # Protección de rutas
├── public/
│   └── images/
├── .env.example                      # Variables de entorno
└── .gitignore
```

---

## 10. Estructura inicial Next.js + TypeScript + PostgreSQL

### `src/app/layout.tsx`
Proveedores de sesión (NextAuth), proveedor de TanStack Query, fuentes, y shell de aplicación con sidebar de navegación.

### `src/app/empresas/[ticker]/page.tsx`
Server Component que obtiene datos iniciales de empresa, precio y fundamentales. Renderiza el HTML del servidor para SEO y carga rápida.

### `src/app/api/empresas/[ticker]/route.ts`
API Route que:
1. Busca en caché de PostgreSQL.
2. Si está expirado (>60s para precio, >24h para fundamentales), llama al proveedor externo.
3. Actualiza caché y devuelve JSON.

### `src/lib/calculos.ts`
Funciones puras (sin dependencia de Next.js) para:
- `calcularValorIntrinseco(fcf, tasaDescuento, crecimiento)`
- `calcularMargenSeguridad(valorIntrinseco, precioActual)`
- `calcularPuntuacionTotal(metrica)`
- `calcularCAGR(valorInicial, valorFinal, años)`

### `src/lib/validations.ts`
Esquemas Zod para validar entrada de tesis, alertas, y registro de usuario.

---

## 11. Reglas de ingeniería para desarrollador solitario

1. **No separar frontend y backend.** Todo en Next.js. API Routes son el backend.
2. **No usar Docker en desarrollo local.** Next.js + Prisma + Neon es suficiente. Docker solo si el despliegue lo requiere más adelante.
3. **No construir proveedor de datos propio.** Usar API externa (Polygon.io, Twelve Data o similar). El valor no está en los datos, está en el análisis y la tesis.
4. **No usar microservicios.** Un solo despliegue en Vercel.
5. **Tests solo en caminos críticos:** Autenticación, creación de tesis, cálculo de valoración. No buscar 100% de cobertura.
6. **Un proveedor de email:** Resend. Nada más.
7. **Un proveedor de base de datos:** Neon o Supabase. Nada de autohospedar PostgreSQL.

---

## 12. Criterio de "Listo para lanzar" (MVP)

- [ ] Usuario puede registrarse y hacer login.
- [ ] Usuario puede buscar una empresa por ticker.
- [ ] Usuario ve precio, fundamentales clave, gráfico y puntuación 0-100.
- [ ] Usuario puede escribir y guardar una tesis de inversión.
- [ ] Usuario puede agregar una empresa a watchlist.
- [ ] Usuario puede crear una alerta de precio y recibir email.
- [ ] Usuario puede descargar un informe PDF de una empresa.
- [ ] Despliegue en producción funcionando (Vercel + Neon).
- [ ] Cero bugs críticos que bloqueen el flujo principal.

**Tiempo estimado:** 8-10 semanas para un desarrollador en solitario trabajando a tiempo completo o casi a tiempo completo.

---

**Fin de la hoja de ruta de ingeniería.**

Este documento es la autorización para empezar a escribir código. La primera tarea es: configurar el repositorio Next.js + TypeScript + Prisma + PostgreSQL.
