# Especificación de Producto — Portfolio Management (Núcleo de TryHard Investors)

TryHard Investors — Funcionalidad central del producto.
Autores: Product Manager, UI/UX Designer, Principal Investor, Software Architect.
Estado: Especificación de producto y diseño (sin código).
Fecha: 2026-11-01.

---

## 1. Resumen ejecutivo

### Qué es Portfolio Management

Es el núcleo de TryHard Investors. No es una lista de posiciones. Es un sistema de registro, medición y reflexión para el inversor individual serio que gestiona su propio capital en uno o más brókeres. Permite importar operaciones, calcular rendimientos reales (ajustados por flujos de caja), seguir dividendos, analizar asignación, comparar contra benchmarks y evaluar riesgo — todo vinculado a la tesis de inversión de cada activo.

### Por qué es el núcleo del producto

Todo lo demás (análisis de empresas, watchlist, alertas, tesis) existe para servir al portafolio. El portafolio es donde el inversor tiene su dinero real. Si el portafolio no es excelente, nada más importa.

---

## 2. Problemas que resuelve

### Problema 1: No sé cuánto gano realmente

El inversor medio mira el valor actual de sus posiciones y resta lo que cree haber invertido. Eso es incorrecto si ha hecho aportes o retiros en el medio. Necesita distinguir entre:

- **Rendimiento del mercado** (qué tanto subieron los activos que posee) → TWRR
- **Rendimiento personal** (qué tanto ganó su dinero considerando cuándo entró y salió) → MWRR / XIRR

### Problema 2: Mis datos están fragmentados

Tiene acciones en Bróker A, ETFs en Bróker B, cripto en una exchange, y no tiene una vista unificada. Cada bróker muestra su propio "rendimiento" de forma distinta, y ninguno calcula rendimiento ponderado por tiempo correctamente para un portafolio multi-bróker.

### Problema 3: No sé cuánto me van a pagar en dividendos

La mayoría de brókeres muestran dividendos recibidos pasados, pero no proyectan ingresos futuros ni muestran el yield on cost (rendimiento sobre el precio de compra original), que es la métrica que importa para un inversor de dividendos.

### Problema 4: No sé si estoy concentrado en demasía

No hay una vista clara de exposición por sector, industria, geografía o moneda. El inversor descubre que el 60% de su portafolio es tecnología estadounidense solo cuando ocurre una corrección.

### Problema 5: No sé si mi estrategia está funcionando

Sin un benchmark claro y un historial de decisiones vinculado a tesis, el inversor no sabe si su bajo rendimiento es culpa del mercado o de sus decisiones.

---

## 3. Errores que cometen los competidores

### Snowball Analytics

- **Demasiado complejo para el individuo común:** interfaz densa de hojas de cálculo, curvas de aprendizaje empinadas.
- **Enfoque excesivo en dividendos:** ignora al inversor de crecimiento que no recibe dividendos.
- **Importación difícil:** no conecta fácilmente con múltiples brókeres internacionales.
- **Visualización anticuada:** tablas interminables, poca jerarquía visual, nada pensado para revisión rápida diaria.

### Sharesight

- **Enfoque fiscal primero, inversor segundo:** excelente para impuestos, pero mediocre para análisis de inversión.
- **Interfaz tipo hoja de cálculo:** funcional pero no inspiradora; no invita a la revisión frecuente.
- **Precio elevado** para funcionalidades básicas de portafolio.
- **Poco énfasis en la tesis de inversión:** es un registrador de operaciones, no un sistema de decisión.

### Getquin

- **Demasiado social:** prioriza la comunidad y el "copy trading" sobre el análisis individual riguroso.
- **Superficial en métricas:** carece de TWRR/MWRR adecuados, análisis de drawdown, y riesgo por concentración.
- **Móvil primero pero sin profundidad:** excelente para ver precios, malo para análisis de portafolio serio.

### Portfolio Performance

- **Software de escritorio antiguo:** sensación de aplicación Java de 2005, no web-native, no mobile.
- **Curva de aprendizaje pronunciada:** requiere entender conceptos contables para operarlo.
- **Sin sincronización en la nube moderna:** archivos locales,备份 manuales, difícil de usar desde varios dispositivos.
- **Sin diseño de producto:** funcional pero desagradable de usar diariamente.

### Lo que TryHard Investors hace diferente

| Dimensión | Competidores | TryHard Investors |
|-----------|-------------|-------------------|
| Rendimiento | Solo valor actual vs. costo | TWRR + MWRR + XIRR + CAGR |
| Dividendos | Historial pasivo | Proyección futura + yield on cost + DRIP |
| Asignación | Sector básico | Sector + industria + geografía + moneda + capitalización |
| Benchmark | Ninguno o uno fijo | Múltiples benchmarks + benchmark personalizado |
| Riesgo | No lo miden | Max drawdown, volatilidad, beta, concentración |
| Tesis | Desconectada del portafolio | Cada posición vinculada a su tesis de inversión |
| Experiencia | Hoja de cálculo o software viejo | Web, mobile-first, diseño financiero serio |
| Importación | Manual y limitada | CSV multi-bróker + API en V2 |

