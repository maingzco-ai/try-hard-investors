# Especificación de Producto — Análisis de Empresas (V1)

TryHard Investors — Funcionalidad más importante del producto.
Autores: Product Manager, UI/UX Designer, Software Architect.
Estado: Especificación de producto y diseño (sin código).
Fecha: 2026-11-01.

---

## 1. Resumen ejecutivo (Product Manager)

### Problema que resuelve

El inversor individual necesita decidir si comprar, mantener o vender una acción. Hoy debe saltar entre 3-4 herramientas: TradingView para el gráfico, Yahoo Finance o Google Finance para el precio, GuruFocus o Seeking Alpha para fundamentales, y una hoja de cálculo o Notion para escribir por qué lo compró. No hay un solo lugar donde el precio, el gráfico, los fundamentales y la tesis de inversión personal coexistan conectados al portafolio.

Análisis de Empresas resuelve esto: una sola pantalla donde el inversor ve el precio y gráfico del activo, los 10-12 fundamentales que realmente importan, y escribe su propia tesis de inversión vinculada directamente a ese activo y a su portafolio.

### Usuario ideal

Inversor individual, 25-45 años, técnico, que gestiona su propio portafolio en uno o más brókeres, invierte a medio/largo plazo, y quiere dejar constancia escrita de por qué compró cada activo para no vender por pánico ni comprar por euforia.

### Diferenciación vs. competencia

| Dimensión | GuruFocus | FinChat | TryHard Investors |
|-----------|-----------|---------|-------------------|
| Enfoque | Datos fundamentales densos, estilo "guru" | Transcripciones de llamadas de resultados, Q&A con IA | Decisión de inversión individual: precio + gráfico + tesis + portafolio |
| Cantidad de métricas | 100+ (abrumador) | ~20-30 centradas en transcripciones | 10-12 esenciales (claro y accionable) |
| Tesis de inversión del usuario | No | No (solo artículos de terceros) | Sí, vinculada al activo y con historial de versiones |
| Conexión al portafolio del usuario | No | No | Sí, la análisis afecta directamente a posiciones propias |
| Alertas fundamentales | Limitadas | No | Sí (P/E cruza umbral, dividendos, resultados trimestrales) |
| Exportación de datos | No | No | Sí (CSV, JSON, API propia en V2) |
| Precio para individuo | Suscripción anual cara | Suscripción | Freemium, accesible |

**Diferenciador clave:** GuruFocus te dice qué piensan los "gurus". FinChat te dice qué dijeron los ejecutivos en una llamada. TryHard Investors te ayuda a registrar qué piensas tú, por qué lo compraste, y bajo qué condiciones lo venderías — todo conectado a tu dinero real.

---

## 2. Flujo completo de usuario (UI/UX Designer)

### Flujo principal (Happy Path)

```
1. Descubrimiento del activo
   └─ Desde Dashboard, Watchlist, Portfolio o Buscador global
      └─ Usuario clica en un ticker (ej. AAPL)

2. Pantalla de Análisis de Empresa
   └─ Header: nombre, ticker, precio, variación del día, gráfico sparkline
   └─ Pestañas: Resumen | Financieros | Tesis | Eventos | Comparar

3. Pestaña Resumen (vista por defecto)
   └─ Tarjeta de precio actual con gráfico intradía
   └─ Métricas esenciales en cuadrícula (P/E, ROE, Dividend Yield, etc.)
   └─ Descripción de la empresa y sector
   └─ Botones de acción: Seguir | Agregar a portafolio | Crear alerta | Escribir tesis

4. Escritura de tesis (V1)
   └─ Usuario clica "Escribir tesis"
   └─ Formulario: por qué comprar, condiciones de venta, precio objetivo, stop loss
   └─ Guardar → la tesis queda vinculada al activo y visible en su detalle

5. Seguimiento continuo
   └─ El usuario vuelve periódicamente a revisar si la tesis sigue vigente
   └─ Recibe recordatorio por email/push si configuró revisión de tesis
   └─ Si un fundamental cruza un umbral (ej. P/E > 35), recibe alerta
```

### Flujos alternativos

