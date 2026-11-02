# Especificación de Producto — Investment Thesis System

TryHard Investors — Módulo central de toma de decisiones y aprendizaje.
Autores: Product Manager, Principal Investor, UI/UX Designer, Software Architect.
Estado: Especificación de producto y diseño (sin código).
Fecha: 2026-11-01.

---

## 1. Resumen ejecutivo

### Qué es el Investment Thesis System

Es el sistema de registro, revisión y aprendizaje de decisiones de inversión de TryHard Investors. No es una nota de texto suelta. Es un estructurado de decisión que obliga al inversor a escribir por qué compra, qué riesgos asume, qué catalizadores espera, a qué precio vendería, qué invalidaría su tesis, y luego revisar periódicamente si la tesis sigue vigente. Finalmente, compara la tesis original con el resultado real del activo para crear un ciclo de aprendizaje continuo.

### Por qué es la principal razón para usar TryHard Investors

TradingView te da gráficos. FinChat te da transcripciones. GuruFocus te da datos. Ninguno te obliga a documentar tu propio razonamiento, ni te avisa cuando tu tesis original está rota, ni te muestra cuánto acertaste o erraste con el tiempo. TryHard Investors es la primera herramienta que trata la tesis de inversión como ciudadano de primera clase, conectada a tu portafolio real, tus alertas y tu historial.

---

## 2. Qué problema resuelve

### Problema 1: Invertir sin memoria

El inversor medio compra una acción por una razón que olvida seis meses después. No recuerda si compró por bajo P/E, por un lanzamiento de producto, o por una recomendación de un influencer. Cuando el precio cae, no sabe si su tesis original sigue vigente o si el mundo cambió. Vende por pánico o mantiene por inercia.

### Problema 2: No hay distinción entre suerte y habilidad

Sin un registro escrito de por qué se compró, es imposible saber si el buen resultado fue por buena selección o por buen mercado. El inversor no puede aprender de sus errores porque no tiene registro de qué pensó en el momento de la decisión.

### Problema 3: Las tesis se difumen con el tiempo

Incluso los inversores serios que escriben tesis en Notion o Excel las abandonan. No hay recordatorio de revisión, no hay historial de cambios, no hay conexión con el precio actual ni con el portafolio. La tesis se convierte en literatura muerta.

### Problema 4: Decisiones emocionales sin ancla

Cuando el mercado se pone volátil, el inversor no tiene un documento que diga "compré esto por X razón y venderé si ocurre Y". La ausencia de una tesis escrita expone al inversor a decisiones impulsivas.

---

## 3. Cómo documentan sus decisiones los mejores inversores

Antes de definir la funcionalidad, analizamos cómo operan los inversores institucionales y value investors serios:

| Inversor / Enfoque | Qué documentan | Cómo lo revisan |
|--------------------|----------------|-----------------|
| Warren Buffett | Carta anual a accionistas: razonamiento de compra, precio pagado, expectativa de largo plazo | Revisa desempeño vs. S&P 500 anualmente |
| Seth Klarman | Memos de inversión: tesis, riesgo a la baja, margen de seguridad | Revisa posiciones cuando cambian los fundamentales |
| Howard Marks | Memos: ciclo de mercado, posición en el ciclo, consenso vs. realidad | Revisa periódicamente su visión macro |
| Michael Mauboussin | Diario de decisión: qué esperaba, por qué, qué podría salir mal | Revisa decisiones pasadas para calibrar confianza |
| Ray Dalio | Principios: reglas de decisión escritas, sistema de mérito de ideas | Revisa y actualiza principios continuamente |
| Mohnish Pabrai | Lista de verificación (checklist) antes de comprar | Revisa checklist antes de cada decisión |

**Lo que TryHard Investors adopta:**
- Tesis escrita antes de comprar (no después).
- Registro explícito de riesgos y condiciones de invalidación.
- Revisión programada en el tiempo, no solo cuando el precio se mueve.
- Comparación posterior: tesis original vs. resultado real.
- Ciclo de aprendizaje: la revisión alimenta la próxima decisión.

---

## 4. Flujo completo del usuario

### 4.1 Flujo de creación de tesis (antes de comprar)

```
1. Usuario está en Análisis de Empresa de AAPL o en Watchlist de AAPL
2. Clica "Escribir tesis" o "Nueva tesis"
3. Sistema abre formulario de tesis vinculado a ese ticker
4. Usuario rellena campos obligatorios:
   - Motivo de compra (por qué creo que está barato / tiene potencial)
   - Valor intrínseco estimado (mi cálculo de qué vale la empresa)
   - Precio objetivo (precio al que estaría dispuesto a vender con ganancia)
   - Riesgos principales (qué podría salir mal)
   - Catalizadores (qué eventos harían subir el precio)
   - Condiciones de venta (bajo qué escenario vendo parte o todo)
   - Invalidación de la tesis (qué hecho o precio rompería mi razón de compra)
5. Usuario puede asociar la tesis a una posición existente en portafolio
   o marcarla como "Tesis pendiente de ejecución" (aún no comprado)
6. Clica "Guardar tesis" → se crea versión 1
7. Sistema programa primera revisión en 90 días (configurable)
8. Tesis queda visible en:
   - Detalle de la empresa (Análisis de Empresas)
   - Detalle de la posición (Portfolio, si está comprado)
   - Detalle del activo en Watchlist (si está seguido pero no comprado)
   - Lista de tesis del usuario (Mis tesis)
```