---

## 4. Flujo completo de usuario

### Flujo de onboarding (primera vez)

1. **Crear portafolio:** usuario nombra su portafolio ("Largo plazo", "Dividendos", "Especulativo") y selecciona moneda base (USD, EUR, etc.).
2. **Importar operaciones:** sube CSV de exportación de bróker o captura operaciones manualmente (compra, venta, dividendo, split, aporte, retiro).
3. **Validar datos:** sistema valida tickers, fechas, precios. Muestra advertencias si falta precio de compra o si hay operaciones sin ticker conocido.
4. **Seleccionar benchmark:** elige S&P 500, Nasdaq 100, o crea un benchmark personalizado con pesos (ej. 60% VOO + 40% BND).
5. **Configurar dividendo:** elige si quiere reinvertir automáticamente (DRIP) o recibir en efectivo.
6. **Vista final:** dashboard del portafolio poblado con datos importados.

### Flujo diario (revisión de mañana)

1. Abre la app → Dashboard del portafolio.
2. Ve valor total, cambio del día, cambio total.
3. Revisa "Top movers" del día (qué posiciones subieron/bajaron más).
4. Revisa dividendos pendientes esta semana.
5. Si algo llama la atención, clica en una posición → detalle de posición.
6. Cierra la aplicación. No opera por impulso.

### Flujo semanal (revisión de fin de semana)

1. Entra a Performance → revisa TWRR vs. benchmark de la semana y del mes.
2. Revisa Allocation → verifica que no haya drifted fuera de su asignación objetivo.
3. Revisa Dividendos → confirma dividendos recibidos, programa próximos.
4. Revisa posiciones individuales → ¿alguna tesis está rota? ¿Alguna posición necesita atención?

### Flujo mensual (cierre de mes)

1. Performance → exporta reporte mensual de rendimiento.
2. Dividendos → revisa ingresos por dividendo del mes, compara con meta anual.
3. Historia → revisa el log de transacciones del mes.
4. Anota en la tesis de cualquier posición si su opinión cambió.

### Flujo trimestral (revisión estratégica)

1. Riesgo → revisa concentración (top 5 posiciones, top sector).
2. Benchmark → ¿bati al mercado ajustado por riesgo? Si no, ¿por qué?
3. Dividendos → proyecta ingresos anuales, ajusta metas.
4. Tesis → revisa cada tesis vinculada a posiciones, actualiza si es necesario.

---

## 5. Qué verá el usuario (por módulo)

### 5.1 Dashboard de Portafolio

Vista de entrada. Respuesta inmediata a "¿cómo va mi dinero?".

```
┌─────────────────────────────────────────────────────────────┐
│ Portafolio: "Largo plazo"                    [ ⚙️ ] [ + ]   │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────┬──────────┬──────────┬──────────┐             │
│  │ Valor    │ Cambio   │ Cambio   │ Rendim.  │             │
│  │ total    │ día      │ total    │ TWRR     │             │
│  │ $124.500 │ +$1.230  │ +$18.400 │ +14.8%   │             │
│  │          │ (+1.0%)  │ (+17.4%) │ (1 año)  │             │
│  └──────────┴──────────┴──────────┴──────────┘             │
│                                                             │
│  Top movers (día)          Próximos dividendos             │
│  ┌────────┬────────┐  ┌──────────┬────────┬────────┐       │
│  │ AAPL   │ +2.4%  │  │ JNJ      │ 12 oct │ $45.00 │       │
│  │ TSLA   │ -3.1%  │  │ KO       │ 15 oct │ $38.00 │       │
│  └────────┴────────┘  └──────────┴────────┴────────┘       │
│                                                             │
│  Asignación (top sectores)                                  │
│  [ Gráfico de donut: Tecnología 42%, Salud 18%, ...]       │
│                                                             │
│  Rendimiento vs Benchmark (1 año)                            │
│  [ Línea del portafolio vs línea del S&P 500 ]              │
└─────────────────────────────────────────────────────────────┘
```

**Componentes:**
- 4 tarjetas de métrica principal (valor total, cambio día, cambio total, TWRR).
- Top movers: tabla horizontal con los 3-5 mayores ganadores y perdedores del día.
- Próximos dividendos: lista de las próximas 3-5 fechas ex-dividendo con monto estimado.
- Donut de asignación por sector.
- Gráfico de línea: rendimiento acumulado del portafolio vs. benchmark seleccionado (1 año por defecto).

### 5.2 Posiciones

Tabla detallada de cada activo poseído.