| Origen | Destino | Contexto que llega |
|--------|---------|-------------------|
| Watchlist | Análisis de empresa | Activo ya seguido; mostrar botón "Dejar de seguir" |
| Portfolio | Análisis de empresa | Mostrar posición del usuario: cantidad, precio promedio, rendimiento de esa posición |
| Buscador global | Análisis de empresa | Búsqueda libre por ticker o nombre de empresa |
| Alerta disparada | Análisis de empresa | Abrir directamente al activo que activó la alerta |
| Tesis del usuario | Análisis de empresa | Abrir el activo asociado a una tesis escrita previamente |

---

## 3. Qué verá el usuario (UI/UX Designer)

### Estructura visual de la pantalla

La pantalla se divide en tres zonas en desktop:

**Zona superior (Header fijo, 80px):**
- Atrás (← Dashboard / Watchlist / Portfolio)
- Nombre de la empresa + Ticker (grande)
- Precio actual + variación del día (chip verde/rojo)
- Botón de acción principal: "Seguir" o "Dejar de seguir" (estado toggle)
- Menú de tres puntos: Agregar a portafolio, Crear alerta, Compartir tesis (V2)

**Zona principal (grid responsivo):**

```
┌─────────────────────────────────────────────────────────────────┐
│  Empresa                    $187.30   +1.2%   [ Seguir ⋮ ]      │
├─────────────────┬───────────────────────────────────────────────┤
│                 │  Pestañas: Resumen │ Financieros │ Tesis      │
│  Sidebar        ├───────────────────────────────────────────────┤
│  (móvil: abajo) │                                               │
│                 │  [ GRÁFICO PRINCINAL: 1D/1W/1M/3M/1Y/5Y ]    │
│                 │                                               │
│                 │  Precio objetivo: $220   Stop: $160          │
│                 │                                               │
│                 │  ┌──────────┬──────────┬──────────┬─────────┐ │
│                 │  │ P/E      │ ROE      │ Div. Yld │ Cap. M. │ │
│                 │  │ 28.4×    │ 45.2%    │ 0.5%     │ $2.9T   │ │
│                 │  └──────────┴──────────┴──────────┴─────────┘ │
│                 │                                               │
│                 │  Descripción: Apple diseña...                 │
│                 │  Sector: Tecnología │ Industria: Hardware     │
│                 │                                               │
│                 │  [ Escribir tesis ] [ Ver mi tesis ]          │
│                 │                                               │
│                 │  Eventos próximos:                            │
│                 │  • Resultados Q3: 31 oct 2026                 │
│                 │  • Ex-dividendo: 10 nov 2026                  │
│                 └───────────────────────────────────────────────┘
└─────────────────────────────────────────────────────────────────┘
```

### Pestaña: Resumen

**Elementos de arriba a abajo:**

1. **Encabezado de empresa:** Logo (o letra del ticker en círculo), nombre legal, ticker, país, sector, industria, número de empleados, descripción en 2-3 líneas.
2. **Precio y gráfico:** Precio grande, variación del día con chip de color, gráfico de línea del día actual (intradía), selector de timeframe rápido (1D, 1W, 1M, 3M, 1Y, 5Y, Todo).
3. **Métricas esenciales (cuadrícula de 4 columnas en desktop, 2 en tablet, 1 en móvil):** Cada métrica es una tarjeta con etiqueta, valor grande, y variación si aplica.
4. **Tesis de inversión (si existe):** Tarjeta destacada con extracto de la tesis del usuario, precio objetivo, stop loss, fecha de última revisión, botón "Editar tesis".
5. **Si no existe tesis:** Botón primario "Escribir tu primera tesis" con texto explicativo: "Registra por qué compras este activo y bajo qué condiciones lo venderías."
6. **Eventos corporativos próximos:** Lista horizontal scrollable con fecha y tipo (Resultados trimestrales, Junta de accionistas, Ex-dividendo, Split).

### Pestaña: Financieros (V1)

**Cuatro sub-secciones:**

1. **Valoración:** P/E, P/B, P/S, EV/EBITDA, PEG ratio. Cada uno con su valor actual y el promedio del sector para comparar (chip: "Por encima del sector" / "Por debajo del sector").
2. **Rentabilidad:** ROE, ROA, Margen de beneficio, Margen operativo, ROIC.
3. **Salud financía:** Deuda/Equity, Ratio corriente, Flujo de caja libre, Capital de trabajo.
4. **Dividendos y crecimiento:** Dividend yield, Payout ratio, Crecimiento de ingresos (1Y, 3Y), Crecimiento de beneficios (1Y, 3Y).

