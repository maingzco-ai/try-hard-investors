# TryHard Investors - Web Application

Plataforma de análisis fundamental para inversores individuales.

## Estructura del producto

Este producto vive en `products/try-hard-investors/` dentro del repositorio de TryHard Investors.

## Stack tecnológico

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS + shadcn/ui
- Prisma ORM + PostgreSQL (Neon/Supabase)
- NextAuth.js (autenticación)
- TanStack Query (estado servidor)
- Zustand (estado cliente)
- Lightweight Charts (gráficos financieros)
- Vercel (despliegue)

## Comandos iniciales

```bash
# Instalar dependencias
npm install

# Generar cliente Prisma
npx prisma generate

# Sincronizar esquema con base de datos
npx prisma db push

# Ejecutar en desarrollo
npm run dev

# Abrir Prisma Studio
npx prisma studio
```

## Variables de entorno

Copia `.env.example` a `.env.local` y completa los valores:

```bash
cp .env.example .env.local
```

## Estructura de carpetas

```
src/
├── app/              # Next.js App Router + API Routes
├── components/       # Componentes UI y de navegación
├── lib/              # Utilidades (Prisma, Auth, Zod, cálculos)
├── hooks/            # Hooks personalizados (TanStack Query)
├── types/            # Tipos TypeScript compartidos
└── styles/           # Estilos globales
```