```
┌─────────────────────────────────────────────────────────────┐
│ Posiciones                              [ + Agregar ] [ ⚙️ ]│
├─────────────────────────────────────────────────────────────┤
│  Filtros: [ Todos ] [ Acciones ] [ ETFs ] [ Cripto ]        │
│                                                             │
│  ┌─────────┬─────────┬──────────┬──────────┬──────────┐   │
│  │ Ticker  │ Cantidad│ Precio   │ Valor    │ Rendim.  │   │
│  │         │         │ promedio │ actual   │ no real. │   │
│  ├─────────┼─────────┼──────────┼──────────┼──────────┤   │
│  │ AAPL    │ 10      │ $170.00  │ $1.873   │ +$173    │   │
│  │         │         │          │          │ (+10.2%) │   │
│  │         │  Peso:  │  Yield   │  Div.    │  Contrib │   │
│  │         │  15.0%  │  on cost:│  anual   │  a ret.  │   │
│  │         │         │  1.8%    │  $33.00  │  +1.2%   │   │   │
│  ├─────────┼─────────┼──────────┼──────────┼──────────┤   │
│  │ VTI     │ 5       │ $220.00  │ $1.100   │ +$85     │   │
│  │         │         │          │          │ (+8.4%)  │   │
│  │         │  Peso:  │  Yield   │  Div.    │  Contrib │   │
│  │         │  8.8%   │  on cost:│  anual   │  a ret.  │   │
│  │         │         │  1.4%    │  $15.40  │  +0.7%   │   │   │
│  └─────────┴─────────┴──────────┴──────────┴──────────┘   │
│                                                             │
│  [ Exportar CSV ] [ Exportar JSON ]                         │
└─────────────────────────────────────────────────────────────┘
```

**Columnas por fila:**
- Ticker + nombre de empresa + ícono de sector.
- Cantidad poseída.
- Precio promedio de entrada (costo base ajustado por splits y dividendos reinvertidos).
- Valor actual de mercado (cantidad × precio actual).
- Rendimiento no realizado ($ y %).
- Peso en el portafolio (%).
- Yield on cost (dividendo anual / precio promedio de compra).
- Dividendos anuales esperados de esa posición.
- Contribución al rendimiento total del portafolio (cuánto aportó esa posición al retorno global, en %).

**Acciones por fila:** Ver detalle, editar operación, eliminar operación, ver tesis vinculada, crear alerta.

### 5.3 Detail de Posición (slide-over o pantalla completa)

