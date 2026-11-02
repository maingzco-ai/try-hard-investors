# Especificación de Pantalla — COMPANY ANALYSIS (Corazón de TryHard Investors)

Esta pantalla es el núcleo absoluto del producto. Se usa el 80% del tiempo.
Objetivo: analizar una empresa en menos de 5 minutos y decidir si comprar, observar o descartar.

Autores: Product Manager, Senior Equity Research Analyst, Warren Buffett, Software Architect, UI/UX Designer.
Fecha: 2026-11-01.
Estado: Especificación de producto y diseño (sin código).

---

## 1. Filosofía de diseño

### Warren Buffett (el filtro último)
- "Price is what you pay. Value is what you get."
- Si no entiendo el negocio en 5 minutos, lo descarto.
- Margen de seguridad es todo.
- Mejor una empresa excelente a precio justo que una empresa mala a precio barato.

### Senior Equity Research Analyst (el rigor)
- Fundamentales primero. Ruido después.
- Una decisión de inversión se basa en: calidad del negocio, valoración razonable, margen de seguridad, y comprensión de los riesgos.
- Las llamadas de resultados (earnings calls) revelan más que los estados financieros solos.

### Product Manager (el enfoque)
- Un usuario debe decidir "profundizo o descarto" en menos de 5 minutos.
- No hay dashboard de portafolio en esta pantalla. El portafolio es secundario.
- El veredicto debe ser inmediato y claro.

### Software Architect (la solidez)
- Carga rápida: datos del servidor (SSR/ISR) para el primer vistazo.
- Datos de empresa cacheados (TTL 24h para fundamentales, 60s para precio).
- Modular: cada sección es un componente independiente que puede fallar sin romper la pantalla.

### UI/UX Designer (la claridad)
- Jerarquía visual impecable: lo importante es grande, lo secundario es pequeño.
- Señal inmediata: verde = barato/interesante, rojo = caro/riesgo, gris = neutral.
- Progressive disclosure: lo esencial arriba, el detalle en pestañas secundarias.
- Sin gráficos técnicos de trading (RSI, MACD, velas intradía).

---

## 2. Layout completo (Desktop primera, mobile responsive)

### Estructura general: 3 columnas

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  AAPL — Apple Inc.                    $187.30   +1.2%   [ SEGUIR ]          │
│  Sector: Tecnología   |   Cap. Mercado: $2.9T   |   Precio diferido 15 min  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  COLUMNA IZQUIERDA (280px, sticky)                      COLUMNA CENTRAL     │
│  ┌─────────────────────────────┐                         (ancho flexible)    │
│  │ 📊 EVALUACIÓN GENERAL       │                         ┌───────────────┐   │
│  │                             │                         │ Resumen del   │   │
│  │   Puntuación: 78/100        │                         │ negocio       │   │
│  │   [●●●●●●●●●○]              │                         │               │   │
│  │   Estado: RAZONABLE         │                         │ Apple diseña... │   │
│  │   [VERDETO: OBSERVAR]       │                         │               │   │
│  │                             │                         └───────────────┘   │
│  ├─────────────────────────────┤                         ┌───────────────┐   │
│  │ 💰 VALOR INTRÍNSECO         │                         │ Salud         │   │
│  │   Estimado: $220.00         │                         │ Financiera    │   │
│  │   Precio actual: $187.30    │                         │               │   │
│  │   Margen de seguridad: +17% │                         │ P/E: 28.4×    │   │
│  │                             │                         │ ROE: 45.2%    │   │
│  │   🎯 PRECIO OBJETIVO        │                         │ Deuda/Eq: 1.4 │   │
│  │   Sugerido: $250.00         │                         │ FCF: $95B     │   │
│  │                             │                         │               │   │
│  │   [ VER INFORME PDF ]       │                         │               │   │
│  │                             │                         └───────────────┘   │
│  ├─────────────────────────────┤                         ┌───────────────┐   │
│  │ 📝 TESIS DE INVERSIÓN       │                         │ Crecimiento   │   │
│  │   (versión 3 — hace 30d)    │                         │               │   │
│  │   "Por qué comprar..."      │                         │ Ingresos 3Y:  │   │
│  │                             │                         │ +8.4%         │   │
│  │   [ Editar tesis ]          │                         │ Benef. 3Y:    │   │
│  │                             │                         │ +12.1%        │   │
│  │   [ ⚠️ Revisar en 60 días ] │                         │               │   │
│  └─────────────────────────────┘                         └───────────────┘   │
│                                                                             │
│  COLUMNA DERECHA (320px, sticky)                                             │
│  ┌─────────────────────────────┐                                             │
│  │ 📈 PUNTOS FUERTES           │                                             │
│  │   • Margen de servicios     │                                             │
│  │   > 70%                     │                                             │
│  │   • Flujo de caja sólido    │                                             │
│  │                             │                                             │
│  │ ⚠️ RIESGOS                  │                                             │
│  │   • Dependencia iPhone      │                                             │
│  │   • Regulación antimonopolio│                                             │
│  │                             │                                             │
│  │ 📉 ANÁLISIS TÉCNICO         │                                             │
│  │   Tendencia: Alcista        │                                             │
│  │   vs 200d SMA: +8%          │                                             │
│  │                             │                                             │
│  │ 📰 NOTICIAS                 │                                             │
│  │   • Resultados Q3: positiva │                                             │
│  │   • Nuevo producto: neutral │                                             │
│  │                             │                                             │
│  │ [ Comprar ] [ Observar ]    │                                             │
│  │ [ Descartar ]               │                                             │
│  └─────────────────────────────┘                                             │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Mobile (< 768px)
- Stack vertical: Header → Evaluación General → Valor Intrínseco → Salud Financiera → Crecimiento → Valoración → Puntos Fuertes → Riesgos → Tesis → Veredicto.
- Pestañas secundarias accesibles mediante deslizamiento horizontal.
- Sin columna derecha fija; se integra en el flujo vertical.

