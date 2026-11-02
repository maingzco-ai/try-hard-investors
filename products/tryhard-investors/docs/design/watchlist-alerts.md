# Especificación de Producto — Watchlist y Alertas

TryHard Investors — Módulos de seguimiento y notificación.
Autores: Product Manager, UI/UX Designer, Principal Investor, Software Architect.
Estado: Especificación de producto y diseño (sin código).
Fecha: 2026-11-01.

---

## 1. Resumen ejecutivo

### Qué son Watchlist y Alertas

**Watchlist** no es una lista de tickers. Es un sistema de seguimiento activo donde el inversor organiza activos por estrategia, tesis o intención, y ve contexto de decisión en tiempo real: precio, variación, distancia a objetivo, estado de tesis vinculada, y alertas asociadas.

**Alertas** no son notificaciones de precio genéricas. Es un sistema de disparo contextual que conecta el movimiento del mercado con la tesis de inversión del usuario: "AAPL cayó 8% y tu tesis dice comprar bajo $170" o "TSLA cruzó su media móvil de 200 días al alza".

Ambos módulos conectan directamente con Portfolio Management y Análisis de Empresas. Ver un activo en watchlist debe llevar al usuario a decidir: ¿lo agrego al portafolio? ¿Actualizo mi tesis? ¿Creo una alerta?

---

## 2. Problemas que resuelve

### Problema 1: Watchlists sin contexto

El inversor sigue 20 activos en Yahoo Finance o TradingView, pero no recuerda por qué los siguió. No ve si ya los tiene en portafolio, no ve su tesis, no ve cuánto tiempo llevan en la lista, ni si su tesis original sigue vigente.

### Problema 2: Alertas desconectadas de la decisión

La mayoría de apps avisan "AAPL alcanzó $190", pero no dicen: "tu stop loss está en $185" o "tu tesis dice vender si supera $200". La alerta es ruido sin contexto de decisión.

### Problema 3: No hay recordatorio de revisión de tesis

El inversor escribe una tesis y nunca vuelve a leerla hasta que es tarde. No hay sistema que le diga: "hace 90 días escribiste por qué compraste AAPL; revisa si sigue vigente".

### Problema 4: Watchlists estáticas y sin estrategia

Una watchlist mezclada de acciones, ETFs y cripto sin agrupación por intención (dividendos, crecimiento, especulación, oportunidades) hace imposible revisar con criterio.

---

## 3. Errores que cometen los competidores

### TradingView

- **Alertas caras y limitadas:** solo un puñado de alertas en el plan gratuito; las avanzadas requieren suscripción anual cara.
- **Desconectado del portafolio:** no sabe si ya posees el activo ni a qué precio compraste.
- **Sin tesis:** no hay concepto de "por qué seguí este activo".
- **No hay webhooks ni API personal** en planes accesibles para el inversor individual.

### Yahoo Finance

- **Watchlist es solo una lista de tickers:** sin notas, sin tesis, sin agrupación por estrategia, sin rendimiento desde que se agregó.
- **Alertas básicas:** solo precio, sin indicadores técnicos ni fundamentales.
- **Interfaz cargada de publicidad:** ruido visual que distorsiona la decisión de inversión.

### Seeking Alpha

- **Enfoque en artículos, no en seguimiento:** la watchlist es secundaria frente al contenido pagado.
- **Sin conexión a portafolio propio:** no sabe cuánto tienes ni a qué precio.
- **Muro de pago:** gran parte de la utilidad está detrás de suscripción cara.

### GuruFocus

- **Sin sistema de alertas propio:** es un repositorio de datos, no una herramienta de seguimiento activo.
- **Sin tesis de usuario:** todo es datos de terceros, no registro de decisión personal.

### Lo que TryHard Investors hace diferente

| Característica | TradingView | Yahoo Finance | Seeking Alpha | GuruFocus | TryHard Investors |
|----------------|-------------|---------------|---------------|-----------|-------------------|
| Watchlists múltiples por estrategia | Limitado | Una sola | Limitada | No | **Sí, ilimitadas** |
| Tesis vinculada al activo seguido | No | No | No | No | **Sí** |
| Alerta vinculada a tesis/stop loss | No | No | No | No | **Sí** |
| Recordatorio de revisión de tesis | No | No | No | No | **Sí** |
| Ver portafolio desde watchlist | No | No | No | No | **Sí** |
| Rendimiento desde que se agregó | No | No | No | No | **Sí** |
| Alertas técnicas + fundamentales | Pago caro | Básico | No | No | **Sí (V1)** |
| Webhooks / API personal | Pago caro | No | No | No | **Sí (V2)** |
| Exportar watchlist a CSV/JSON | No | No | No | No | **Sí** |

