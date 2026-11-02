# Revisión de CEO — Estado del MVP y Decisión de Lanzamiento (60 días)

TryHard Investors — Revisión ejecutiva de toda la documentación creada.
Autor: CEO / Founder.
Fecha: 2026-11-01.
Estado: Decisión de producto.

---

## 1. Resumen ejecutivo (brutalmente honesto)

**El MVP tal como está definido en `docs/prd.md` NO está listo para lanzarse en 60 días. Tampoco está bien definido.**

Hay tres problemas graves:

1. **Contradicción interna:** El PRD excluye la tesis de inversión del MVP ("Fuera de alcance del MVP: tesis de inversión"), pero el Investment Thesis System es nuestro **único diferenciador real** frente a TradingView, Yahoo Finance y brókeres. Sin tesis en el MVP, no tenemos producto, tenemos una hoja de cálculo bonita con precios.

2. **Scope inflado:** La documentación de diseño (Portfolio Management, Company Analysis, Watchlist & Alertas, Investment Thesis System) describe un producto maduro de 12-18 meses, no un MVP de 60 días. TWRR/MWRR, múltiples portafolios, fundamentales profundos, asignación por sector, benchmarking, riesgo, dividendos proyectados, alertas técnicas, versionado de tesis, diff de versiones, post-mortem... todo eso es V2 o V3. Intentar construirlo en 60 días es suicidio.

3. **Falta de enfoque en el flujo de dinero:** No hay especificación de landing page, no hay flujo de pago (aunque V1 decía Stripe), no hay métrica de éxito clara para los primeros 30 días post-lanzamiento, no hay definición de "qué hace que un usuario se quede" más allá de "50 usuarios activos".

**Veredicto:** El producto no está listo para desarrollar tal cual. Hay que cortar un 70% del scope diseñado y redefinir el MVP en torno a una sola propuesta: **un inversor puede registrar sus posiciones, escribir por qué las compró, y recibir una alerta cuando su propia tesis esté en riesgo.**

---

## 2. Auditoría de toda la documentación creada

### Qué está bien
- Visión clara y diferenciación definida (PRD, visión).
- Arquitectura técnica sensata (monolito modular, Next.js + PostgreSQL, no microservicios prematuros).
- Stack realista para un solo fundador técnico.
- User flows y wireframes bien pensados.
- Design system coherente (Apple/Stripe/Notion/Linear).

### Qué está mal o sobra para un MVP de 60 días

**Portfolio Management (`portfolio-management.md`):**
- SOBRE: Múltiples portafolios, TWRR/MWRR/XIRR, CAGR, max drawdown, beta, Sharpe, asignación por moneda/geografía/capitalización, stress test, correlación, dividendos proyectados, tabla mensual de rendimiento.
- FALTA: Nada crítico para validar el problema principal.

**Company Analysis (`company-analysis.md`):**
- SOBRE: Pestaña Financieros con 10+ métricas (P/B, P/S, EV/EBITDA, ROA, ratio corriente, payout ratio, etc.), comparación con sector, gráfico de relativo, beta, Sharpe.
- FALTA: Nada crítico para el MVP. El inversor necesita ver el precio y su tesis, no un terminal Bloomberg.

**Watchlist & Alertas (`watchlist-alerts.md`):**
- SOBRE: Múltiples watchlists por estrategia, alertas técnicas (RSI, MACD), alertas fundamentales, alertas de noticia, webhooks, historial de disparos, exportación CSV/JSON de alertas.
- FALTA: Nada crítico. Una watchlist simple y alertas de precio básicas bastan.

**Investment Thesis System (`investment-thesis-system.md`):**
- SOBRE: Versionado de tesis, diff de versiones, post-mortem completo, cierre con rentabilidad real, tasa de acierto, historial de revisiones, preguntas de revisión con 5 ítems.
- FALTA: Nada, esto es el núcleo. Pero debe simplificarse drásticamente.

**Screen Specification (`screen-specification.md`):**
- SOBRE: 13 pantallas, configuración ×6 pestañas, zona de peligro, exportación JSON, suscripción Stripe.
- FALTA: Pantalla de landing, pantalla de precios, pantalla de onboarding ultra-simple.

---

## 3. La realidad de los 60 días

Soy el único usuario inicialmente. Soy un fundador técnico. Tengo 60 días (aprox. 8 semanas) para tener algo en manos de usuarios reales.

**Matemática brutal:**
- Semana 1-2: Autenticación, base de datos, estructura del monorepo, conexión a proveedor de precios.
- Semana 3-4: Portfolio manual (captura y CSV), watchlist simple, dashboard básico.
- Semana 5-6: Tesis simplificada (escribir, guardar, ver vinculada al activo).
- Semana 7: Alertas de precio simples (arriba/abajo X), notificaciones por email.
- Semana 8: Pruebas, corrección de bugs críticos, lanzamiento beta cerrado con 10-20 usuarios (no 50).

Si intentamos incluir TWRR, múltiples portafolios, fundamentales, pagos Stripe, MFA obligatorio, exportación, versionado de tesis y post-mortem en estas 8 semanas, no lanzamos. O lanzamos algo roto.