```
┌─────────────────────────────────────────────────────────────┐
│  AAPL                    $187.30   +1.2%   [ ⋮ ]           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Mis 10 acciones                                            │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐ │
│  │ Valor actual│ Costo base  │ Ganancia    │ Yield on    │ │
│  │   $1.873    │   $1.700    │   +$173     │    cost     │ │
│  │             │             │   (+10.2%)  │     1.8%    │ │
│  └─────────────┴─────────────┴─────────────┴─────────────┘ │
│                                                             │
│  Historial de operaciones                                   │
│  [ Compra ] 15 mar 2024  5 acciones @ $165.00  $825.00   │
│  [ Compra ] 20 jun 2024  5 acciones @ $175.00  $875.00   │
│  [ Dividendo] 10 ago 2024                     +$33.00    │
│  [ Dividendo] 10 nov 2024                     +$33.00    │
│                                                             │
│  Gráfico de precio con línea de costo base marcada          │
│  [ Precio actual ───────── ]                                │
│  [ Costo base  ─────────── ]                                │
│                                                             │
│  Tesis vinculada                                            │
│  "Apple tiene margen de servicios..."                       │
│  [ Ver tesis completa ] [ Editar tesis ]                    │
│                                                             │
│  Dividendos recibidos (historial)                           │
│  [ 2024: $66.00 ] [ 2023: $44.00 ]                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Componentes:**
- Resumen de la posición: cantidad, valor actual, costo base, ganancia no realizada, yield on cost.
- Historial de operaciones: cada compra, venta, dividendo, split, aporte relacionado con ese ticker.
- Gráfico de precio histórico con línea horizontal marcada en el precio promedio de entrada.
- Tesis vinculada (si existe): extracto y botón para editar.
- Dividendos recibidos por año.

### 5.4 Performance

Análisis de rendimiento serio.

```
┌─────────────────────────────────────────────────────────────┐
│ Performance                        [ 1M ][ 6M ][ 1Y ][ 3Y ]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐ │
│  │ TWRR        │ MWRR / XIRR │ CAGR        │ Max DD      │ │
│  │ +14.8%      │ +16.2%      │ +12.1%      │ -8.4%       │ │
│  │ (1 año)     │ (1 año)     │ (anualizado)│ (1 año)     │ │
│  └─────────────┴─────────────┴─────────────┴─────────────┘ │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │                    RENDIMIENTO ACUMULADO              │ │
│  │                                                       │ │
│  │  [ Línea portafolio ]  [ Línea S&P 500 ]              │ │
│  │  [ Línea benchmark personalizado ]                    │ │
│  │                                                       │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐ │
│  │ Mes         │ Portafolio  │ S&P 500     │ Diferencia  │ │
│  │ Oct 2026    │ +2.1%       │ +1.8%       │ +0.3%       │ │
│  │ Sep 2026    │ -1.4%       │ -2.1%       │ +0.7%       │ │
│  └─────────────┴─────────────┴─────────────┴─────────────┘ │
│                                                             │
│  Drawdown                                                    │
│  [ Gráfico de área: profundidad y duración de caídas ]      │
└─────────────────────────────────────────────────────────────┘
```

**Métricas de performance:**
- TWRR: elimina el efecto de aportes y retiros. Muestra qué tan bien seleccionó los activos.
- MWRR / XIRR: incluye el timing de los flujos de caja. Muestra qué tan bien gestionó su propio dinero.
- CAGR: tasa de crecimiento anual compuesta.
- Max Drawdown: máxima caída desde un pico anterior (métrica de riesgo clave).
- Tabla mensual: rendimiento por mes del portafolio vs. benchmark.
- Gráfico de drawdown: profundidad y tiempo bajo el agua.

### 5.5 Dividendos

```
┌─────────────────────────────────────────────────────────────┐
│ Dividendos                        [ 2026 ][ 2025 ][ 2024 ] │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────┬──────────┬──────────┬──────────┐            │
│  │ Recibido │ Proyect  │ Yield on │ Crecim.  │            │
│  │ este año │  próximo │ cost     │ div.     │            │
│  │  $1.240  │  $1.450  │   2.1%   │  +8.4%   │            │
│  └──────────┴──────────┴──────────┴──────────┘            │
│                                                             │
│  Historial de dividendos                                    │
│  ┌──────────┬────────┬─────────┬──────────┬──────────┐   │
│  │ Fecha    │ Ticker │ Monto   │ Tipo     │ Estado   │   │
│  │ 05 oct   │ JNJ    │ $45.00  │ Trimestral│ Pagado   │   │
│  │ 10 oct   │ AAPL   │ $33.00  │ Trimestral│ Pagado   │   │
│  │ 15 oct   │ KO     │ $38.00  │ Trimestral│ Pendiente│   │   │
│  └──────────┴────────┴─────────┴──────────┴──────────┘   │
│                                                             │
│  Próximos ex-dividendos                                     │
│  [ Calendario de las próximas 4-6 fechas ]                  │
│                                                             │
│  Yield on cost por posición                                 │
│  [ Tabla: Ticker | Yield on cost | Div. anual esperado ]   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Componentes:**
- Dividendos recibidos en el año calendario.
- Proyección de dividendos para los próximos 12 meses (basada en posiciones actuales y fechas ex-dividendo conocidas).
- Yield on cost del portafolio completo.
- Crecimiento de dividendos año sobre año.
- Tabla de historial: fecha, ticker, monto, tipo (trimestral, anual, especial), estado (pagado/pendiente).
- Calendario de próximos ex-dividendos.
- Tabla de yield on cost por posición individual.

### 5.6 Allocation (Asignación)