---

## 4. Flujo completo de usuario

### 4.1 Flujo de alta a watchlist

```
1. Usuario descubre un activo (desde Análisis de Empresas, buscador, o recomendación)
2. Clica "Seguir" o estrella (⭐)
3. Sistema pregunta: "¿A qué watchlist deseas agregarlo?"
   - Opciones: watchlists existentes + "Crear nueva watchlist"
4. Usuario selecciona watchlist (ej. "Oportunidades de valor")
5. Opcional: sistema sugiere crear una alerta de precio o tesis
6. Activo aparece en la watchlist con estado "Seguido"
7. Si el activo ya está en el portafolio del usuario, se muestra etiqueta "En portafolio"
```

### 4.2 Flujo de creación de alerta

```
1. Desde watchlist, Análisis de Empresas, o detalle de posición, clica "Crear alerta"
2. Selecciona tipo de alerta:
   - Precio (alcanzar X, subir/bajar X%)
   - Técnico (RSI > 70, cruce de medias, MACD)
   - Fundamental (P/E > X, resultado trimestral, dividendo)
   - Noticia (cambio de analista, reporte de ganancias)
   - Tesis (recordatorio de revisión en X días)
3. Configura umbral y condición
4. Selecciona canal de notificación: email, push web, webhook (V2)
5. Opcional: vincula alerta a una tesis existente
6. Guarda alerta → aparece en "Mis alertas" y como chip en el activo
7. Cuando se dispara: notificación con contexto (precio actual, tesis vinculada, gráfico rápido, botón "Ver análisis")
```

### 4.3 Flujo de respuesta a alerta disparada

```
1. Usuario recibe notificación (email/push/webhook)
2. Clica en la notificación → abre Análisis de Empresa del activo
3. Ve: precio actual, gráfico, su tesis (si existe), posición en portafolio (si la tiene), alerta que se disparó
4. Acciones disponibles:
   - "Desactivar alerta"
   - "Reprogramar alerta"
   - "Agregar a portafolio"
   - "Actualizar tesis"
   - "No hacer nada por ahora"
5. Sistema registra la interacción (vio, hizo clic, ignoró) para aprender patrones (V2)
```

### 4.4 Flujo de revisión semanal de watchlist

```
1. Usuario entra a Watchlist desde el sidebar
2. Ve todas sus watchlists con resumen: cuántos activos, cuántos con alertas activas, cuántos con tesis desactualizada
3. Selecciona una watchlist (ej. "Dividendos")
4. Ve tabla de activos con: precio, variación, distancia a alerta, días desde que se agregó, rendimiento desde agregado, estado de tesis
5. Filtra por: "Con alerta pendiente", "Sin tesis", "En portafolio", "Tesis desactualizada (>90 días)"
6. Para cada activo: clica para ver análisis, o acción rápida (agregar a portafolio, crear alerta, editar tesis)
```

### 4.5 Flujo de gestión de alertas

```
1. Usuario entra a "Mis alertas" desde el sidebar
2. Ve lista de todas sus alertas con estado: Activa, Disparada, Desactivada, Expirada
3. Filtra por tipo, canal, estado, activo
4. Para cada alerta: editar umbral, cambiar canal, desactivar, eliminar
5. Ve historial de disparos: cuándo se disparó, precio en ese momento, qué hizo el usuario (vio / hizo clic / ignoró)
```

---

## 5. Qué verá el usuario (por módulo)

### 5.1 Pantalla principal: Watchlists (lista de listas)