### 4.2 Flujo de revisión periódica (el corazón del sistema)

```
1. Llega la fecha de revisión programada (o el usuario la dispara manualmente)
2. Usuario recibe notificación: "Hace 90 días escribiste una tesis sobre AAPL. ¿Sigue vigente?"
3. Usuario entra a la tesis desde la notificación o desde "Mis tesis"
4. Ve la tesis original lado a lado con los datos actuales:
   - Precio cuando escribió la tesis vs. precio actual
   - Valor intrínseco estimado entonces vs. ahora
   - Precio objetivo vs. precio actual
   - Fundamental clave (P/E, ROE, etc.) entonces vs. ahora
5. Usuario responde al cuestionario de revisión:
   - ¿Sigue vigente la tesis? (Sí / Parcialmente / No)
   - ¿Ha cambiado algo fundamental desde que escribí la tesis?
   - ¿He comprado más, vendido parte, o mantenido sin cambios?
   - ¿Qué aprendí desde la última revisión?
6. Sistema guarda la revisión como nueva versión (versión 2, 3, etc.)
7. Sistema programa la siguiente revisión (90 días, o el intervalo que elija el usuario)
8. Si la tesis está "No vigente", el sistema sugiere:
   - Cerrar tesis con resultado (validada / invalidada)
   - O crear una nueva tesis para reemplazarla
```

### 4.3 Flujo de cierre de tesis (post-mortem)

```
1. Usuario vende la posición o decide que la tesis ya no aplica
2. Clica "Cerrar tesis"
3. Sistema pide resultado final:
   - Resultado de la inversión (ganancia/pérdida %, múltiplo de dinero)
   - ¿La tesis se cumplió? (Sí / Parcialmente / No)
   - ¿Por qué salió bien o mal? (texto libre)
   - ¿Qué haría diferente la próxima vez?
4. Sistema guarda la tesis como "Cerrada" con resultado asociado
5. La tesis queda disponible en el historial para comparar con futuras decisiones
6. Métrica de acierto del usuario se actualiza (tasa de tesis validadas vs. invalidadas)
```

---

## 5. Qué verá el usuario (pantallas)

### 5.1 Pantalla: Mis Tesis (lista central)

```
┌─────────────────────────────────────────────────────────────┐
│ Mis Tesis                                       [ + Nueva ] │
├─────────────────────────────────────────────────────────────┤
│  Filtros: [ Todas ] [ Activas ] [ Cerradas ] [ Por revisar ]│
│  Ordenar: [ Última revisión ] [ Próxima revisión ] [ Rentabilidad ]│
│                                                             │
│  ┌─────────┬──────────┬──────────┬──────────┬──────────┐   │
│  │ Ticker  │ Estado   │ Última   │ Próxima  │ Resultado│   │
│  │         │          │ revisión │ revisión │          │   │
│  ├─────────┼──────────┼──────────┼──────────┼──────────┤   │
│  │ AAPL    │ Activa   │ hace 30d │ en 60d   │ +12.4%   │   │
│  │ TSLA    │ Por revisar│ hace 95d │ Vencida  │ —        │   │   │
│  │ NVDA    │ Cerrada  │ —        │ —        │ +45.0%   │   │   │
│  └─────────┴──────────┴──────────┴──────────┴──────────┘   │
│                                                             │
│  Resumen                                                    │
│  Tesis activas: 12    Por revisar: 3    Cerradas: 8        │
│  Tasa de acierto (tesis validadas): 62%                     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Estados:** Activa, Por revisar (vencida), Cerrada (validada/invalidada), Borrador.

### 5.2 Pantalla: Crear / Editar Tesis

Formulario de una sola columna, ancho máximo 700px, centrado.

```
┌─────────────────────────────────────────────────────────────┐
│  Nueva tesis para AAPL                            [ Guardar ]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Estado de la posición                                      │
│  ( ) No tengo posición (tesis pendiente de ejecución)       │
│  (●) Ya tengo esta posición en mi portafolio                │
│                                                             │
│  1. Motivo de compra                                        │
│  _________________________________________________________  │
│  "Creo que Apple está subvalorada porque su segmento de     │
│  servicios tiene márgenes del 70% y el mercado solo        │
│  valora el hardware..."                                     │
│                                                             │
│  2. Valor intrínseco estimado                               │
│  $220.00    [ ¿Cómo lo calculaste? ]                        │
│                                                             │
│  3. Precio objetivo                                         │
│  $250.00                                                        │
│                                                             │
│  4. Riesgos principales                                     │
│  _________________________________________________________  │
│  "Ralentización en ventas de iPhone en China..."           │
│                                                             │
│  5. Catalizadores                                           │
│  _________________________________________________________  │
│  "Lanzamiento de iPhone 17, nuevos servicios de IA..."     │
│                                                             │
│  6. Condiciones de venta                                    │
│  _________________________________________________________  │
│  "Vendería si el P/E supera 35 o si los servicios caen     │
│  más del 20% interanual..."                                 │
│                                                             │
│  7. Invalidación de la tesis                                │
│  _________________________________________________________  │
│  "Si Apple pierde cuota de mercado en servicios por 2      │
│  trimestres consecutivos, mi tesis se rompe..."             │
│                                                             │
│  8. Intervalo de revisión                                   │
│  [ 30 días ] [ 60 días ] [ 90 días ] [ Personalizado ]      │
│                                                             │
│  [ Guardar como borrador ] [ Guardar y activar ]           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 5.3 Pantalla: Detalle de Tesis (vista principal)