```
┌─────────────────────────────────────────────────────────────┐
│ Asignación                        [ Sector ▼ ]              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  Por sector                    Por geografía          │ │
│  │  ┌─────┬─────┬─────┐      ┌─────┬─────┬─────┐      │ │
│  │  │ Tec │ 42% │█████│      │ EEUU│ 78% │█████│      │ │
│  │  │ Sal │ 18% │████ │      │ UE  │ 12% │███  │      │ │
│  │  │ Fin │ 12% │████ │      │ Lat │  6% │██   │      │ │
│  │  │ Cons│ 10% │███  │      │ Asia│  4% │█    │      │ │
│  │  │ Energ│  8% │██   │      │     │     │     │      │ │
│  │  └─────┴─────┴─────┘      └─────┴─────┴─────┘      │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  Concentración                                         │ │
│  │  Top 5 posiciones: 58% del portafolio                  │ │
│  │  Top 10 posiciones: 82% del portafolio                 │ │
│  │  Mayor posición individual: AAPL 15.0%                 │ │
│  │  ⚠️  Tecnología EEUU supera el 40% (objetivo: 35%)     │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  Por tipo de activo                                    │ │
│  │  Acciones individuales: 70%   ETFs: 25%   Cripto: 5%   │ │
│  └───────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

**Vistas de asignación:**
- Por sector (donut o barras).
- Por industria (desglose dentro de sector).
- Por geografía (país de origen de la empresa, no donde cotiza).
- Por moneda (exposición cambiaria).
- Por capitalización de mercado (large cap, mid cap, small cap).
- Por tipo de activo (acciones individuales, ETFs, REITs, cripto).
- Concentración: top 5, top 10, mayor posición individual, advertencia si supera umbrales definidos por el usuario.

### 5.7 Benchmark

```
┌─────────────────────────────────────────────────────────────┐
│ Benchmark                         [ Editar benchmark ]      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Benchmark activo: S&P 500 (VOO)                            │
│                                                             │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐ │
│  │ 1 año       │ 3 años      │ 5 años      │ Desde inicio│ │
│  │ Portafolio  │ +14.8%      │ +11.2%      │ +18.4%      │ │
│  │ S&P 500     │ +12.1%      │ +10.5%      │ +15.2%      │ │
│  │ Diferencia  │ +2.7%       │ +0.7%       │ +3.2%       │ │
│  └─────────────┴─────────────┴─────────────┴─────────────┘ │
│                                                             │
│  Gráfico de relativo                                        │
│  [ Línea que muestra cuánto está el portafolio              │
│    por encima o debajo del benchmark en % ]                 │
│                                                             │
│  Betas y volatilidad                                        │
│  Beta vs. S&P 500: 1.12                                     │
│  Volatilidad anualizada: 14.3%                              │
│  Sharpe ratio (simplificado): 0.84                          │
│                                                             │
│  Benchmarks comparados                                      │
│  [ S&P 500 | Nasdaq 100 | Bonos del Tesoro 10Y | Personal ]│
└─────────────────────────────────────────────────────────────┘
```

**Componentes:**
- Benchmark activo seleccionado (puede ser índice estándar o personalizado con pesos).
- Tabla comparativa por periodos: portafolio vs. benchmark vs. diferencia.
- Gráfico de rendimiento relativo (portafolio menos benchmark).
- Beta vs. benchmark.
- Volatilidad anualizada del portafolio.
- Sharpe ratio simplificado (retorno excedente / volatilidad).
- Selector para comparar contra múltiples benchmarks simultáneamente.

### 5.8 Riesgo

```
┌─────────────────────────────────────────────────────────────┐
│ Riesgo                                          [ ⚠️ Medio ]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐ │
│  │ Volatilidad │ Beta        │ Max DD      │ Sharpe      │ │
│  │ 14.3%       │ 1.12        │ -8.4%       │ 0.84        │ │
│  │ (anualizada)│ vs. S&P 500 │ (1 año)     │             │ │
│  └─────────────┴─────────────┴─────────────┴─────────────┘ │
│                                                             │
│  Concentración de riesgo                                    │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  • AAPL representa 15.0% del portafolio               │ │
│  │  • Tecnología representa 42% del portafolio           │ │
│  │  • EEUU representa 78% del portafolio                 │ │
│  │  • 3 posiciones tienen P/E > 40                       │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  Correlación                                                │
│  Matriz de correlación entre las 5 posiciones principales   │
│  (evita poseer activos que se mueven al unísono)           │
│                                                             │
│  Stress test                                                │
│  "Si el mercado cae 20%, mi portafolio podría caer ~22%"   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Componentes:**
- Tarjetas de métricas de riesgo: volatilidad, beta, max drawdown, Sharpe ratio.
- Concentración de riesgo: lista de advertencias (posición muy grande, sector dominante, geografía concentrada, valuaciones elevadas).
- Matriz de correlación entre las posiciones principales (para entender diversificación real, no solo por número de activos).
- Stress test: simulación de caída del mercado y impacto estimado en el portafolio.
- Nivel de riesgo general (chip: Bajo / Medio / Alto) basado en volatilidad y concentración.

### 5.9 Historia

```
┌─────────────────────────────────────────────────────────────┐
│ Historia                                        [ Filtrar ] │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Valor del portafolio en el tiempo                          │
│  [ Gráfico de área: $0 → $124.500 ]                        │
│                                                             │
│  Log de transacciones                                       │
│  ┌──────────┬─────────┬──────────┬──────────┬──────────┐   │
│  │ Fecha    │ Tipo    │ Ticker   │ Monto    │ Saldo    │   │
│  │ 14 oct   │ Compra  │ AAPL     │ -$1.873  │ $124.500 │   │
│  │ 10 oct   │ Divid.  │ JNJ      │ +$45.00  │ $122.627 │   │
│  │ 05 oct   │ Venta   │ TSLA     │ +$2.100  │ $122.582 │   │   │
│  └──────────┴─────────┴──────────┴──────────┴──────────┘   │
│                                                             │
│  Eventos corporativos                                       │
│  [ Splits, dividendos especiales, cambios de ticker ]      │
│                                                             │
│  Exportar historial (CSV / PDF)                             │
└─────────────────────────────────────────────────────────────┘
```