Cada métrica tiene un icono de información (tooltip) que explica qué mide y por qué importa para un inversor individual.

### Pestaña: Tesis (V1)

**Vista de tesis existente:**
- Texto completo de la tesis dividida en: "Por qué comprar", "Condiciones de venta", "Precio objetivo", "Stop loss".
- Historial de versiones: "Versión 3 — editada hace 14 días" con diff visual de lo que cambió.
- Botón: "Revisar tesis ahora" (marca como revisada, reprograma recordatorio).
- Botón: "Editar tesis".

**Vista de creación/edición:**
- Formulario de una sola columna.
- Campos: Ticker (solo lectura), Tesis (texto rico, 10+ líneas), Precio objetivo (input numérico), Stop loss (input numérico), Condiciones de venta (texto), Fecha de revisión sugerida (select: 30/60/90 días o personalizada).
- Botones: "Guardar tesis" (primario), "Cancelar" (secundario), "Eliminar tesis" (peligro, solo en edición).

---

## 4. Métricas que aparecerán (diseño de contenido)

### Métricas principales (siempre visibles en Resumen)

| Métrica | Formato | Qué le dice al usuario | Fuente |
|---------|---------|------------------------|--------|
| Precio actual | $XXX.XX | Precio de mercado en tiempo real o diferido | Proveedor de datos de mercado |
| Variación día | +X.X% (chip verde/rojo) | Si ganó o perdió hoy | Proveedor de datos |
| Variación periodo | +X.X% (1M, 1Y, etc.) | Tendencia reciente | Proveedor de datos |
| Capitalización de mercado | $X.X T / B / M | Tamaño de la empresa | Proveedor de datos |
| P/E | XX.X veces | Cuánto paga por cada dólar de beneficio | Proveedor de fundamentales |
| ROE | XX.X% | Rentabilidad sobre fondos propios | Proveedor de fundamentales |
| Dividend Yield | X.X% | Retorno por dividendo anual | Proveedor de fundamentales |
| Deuda/Equity | X.X | Apalancamiento de la empresa | Proveedor de fundamentales |
| Flujo de caja libre | $X.X B | Efectivo generado tras inversiones | Proveedor de fundamentales |
| Beta | X.X | Volatilidad vs. mercado | Proveedor de fundamentales |
| Rango 52 semanas | $X.XX - $X.XX | Mínimo y máximo del año | Proveedor de datos |

### Métricas secundarias (pestaña Financieros)

| Métrica | Formato | Comparativa |
|---------|---------|-------------|
| P/B | veces | vs. promedio sector |
| P/S | veces | vs. promedio sector |
| EV/EBITDA | veces | vs. promedio sector |
| Margen de beneficio | % | vs. promedio sector |
| ROA | % | vs. promedio sector |
| Ratio corriente | veces | Umbral saludable > 1.5 |
| Crecimiento ingresos 1Y | % | vs. año anterior |
| Crecimiento beneficios 1Y | % | vs. año anterior |
| Payout ratio | % | Sostenibilidad del dividendo |

### Diseño de cada tarjeta de métrica

```
┌─────────────────────────────┐
│ P/E                         │  ← Etiqueta (gris secundario, mayúsculas)
│ 28.4×                       │  ← Valor (grande, negrita)
│ Por encima del sector       │  ← Contexto (chip verde/rojo/gris)
│                             │
│   ▬▬▬▬▬▬▬▬▬▬▬▬▬▬           │  ← Mini barra comparativa vs. sector
│   Empresa ──────●───── Sector│
└─────────────────────────────┘
```

---

## 5. Diferenciación vs. GuruFocus y FinChat (Product Manager)

### vs. GuruFocus

GuruFocus es una base de datos fundamental masiva orientada al value investing institucional. Muestra 100+ métricas, carteras de gurús famosos, y tiene una interfaz densa de tablas.

**Qué hace TryHard Investors diferente:**

1. **Menos es más:** Mostramos 10-12 métricas esenciales, no 100. Cada métrica viene con una explicación en una línea de por qué importa al inversor individual.
2. **Tesis propia vinculada:** GuruFocus no deja escribir tu tesis. Aquí la tesis es centro de la pantalla, no una nota escondida.
3. **Portafolio conectado:** GuruFocus es solo lectura de datos. Aquí el análisis está vinculado a tus posiciones reales: ves cuánto tienes, a qué precio compraste, y si la tesis original sigue vigente.
4. **Diseño para no-institucionales:** Interfaz limpia, mobile-first, sin tablas infinitas ni jerga de "guru" sin explicar.