---

## 3. Jerarquía visual (orden exacto de la información)

El usuario lee de arriba a abajo, de izquierda a derecha. Este es el orden obligatorio:

1. **Header:** Ticker, nombre, precio, cambio, estado de seguimiento. (Contexto inmediato)
2. **Evaluación General (izquierda, arriba):** Puntuación 0-100 con barra de progreso y estado (Barato/Razonable/Caro). (Señal de decisión en 3 segundos)
3. **Valor Intrínseco (izquierda, medio):** Estimado, precio actual, margen de seguridad %. (La pregunta principal: ¿está barata?)
4. **Precio Objetivo (izquierda, medio-bajo):** Precio sugerido por el modelo. (Acción concreta)
5. **Resumen del negocio (centro, arriba):** 2-3 líneas de qué hace la empresa. (Entender el negocio)
6. **Salud Financiera (centro, medio):** P/E, ROE, Deuda/Equity, FCF. (Calidad del negocio)
7. **Crecimiento (centro, medio):** CAGR ingresos y beneficios 3Y. (Momentum del negocio)
8. **Valoración (centro, bajo):** P/E vs sector, P/B vs sector, P/FCF vs sector. (¿Está caro comparado?)
9. **Puntos Fuertes (derecha, arriba):** 3-4 ventajas competitivas. (Por qué es buena)
10. **Riesgos (derecha, medio):** 3-4 factores de riesgo. (Por qué podría fallar)
11. **Análisis Técnico (derecha, medio-bajo):** Tendencia vs 200d SMA solamente. (Contexto de precio, no señal de trading)
12. **Noticias Relevantes (derecha, bajo):** Últimas 3-4 noticias con sentimiento. (Eventos recientes)
13. **Tesis de Inversión (izquierda, bajo):** El razonamiento del usuario. (Su decisión documentada)
14. **Veredicto Final (derecha, abajo):** Botones Comprar / Observar / Descartar. (Acción final)

---

## 4. Qué debe estar SIEMPRE visible

Sin importar el scroll (o accesible en un clic desde la vista principal):

| Elemento | Por qué |
|----------|---------|
| Puntuación 0-100 con color | Decisión instantánea |
| Estado: BARATO / RAZONABLE / CARO | Señal binaria de valoración |
| Precio actual | Punto de referencia constante |
| Valor intrínseco estimado | Comparación precio vs valor |
| Margen de seguridad % | El concepto de Buffett |
| Precio objetivo sugerido | Acción concreta |
| Botones Comprar / Observar / Descartar | Cierre del ciclo de decisión |

---

## 5. Qué va en pestañas secundarias (no en la vista principal)