**Componentes:**
- Gráfico de valor del portafolio en el tiempo (área, no línea, para enfatizar acumulación de capital).
- Log de transacciones completo: fecha, tipo, ticker, monto, saldo resultante.
- Eventos corporativos: splits, dividendos especiales, cambios de ticker, fusiones.
- Exportación de historial a CSV o PDF (útil para impuestos y auditoría personal).

---

## 6. Qué cálculos se realizarán (Software Architect + Principal Investor)

### 6.1 TWRR (Time-Weighted Rate of Return)

El estándar de la industria para medir desempeño de inversión independientemente de flujos de caja externos.

**Fórmula conceptual:**
Divide el periodo en sub-periodos cada vez que hay un flujo de caja (aporte o retiro). Calcula el retorno de cada sub-periodo y los encadena:

```
TWRR = [(1 + r₁) × (1 + r₂) × ... × (1 + rₙ)] - 1
```

Donde cada `r` es el retorno de un sub-periodo entre flujos de caja.

**Para qué sirve:** Responde "¿qué tan bien seleccioné los activos?" ignorando cuándo metí o saqué dinero.

### 6.2 MWRR / XIRR (Money-Weighted Rate of Return)

Retorno ponderado por dinero. Incluye el efecto del timing de aportes y retiros.

**Fórmula conceptual:**
Tasa de descuento que iguala el valor presente de todos los flujos de caja al valor final:

```
Σ [CFₜ / (1 + r)^t] = Valor Final
```

Resuelto numéricamente (método de Newton-Raphson o similar).

**Para qué sirve:** Responde "¿qué tan bien gestioné mi dinero?" incluyendo si tuve suerte o mala suerte con el timing de mis aportes.

### 6.3 CAGR (Compound Annual Growth Rate)

```
CAGR = (Valor Final / Valor Inicial)^(1 / años) - 1
```

Ajustado por flujos de caja externos usando XIRR como base cuando hay aportes intermedios.

### 6.4 Yield on Cost

```
Yield on Cost = Dividendos Anuales Esperados / Precio Promedio de Compra
```

**Para qué sirve:** Métrica clave para inversores de dividendos. Muestra el rendimiento real sobre lo que pagó originalmente, no sobre el precio de mercado actual.

### 6.5 Max Drawdown

```
Max Drawdown = (Pico - Valle posterior) / Pico
```

Calculado en el histórico diario del valor del portafolio. Mide la peor caída desde un máximo histórico hasta un mínimo posterior antes de recuperar el máximo.

### 6.6 Beta vs. Benchmark

```
Beta = Covarianza(Retornos Portafolio, Retornos Benchmark) / Varianza(Retornos Benchmark)
```

Calculado sobre retornos diarios de los últimos 12 meses (o el periodo disponible si es menor).

### 6.7 Sharpe Ratio (simplificado)

```
Sharpe = (Rentabilidad anualizada - Tasa libre de riesgo) / Volatilidad anualizada
```

La tasa libre de riesgo se toma de bonos del Tesoro de EEUU a 10 años (valor externo actualizado diariamente).

### 6.8 Dividend Projection

Para cada posición con dividendos:
1. Identificar dividendos declarados y fechas ex-dividendo futuras.
2. Para dividendos recurrentes sin fecha futura confirmada, proyectar basándose en el último dividendo pagado y la frecuencia histórica.
3. Sumar por mes y por año.

### 6.9 Contribución al Retorno por Posición

```
Contribución_i = (Valor_inicial_i × Retorno_i) / Valor_inicial_total
```

Muestra cuánto aportó cada posición al retorno total del portafolio, permitiendo identificar si el retorno viene de pocas posiciones grandes o está bien distribuido.

### 6.10 Costo Base Ajustado

Ajustado por:
- Divisiones (splits): precio se divide, cantidad se multiplica.
- Dividendos reinvertidos (DRIP): se agregan como compras adicionales al precio de mercado en fecha de pago.
- Devoluciones de capital: reducen el costo base.
- Fusiones y adquisiciones: ajuste según ratio de intercambio.

---

## 7. Información realmente útil (qué priorizar)

### Para el inversor de valor/largo plazo

1. **Yield on cost** por posición y en aggregate — más importante que el dividend yield de mercado.
2. **TWRR** — sabe si su selección de activos es buena sin que los aportes distorsionen el número.
3. **Dividendos proyectados próximos 12 meses** — para planificar ingresos.
4. **Tesis vinculada a cada posición** — recuerda por qué compró y bajo qué condiciones vendería.
5. **Concentración** — saber si una sola acción o sector puede dañarlo gravemente.

### Para el inversor de dividendos

1. **Calendario de ex-dividendos** — planificar flujo de caja.
2. **Yield on cost** — ver cómo crece su ingreso real con el tiempo.
3. **Crecimiento de dividendos año sobre año** — tendencias de aumento o corte.
4. **Payout ratio implícito** del portafolio — sostenibilidad de los dividendos.

### Para el inversor de crecimiento