---

## 4. Decisión de CEO: Qué entra en V1 (lanza en 60 días)

El V1 es el producto que se lanza al mercado. El MVP es lo que se construye para validar. Para los 60 días, el **V1 de lanzamiento** debe contener solo lo que demuestra el valor diferencial.

### Funcionalidades OBLIGATORIAS en V1 (lanza en 60 días)

| Módulo | Qué se incluye exactamente | Qué se deja fuera |
|--------|---------------------------|-------------------|
| **Autenticación** | Registro, login, email/password, recuperación de contraseña. Perfil básico. | MFA obligatorio (opcional en V1), OAuth social, perfil avanzado, configuración de cuenta. |
| **Portfolio (único)** | Un solo portafolio por usuario. Captura manual de posiciones (ticker, cantidad, precio promedio, fecha). Importación CSV simple (uno a la vez, validación básica). | Múltiples portafolios, TWRR/MWRR, rendimiento ponderado, asignación por sector/moneda, exportación CSV, historial de valor en el tiempo, dividendos recibidos. |
| **Datos de mercado** | Precio actual y variación del día para acciones y ETFs de EE.UU. (proveedor externo, datos diferidos 15 min aceptables). Gráfico de línea simple (1D, 1M, 1Y). | Gráficos de velas, indicadores técnicos (SMA, RSI, MACD), fundamentales (P/E, ROE, dividend yield), datos en tiempo real, criptoactivos. |
| **Watchlist** | UNA watchlist por usuario. Agregar/quitar tickers. Ver precio y variación del día. | Múltiples watchlists, agrupación por estrategia, rendimiento desde agregado, filtro por "sin tesis", exportación. |
| **Tesis de inversión (CORE)** | UNA tesis por activo. Campos obligatorios: motivo de compra, precio objetivo, condiciones de venta, invalidación. Versión 1 sin versionado (se sobrescribe al editar). Vinculada al activo y visible en su detalle. | Versionado de tesis, historial de cambios, diff de versiones, revisiones periódicas programadas, post-mortem/cierre, tasa de acierto, valor intrínseco estimado, catalizadores, riesgos (estos van en V2). |
| **Alertas** | Alerta de precio simple (precio arriba o abajo de X). Notificación por email. Una alerta por activo. | Alertas técnicas, fundamentales, de noticia, webhooks, múltiples canales, historial de disparos, alerta de revisión de tesis. |
| **Dashboard** | Valor total del portafolio, cambio del día, lista de posiciones (ticker, cantidad, valor actual, rendimiento no realizado), watchlist reciente. | Métricas de rendimiento (TWRR, MWRR), comparación vs. benchmark, gráfico de donut de asignación, top movers, próximos dividendos. |

### Métrica de éxito del V1 (60 días)

- 10-20 usuarios activos (beta cerrado, no 50).
- Cada usuario ha creado al menos 1 tesis.
- Cada usuario tiene al menos 3 posiciones en su portafolio.
- Tiempo de carga del dashboard < 3 segundos.
- Disponibilidad > 99%.
- Cero bugs críticos que impidan escribir una tesis o ver el portafolio.

---

## 5. Qué se mueve a V2 (después del lanzamiento, meses 2-4)

| Funcionalidad | Razón para mover a V2 |
|---------------|----------------------|
| Múltiples portafolios | Complejidad de UI y modelo de datos innecesaria para validar el core. |
| TWRR / MWRR / XIRR | Cálculos costosos, no aportan valor al usuario que aún no sabe si su tesis funciona. |
| Fundamentales (P/E, ROE, etc.) | Requieren proveedor de datos adicional y más UI. El usuario puede verlos en Yahoo Finance gratis. |
| Gráficos con indicadores técnicos | Sobreingeniería para un inversor de largo plazo. |
| Múltiples watchlists | Una basta para empezar. |
| Alertas técnicas (RSI, MACD) | Nuestro diferenciador no es el trading técnico. |
| Dividendos proyectados y yield on cost | Requiere datos de dividendos y lógica de proyección. V2. |
| Benchmarking vs. S&P 500 | Bonito, pero no valida el problema central. |
| Asignación por sector/geografía | Análisis avanzado, no MVP. |
| Stripe / Pagos / Suscripciones | Cobrar antes de tener usuarios dispuestos a pagar es prematuro. V2 con primeros usuarios de pago. |
| MFA obligatorio | Fricción de onboarding. Opcional en V1, obligatorio en V2. |
| Exportación CSV/JSON | Bonito para developer-first, pero no valida el pago. V2. |
| API pública / Webhooks | V2 o V3. |
| App móvil nativa | PWA o web responsive basta para V1. |
| Versionado de tesis / Diff / Post-mortem | El ciclo de aprendizaje completo es V2. La V1 solo necesita escribir y ver la tesis. |
| Revisiones periódicas programadas | V2. La V1 tiene tesis estática. |
| Internacionalización | V2 o V3. |
| Dark mode | V2 (nice to have). |

---

## 6. Qué se ELIMINA (no entra en V1 ni V2 cercano)