```
┌─────────────────────────────────────────────────────────────┐
│  AAPL                    $187.30   +1.2%   [ ⋮ ]           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Tesis de inversión                                       v3  │
│  Última revisión: hace 30 días    Próxima: en 60 días       │
│  Estado: ● Activa    Posición: 10 acciones @ $170.00        │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  MOTIVO DE COMPRA                                        │ │
│  │  "Apple tiene margen de servicios..."                   │ │
│  ├───────────────────────────────────────────────────────┤ │
│  │  VALOR INTRÍNSECO    PRECIO OBJETIVO    PRECIO ACTUAL  │ │
│  │  $220.00             $250.00            $187.30        │ │
│  │                                                       │ │
│  │  Distancia a objetivo: +33.5%   Distancia a precio:   │ │
│  │                                       de entrada: +10.2%│ │
│  ├───────────────────────────────────────────────────────┤ │
│  │  RIESGOS                                               │ │
│  │  "Ralentización en ventas de iPhone en China..."       │ │
│  ├───────────────────────────────────────────────────────┤ │
│  │  CATALIZADORES                                         │ │
│  │  "Lanzamiento de iPhone 17, servicios de IA..."        │ │
│  ├───────────────────────────────────────────────────────┤ │
│  │  CONDICIONES DE VENTA                                  │ │
│  │  "Vendería si P/E > 35..."                             │ │
│  ├───────────────────────────────────────────────────────┤ │
│  │  INVALIDACIÓN                                          │ │
│  │  "Si Apple pierde cuota en servicios 2 trimestres..."  │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │                    HISTORIAL DE VERSIONES              │ │
│  │                                                         │ │
│  │  v3 — hace 30 días    [ Revisada ]                      │ │
│  │  v2 — hace 120 días   [ Revisada ]                      │ │
│  │  v1 — hace 200 días  [ Creada ]                         │ │
│  │                                                         │ │
│  │  [ Comparar v1 vs v3 ] [ Ver diff de cambios ]          │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │              REVISIÓN PERIÓDICA                         │ │
│  │                                                         │ │
│  │  ¿Sigue vigente la tesis?  [●] Sí  [ ] Parcial  [ ] No │ │
│  │  ¿Ha cambiado algo fundamental?                        │ │
│  │  ___________________________________________________   │ │
│  │                                                         │ │
│  │  [ Guardar revisión ] [ Posponer 30 días ]             │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  [ Cerrar tesis ] [ Duplicar tesis ] [ Compartir (V2) ]    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 5.4 Pantalla: Comparación Tesis vs. Realidad (Post-mortem)

```
┌─────────────────────────────────────────────────────────────┐
│  AAPL — Tesis vs. Realidad                         [ Cerrar ]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Tesis original (v1 — hace 200 días)                        │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  Precio al comprar: $170.00                            │ │
│  │  Valor intrínseco: $220.00                             │ │
│  │  Precio objetivo: $250.00                              │ │
│  │  Motivo: "Servicios con margen 70%..."                 │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  Resultado real (posición cerrada)                         │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  Precio de venta: $210.00                              │ │
│  │  Rentabilidad: +23.5%                                  │ │
│  │  Tiempo mantenido: 8 meses                             │ │
│  │  ¿Tesis validada?  [●] Sí  [ ] Parcial  [ ] No         │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  ANÁLISIS DE DIFERENCIAS                               │ │
│  │                                                         │ │
│  │  • Precio objetivo ($250) no se alcanzó, pero se       │ │
│  │    vendió con ganancia por cambio de condiciones       │ │
│  │  • El motivo de compra (servicios) se confirmó:        │ │
│  │    ingresos de servicios crecieron 14% interanual      │ │
│  │  • El riesgo de China se materializó parcialmente,     │ │
│  │    pero no fue determinante                            │ │
│  │  • Lección: vender ante deterioro fundamental, no      │ │
│  │    solo ante alcanzar precio objetivo                  │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  QUÉ HARÍA DIFERENTE LA PRÓXIMA VEZ                    │ │
│  │  "Establecería stop trailing más temprano..."          │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 5.5 Pantalla: Revisión periódica (cuestionario contextual)