```
┌─────────────────────────────────────────────────────────────┐
│ Watchlists                    [ + Nueva watchlist ]        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐ │
│  │ Dividendos  │ Crecimiento │ Oportunidad │ Especulativo│ │
│  │ 12 activos  │ 8 activos   │ 5 activos   │ 3 activos   │ │
│  │ 3 alertas   │ 2 alertas   │ 1 alerta    │ 0 alertas   │ │
│  │ 2 tesis sin │ 0 tesis sin │ 4 tesis sin │ 1 tesis sin │ │
│  │  revisar    │  revisar    │  revisar    │  revisar    │ │
│  └─────────────┴─────────────┴─────────────┴─────────────┘ │
│                                                             │
│  Watchlists recientes                                       │
│  [ Tarjetas con los 3 activos principales de cada lista ]   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Componentes:**
- Tarjetas de watchlist: nombre, cantidad de activos, alertas activas, tesis sin revisar (contador con badge rojo si > 0).
- Acceso rápido a las watchlists más usadas.
- Botón primario para crear nueva watchlist.

### 5.2 Pantalla: Detalle de Watchlist

```
┌─────────────────────────────────────────────────────────────┐
│ Watchlist: "Crecimiento"                    [ ⚙️ ] [ + ]    │
├─────────────────────────────────────────────────────────────┤
│  Filtros: [ Todos ] [ Con alerta ] [ Sin tesis ] [ En portafolio]│
│  Ordenar: [ Precio ▼ ] [ Variación ] [ Desde agregado ] [ Tesis ] │
│                                                             │
│  ┌─────────┬─────────┬──────────┬──────────┬──────────┐   │
│  │ Ticker  │ Precio  │ Var día  │ Alerta   │ Tesis    │   │
│  │         │         │          │          │ Estado   │   │
│  ├─────────┼─────────┼──────────┼──────────┼──────────┤   │
│  │ AAPL    │ $187.30 │ +1.2%    │ ▲ $190   │ Vigente  │   │
│  │         │         │          │ (en 3%)  │ (60 días)│   │
│  │ TSLA    │ $210.50 │ -0.8%    │ ▼ $195   │ Sin tesis│   │   │
│  │ NVDA    │ $450.20 │ +3.4%    │ —        │ Vigente  │   │
│  │         │         │          │          │ (10 días)│   │   │
│  └─────────┴─────────┴──────────┴──────────┴──────────┘   │
│                                                             │
│  [ Exportar CSV ] [ Exportar JSON ]                         │
└─────────────────────────────────────────────────────────────┘
```

**Columnas por fila:**
- Ticker + nombre + sector (chip de color por sector).
- Precio actual + variación del día (chip verde/rojo).
- Alerta activa: tipo (▲ precio arriba / ▼ precio abajo / ⚠ técnico), distancia al umbral (% y absoluto), chip de estado.
- Tesis: "Vigente" con días desde última revisión, "Sin tesis" (CTA para escribir), o "Desactualizada" (>90 días, badge rojo).
- Acciones por fila (menú ⋮): Ver análisis, Agregar a portafolio, Crear/editar alerta, Escribir/editar tesis, Eliminar de watchlist.

**Estado vacío:** "Tus watchlists aparecen aquí. Agrega tu primer activo desde Análisis de Empresas o desde el buscador."

### 5.3 Pantalla: Detalle de activo en watchlist (slide-over)

```
┌─────────────────────────────────────────────────────────────┐
│  AAPL                    $187.30   +1.2%   [ ⋮ ]           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Estado en watchlist:                                       │
│  • Watchlist: "Crecimiento" (agregado hace 45 días)         │
│  • Rendimiento desde agregado: +8.4%                        │
│  • En portafolio: No                                        │
│                                                             │
│  Alertas activas:                                           │
│  • Precio ≥ $190.00  →  Email + Push                        │
│  • RSI < 30          →  Push web                            │
│                                                             │
│  Tesis vinculada:                                           │
│  "Apple tiene margen de servicios..."                       │
│  Última revisión: hace 60 días  [ Revisar ahora ]           │
│                                                             │
│  [ Ver análisis completo ] [ Agregar a portafolio ]         │
│  [ Editar alertas ] [ Editar tesis ] [ Dejar de seguir ]    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 5.4 Pantalla: Crear / Editar Alerta