Estas pestañas están disponibles pero no interfieren con la decisión de 5 minutos:

| Pestaña | Contenido | Cuándo se usa |
|---------|-----------|---------------|
| Financieros Detallados | Estado de resultados completo, balance general, flujo de caja, ratios históricos | Análisis profundo (después de decidir "observar") |
| Llamadas de Resultados | Transcripciones o resúmenes de los últimos 8 trimestres | Validar qué dice la dirección |
| Documentos | 10-K, 10-Q, presentaciones de inversores | Verificación regulatoria |
| Comparables | Empresas del mismo sector con sus puntuaciones | Contexto relativo |
| Historial de Tesis | Versiones anteriores de la tesis del usuario | Ver cómo evolucionó su pensamiento |

---

## 6. Métricas MÁS IMPORTANTES (mostrar siempre)

Estas 10 métricas son las únicas que aparecen en la vista principal:

| Métrica | Formato | Qué le dice al usuario |
|---------|---------|------------------------|
| Precio actual | $XXX.XX | Precio de mercado hoy |
| Valor intrínseco estimado | $XXX.XX | Qué vale la empresa según el modelo DCF |
| Margen de seguridad | +X.X% o -X.X% | (Valor intrínseco - Precio) / Precio. El núcleo de Buffett |
| P/E | XX.X veces | Precio por dólar de beneficio. ¿Está cara la acción? |
| ROE | XX.X% | Rentabilidad sobre fondos propios. Calidad del negocio |
| ROIC | XX.X% | Rentabilidad sobre capital invertido. ¿Crea valor? |
| Deuda / Equity | X.X | Apalancamiento. Riesgo de quiebra en crisis |
| Flujo de Caja Libre | $XX B | Dinero real que genera el negocio |
| Crecimiento Ingresos 3Y | +X.X% | Tendencia del negocio |
| Crecimiento Beneficios 3Y | +X.X% | Tendencia de rentabilidad |

---

## 7. Qué métricas ELIMINAR (no aparecen en el MVP)

| Métrica eliminada | Razón |
|-------------------|-------|
| PEG ratio | Demasiado matizada para una decisión de 5 minutos; confunde más que ayuda |
| EV/EBITDA | Se solapa con P/FCF; P/FCF es más intuitiva para un inversor individual |
| Quick Ratio | Current Ratio es suficiente para evaluar liquidez |
| Margen bruto | Métrica operativa, no de decisión de inversión rápida |
| Rotación de inventario | Demasiado específica de sector |
| Consenso de analistas | No usamos opiniones de terceros; calculamos nuestro propio valor |
| RSI, MACD, Bandas de Bollinger | Somos inversores de largo plazo, no traders |
| Volatilidad implícita | Irrelevante para value investing |
| Short interest | Ruido de mercado a corto plazo |

---

## 8. Qué cálculos MOSTRAR

| Cálculo | Fórmula simplificada | Propósito |
|---------|---------------------|-----------|
| **Valor Intrínseco (DCF simplificado)** | FCF futuro descontado a tasa de descuento del usuario (default 10%) | Qué vale realmente la empresa |
| **Margen de Seguridad** | (Valor Intrínseco − Precio Actual) / Precio Actual | Cuánto margen de error hay |
| **Precio Objetivo Sugerido** | Valor Intrínseco × (1 − Margen de Seguridad Deseado) | A qué precio comprar con margen |
| **CAGR Ingresos 3Y** | (Ingresos año 3 / Ingresos año 0)^(1/3) − 1 | Tendencia de crecimiento |
| **CAGR Beneficios 3Y** | (Beneficio año 3 / Beneficio año 0)^(1/3) − 1 | Tendencia de rentabilidad |
| **ROIC vs WACC** | ROIC − WACC | Si la empresa crea o destruye valor (spread simple) |
| **Rango de Valor Justo** | Conservador / Base / Agresivo | Escenarios de valoración |

---

## 9. Qué GRÁFICOS MOSTRAR

| Gráfico | Descripción | Por qué |
|---------|-------------|---------|
| **Precio vs Valor Intrínseco (1 año)** | Línea de precio actual + línea horizontal de valor intrínseco estimado | Ver si el precio está por debajo del valor |
| **Ingresos y Beneficios (3 años)** | Barras pequeñas lado a lado por año | Tendencia del negocio de un vistazo |
| **P/E Histórico (5 años)** | Línea del P/E con bandas histórica | Ver si el múltiplo actual es alto o bajo para esta empresa |

