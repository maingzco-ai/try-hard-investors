# Organización — TryHard Investors

## Estructura de la empresa

TryHard Investors opera como una **organización basada en productos** con un **sistema de agentes centralizado**.

```
Dirección Ejecutiva (CEO)
├── Producto (Product Manager)
├── Diseño (UI/UX Designer)
├── Ingeniería (Frontend + Backend + Mobile + DevOps)
├── Datos e IA (Data Engineer + AI/ML Engineer)
├── Seguridad (Cybersecurity Engineer)
├── Calidad (QA Engineer)
└── Crecimiento (Marketing Manager)
```

## Sistema de agentes

Cada rol de la empresa está representado por un **agente** — un archivo markdown en `.agents/` que define:

- **Rol y seniority.**
- **Responsabilidades:** qué debe hacer el agente.
- **Siempre entregar:** los cuatro entregables obligatorios en cada intervención.
- **Referencias:** empresas o figuras a imitar en estilo y calidad.

Los agentes son **independientes de cualquier producto específico**. Pueden ser asignados a cualquier iniciativa bajo `products/`.

## Flujo de trabajo estándar

```
1. CEO define visión y OKRs del producto.
2. PM escribe PRD, user stories y priorización (MoSCoW).
3. UI/UX diseña flujos, wireframes y componentes.
4. Arquitecto (Backend/DevOps) define API, datos e infraestructura.
5. Implementación (Frontend + Backend + Mobile).
6. QA planifica y ejecuta pruebas.
7. Cybersecurity revisa amenazas y controles.
8. Marketing ejecuta go-to-market.
9. Métricas y OKRs se revisan trimestralmente.
```

## Escalabilidad para múltiples productos

Cada nuevo producto bajo `products/` hereda:

- El mismo sistema de agentes (`.agents/`).
- La misma documentación de empresa (`docs/`).
- Sus propios archivos de producto (PRD, roadmap, diseño, código).
- Sus propios OKRs (heredados de los corporativos, adaptados al producto).

Esto permite lanzar productos en paralelo sin duplicar infraestructura organizativa.