```
┌─────────────────────────────────────────────────────────────┐
│  Revisar tesis: AAPL                                [ Guardar ]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Última vez que revisaste: hace 90 días                      │
│  Datos desde entonces:                                      │
│  ┌──────────────┬──────────────┬──────────────┐            │
│  │ Métrica      │ Al escribir  │ Hoy           │            │
│  ├──────────────┼──────────────┼──────────────┤            │
│  │ Precio       │ $170.00      │ $187.30       │            │
│  │ P/E          │ 28.4×        │ 31.2×         │            │
│  │ ROE          │ 45.2%        │ 48.1%         │            │
│  │ Valor intr.  │ $220.00      │ $235.00       │            │
│  └──────────────┴──────────────┴──────────────┘            │
│                                                             │
│  Preguntas de revisión                                      │
│                                                             │
│  1. ¿Sigue vigente tu tesis original?                       │
│     [●] Sí    [ ] Parcialmente    [ ] No                    │
│                                                             │
│  2. ¿Ha cambiado algo fundamental en el negocio?           │
│     ___________________________________________________   │
│                                                             │
│  3. ¿Has comprado más, vendido parte o mantenido?          │
│     [ ] Compré más    [ ] Vendí parte    [●] Mantenido     │
│                                                             │
│  4. ¿Qué aprendiste desde la última revisión?              │
│     ___________________________________________________   │
│                                                             │
│  5. ¿Actualizas tu valor intrínseco estimado?              │
│     $______    [ ] No cambio                                │
│                                                             │
│  6. ¿Actualizas tu precio objetivo?                         │
│     $______    [ ] No cambio                                │
│                                                             │
│  [ Guardar revisión ] [ Posponer revisión 30 días ]        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 6. Información que debe registrar (schema de tesis)

### Campos obligatorios (para activar una tesis)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| Ticker | String | Empresa asociada |
| Usuario | FK | Dueño de la tesis |
| Motivo de compra | Texto largo | Por qué se compra esta empresa en este momento |
| Valor intrínseco estimado | Decimal | Qué vale la empresa según el usuario |
| Precio objetivo | Decimal | Precio al que vendería con ganancia |
| Riesgos principales | Texto largo | Qué podría salir mal |
| Catalizadores | Texto largo | Eventos que harían subir el precio |
| Condiciones de venta | Texto largo | Bajo qué escenario vende parte o toda la posición |
| Invalidación de la tesis | Texto largo | Qué hecho o precio rompería la razón de compra |
| Intervalo de revisión | Enum | 30 / 60 / 90 / 180 días o personalizado |
| Estado | Enum | Borrador / Activa / Por revisar / Cerrada |

### Campos opcionales (para enriquecer)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| Posición asociada | FK | Posición del portafolio a la que se vincula |
| Precio de entrada | Decimal | Precio promedio al que compró (si ya tiene posición) |
| Fecha de primera compra | Fecha | Cuándo compró por primera vez |
| Cantidad | Decimal | Cuántas acciones posee |
| Checklist pre-compra | Array | Items verificados antes de comprar (V2) |
| Fuente de idea | Enum | Análisis propio, recomendación, screener, noticia (V2) |
| Convicción | Enum 1-5 | Nivel de confianza en la tesis (V2) |

### Campos de revisión (cada revisión genera versión nueva)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| Número de versión | Integer | 1, 2, 3... |
| Fecha de revisión | Fecha | Cuándo se hizo la revisión |
| ¿Sigue vigente? | Enum | Sí / Parcialmente / No |
| Cambio fundamental | Texto | Qué cambió desde la última revisión |
| Acción tomada | Enum | Compré más / Vendí parte / Mantenido / Cerré |
| Nuevo valor intrínseco | Decimal | Si se actualizó |
| Nuevo precio objetivo | Decimal | Si se actualizó |
| Lección aprendida | Texto | Qué aprendió el usuario |

### Campos de cierre (post-mortem)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| Fecha de cierre | Fecha | Cuándo se cerró la tesis |
| Precio de venta | Decimal | Precio al que salió (si vendió) |
| Rentabilidad total | Decimal | % de ganancia/pérdida |
| Tiempo mantenido | Integer | Días o meses |
| ¿Tesis validada? | Enum | Sí / Parcialmente / No |
| Por qué salió bien/mal | Texto | Análisis del resultado |
| Qué haría diferente | Texto | Lección para el futuro |

---

## 7. Relación con los demás módulos

### 7.1 Con Portfolio Management

- Cada tesis puede vincularse a una **posición existente** en el portafolio.
- Si el usuario aún no tiene la posición, la tesis queda como "pendiente de ejecución" y aparece en el detalle del activo en watchlist.
- Al cerrar una posición (vender todo), el sistema sugiere cerrar la tesis asociada y registrar el resultado.
- El rendimiento de la posición (TWRR, MWRR) se muestra junto a la tesis para que el usuario vea si su tesis estuvo bien respaldada por los números.
- La tesis aparece como pestaña dentro del detalle de cada posición en Portfolio.

### 7.2 Con Watchlist

- Desde cualquier activo en watchlist, el usuario puede escribir una tesis.
- La tesis se muestra en la tarjeta del activo dentro de la watchlist (estado: "Tesis vigente", "Sin tesis", "Tesis desactualizada").
- Al agregar un activo seguido a portafolio, el sistema pregunta: "¿Quieres escribir una tesis para esta posición?".
- Las watchlists pueden filtrarse por "Con tesis", "Sin tesis", "Tesis por revisar".

### 7.3 Con Alertas

- Cada tesis puede generar **alertas vinculadas**:
  - Alerta de precio objetivo: notificar cuando el precio alcance el precio objetivo de la tesis.
  - Alerta de stop/invalidación: notificar si ocurre el evento que invalida la tesis (ej. P/E > 35, caída X% desde entrada).
  - Alerta de revisión: notificar cuando llega la fecha programada de revisión periódica.
- Cuando una alerta se dispara, la notificación incluye el extracto de la tesis vinculada para dar contexto.
- Las alertas de tesis aparecen en "Mis alertas" con el tipo "Tesis".

### 7.4 Con Company Analysis

- La pestaña "Tesis" dentro del Análisis de Empresa muestra la tesis del usuario para ese activo (si existe).
- Desde el análisis de empresa, el usuario puede crear, editar o revisar la tesis.
- Los datos fundamentales del análisis de empresa (P/E, ROE, etc.) se muestran junto a la tesis para comparar con los valores del momento en que se escribió.
- El gráfico de precio muestra una línea horizontal anotada con "Precio al escribir tesis" y "Valor intrínseco estimado".

---

## 8. Sistema de revisiones periódicas

### 8.1 Programación automática

- Al crear una tesis, el usuario selecciona el intervalo de revisión (default: 90 días).
- El sistema calcula la fecha de próxima revisión y la almacena.
- Cada medianoche, un worker revisa qué tesis tienen fecha de revisión vencida o próxima (en 3 días).
- Se genera una notificación (email + push web) para cada tesis por revisar.

### 8.2 Cuestionario de revisión

Cada revisión presenta al usuario:

1. **Estado de vigencia:** ¿Sigue vigente la tesis? (Sí / Parcialmente / No)
2. **Cambios fundamentales:** ¿Ha cambiado algo en el negocio, sector o macro que afecte la tesis?
3. **Acción en portafolio:** ¿Compró más, vendió parte, mantuvo sin cambios?
4. **Actualización de estimaciones:** ¿Quiere actualizar valor intrínseco y precio objetivo?
5. **Lección:** ¿Qué aprendió desde la última revisión?

### 8.3 Acciones después de la revisión

| Respuesta del usuario | Acción del sistema |
|-----------------------|-------------------|
| Sigue vigente | Guarda revisión, programa siguiente en el mismo intervalo |
| Parcialmente | Guarda revisión, sugiere actualizar precio objetivo o valor intrínseco, programa siguiente en 30-60 días |
| No | Guarda revisión, sugiere cerrar tesis o crear nueva tesis, programa alerta de revisión en 30 días |

### 8.4 Escalamiento de revisiones vencidas

- Tesis con revisión vencida: aparece con badge rojo "Por revisar" en Mis Tesis y en el detalle del activo.
- Tesis con revisión vencida > 30 días: notificación adicional por email.
- Tesis con revisión vencida > 90 días: el sistema sugiere archivar o cerrar la tesis si el usuario no ha interactuado con el activo.

---

## 9. Historial de cambios (versionado)

### 9.1 Modelo de versionado

Cada vez que el usuario edita o revisa una tesis:

- No se sobrescribe la versión anterior.
- Se crea una nueva versión (v2, v3, v4...) con fecha y hora.
- Cada versión almacena todos los campos de la tesis en ese momento.
- Las revisiones periódicas también generan versiones nuevas.

### 9.2 Vista de diff (comparación entre versiones)

```
┌─────────────────────────────────────────────────────────────┐
│  AAPL — Comparar v1 vs v3                          [ Cerrar ]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Campo               │ v1 (hace 200d)   │ v3 (hace 30d)   │
│  ─────────────────── │ ──────────────── │ ─────────────── │
│  Valor intrínseco    │ $220.00          │ $235.00   ▲     │
│  Precio objetivo     │ $250.00          │ $270.00   ▲     │
│  Motivo de compra    │ "Servicios..."   │ "Servicios..."  │
│                       │ (sin cambios)    │ (sin cambios)   │
│  Riesgos             │ "China..."       │ "China +..."    │
│                       │                  │ (amplió)        │
│  Condiciones de venta│ "P/E > 35"       │ "P/E > 40"      │
│  Invalidación        │ "2 trimestres"   │ "1 trimestre"   │
│                       │                  │ (más estricto)  │
│                                                             │
│  Cambios resaltados: ▲ aumento   ▼ decrease   ● modificado │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 9.3 ¿Por qué versionado?