1. **TWRR vs. benchmark de crecimiento** (Nasdaq 100, por ejemplo).
2. **CAGR desde inicio** — crecimiento compuesto real.
3. **Max drawdown** — saber cuánto aguantó en caídas pasadas.
4. **Contribución por posición** — saber si sus apuestas de crecimiento están funcionando.

---

## 8. Diferenciación frente a competidores (matriz detallada)

| Característica | Snowball | Sharesight | Getquin | Port. Performance | TryHard Investors |
|----------------|----------|------------|---------|-------------------|-------------------|
| TWRR / MWRR | Parcial | Sí | No | Sí | **Sí (ambos + XIRR)** |
| Yield on cost | Sí | Sí | No | Sí | **Sí + proyección** |
| Dividendos proyectados | Limitado | Sí | No | No | **Sí (próximos 12 meses)** |
| Benchmark múltiplo | No | Limitado | No | No | **Sí (personalizable)** |
| Tesis vinculada | No | No | No | No | **Sí (diferenciador principal)** |
| Asignación por moneda | No | No | No | No | **Sí** |
| Estrés/test de caída | No | No | No | No | **Sí** |
| Contribución por posición | No | No | No | No | **Sí** |
| Diseño móvil moderno | No | No | Sí | No | **Sí (mobile-first)** |
| Sin componente social | Sí | Sí | No (es social) | Sí | **Sí (enfoque individual)** |
| Exportación CSV/JSON | Limitado | Sí | No | Sí | **Sí (ambos + API en V2)** |

---

## 9. Cómo debería sentirse el usuario

### Emociones deseadas

- **Calma:** No hay colores estridentes, no hay sonidos de alerta constantes, no hay presión para operar. Los números son precisos y tranquilizadores.
- **Confianza institucional:** Siente que tiene acceso a información de nivel profesional (TWRR, drawdown, yield on cost) pero sin la complejidad de un terminal Bloomberg.
- **Claridad inmediata:** En menos de 5 segundos sabe cuánto vale su portafolio, cómo le fue hoy, y si algo requiere su atención.
- **Control:** Puede importar sus datos, exportarlos en cualquier momento, y sabe que la tesis es suya (no pertenece a la plataforma).
- **No arrepentimiento de compra:** Al ver el costo base y el precio actual junto con su tesis original, evita vender por pánico en caídas temporales.

### Qué debe evitar (anti-patrón)

- No gamificar la inversión (sin confetti por ganancias, sin sonidos de "cha-ching").
- No fomentar el trading frecuente (no mostrar P&L intradía de forma prominente en cada posición).
- No abrumar con 50 métricas a la vez (progresiva divulgación: lo esencial primero, lo avanzado después de un clic).
- No vender datos ni mostrar anuncios dentro del portafolio.

---

## 10. Modelo de datos y API (Software Architect)

### Entidades principales

```
portfolio (portafolio del usuario)
├── id (UUID, PK)
├── usuario_id (FK)
├── nombre (string)
├── moneda_base (string, ej. USD, EUR)
├── benchmark_activo (string, ticker o ID de benchmark personalizado)
├── creado_en (timestamp)
└── actualizado_en (timestamp)

position (posición actual en un activo)
├── id (UUID, PK)
├── portfolio_id (FK)
├── empresa_id (FK a catálogo de empresas)
├── cantidad (decimal)
├── costo_base_ajustado (decimal)  ← precio promedio ajustado por splits/DRIP
├── creado_en (timestamp)
└── actualizado_en (timestamp)

transaction (log de todas las operaciones)
├── id (UUID, PK)
├── portfolio_id (FK)
├── empresa_id (FK, nullable para aportes/retiros sin ticker)
├── tipo (enum: compra, venta, dividendo, aporte, retiro, split, fusion)
├── fecha (timestamp)
├── cantidad (decimal, nullable)
├── precio_unitario (decimal, nullable)
├── monto_total (decimal)
├── moneda (string)
├── tipo_cambio (decimal, nullable)  ← si la operación es en moneda distinta a la base
├── notas (text)
└── creado_en (timestamp)

dividend_projection (proyección de dividendos futuros)
├── id (UUID, PK)
├── portfolio_id (FK)
├── empresa_id (FK)
├── fecha_ex_dividendo (date)
├── monto_estimado (decimal)
├── confirmado (boolean)
└── creado_en (timestamp)

portfolio_snapshot (instantánea diaria del valor del portafolio)
├── id (UUID, PK)
├── portfolio_id (FK)
├── fecha (date)
├── valor_total (decimal, en moneda base)
├── valor_invertido (decimal, costo base acumulado)
├── creado_en (timestamp)
```

### Endpoints API (`/api/v1/`)

