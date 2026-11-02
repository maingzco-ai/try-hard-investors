# Arquitectura de Referencia — TryHard Investors

Este documento describe los patrones arquitectónicos aplicables a los productos de la empresa. Cada producto puede adaptar estos patrones según su dominio (SaaS, FinTech, IA, Web, Móvil).

## Dominios soportados

| Dominio | Características clave | Agentes principales |
|---------|----------------------|---------------------|
| **SaaS** | Multi-tenant, suscripciones, tableros, reportes | CEO, PM, UI/UX, Frontend, Backend, QA, Marketing |
| **FinTech** | Pagos, billeteras, KYC/AML, datos de mercado, cumplimiento | CEO, PM, UI/UX, Backend, Cybersecurity, Legal, QA |
| **IA** | Modelos de ML, predicción, agentes autónomos, datos | CEO, PM, AI/ML, Data, Backend, QA |
| **Web** | SPA/PWA, SEO, rendimiento, accesibilidad | CEO, PM, UI/UX, Frontend, QA, Marketing |
| **Móvil** | iOS/Android, sincronización offline, notificaciones | CEO, PM, UI/UX, Mobile, Backend, QA |

## Capas arquitectónicas comunes

1. **Capa de presentación:** UI (web o móvil), accesible, mobile-first.
2. **Capa de API:** REST o GraphQL, autenticada, versionada.
3. **Capa de negocio:** Reglas de dominio, validación, orquestación.
4. **Capa de datos:** Base de datos relacional + NoSQL según caso, caché, almacén de objetos.
5. **Capa de infraestructura:** CI/CD, contenedores, orquestación, monitoreo.
6. **Capa de seguridad:** Autenticación, autorización, cifrado, auditoría, cumplimiento.

## Principios de diseño

- **API-first:** Toda funcionalidad expuesta por API antes que por UI.
- **Seguridad por diseño:** Cifrado en tránsito y en reposo, MFA obligatorio para finanzas.
- **Observabilidad:** Logs, métricas y traces en todos los servicios.
- **Escalabilidad horizontal:** Stateless services, auto-scaling, bases de datos replicadas.
- **Resiliencia:** Circuit breakers, reintentos con backoff, degradación graceful.

## Decisiones de arquitectura (ADRs)

Las decisiones importantes se registran en `docs/architecture/adrs/` con el formato:

```
ADR-001: Título de la decisión
Estado: Aceptado / Propuesto / Obsoleto
Contexto: Por qué se necesita la decisión
Decisión: Qué se eligió y por qué
Consecuencias: Impacto positivo y negativo
```