Permite al inversor ver cómo evolucionó su pensamiento. ¿Subió el valor intrínseco porque mejoró el negocio o porque se volvió más optimista sin justificación? ¿Se relajaron las condiciones de venta con el tiempo? Este es el aprendizaje real.

---

## 10. Comparación entre tesis original y resultado real

### 10.1 Cuándo se activa

Cuando el usuario cierra una tesis (vende toda la posición o marca como "No vigente" y decide no mantener).

### 10.2 Qué se compara

| Dimensión | Tesis original | Resultado real |
|-----------|---------------|----------------|
| Precio de compra | $170.00 | $170.00 |
| Precio de salida | (no aplica) | $210.00 |
| Valor intrínseco estimado | $220.00 | (no aplica, cerrado) |
| Precio objetivo | $250.00 | No alcanzado |
| Rentabilidad esperada | +47% (hasta objetivo) | +23.5% (real) |
| Tiempo esperado | 12 meses | 8 meses |
| ¿Tesis validada? | — | Sí / Parcialmente / No |

### 10.3 Preguntas de post-mortem

1. ¿La tesis se cumplió? (Sí / Parcialmente / No)
2. ¿Por qué salió bien o mal?
3. ¿El precio se comportó como esperaba?
4. ¿Los catalizadores ocurrieron?
5. ¿Se materializaron los riesgos?
6. ¿Qué haría diferente la próxima vez?