```
┌─────────────────────────────────────────────────────────────┐
│  Nueva alerta para AAPL                        [ Guardar ]   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Tipo de alerta                                             │
│  (●) Precio        ( ) Variación %   ( ) Técnica            │
│     ( ) Fundamental   ( ) Noticia      ( ) Tesis            │
│                                                             │
│  Condición                                                  │
│  Precio ≥  [ $190.00  ]                                     │
│                                                             │
│  Contexto actual                                            │
│  Precio actual: $187.30   Distancia: +1.4%                  │
│                                                             │
│  Canal de notificación                                      │
│  [✓] Email       [✓] Push web      [ ] Webhook (V2)        │
│                                                             │
│  Vincular a tesis                                           │
│  [ Tesis de AAPL (vigente) ]                                │
│                                                             │
│  Expiración                                                 │
│  [ Nunca ] [ En 30 días ] [ En 90 días ]                    │
│                                                             │
│  [ Guardar alerta ] [ Cancelar ]                            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 5.5 Pantalla: Mis Alertas (gestión centralizada)

```
┌─────────────────────────────────────────────────────────────┐
│ Mis alertas                                       [ Filtrar ]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Estado: [◉] Activas  [◉] Disparadas  [◉] Desactivadas      │
│                                                             │
│  ┌─────────┬──────────┬──────────┬──────────┬──────────┐   │
│  │ Activo  │ Tipo     │ Umbral   │ Estado   │ Últ. disp│   │
│  │         │          │          │          │          │   │
│  │ AAPL    │ Precio ≥ │ $190.00  │ Activa   │ —        │   │
│  │ TSLA    │ RSI < 30 │ 30.0     │ Disparada│ 2 oct    │   │   │
│  │ JNJ     │ Tesis    │ 90 días  │ Activa   │ —        │   │   │
│  └─────────┴──────────┴──────────┴──────────┴──────────┘   │
│                                                             │
│  Historial de disparos                                      │
│  ┌──────────┬──────────┬──────────┬──────────┐           │
│  │ Fecha    │ Activo   │ Precio   │ Acción   │           │
│  │ 2 oct    │ TSLA     │ $205.40  │ Vio      │           │
│  │ 15 sep   │ AAPL     │ $188.10  │ Ignoró   │           │   │
│  └──────────┴──────────┴──────────┴──────────┘           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 5.6 Notificación de alerta disparada (email / push)

```
Asunto: 📉 TSLA cruzó RSI < 30 — Revisa tu tesis

Hola,

Tu alerta para TSLA se ha disparado:
• Condición: RSI < 30
• Precio al disparar: $205.40
• Precio actual: $208.10

Tu tesis vinculada:
"TSLA es sobrecomprado a corto plazo; considerar salida parcial si RSI > 70"

[ Ver análisis completo ] [ Desactivar alerta ] [ Reprogramar ]

---

TryHard Investors — Tus datos, tu decisión.
```

---

## 6. Métricas e indicadores (qué aparecerá)

### 6.1 Métricas por activo en watchlist

| Métrica | Formato | Utilidad |
|---------|---------|----------|
| Precio actual | $XXX.XX | Precio de mercado |
| Variación día | +X.X% (chip verde/rojo) | Movimiento intradía |
| Rendimiento desde agregado | +X.X% | Cuánto ha ganado desde que lo seguiste |
| Días desde agregado | XX días | Antigüedad en la watchlist |
| Distancia a alerta | +X.X% / $XX.XX | Qué tan cerca está de disparar |
| Estado de tesis | Vigente / Sin tesis / Desactualizada | Si hay decisión documentada |
| En portafolio | Sí / No (chip) | Si ya lo posees |

### 6.2 Métricas de watchlist (agregadas)

| Métrica | Formato | Utilidad |
|---------|---------|----------|
| Total de activos | X | Tamaño de la lista |
| Activos con alerta activa | X | Cuántos están monitoreados |
| Activos sin tesis | X | Cuántos carecen de decisión documentada |
| Activos en portafolio | X | Cuántos ya posees |
| Rendimiento promedio (desde agregado) | +X.X% | Qué tan bien han ido las selecciones de seguimiento |

### 6.3 Métricas de alerta

| Métrica | Formato | Utilidad |
|---------|---------|----------|
| Distancia al umbral | +X.X% / $XX.XX | Proximidad al disparo |
| Último disparo | Fecha | Cuándo se activó por última vez |
| Tasa de respuesta | % | Cuántas veces el usuario actuó tras la alerta |
| Falsos positivos (estimado) | % | Alertas que dispararon pero no llevaron a acción (V2) |

---

## 7. Cálculos realizados (Software Architect + Principal Investor)

### 7.1 Rendimiento desde agregado