| Endpoint | Método | Descripción | Auth |
|----------|--------|-------------|------|
| `/portfolios` | GET | Listar portafolios del usuario | Requerida |
| `/portfolios` | POST | Crear portafolio | Requerida |
| `/portfolios/{id}` | GET | Detalle de portafolio (resumen dashboard) | Requerida |
| `/portfolios/{id}/positions` | GET | Lista de posiciones con métricas | Requerida |
| `/portfolios/{id}/positions/{id}` | GET | Detalle de posición individual | Requerida |
| `/portfolios/{id}/transactions` | GET | Historial de transacciones | Requerida |
| `/portfolios/{id}/transactions` | POST | Crear transacción manual | Requerida |
| `/portfolios/{id}/performance` | GET | TWRR, MWRR, CAGR, max DD, tabla mensual | Requerida |
| `/portfolios/{id}/dividends` | GET | Historial y proyección de dividendos | Requerida |
| `/portfolios/{id}/allocation` | GET | Asignación por sector, geografía, moneda, etc. | Requerida |
| `/portfolios/{id}/benchmark` | GET | Comparativa vs. benchmark | Requerida |
| `/portfolios/{id}/risk` | GET | Volatilidad, beta, Sharpe, concentración, stress test | Requerida |
| `/portfolios/{id}/history` | GET | Valor en el tiempo + snapshots | Requerida |
| `/portfolios/{id}/import` | POST | Importar CSV de bróker | Requerida |
| `/portfolios/{id}/export` | GET | Exportar CSV/JSON/PDF | Requerida |

### Consideraciones técnicas

1. **Moneda base:** Todas las operaciones se convierten a la moneda base del portafolio usando tipos de cambio históricos del día de la operación. Los tipos de cambio se obtienen de un proveedor externo y se cachean.
2. **Cálculos en tiempo real vs. pre-calculados:** TWRR y MWRR son costosos de calcular en cada request. Se pre-calculan diariamente en un job nocturno y se almacenan en `portfolio_snapshot`. Para consultas intradía se usa una aproximación basada en precios actuales.
3. **Snapshot diario:** Cada medianoche se toma una foto del valor del portafolio. Esto permite calcular drawdown y rendimiento en cualquier periodo sin recalcular desde cero.
4. **Importación CSV:** Cada bróker tiene un formato diferente. Se define un esquema de importación flexible con mapeo de columnas (el usuario mapea columnas del CSV a campos del sistema). Se valida y se muestran errores fila por fila.
5. **Consistencia:** Las operaciones de escritura (compra, venta, dividendo) actualizan la posición, el valor del portafolio, y programan la recalculación de métricas de rendimiento.

---

## 11. Métricas de éxito del módulo

| Métrica | Objetivo V1 | Cómo se mide |
|---------|-------------|--------------|
| Usuarios con ≥1 portafolio importado | 80% de usuarios activos | Evento "portfolio_created" |
| Usuarios que revisan TWRR semanalmente | 50% de usuarios activos | Vistas a sección Performance |
| Dividendos proyectados vs. recibidos | Desviación < 5% | Comparación proyección vs. transacciones reales |
| Exportaciones de datos | 20% de usuarios activos mensuales | Evento "portfolio_exported" |
| Tesis vinculadas a posiciones | 60% de posiciones tienen tesis | Asociación position → tesis |
| Tiempo en Dashboard | > 60 segundos promedio | Analytics de página |

---

## 12. Criterios de aceptación (QA)

1. **Importación:** Al importar un CSV de 100 operaciones, el sistema debe crear las posiciones correctas, calcular el costo base ajustado, y mostrar advertencias para operaciones con datos faltantes.
2. **TWRR:** Si el usuario hace un aporte de $1.000 a mitad de mes y el mercado sube 5%, el TWRR debe mostrar ~5% (no distorsionado por el aporte), mientras que el MWRR refleja el timing del aporte.
3. **Dividendos:** Al recibir un dividendo, el sistema debe registrarlo, actualizar el valor del portafolio, y proyectar el próximo dividendo de esa posición basado en la frecuencia histórica.
4. **Benchmark:** Cambiar el benchmark de S&P 500 a Nasdaq 100 debe actualizar inmediatamente el gráfico comparativo y las métricas de diferencia.
5. **Exportación:** Exportar a CSV debe incluir todas las columnas del log de transacciones con fechas en formato ISO 8601.
6. **Riesgo:** Si una posición representa más del 20% del portafolio, debe mostrarse una advertencia visual en la sección de asignación.
7. **Mobile:** En pantallas < 768px, el dashboard debe mostrar las 4 métricas principales apiladas verticalmente, y el gráfico de rendimiento debe ser scrollable horizontalmente.

---

**Fin de la especificación.**

Este documento define Portfolio Management como el núcleo de TryHard Investors. No se ha generado código, componentes ni pantallas. Es la referencia para el agente Frontend Engineer (implementación de módulos) y el Backend Engineer (endpoints, modelo de datos, jobs de cálculo).