### 10.4 Métrica de acierto del usuario

```
Tasa de acierto = (Tesis validadas / Total tesis cerradas) × 100
```

Se muestra en "Mis Tesis" y en el perfil del usuario. Se puede filtrar por periodo (últimos 12 meses, todo el historial).

---

## 11. Estados de la tesis

| Estado | Descripción | Transiciones válidas |
|--------|-------------|---------------------|
| Borrador | Tesis en edición, no activada | Borrador → Activa |
| Activa | Tesis vigente, monitoreándose | Activa → Por revisar / Activa → Cerrada |
| Por revisar | Fecha de revisión vencida | Por revisar → Activa / Por revisar → Cerrada |
| Cerrada | Tesis finalizada con resultado | (terminal) |

---

## 12. Entidades y modelo de datos

### 12.1 Entidades principales

```
investment_thesis
├── id (UUID, PK)
├── usuario_id (FK)
├── empresa_id (FK a catálogo de empresas)
├── portfolio_position_id (FK, nullable)  ← posición asociada si existe
├── titulo (string, nullable)            ← ej. "AAPL - Value Play 2026"
├── motivo_compra (text)
├── valor_intrinseco_estimado (decimal, nullable)
├── precio_objetivo (decimal, nullable)
├── riesgos_principales (text, nullable)
├── catalizadores (text, nullable)
├── condiciones_venta (text, nullable)
├── invalidacion_tesis (text, nullable)
├── precio_entrada (decimal, nullable)   ← precio promedio al crear tesis
├── cantidad (decimal, nullable)
├── estado (enum: borrador, activa, por_revisar, cerrada)
├── intervalo_revision_dias (integer, default 90)
├── proxima_revision_en (timestamp, nullable)
├── version_actual (integer, default 1)
├── fecha_creacion (timestamp)
├── fecha_activacion (timestamp, nullable)
├── fecha_cierre (timestamp, nullable)
└── fecha_actualizacion (timestamp)

thesis_version
├── id (UUID, PK)
├── thesis_id (FK)
├── numero_version (integer)
├── motivo_compra (text)
├── valor_intrinseco_estimado (decimal, nullable)
├── precio_objetivo (decimal, nullable)
├── riesgos_principales (text, nullable)
├── catalizadores (text, nullable)
├── condiciones_venta (text, nullable)
├── invalidacion_tesis (text, nullable)
├── fecha_creacion_version (timestamp)
├── tipo_cambio (enum: creacion, edicion, revision_periodica)
├── notas_revision (text, nullable)      ← qué cambió el usuario en esta versión
└── creado_por (FK usuario)

thesis_review
├── id (UUID, PK)
├── thesis_id (FK)
├── version_id (FK)                      ← versión que se revisó
├── fecha_revision (timestamp)
├── sigue_vigente (enum: si, parcialmente, no)
├── cambio_fundamental (text, nullable)
├── accion_tomada (enum: compre_mas, vendi_parte, mantuve, cerre)
├── nuevo_valor_intrinseco (decimal, nullable)
├── nuevo_precio_objetivo (decimal, nullable)
├── leccion_aprendida (text, nullable)
├── proxima_revision_en (timestamp, nullable)
└── creado_por (FK usuario)

thesis_closure
├── id (UUID, PK)
├── thesis_id (FK)
├── fecha_cierre (timestamp)
├── precio_venta (decimal, nullable)
├── rentabilidad_total (decimal, nullable)  ← %
├── tiempo_mantenido_dias (integer, nullable)
├── tesis_validada (enum: si, parcialmente, no)
├── por_que_salio_bien_mal (text, nullable)
├── que_haria_diferente (text, nullable)
├── leccion_principal (text, nullable)
└── creado_por (FK usuario)
```

