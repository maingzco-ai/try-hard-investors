# Especificación de Núcleo — TryHard Investors (Análisis Fundamental Primero)

Este documento reemplaza el enfoque anterior centrado en portfolio management. El núcleo del producto es el análisis de empresas para decidir si invertir o no.

Estado: Especificación de producto (sin código).
Fecha: 2026-11-01.

---

## 1. Propuesta de valor

TryHard Investors ayuda al inversor individual a responder: **¿Esta empresa vale más de lo que cuesta hoy, y por qué?**

No es un terminal de trading, no es un gestor de portafolios, no es una red social. Es una herramienta de análisis fundamental que combina datos de la empresa, voz de la dirección (llamadas de resultados) y la propia tesis del usuario en una sola pantalla.

---

## 2. Pantalla principal

**Análisis de Empresa.** Contiene: precio y gráfico, fundamentales clave, resumen de llamadas de resultados, tesis de inversión del usuario, valoración (valor intrínseco, margen de seguridad), y botón para generar informe de inversión.

---

## 3. Funcionalidad del 80% del uso

Buscar empresa → leer fundamentales y llamadas de resultados → escribir/revisar tesis → ver valoración → generar informe.

---

## 4. Datos necesarios (V1)

Identificación, precio y mercado, fundamentales (4 trimestres + anuales), llamadas de resultados (últimos 4), valoración (cálculo interno), tesis del usuario.

---

## 5. Métricas clave

Precio actual, valor intrínseco, margen de seguridad %, P/E, ROE, ROIC, Deuda/Equity, FCF, crecimiento ingresos 1Y/3Y, crecimiento beneficios 1Y/3Y, Dividend yield, Beta.

---

## 6. Cálculos del MVP

Valor intrínseco (DCF simplificado), margen de seguridad, CAGR ingresos/beneficios, ROIC, precio objetivo sugerido.

---

## 7. Informe generado

**Informe de Inversión (PDF):** resumen ejecutivo, fundamentales clave, valoración con supuestos, tesis del usuario, resumen de llamadas de resultados, riesgos, fecha y versión.

---

## 8. Funcionalidades NO necesarias para el MVP

Portfolio management con TWRR/MWRR, múltiples watchlists, alertas técnicas, pagos Stripe, MFA obligatorio, exportación masiva, API pública, app móvil nativa, historial de rendimiento, IA para tesis, criptoactivos, ejecución de órdenes, compartir tesis públicamente.

---

## 9. Relación con Portfolio (secundario)

El portfolio existe para hacer seguimiento de las decisiones ya tomadas. No es el punto de entrada. El usuario llega al portfolio después de decidir comprar.

---

**Fin de la especificación de núcleo.**