---

## 10. Qué GRÁFICos NO MOSTRAR (nunca en el MVP)

| Gráfico eliminado | Razón |
|-------------------|-------|
| Velas (candlestick) intradía | Somos inversores de largo plazo, no traders |
| RSI, MACD, Estocástico | Indicadores técnicos sin valor para análisis fundamental |
| Bandas de Bollinger | Ruido de corto plazo |
| Mapa de calor sectorial | Distrae de la empresa individual |
| Flujo de opciones | Irrelevante para un inversor fundamental |
| Volumen de negociación por hora | No importa para decidir si una empresa vale la pena |

---

## 11. Sistema de Puntuación Total (0-100)

La puntuación resume todo el análisis en un número. Es la respuesta a "¿vale la pena invertir?".

### Fórmula

```
Puntuación Total = Valoración (30) + Calidad del Negocio (25) + Crecimiento (20) + Salud Financiera (15) + Tesis del Usuario (10)
```

### Desglose por componente

#### A. Valoración (30 puntos máximos)

| Variable | Peso | Cómo se puntúa | Por qué |
|----------|------|----------------|---------|
| Margen de Seguridad vs Valor Intrínseco | 15 pts | >30%: 15 | 20-30%: 10 | 10-20%: 5 | 0-10%: 2 | <0%: 0 | El concepto central de Buffett. Cuanto más barato respecto al valor, mejor. |
| P/E vs Promedio Sector | 10 pts | Por debajo del sector: 10 | En línea: 5 | Por encima: 0 | Comparación relativa inmediata. |
| P/FCF vs Promedio Sector | 5 pts | Por debajo del sector: 5 | En línea o por encima: 0 | El flujo de caja es más difícil de manipular que el beneficio neto. |

#### B. Calidad del Negocio (25 puntos máximos)

| Variable | Peso | Cómo se puntúa | Por qué |
|----------|------|----------------|---------|
| ROE | 8 pts | >15%: 8 | 10-15%: 5 | <10%: 0 | Rentabilidad sobre fondos propios. Buffett lo considera fundamental. |
| ROIC > WACC | 7 pts | Sí (spread positivo): 7 | No: 0 | Si el retorno sobre capital invertido supera el costo del capital, la empresa crea valor. |
| Deuda / Equity | 5 pts | <1.0: 5 | 1.0-2.0: 2 | >2.0: 0 | Apalancamiento excesivo es peligroso en crisis. |
| Current Ratio | 5 pts | >1.5: 5 | 1.0-1.5: 2 | <1.0: 0 | Capacidad para pagar obligaciones a corto plazo. |

#### C. Crecimiento (20 puntos máximos)

| Variable | Peso | Cómo se puntúa | Por qué |
|----------|------|----------------|---------|
| CAGR Ingresos 3Y | 10 pts | >10%: 10 | 5-10%: 5 | <5%: 0 | Un negocio que crece vale más con el tiempo. |
| CAGR Beneficios 3Y | 10 pts | >10%: 10 | 5-10%: 5 | <5%: 0 | El beneficio es lo que pertenece al accionista. |

#### D. Salud Financiera y Riesgo (15 puntos máximos)

| Variable | Peso | Cómo se puntúa | Por qué |
|----------|------|----------------|---------|
| Flujo de Caja Libre Positivo | 5 pts | Sí: 5 | No: 0 | Sin FCF, la empresa no puede crecer ni pagar dividendos sin endeudarse. |
| Dividendo consistente (si aplica) | 5 pts | Ha crecido o mantenido dividendo 3+ años: 5 | Recortó o no paga: 0 | Señal de disciplina de capital y salud financiera. |
| Sin señales rojas en llamadas de resultados | 5 pts | No hay problemas graves mencionados: 5 | Hay problemas operativos/legales graves: 0 | La dirección habla de problemas estructurales. |

#### E. Tesis y Convicción del Usuario (10 puntos máximos)

| Variable | Peso | Cómo se puntúa | Por qué |
|----------|------|----------------|---------|
| Tesis de inversión escrita | 5 pts | Sí: 5 | No: 0 | Si el usuario no puede explicar por qué compra, no debería comprar. |
| Precio objetivo definido | 3 pts | Sí: 3 | No: 0 | Sin precio de salida, no hay plan. |
| Condiciones de invalidación definidas | 2 pts | Sí: 2 | No: 0 | Saber cuándo vender es tan importante como saber cuándo comprar. |