### 12.2 Relaciones clave

- Un usuario tiene muchas tesis.
- Una tesis pertenece a una empresa y opcionalmente a una posición de portafolio.
- Una tesis tiene muchas versiones (thesis_version).
- Una tesis tiene muchas revisiones (thesis_review).
- Una tesis tiene una o cero cierre (thesis_closure).
- Una alerta puede vincularse a una tesis (alert.tesis_id).

---

## 13. Endpoints API

| Endpoint | Método | Descripción | Auth |
|----------|--------|-------------|------|
| `/theses` | GET | Listar tesis del usuario con filtros | Requerida |
| `/theses` | POST | Crear nueva tesis | Requerida |
| `/theses/{id}` | GET | Detalle de tesis con versiones y revisiones | Requerida |
| `/theses/{id}` | PATCH | Editar tesis (crea nueva versión) | Requerida |
| `/theses/{id}` | DELETE | Eliminar tesis (solo borrador) | Requerida |
| `/theses/{id}/activate` | POST | Activar tesis (borrador → activa) | Requerida |
| `/theses/{id}/close` | POST | Cerrar tesis con resultado post-mortem | Requerida |
| `/theses/{id}/versions` | GET | Listar versiones de una tesis | Requerida |
| `/theses/{id}/versions/{version_id}` | GET | Detalle de una versión específica | Requerida |
| `/theses/{id}/compare` | GET | Comparar dos versiones (diff) | Requerida |
| `/theses/{id}/reviews` | GET | Listar revisiones de una tesis | Requerida |
| `/theses/{id}/reviews` | POST | Crear nueva revisión (nueva versión) | Requerida |
| `/theses/{id}/closure` | GET | Obtener cierre/post-mortem | Requerida |
| `/theses/pending-review` | GET | Tesis con revisión vencida o próxima | Requerida |
| `/theses/stats` | GET | Métricas del usuario (tasa de acierto, total, activas, cerradas) | Requerida |
| `/theses/{id}/closure` | POST | Guardar cierre/post-mortem | Requerida |

### Consideraciones de arquitectura

1. **Inmutabilidad de versiones:** Una vez creada una versión, nunca se modifica. Para editar, se crea una nueva versión.
2. **Cascada de cierre:** Al cerrar una posición en portafolio, el sistema sugiere cerrar la tesis asociada pero no lo obliga (el usuario decide).
3. **Notificaciones ligadas:** La creación de una revisión periódica programa automáticamente una alerta de tipo "tesis".
4. **Búsqueda:** Búsqueda por texto sobre motivo, riesgos, catalizadores (ILIKE en PostgreSQL para V1; Elasticsearch en V2 si el volumen lo justifica).

---

## 14. Alertas relacionadas

| Tipo de alerta | Dispara cuando | Contexto en notificación |
|----------------|----------------|--------------------------|
| Tesis - Revisión programada | Llega fecha de próxima revisión | "Hace 90 días escribiste tu tesis sobre AAPL. ¿Sigue vigente?" |
| Tesis - Precio objetivo | Precio alcanza precio objetivo de la tesis | "AAPL alcanzó tu precio objetivo de $250. Revisa tu tesis." |
| Tesis - Invalidación | Ocurre evento de invalidación (ej. P/E > umbral, caída X%) | "Se rompió una condición de invalidación de tu tesis sobre TSLA." |
| Tesis - Revisión vencida | Revisión vencida > 30 días | "Tu tesis sobre NVDA tiene revisión pendiente desde hace 30 días." |

---

## 15. Métricas del módulo

| Métrica | Objetivo V1 | Cómo se mide |
|---------|-------------|--------------|
| Usuarios con ≥1 tesis activa | 60% de usuarios activos | Evento "thesis_created" |
| Tesis con revisión al día | 70% de tesis activas | Revisión no vencida |
| Tasa de acierto de tesis | Se establece baseline en meses 3-4 | Tesis validadas / total cerradas |
| Tesis vinculadas a posiciones | 80% de tesis activas | Asociación thesis → portfolio_position |
| Tesis cerradas con post-mortem | 50% de tesis cerradas | Campo thesis_closure poblado |
| Tasa de respuesta a alertas de revisión | > 40% | Clic en notificación / notificaciones enviadas |