| Funcionalidad | Decisión |
|---------------|----------|
| Ejecución de órdenes / conexión a brókeres | **Eliminado.** Nunca en V1. Es un producto diferente (bróker) con regulación pesada. |
| IA / Agentes de inversión | **Eliminado.** V3 si acaso. No es nuestro diferencial inicial. |
| Criptoactivos | **Eliminado.** V2 o V3. Añade complejidad de datos y custodia. |
| Social / Copiar carteras / Comunidad | **Eliminado.** Nunca. Somos developer-first e individual. |
| Backtesting | **Eliminado.** V2 si acaso. |
| Robo-advisor / Recomendaciones automáticas | **Eliminado.** Nunca. El usuario decide. |
| Certificaciones SOC2 / ISO 27001 | **Eliminado.** V3. Para V1 basta con cifrado estándar y GDPR básico. |
| App móvil nativa (iOS/Android) | **Eliminado.** PWA/web responsive en V1. Móvil nativo en V2. |
| Segunda producto (cripto) | **Eliminado.** Roadmap corporativo original era ambicioso; ahora nos enfocamos en UN producto. |

---

## 7. Cambios al PRD y roadmap (decisión de CEO)

### PRD (`docs/prd.md`) — Cambios obligatorios

1. **MVP:** La tesis de inversión PASA a ser parte obligatoria del MVP. Es el diferenciador.
2. **MVP:** Se eliminan TWRR, múltiples portafolios, fundamentales, pagos Stripe, MFA obligatorio, exportación.
3. **V1:** Se define como el lanzamiento al mercado (no como "después del MVP"). V1 = MVP simplificado + tesis básica + alertas de precio.
4. **V2:** Se redefine como "iteración post-lanzamiento con datos fundamentales, múltiples portafolios, pagos, y ciclo de revisión de tesis".

### Roadmap (`docs/roadmap.md`) — Cambios obligatorios

| Mes | Hito revisado (60 días = Mes 1-2) |
|-----|-----------------------------------|
| 1 | Auth simple, portfolio único (manual + CSV), datos de mercado básicos, watchlist única, dashboard simple. |
| 1-2 | Tesis de inversión básica (escribir, guardar, ver vinculada). Alertas de precio simples (email). |
| 2 | Lanzamiento beta cerrado (10-20 usuarios). Feedback y correcciones críticas. |
| 3-4 | V2: MFA, fundamentales básicos, múltiples portafolios, TWRR, pagos Stripe, revisión periódica de tesis. |

---

## 8. Riesgos de lanzar con el scope actual

1. **No lanzamos en 60 días.** Si intentamos construir todo lo diseñado, entregamos en 6 meses o nunca.
2. **Lanzamos algo sin alma.** Sin tesis en el MVP, somos un clon barato de Yahoo Finance con menos datos.
3. **Sobreingeniería técnica.** TWRR, versionado de tesis, diff de versiones, post-mortem son código complejo para validar un problema que aún no sabemos si los usuarios pagan por resolver.
4. **Sin validación de pago.** Stripe en V1 significa construir facturación antes de saber si alguien quiere pagar por tesis.

---

## 9. Inmediatos próximos pasos (semana 1)

1. **Reescribir `docs/prd.md`** con el MVP simplificado (tesis incluida, resto fuera).
2. **Reducir `docs/screen-specification.md`** a las 6 pantallas esenciales: login, dashboard, portfolio, detalle de activo, crear tesis, alerta de precio.
3. **Simplificar `docs/architecture.md`** eliminando menciones a TWRR, múltiples portafolios, webhooks, API externa de fundamentales.
4. **Definir métrica de éxito del día 1:** ¿Un usuario puede crear una tesis y verla vinculada a su portafolio en menos de 5 minutos?
5. **Contactar a los primeros 10 usuarios beta** antes de terminar el código. Si no hay usuarios interesados en escribir tesis, no hay producto.

---

## 10. Declaración de CEO

> "No lanzamos un terminal Bloomberg para pobres. Lanzamos una herramienta para que un inversor individual escriba por qué compra, vea si sigue teniendo razón, y reciba una alerta cuando su propia tesis esté en riesgo. Todo lo demás es ruido. Si no podemos hacerlo en 60 días, no lo hacemos."

**Aprobado por:** CEO / Founder  
**Fecha:** 2026-11-01  
**Próxima revisión:** 2026-11-15 (semana 2 de desarrollo)

---

**Archivos afectados por esta decisión:**
- `docs/prd.md` — Reescribir MVP y V1.
- `docs/roadmap.md` — Ajustar hitos a 60 días.
- `docs/architecture.md` — Simplificar alcance técnico.
- `docs/screen-specification.md` — Reducir a 6 pantallas esenciales.
- `docs/design/portfolio-management.md` — Mover cálculos avanzados a V2.
- `docs/design/company-analysis.md` — Mover fundamentales a V2.
- `docs/design/watchlist-alerts.md` — Simplificar a alerta de precio única.
- `docs/design/investment-thesis-system.md` — Simplificar a tesis v1 sin versionado.
