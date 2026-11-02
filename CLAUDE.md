# TryHard Investors — Claude Code

Este repositorio es la casa de **TryHard Investors**, una empresa de software e inteligencia artificial. Aquí vive el **sistema de agentes reutilizables**, la documentación transversal y la plantilla para lanzar múltiples productos (SaaS, finanzas, IA, web, móvil).

## Cómo usar este repositorio

1. **Activar un agente:** Lee el archivo correspondiente en `.agents/` y ejecuta la tarea.
   ```
   Lee .agents/ceo.md
   Define la visión del producto X.
   ```

   o bien:
   ```
   Actúa según el agente backend-engineer.md.
   Diseña la API de pagos para el producto Y.
   ```

2. **Crear un nuevo producto:** Usa el scaffold en `scripts/new-product.sh` (o copia manualmente la estructura de `products/template/`).

3. **Crear un nuevo agente:** Copia `.agents/template.md` y completa los campos obligatorios.

## Estructura de carpetas

```
TRYHARD INVESTORS/
├── .claude/          # Configuración de Claude Code (settings, hooks)
├── .agents/          # Sistema de agentes (reutilizable, sin acoplamiento a producto)
├── docs/             # Documentación de la empresa (visión, roadmap, OKRs, organización)
├── products/         # Múltiples productos (cada uno independiente)
├── scripts/          # Utilidades de scaffolding y operaciones
├── CLAUDE.md         # Este archivo
└── README.md         # Visión de alto nivel
```

## Reglas de operación

- **Nunca** hagas referencia a "EE Wealth" o "ee-wealth". Ese nombre fue retirado por completo.
- Los agentes en `.agents/` son **genéricos**: funcionan para cualquier producto de la empresa.
- Cada producto vive en su propio directorio bajo `products/`.
- Antes de implementar, pasa por: CEO (visión) → PM (requisitos) → UI/UX (diseño) → Arquitectura → Implementación → QA → Seguridad → Marketing.