### vs. FinChat

FinChat se centra en transcripciones de llamadas de resultados (earnings calls) y Q&A con IA sobre lo que dijeron ejecutivos. Es potente para investigación institucional pero sobrecargado para un inversor individual que solo quiere saber si comprar.

**Qué hace TryHard Investors diferente:**

1. **Decisión, no investigación de transcripciones:** FinChat te lee la llamada de resultados. TryHard Investors te ayuda a decidir si compras, a qué precio, y bajo qué condiciones vendes.
2. **Tesis vinculada al precio y al portafolio:** FinChat no sabe qué tienes en tu portafolio ni a qué precio compraste. Aquí todo está conectado.
3. **Alertas fundamentales, no solo de precio:** FinChat alerta de nuevas transcripciones. Aquí alertas cuando el P/E cruza un umbral, cuando hay resultados trimestrales, o cuando toca revisar tu tesis.
4. **Exportación y API:** El usuario puede llevarse sus datos (CSV, JSON). FinChat es un jardín cerrado.

---

## 6. Especificación de datos y API (Software Architect)

### Modelo de datos (resumen)

```
empresa (tabla maestra de activos)
├── id (UUID, PK)
├── ticker (string, único, mayúsculas)
├── nombre (string)
├── sector (string)
├── industria (string)
├── pais (string)
├── descripcion (text)
├── empleados (integer)
├── moneda (string, default USD)
├── creado_en (timestamp)
└── actualizado_en (timestamp)

precio_mercado (caché de precios, TTL corto)
├── empresa_id (FK)
├── precio (decimal)
├── variacion_dia (decimal)
├── variacion_periodo (decimal)
├── volumen (bigint)
├── capitalizacion (decimal)
├── rango_52_semanas_min (decimal)
├── rango_52_semanas_max (decimal)
├── timestamp (timestamp)
└── proveedor (string)

fundamentales (instantáneas trimestrales/anuales)
├── empresa_id (FK)
├── periodo (string, ej. "2026-Q2" o "2026-A")
├── pe_ratio (decimal)
├── pb_ratio (decimal)
├── roe (decimal)
├── roa (decimal)
├── deuda_equity (decimal)
├── ratio_corriente (decimal)
├── flujo_caja_libre (decimal)
├── dividend_yield (decimal)
├── payout_ratio (decimal)
├── crecimiento_ingresos_1y (decimal)
├── crecimiento_beneficios_1y (decimal)
├── beta (decimal)
├── creado_en (timestamp)

tesis_inversion (V1)
├── id (UUID, PK)
├── empresa_id (FK)
├── usuario_id (FK)
├── texto (text)
├── precio_objetivo (decimal, nullable)
├── stop_loss (decimal, nullable)
├── condiciones_venta (text, nullable)
├── version (integer, default 1)
├── fecha_ultima_revision (timestamp, nullable)
├── creado_en (timestamp)
└── actualizado_en (timestamp)

alertas_fundamentales (V1)
├── id (UUID, PK)
├── empresa_id (FK)
├── usuario_id (FK)
├── tipo (enum: pe_ratio, dividend_yield, precio, resultados_trimestrales, revision_tesis)
├── umbral (decimal, nullable)
├── operador (enum: mayor_que, menor_que, igual_que)
├── activo (boolean, default true)
├── canal (enum: email, push_web, webhook)
├── creado_en (timestamp)
```

### API endpoints (REST, versión /api/v1/)

| Endpoint | Método | Descripción | Autenticación |
|----------|--------|-------------|---------------|
| `/empresas/{ticker}` | GET | Obtener empresa con precio, fundamentales y tesis del usuario | Requerida |
| `/empresas/{ticker}/grafico` | GET | Datos de serie temporal para gráfico (timeframe configurable) | Requerida |
| `/empresas/{ticker}/fundamentales` | GET | Histórico de fundamentales por periodo | Requerida |
| `/empresas/{ticker}/tesis` | GET | Obtener tesis del usuario para esta empresa | Requerida |
| `/empresas/{ticker}/tesis` | POST | Crear o actualizar tesis | Requerida |
| `/empresas/{ticker}/tesis` | DELETE | Eliminar tesis | Requerida |
| `/empresas/{ticker}/tesis/versiones` | GET | Historial de versiones de tesis | Requerida |
| `/empresas/buscar` | GET | Búsqueda de empresas por ticker o nombre | Requerida |
| `/empresas/populares` | GET | Lista de empresas más seguidas por usuarios | Pública |