```
Rendimiento = (Precio_actual - Precio_al_agregar) / Precio_al_agregar × 100
```

El `Precio_al_agregar` es el precio de cierre del día en que el usuario agregó el activo a la watchlist. Se guarda en el momento de la adición.

### 7.2 Distancia a alerta

- **Precio absoluto:** `Distancia = |Precio_actual - Umbral|`
- **Porcentual:** `Distancia % = (Precio_actual - Umbral) / Umbral × 100`
- Signo positivo si el precio está por encima del umbral (para alertas de "subir a"), negativo si está por debajo.

### 7.3 Tesis desactualizada

```
Desactualizada = Fecha_actual - Fecha_última_revisión_tesis > 90 días
```

Configurable por el usuario (30, 60, 90, 180 días). Por defecto: 90 días.

### 7.4 Días desde agregado

```
Días = Fecha_actual - Fecha_agregado_a_watchlist
```

### 7.5 Evaluación de condición de alerta (motor de disparo)

- **Precio:** Se evalúa en cada actualización de precio (cada 60 segundos para tiempo real, cada 15 minutos para diferido).
- **Variación %:** Se calcula sobre el precio de apertura del día o precio de cierre anterior, según configuración.
- **Técnico (RSI, medias, MACD):** Se calcula sobre datos de cierre diario; se evalúa una vez al día tras cierre de mercado.
- **Fundamental (P/E, dividendos, resultados):** Se evalúa cuando llegan datos nuevos del proveedor (generalmente trimestral o anuncio).
- **Tesis (recordatorio):** Se evalúa diariamente contra la fecha de revisión programada.

### 7.6 Tasa de respuesta a alertas

```
Tasa de respuesta = (Alertas con clic "Ver análisis" / Total alertas disparadas) × 100
```

Calculado sobre los últimos 30 días. Se usa para identificar alertas ruidosas (V2: sugerir desactivar alertas con baja respuesta).

---

## 8. Información realmente útil (qué priorizar)

### Para el inversor que sigue muchas acciones

1. **Distancia a alerta:** saber qué tan cerca está cada activo de disparar una notificación, para anticipar decisiones.
2. **Estado de tesis:** ver de un golpe qué activos tienen tesis vigente, cuáles no tienen, y cuáles necesitan revisión.
3. **Rendimiento desde agregado:** saber si sus decisiones de seguimiento están siendo acertadas.
4. **En portafolio vs. solo seguido:** distinguir qué ya posee y qué solo observa.

### Para el inversor de dividendos

1. **Alertas de fecha ex-dividendo:** notificar 3 días antes de cada fecha ex-dividendo de activos seguidos.
2. **Alertas de cambio de dividendo:** si una empresa redujo o eliminó su dividendo.

### Para el inversor técnico

1. **Alertas de indicadores:** RSI, cruce de medias móviles, MACD, volumen inusual.
2. **Alertas de volatilidad:** rango intradía inusual, gap al apertura.

### Para el inversor disciplinado (tesis-driven)

1. **Recordatorio de revisión de tesis:** la alerta más importante del sistema. No se trata del precio, se trata de la decisión.
2. **Contexto de tesis en la notificación:** cuando llega una alerta de precio, mostrar el extracto de la tesis para recordar por qué compró/vendería.

---

## 9. Diferenciación frente a competidores (matriz detallada)

| Característica | TradingView | Yahoo Finance | Seeking Alpha | GuruFocus | TryHard Investors |
|----------------|-------------|---------------|---------------|-----------|-------------------|
| Watchlists múltiples | Limitado | 1 sola | Limitada | No | **Ilimitadas, por estrategia** |
| Tesis vinculada | No | No | No | No | **Sí, en cada activo seguido** |
| Alerta + tesis conjunta | No | No | No | No | **Sí** |
| Recordatorio revisión tesis | No | No | No | No | **Sí** |
| Rendimiento desde agregado | No | No | No | No | **Sí** |
| Ver portafolio desde watchlist | No | No | No | No | **Sí** |
| Alertas técnicas (RSI, medias) | Pago caro | No | No | No | **Sí (V1)** |
| Alertas fundamentales (P/E, resultados) | No | No | Limitado | No | **Sí (V1)** |
| Alertas de noticia | No | No | Pago | No | **Sí (V1)** |
| Webhooks / API personal | Pago caro | No | No | No | **Sí (V2)** |
| Exportar watchlist CSV/JSON | No | No | No | No | **Sí** |
| Historial de disparos de alerta | Limitado | No | No | No | **Sí** |
| Sin publicidad en watchlist | No (tiene) | Sí (mucha) | Sí | Sí | **Sí (sin ads)** |

