# TryHard Investors — Producto insignia

Plataforma unificada de inversión para el inversor individual (developer-first): portafolio, gráficos, watchlist, tesis de inversión y alertas en un solo lugar, sin ser una plataforma de ejecución de órdenes ni un terminal Bloomberg.

## Estado

Especificación de producto (no hay código generado aún). Véase `docs/prd.md`.

## Estructura

```
products/tryhard-investors/
├── README.md
├── docs/
│   ├── vision.md
│   ├── prd.md          # Especificación completa (los 10 puntos)
│   ├── roadmap.md
│   ├── architecture.md
│   └── design/
│       ├── user-flows.md
│       ├── design-system.md
│       └── wireframes.md
├── src/
│   ├── web/            # Frontend
│   ├── api/            # Backend
│   ├── shared/         # Tipos y esquemas compartidos
│   └── worker/         # Jobs en segundo plano
├── tests/
├── config/
├── infra/
└── scripts/
```