### Bandas de puntuación

| Puntuación | Color | Veredicto | Acción sugerida |
|------------|-------|-----------|-----------------|
| 80-100 | 🟢 Verde | BARATA / EXCELENTE | Comprar (si hay capital disponible) |
| 60-79 | 🟡 Amarillo | RAZONABLE | Observar. Revisar en 30-60 días o comprar parcialmente |
| 40-59 | 🟠 Naranja | CARA / CAUTELA | No comprar. Esperar corrección de precio |
| 0-39 | 🔴 Rojo | DESCARTAR | No invertir. Pasar a otra empresa |

---

## 12. El Informe Final Generado por TryHard Investors

Formato PDF de 1-2 páginas. Estilo DLP Invest / GuruFocus / FinChat, pero simplificado para un inversor individual.

```
═════════════════════════════════════════════════════════════════
                    TRYHARD INVESTORS
              INFORME DE INVERSIÓN — [TICKER]
                    [Fecha de generación]
═════════════════════════════════════════════════════════════════

📊 EVALUACIÓN GENERAL
─────────────────────────────────────────────────────────────────
Puntuación total: 78 / 100
Estado: RAZONABLE
Recomendación del modelo: OBSERVAR

Empresa: Apple Inc. (AAPL)
Sector: Tecnología | Industria: Hardware
Precio actual: $187.30
Capitalización de mercado: $2.9 billones
Precio diferido 15 minutos

═════════════════════════════════════════════════════════════════

🟢 SALUD FINANCIERA
─────────────────────────────────────────────────────────────────
Métrica                    Valor        Evaluación
─────────────────────────────────────────────────────────────────
P/E                        28.4×        Promedio sector
ROE                        45.2%        Excelente
ROIC                       32.1%        Crea valor
Deuda / Equity             1.4×         Moderado
Current Ratio              1.3×         Aceptable
Flujo de Caja Libre        $95B         Positivo y sólido

═════════════════════════════════════════════════════════════════

📈 PUNTOS FUERTES
─────────────────────────────────────────────────────────────────
• Segmento de servicios con márgenes >70% y crecimiento recurrente.
• Flujo de caja libre consistente y elevado ($95B anuales).
• Balance sólido con capacidad para reinvertir y recomprar acciones.
• Ecosistema cerrado con alta retención de clientes.

═════════════════════════════════════════════════════════════════

⚠️ RIESGOS
─────────────────────────────────────────────────────────────────
• Dependencia del iPhone para una parte significativa del ingreso.
• Riesgo regulatorio antimonopolio en EE.UU. y UE.
• Sensibilidad al consumo discrecional en una recesión.
• Valoración no es barata (P/E por encima del promedio histórico).

═════════════════════════════════════════════════════════════════

💰 VALOR INTRÍNSECO
─────────────────────────────────────────────────────────────────
Modelo: DCF simplificado
Tasa de descuento: 10%
Crecimiento perpetuo: 2.5%

Valor intrínseco estimado: $220.00
Precio actual: $187.30
Margen de seguridad: +17.4%

Rango de valor justo:
• Conservador: $190.00
• Base: $220.00
• Agresivo: $260.00

═════════════════════════════════════════════════════════════════

📊 VALORACIÓN
─────────────────────────────────────────────────────────────────
Métrica        Empresa    Promedio Sector    Evaluación
─────────────────────────────────────────────────────────────────
P/E            28.4×      24.1×              Caro vs sector
P/B            45.2×      12.3×              Muy caro vs sector
P/FCF          25.1×      22.8×              Ligeramente caro

═════════════════════════════════════════════════════════════════

📈 CRECIMIENTO
─────────────────────────────────────────────────────────────────
Métrica              CAGR 3Y        Evaluación
─────────────────────────────────────────────────────────────────
Ingresos             +8.4%          Moderado
Beneficio Neto       +12.1%         Sólido
Flujo de Caja Libre  +6.2%          Estable

═════════════════════════════════════════════════════════════════

📉 ANÁLISIS TÉCNICO
─────────────────────────────────────────────────────────────────
(Toda esta sección es de referencia, no señal de trading)

Tendencia actual (50 días): Alcista
Precio vs promedio 200 días: +8.0% (por encima)
Soporte aproximado: $175.00
Resistencia aproximada: $200.00

Nota: TryHard Investors es una herramienta de análisis fundamental.
Este análisis técnico es complementario y no una recomendación de operación.

═════════════════════════════════════════════════════════════════

📰 NOTICIAS RELEVANTES
─────────────────────────────────────────────────────────────────
Fecha         Título                                          Sentimiento
─────────────────────────────────────────────────────────────────
2 oct 2026    Resultados Q3 superan expectativas              Positivo
15 sep 2026   Lanzamiento de nuevos servicios de IA           Neutral
5 ago 2026    Investigación regulatoria en la UE              Negativo

═════════════════════════════════════════════════════════════════

🎯 PRECIO OBJETIVO
─────────────────────────────────────────────────────────────────
Precio objetivo del modelo (con margen de seguridad 20%): $176.00
Precio objetivo del usuario (desde su tesis): $250.00
Distancia desde precio actual: -6.0% (modelo) | +33.5% (usuario)

═════════════════════════════════════════════════════════════════

🟢 VEREDICTO FINAL
─────────────────────────────────────────────────────────────────
Puntuación: 78 / 100 — RAZONABLE

Conclusión:
Apple es un negocio excelente con margen de seguridad moderado (+17%).
La valoración no es barata comparada con su sector, pero la calidad
del negocio justifica un múltiplo superior. No es una compra urgente
a precio actual, pero merece seguimiento.

Acción sugerida:
[ ] Comprar ahora        [ ] Añadir a Watchlist        [ ] Descartar
[ ] Esperar caída a $176 (precio objetivo del modelo)

─────────────────────────────────────────────────────────────────
TESIS DEL USUARIO (versión 3 — actualizada hace 30 días)
─────────────────────────────────────────────────────────────────
"Apple tiene margen de servicios..." [texto completo]

Condiciones de venta: P/E > 35 o caída de servicios >20% interanual.
Invalidación: Pierde cuota en servicios por 2 trimestres consecutivos.

─────────────────────────────────────────────────────────────────
Informe generado por TryHard Investors — [Fecha]
Datos de mercado diferidos 15 minutos. No es asesoramiento financiero.
═════════════════════════════════════════════════════════════════
```