---

## 10. Cómo debería sentirse el usuario

### Emociones deseadas

- **Calma:** Las alertas no son gritos; son susurros inteligentes. No hay sonidos de alarma, no hay colores de emergencia por defecto.
- **Control:** El usuario decide qué seguir, qué alertar, cuándo revisar. Nada se activa solo sin su permiso explícito.
- **Contexto:** Cuando llega una alerta, el usuario no tiene que buscar por qué siguió ese activo. La tesis está ahí, junto al precio.
- **No ruido:** Una watchlist de 50 activos no debe sentirse abrumadora. Los filtros y el estado de tesis ayudan a enfocarse en qué requiere acción.
- **Desarrollador primero:** Puede exportar su watchlist y sus alertas a CSV/JSON. Puede recibir webhooks para integrar con sus propios scripts (V2).

### Qué debe evitar (anti-patrón)

- No enviar alertas de precio cada vez que el activo se mueva 0.5% (ruido).
- No mostrar "compra" o "venta" como recomendación automática (el juicio es del usuario).
- No mezclar noticias de marketing con alertas del usuario.
- No cobrar por funcionalidades básicas de alerta (el precio es por características avanzadas, no por recibir notificaciones).

---

## 11. Modelo de datos y API (Software Architect)

### Entidades principales

```
watchlist
├── id (UUID, PK)
├── usuario_id (FK)
├── nombre (string)
├── descripcion (text, nullable)
├── estrategia (enum: dividendos, crecimiento, valor, especulativo, oportunidades, personalizada)
├── es_predeterminada (boolean)
├── creado_en (timestamp)
└── actualizado_en (timestamp)

watchlist_item
├── id (UUID, PK)
├── watchlist_id (FK)
├── empresa_id (FK a catálogo de empresas)
├── fecha_agregado (timestamp)
├── precio_al_agregar (decimal)  ← para calcular rendimiento desde agregado
├── notas (text, nullable)       ← nota del usuario sobre por qué lo siguió
├── creado_en (timestamp)
└── actualizado_en (timestamp)

alert
├── id (UUID, PK)
├── usuario_id (FK)
├── empresa_id (FK)
├── watchlist_id (FK, nullable)  ← puede estar vinculada a una watchlist específica
├── tesis_id (FK, nullable)      ← vinculada a tesis si aplica
├── tipo (enum: precio, variacion, tecnico, fundamental, noticia, revision_tesis)
├── condicion (json)             ← umbral, operador, indicador técnico, etc.
├── canal (enum: email, push_web, webhook)
├── activo (boolean, default true)
├── expira_en (timestamp, nullable)
├── creado_en (timestamp)
└── actualizado_en (timestamp)

alert_trigger
├── id (UUID, PK)
├── alert_id (FK)
├── disparado_en (timestamp)
├── precio_al_disparar (decimal)
├── usuario_vio (boolean, default false)
├── usuario_hizo_clic (boolean, default false)
└── accion_usuario (enum: vio, hizo_clic, ignoro, desactivo, reprogramo, agregó_portafolio, actualizo_tesis)
```

### Endpoints API (`/api/v1/`)

| Endpoint | Método | Descripción | Auth |
|----------|--------|-------------|------|
| `/watchlists` | GET | Listar watchlists del usuario | Requerida |
| `/watchlists` | POST | Crear watchlist | Requerida |
| `/watchlists/{id}` | GET | Detalle de watchlist con items | Requerida |
| `/watchlists/{id}/items` | POST | Agregar activo a watchlist | Requerida |
| `/watchlists/{id}/items/{item_id}` | DELETE | Remover activo de watchlist | Requerida |
| `/watchlists/{id}/items/{item_id}` | PATCH | Editar notas del item | Requerida |
| `/alerts` | GET | Listar alertas del usuario | Requerida |
| `/alerts` | POST | Crear alerta | Requerida |
| `/alerts/{id}` | GET | Detalle de alerta | Requerida |
| `/alerts/{id}` | PATCH | Editar alerta | Requerida |
| `/alerts/{id}` | DELETE | Eliminar alerta | Requerida |
| `/alerts/{id}/toggle` | POST | Activar/desactivar alerta | Requerida |
| `/alerts/triggers` | GET | Historial de disparos | Requerida |
| `/alerts/triggers/{id}/ack` | POST | Marcar alerta como vista | Requerida |
| `/watchlists/{id}/export` | GET | Exportar watchlist a CSV/JSON | Requerida |
| `/alerts/export` | GET | Exportar alertas a CSV/JSON | Requerida |