### Consideraciones de arquitectura

1. **Datos de mercado:** No construimos infraestructura de datos desde cero. Nos integramos con un proveedor externo (Polygon.io, Twelve Data, Finnhub o similar) vía API. Los precios se cachean en Redis con TTL de 60 segundos (tiempo real) o 15 minutos (diferido, según plan).
2. **Fundamentales:** Se actualizan una vez al día (o por trimestre cuando se publican resultados). Almacenamos instantáneas en PostgreSQL para no depender del proveedor en cada carga de página.
3. **Tesis:** Es dato del usuario, crítico. Se guarda en PostgreSQL con versionado (cada edición crea una nueva versión, no se sobrescribe).
4. **Caché:** Los datos de empresa (descripción, sector) cambian poco. Se cachean en Redis con TTL de 24 horas.
5. **Rate limiting:** Límites por usuario y por IP para llamadas a proveedores externos de datos.
6. **Búsqueda:** Índice de texto sobre ticker y nombre. Para V1, búsqueda simple con `ILIKE` en PostgreSQL. Para V2, migrar a Elasticsearch o Algolia si el catálogo crece.

### Seguridad y privacidad

- La tesis de inversión es dato privado del usuario. Nunca se expone públicamente sin consentimiento explícito (V2: compartir tesis de solo lectura mediante enlace).
- Los fundamentales son datos públicos de mercado; no requieren protección especial más allá de rate limiting.
- Todos los endpoints requieren JWT válido excepto búsqueda pública y detalles básicos de empresa (sin tesis ni portafolio).

### Escalabilidad

- Monolito modular: el módulo de `empresas` es un dominio separado dentro del backend. Puede extraerse a servicio propio si el catálogo supera 10,000 activos o el tráfico de gráficos crece significativamente.
- Lecturas intensivas: usuarios consultan análisis de empresas más a menudo que escriben tesis. Se prioriza caché de lectura y réplicas de lectura de PostgreSQL.

---

## 7. Métricas de éxito del funcionalidad (Product Manager)

| Métrica | Objetivo V1 | Cómo se mide |
|---------|-------------|--------------|
| Usuarios que escriben ≥1 tesis | 40% de usuarios activos | Evento "tesis_creada" |
| Tesis revisadas en los últimos 90 días | 60% de tesis creadas | Evento "tesis_revisada" |
| Tiempo en pantalla de análisis | > 90 segundos promedio | Analytics de página |
| Usuarios que agregan activo a portafolio desde el análisis | 25% de visitas a análisis | Evento "agregar_a_portafolio" |
| Alertas fundamentales creadas | 15% de usuarios activos | Evento "alerta_creada" |
| Tasa de retención a 30 días (usuarios que volvieron a ver un análisis) | 40% | Cohort analysis |

---

## 8. Criterios de aceptación (QA)

1. **Carga de empresa:** Al entrar a `/empresas/{ticker}`, el usuario ve nombre, precio, gráfico y las 10 métricas principales en menos de 2 segundos.
2. **Tesis:** El usuario puede crear, editar y eliminar una tesis para cualquier empresa. La tesis persiste y se muestra al volver a la empresa.
3. **Métricas comparativas:** Cada métrica en la pestaña Financieros muestra el valor de la empresa y una comparación visual contra el promedio del sector.
4. **Mobile:** En pantallas < 768px, la navegación por pestañas funciona con swipe horizontal y el gráfico se adapta al ancho completo.
5. **Exportación:** El usuario puede exportar los fundamentales de una empresa a CSV desde la pantalla de análisis (V1: solo lectura, V2: API).

---

**Fin de la especificación.**

Este documento es la referencia de producto para el diseño y la implementación de la funcionalidad de Análisis de Empresas. No se ha generado código, componentes ni pantallas. El siguiente paso es pasar este documento al agente Frontend Engineer (implementación de UI) y Backend Engineer (endpoints y modelo de datos).