---

## 13. Qué funcionalidades NO son necesarias para el MVP de esta pantalla

| Funcionalidad | Decisión | Razón |
|---------------|----------|-------|
| Múltiples watchlists | Eliminar | Una lista simple basta |
| Alertas técnicas (RSI, MACD) | Eliminar | No somos traders |
| Pagos / Stripe | Posponer a V2 | Primero validar que el análisis vale algo |
| MFA obligatorio | Opcional | Fricción de onboarding |
| Exportación masiva / API | Posponer | El usuario es uno solo |
| App móvil nativa | Eliminar del MVP | Web responsive basta |
| Historial de portafolio y TWRR | Posponer a V2 | Secundario frente a la decisión de compra |
| IA para redactar tesis | Eliminar | El usuario debe escribir su propio razonamiento |
| Conexión a brókeres / ejecución | Nunca | No somos bróker |
| Compartir tesis públicamente | Eliminar | Herramienta individual |
| Datos de criptoactivos | Eliminar | Fuera de alcance inicial |

---

## 14. Cómo debería sentirse el usuario

- **Claridad inmediata:** En 3 segundos sabe si la acción parece barata, razonable o cara.
- **Sin abrumo:** Solo 10 métricas principales. No 50.
- **Confianza institucional:** Acceso a DCF, margen de seguridad, y ROIC sin ser un experto en finanzas.
- **Calma:** Sin colores de alerta constante, sin sonidos, sin presión para operar.
- **Propiedad:** La tesis es suya. Puede editarla, versionarla, cerrarla.
- **Acción clara:** Al final sabe exactamente qué hacer: Comprar, Observar, o Descartar.

---

**Fin de la especificación.**

Este documento define la pantalla COMPANY ANALYSIS como el corazón absoluto de TryHard Investors. No se ha generado código, componentes ni pantallas reales. Es la referencia para el agente Frontend Engineer (implementación de esta pantalla) y el Backend Engineer (endpoints de empresa, fundamentales, valoración y tesis).
