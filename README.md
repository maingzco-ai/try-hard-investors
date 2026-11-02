# TRYHARD INVESTORS

Empresa de software e inteligencia artificial para inversores modernos.

## Estructura del repositorio

```
TRYHARD INVESTORS/
│
├── .claude/          # Configuración de Claude Code (settings, hooks)
├── .agents/          # Sistema de agentes (reutilizable, sin acoplamiento a producto)
├── docs/             # Documentación de la empresa (visión, roadmap, OKRs, organización)
├── products/         # Múltiples productos (cada uno independiente)
├── scripts/          # Utilidades de scaffolding y operaciones
├── CLAUDE.md         # Instrucciones globales de Claude Code
└── README.md         # Este archivo
```

## Sistema de agentes

Cada archivo en `.agents/` define el rol, responsabilidades, entregables esperados y referencias de estilo de un miembro del equipo de TryHard Investors.

**Los agentes son genéricos:** funcionan para cualquier producto de la empresa, no están acoplados a un producto específico.

### Cómo activar un agente

```
Lee .agents/ceo.md
Define la visión del producto X.
```

o bien:

```
Actúa según el agente backend-engineer.md.
Diseña la API de pagos para el producto Y.
```

### Agentes disponibles

| Archivo | Rol | Dominio |
|---------|-----|---------|
| `ceo.md` | Chief Executive Officer | Estrategia, visión, OKRs |
| `product-manager.md` | Product Manager | Requisitos, roadmap, priorización |
| `uiux-designer.md` | UI/UX Designer | Flujos, wireframes, accesibilidad |
| `frontend-engineer.md` | Frontend Engineer | UI, componentes, estado |
| `backend-engineer.md` | Backend Engineer | API, datos, autenticación |
| `mobile-engineer.md` | Mobile Engineer | iOS, Android, sincronización |
| `devops-engineer.md` | DevOps Engineer | Infraestructura, CI/CD, escalabilidad |
| `data-engineer.md` | Data Engineer | Pipelines, almacenes, datos de mercado |
| `ai-ml-engineer.md` | AI/ML Engineer | Modelos, predicción, agentes autónomos |
| `qa-engineer.md` | QA Engineer | Pruebas, automatización, calidad |
| `cybersecurity-engineer.md` | Cybersecurity Engineer | Amenazas, controles, cumplimiento |
| `legal-compliance.md` | Legal & Compliance | KYC, AML, regulación financiera |
| `marketing-manager.md` | Marketing Manager | GTM, adquisición, marca |

## Crear un nuevo producto

Usa el script de scaffolding:

```bash
bash scripts/new-product.sh <nombre-del-producto>
```

O copia manualmente la estructura de `products/template/` a `products/<nombre>/`.

## Documentación

- `docs/vision.md` — Misión, visión y valores de TryHard Investors.
- `docs/roadmap.md` — Roadmap de 12 meses.
- `docs/okrs.md` — Objetivos y resultados clave trimestrales.
- `docs/organization.md` — Estructura organizacional de la empresa.
- `docs/agent-system.md` — Sistema de agentes y reglas de uso.
- `docs/workflow.md` — Flujo de trabajo estándar.
- `docs/architecture.md` — Arquitectura de referencia por dominio.

**Nota:** El nombre "EE Wealth" ha sido retirado por completo de este repositorio. No hacer referencia a él en nuevos archivos.