---

## 16. Criterios de aceptación (QA)

1. **Creación:** Un usuario puede crear una tesis con todos los campos obligatorios y quedará en estado "borrador" hasta que la active.
2. **Activación:** Al activar, la tesis se asocia a la empresa y aparece en el análisis de empresa, watchlist y portfolio (si tiene posición).
3. **Versionado:** Editar una tesis activa crea una nueva versión (v2) sin borrar la v1.
4. **Revisión programada:** Al crear tesis con intervalo 90 días, el sistema programa una notificación para dentro de 90 días.
5. **Comparativa:** En la vista de detalle, el usuario puede comparar v1 vs v3 y ver los cambios resaltados.
6. **Cierre:** Al cerrar una tesis, el sistema requiere rentabilidad total y si la tesis fue validada, parcialmente o no.
7. **Relación con portfolio:** Una tesis vinculada a una posición muestra el rendimiento real de esa posición junto a la tesis.
8. **Relación con watchlist:** En el detalle de un activo en watchlist se muestra si tiene tesis vigente y su estado.
9. **Mobile:** En pantallas pequeñas, el formulario de tesis es scrollable verticalmente y los campos de texto largo se expanden.
10. **Estado vacío:** Un usuario sin tesis ve pantalla con CTA "Escribir tu primera tesis" y explicación de por qué importa.

---

## 17. Diferenciación frente a competidores

| Característica | TradingView | FinChat | GuruFocus | Yahoo Finance | Seeking Alpha | TryHard Investors |
|----------------|-------------|---------|-----------|---------------|---------------|-------------------|
| Tesis de inversión propia | No | No | No | No | No | **Sí, núcleo del producto** |
| Tesis vinculada a portafolio | No | No | No | No | No | **Sí** |
| Versionado de tesis | No | No | No | No | No | **Sí** |
| Revisión periódica programada | No | No | No | No | No | **Sí** |
| Comparación tesis vs. realidad | No | No | No | No | No | **Sí** |
| Registro de motivo, riesgos, catalizadores | No | No | No | No | No | **Sí** |
| Condiciones de venta e invalidación | No | No | No | No | No | **Sí** |
| Tasa de acierto del inversor | No | No | No | No | No | **Sí** |
| Alertas vinculadas a tesis | No | No | No | No | No | **Sí** |

**Análisis de competidores:**

- **TradingView:** Excelente para gráficos y alertas técnicas, pero no tiene concepto de tesis de inversión ni seguimiento de decisiones propias.
- **FinChat:** Potente para transcripciones y Q&A con IA sobre resultados, pero es consumo de información de terceros, no documentación de decisión personal.
- **GuruFocus:** Repositorio de datos fundamentales y carteras de gurús, pero el inversor no documenta su propio razonamiento ni aprende de sus errores.
- **Yahoo Finance:** Datos de mercado y noticias, pero watchlist sin tesis y sin sistema de aprendizaje.
- **Seeking Alpha:** Artículos y análisis de terceros, pero el inversor individual no deja constancia estructurada de por qué compra cada activo.

**TryHard Investors es distinto porque trata la tesis como un activo intelectual del inversor: se escribe, se versiona, se revisa, se cierra y se aprende de ella.**

---

## 18. Cómo debería sentirse el usuario

### Emociones deseadas

- **Disciplina:** Escribir la tesis antes de comprar obliga a pensar, no a reaccionar.
- **Claridad:** En un momento de pánico, el usuario puede leer su propia tesis y recordar por qué compró.
- **Aprendizaje:** El versionado muestra cómo evolucionó su pensamiento. El post-mortem le dice si tuvo razón por las razones correctas o por suerte.
- **Propiedad:** La tesis es suya, no de la plataforma. Puede exportarla, editarla, cerrarla.
- **Calma:** Las revisiones periódicas evitan que tenga que recordar todo. El sistema le avisa cuándo detenerse a pensar.

### Qué debe evitar

- No sugerir "compra" o "venta" automática. El juicio es del usuario.
- No convertir la tesis en contenido social público sin consentimiento explícito (V2).
- No abrumar con campos innecesarios. Los 7 campos obligatorios son suficientes para empezar.
- No hacer que el sistema de revisiones se sienta como tarea burocrática. Debe ser rápido y valioso.

---

**Fin de la especificación.**

Este documento define el Investment Thesis System como la funcionalidad principal y diferenciadora de TryHard Investors. No se ha generado código, componentes ni pantallas. Es la referencia para el agente Frontend Engineer (implementación de formularios, pantallas de tesis, diff, revisiones) y el Backend Engineer (entidades, versionado, workers de revisión, endpoints).