### Consideraciones técnicas

1. **Motor de evaluación de alertas:** Se ejecuta como worker en segundo plano (BullMQ o similar). Evalúa precios cada 60 segundos (tiempo real) o 15 minutos (diferido, según plan). Indicadores técnicos se evalúan una vez al día tras cierre.
2. **Caché de precios:** Los precios se almacenan en Redis con TTL corto. Las alertas leen de caché, no de la API externa en cada evaluación.
3. **Rate limiting de notificaciones:** Para evitar spam, si una alerta de precio se dispara repetidamente (precio oscilando alrededor del umbral), se agrupa en una sola notificación por hora (configurable).
4. **Webhooks (V2):** El usuario puede registrar una URL para recibir POST cuando se dispare una alerta. Incluye firma HMAC para verificación.
5. **Exportación:** Watchlists y alertas se exportan en CSV y JSON, incluyendo umbrales, fechas, notas, y estado de tesis vinculada.
6. **Consistencia:** Cuando un usuario agrega un activo a portafolio desde watchlist, el sistema opcionalmente puede sugerir crear una alerta de stop loss basada en el precio de compra.

---

## 12. Métricas de éxito del módulo

| Métrica | Objetivo V1 | Cómo se mide |
|---------|-------------|--------------|
| Usuarios con ≥1 watchlist | 85% de usuarios activos | Evento "watchlist_created" |
| Activos seguidos por usuario | Promedio ≥ 10 | Conteo de watchlist_items |
| Usuarios con ≥1 alerta activa | 40% de usuarios activos | Evento "alert_created" |
| Tasa de respuesta a alertas | > 30% | Clic "Ver análisis" / disparos |
| Watchlists exportadas | 15% de usuarios mensuales | Evento "watchlist_exported" |
| Tesis revisadas por alerta de recordatorio | > 50% | Evento "tesis_revisada" |
| Tiempo en pantalla Watchlist | > 45 segundos promedio | Analytics de página |

---

## 13. Criterios de aceptación (QA)

1. **Agregar a watchlist:** Desde Análisis de Empresa, clicar "Seguir" agrega el activo a la watchlist predeterminada y muestra confirmación visual.
2. **Múltiples watchlists:** El usuario puede crear watchlists con nombres distintos y mover activos entre ellas.
3. **Alerta de precio:** Al crear alerta "AAPL ≥ $190", el sistema dispara notificación cuando el precio alcanza o supera $190.
4. **Alerta de tesis:** Al configurar recordatorio de tesis en 30 días, el usuario recibe notificación exactamente 30 días después de crear la tesis.
5. **Contexto en notificación:** La notificación de alerta incluye el extracto de la tesis vinculada (si existe) y el precio actual.
6. **Exportación:** Exportar watchlist a CSV incluye ticker, fecha agregado, precio al agregar, notas, y alertas asociadas.
7. **Filtros:** Filtrar watchlist por "Sin tesis" muestra solo activos sin tesis vinculada.
8. **Rendimiento desde agregado:** Si se agregó AAPL a $170 y ahora vale $187.30, la watchlist muestra +10.2%.
9. **Mobile:** En pantallas < 768px, la watchlist es scrollable horizontalmente por columnas o apilada verticalmente con tarjetas por activo.
10. **Estado vacío:** Una watchlist vacía muestra ilustración sutil y CTA para agregar el primer activo.

---

**Fin de la especificación.**

Este documento define Watchlist y Alertas como módulos de seguimiento activo y toma de decisión conectados a Portfolio Management y Análisis de Empresas. No se ha generado código, componentes ni pantallas. Es la referencia para el agente Frontend Engineer (implementación de módulos) y el Backend Engineer (endpoints, motor de alertas, workers).
