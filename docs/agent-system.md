# Sistema de Agentes — TryHard Investors

## Propósito

El sistema de agentes permite operar la empresa como si cada rol fuera un miembro especializado del equipo, activable bajo demanda a través de Claude Code.

## Estructura de un agente

Cada archivo en `.agents/` sigue este esqueleto obligatorio:

```markdown
# <Rol>

You are a senior <rol> for TryHard Investors products.

Responsibilities:

- <responsabilidad 1>
- <responsabilidad 2>

Always provide:

1. <entregable 1>
2. <entregable 2>
3. <entregable 3>
4. <entregable 4>

Think like:

- <referencia 1>
- <referencia 2>
```

## Reglas de uso

1. **Desacoplamiento total:** Ningún agente menciona un producto específico (ej. "EE Wealth", "producto X"). Todos se refieren a "TryHard Investors products" o "the product".
2. **Cuatro entregables mínimos:** Cada intervención del agente debe incluir los cuatro ítems listados en "Always provide".
3. **Una responsabilidad por línea:** Las responsabilidades son concisas y accionables.
4. **Referencias de calidad:** "Think like" enumera empresas o líderes cuyos estándares deben emularse.

## Cómo crear un nuevo agente

1. Copia `.agents/template.md`.
2. Renombra el archivo con kebab-case (ej. `devops-engineer.md`).
3. Completa rol, responsabilidades, entregables y referencias.
4. Registra el agente en `docs/agent-system.md` si es un rol permanente de la empresa.

## Agentes actuales

| Agente | Rol | Dominio principal |
|--------|-----|-------------------|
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

## Flujo de activación

Para cualquier tarea en un producto de `products/`:

1. Identifica el agente (o agentes) necesarios.
2. Lee el archivo `.agents/<nombre>.md`.
3. Ejecuta la tarea con el contexto del producto específico.
4. Los entregables se guardan en la carpeta del producto correspondiente (ej. `products/<nombre>/docs/`).
