# Especificación de Pantallas — TryHard Investors

Diseño de experiencia de usuario y estructura visual exhaustivo.
Rol: UI/UX Designer.
Referencias: Apple, Stripe, Notion, Linear.
Estado: Especificación de diseño (sin código).

---

## 1. Alcance y principios

Esta especificación define la estructura visual y de interacción de todas las pantallas del producto insignia, alineada con el design system definido en `design-system.md`.

**Principios rectores:**
- **Claridad financiera (Apple):** mínima carga visual, jerarquía de información impecable, espacio negativo intencional.
- **Confianza y precisión (Stripe):** tipografía limpia, estados de carga sutiles, números alineados a derecha en tablas financieras.
- **Componibilidad (Notion):** tarjetas modulares, paneles laterales deslisables, modos claro y oscuro completos.
- **Velocidad (Linear):** atajos de teclado, navegación por búsqueda rápida (Cmd+K), micro-interacciones de feedback inmediato.

**Modos:** Claro y oscuro, completos en toda la aplicación.
**Enfoque:** Mobile-first; escritorio como expansión del mismo diseño, no como diseño separado.

---

## 2. Arquitectura de información (sitemap)

```
TryHard Investors
├── Landing / Auth
│   ├── Inicio de sesión
│   ├── Registro de cuenta
│   └── Onboarding guiado (4 pasos)
├── Dashboard (inicio)
├── Watchlist
│   ├── Lista de activos seguidos
│   └── Detalle de activo en watchlist
├── Análisis de empresas (activos)
│   └── Detalle de empresa / activo individual
├── Portfolio
│   ├── Resumen de portafolio
│   ├── Lista de posiciones
│   └── Detalle de posición individual
├── Tesis de inversión (V1)
│   ├── Crear tesis
│   ├── Editar tesis
│   └── Historial de versiones de tesis
├── Alertas (V1)
│   ├── Lista de alertas activas
│   └── Crear / editar alerta
└── Configuración
    ├── Perfil y cuenta
    ├── Seguridad (contraseña, MFA)
    ├── Notificaciones
    ├── Suscripción y facturación
    └── Exportación de datos y zona de peligro
```

---

## 3. Sistema de navegación

### 3.1 Navegación global (desktop, > 1024px)

Barra superior fija de 64px de altura, dividida en tres zonas:

| Zona | Elementos | Comportamiento |
|------|-----------|----------------|
| Izquierda | Logo "TryHard Investors" + nombre del producto | Clic vuelve al dashboard. Estado hover: subraya sutilmente el logo. |
| Centro | Buscador global (Cmd+K) | Campo de búsqueda de activos, empresas y menús. Resultados en dropdown con ícono de tipo (acción, ETF, cripto, portafolio). |
| Derecha | Contador de alertas no leídas (badge rojo), avatar de usuario, menú de cuenta | Badge muestra número > 0. Avatar abre menú desplegable con: Perfil, Configuración, Cerrar sesión. |

**Barra lateral de navegación (desktop):** Ancho fijo 260px, siempre visible, dividida en secciones:

1. **Principal:**
   - Dashboard (ícono de cuadrícula)
   - Watchlist (ícono de lista con estrella)
   - Portfolio (ícono de cartera/billetera)

2. **Análisis:**
   - Explorar empresas (ícono de edificio/lupa) — V1
   - Tesis de inversión (ícono de pluma/documento) — V1

3. **Acciones:**
   - Alertas (ícono de campana) — V1
   - + Nuevo (botón primario flotante dentro del sidebar: agregar posición, agregar a watchlist, crear tesis)

4. **Pie del sidebar:**
   - Configuración (ícono de engranaje)
   - Ayuda / Documentación
   - Versión de la aplicación

**Estado activo:** Fondo azul primario al 10%, borde izquierdo de 3px en el mismo color, texto en azul primario. Texto inactivo en gris secundario.

### 3.2 Navegación global (tablet, 768–1024px)

Barra superior fija idéntica. Barra lateral se colapsa a íconos solamente (ancho 72px) con tooltips al hover. Buscador global permanece visible.

### 3.3 Navegación global (móvil, < 768px)

- **Barra inferior fija** de 60px con 5 destinos: Dashboard, Watchlist, Portfolio, Explorar (lupa), Perfil (avatar).
- **Estado activo:** Fondo azul primario al 12%, ícono y texto en azul primario. Texto inactivo en gris secundario.
- **Menú lateral deslizable (hamburguesa en barra superior izquierda):** Abre navegación completa con todas las secciones (incluyendo Configuración, Alertas, Tesis).
- **Buscador:** Accesible desde el menú lateral o barra superior como ícono de lupa que abre pantalla completa de búsqueda.

### 3.4 Breadcrumbs

Solo en pantallas de detalle (análisis de empresa, detalle de posición, edición de tesis). Formato:
`Dashboard > Portfolio > AAPL > Detalle de posición`

Separador: chevron derecho gris claro. Clic en cada nivel navega hacia arriba.

---

## 4. Módulos de la aplicación

Los módulos son bloques funcionales que aparecen en múltiples pantallas.

### 4.1 Módulo: Tarjeta de métrica (Stat Card)

- Contenedor blanco (modo claro) o gris muy oscuro (modo oscuro), borde sutil, radio 12px, padding 20px.
- Encabezado: etiqueta en gris secundario, texto pequeño, mayúsculas, tracking espaciado.
- Valor principal: número grande, peso semibold, alineado a la izquierda.
- Variación: pequeño chip a la derecha del valor (verde si positivo, rojo si negativo), con flecha direccional.
- Sparkline opcional: minigráfico de línea de 7 días debajo del valor, color azul primario al 30% de opacidad.

### 4.2 Módulo: Tarjeta de activo (Asset Card)

- Fondo de tarjeta, radio 12px, borde sutil, padding 16px.
- Izquierda: ícono del sector o letra del ticker en círculo azul primario al 10%.
- Centro: nombre de la empresa (negrita) + ticker (gris secundario, mayúsculas).
- Derecha: precio actual (grande, negrita) + variación del día (chip verde/rojo).
- Línea inferior opcional: variación en el periodo seleccionado (1M, 1Y, etc.).

### 4.3 Módulo: Tabla de posiciones (Portfolio Table)

- Encabezado fijo al hacer scroll: Ticker, Cantidad, Precio promedio, Precio actual, Valor total, Rendimiento %, Acción.
- Filas con hover: fondo gris muy claro al 5%.
- Columna de rendimiento: verde si positivo, rojo si negativo, alineado a derecha.
- Última columna: menú de tres puntos verticales (editar, eliminar, ver detalle).

### 4.4 Módulo: Gráfico financiero (Price Chart)

- Contenedor con radio 16px, fondo de tarjeta.
- Barra de timeframes horizontal encima del gráfico: 1D, 1W, 1M, 3M, 1Y, 5Y, Todo. El activo tiene fondo azul primario al 12%, texto azul primario; inactivos gris secundario.
- Área del gráfico: ejes ligeros, solo eje Y con precios, eje X con fechas. Sin rejilla pesada.
- Línea de precio actual: línea horizontal punteada gris claro con etiqueta de precio al final.
- Indicadores técnicos (V1): toggle para SMA 20/50/200, EMA, RSI, MACD. Cuando se activa, aparece panel adicional debajo del gráfico principal con altura reducida.

### 4.5 Módulo: Panel deslizable (Slide-over Panel)

- Se abre desde la derecha, ancho 420px en desktop, 100% en móvil.
- Fondo de superficie, sombra suave, radio solo en esquina superior izquierda (16px).
- Barra de arrastre superior (ícono de agarrar).
- Clic fuera del panel lo cierra. Tecla Esc también cierra.

---

## 5. Especificación por pantalla

A continuación se detalla cada pantalla con: **Flujo de usuario**, **Layout**, **Componentes** y **Rationale de diseño**.

---

### 5.1 Pantalla: Inicio de sesión

**Flujo de usuario:**
1. Usuario llega a `/login` desde la landing o al intentar acceder a una ruta protegida.
2. Ingresa email y contraseña.
3. Clica "Iniciar sesión".
4. Si tiene MFA habilitado, se le pide el código TOTP.
5. Redirección al dashboard.

**Layout:**
- Contenedor centrado, ancho máximo 400px, padding vertical generoso.
- Logo en la parte superior, centrado.
- Tarjeta blanca con formulario: email (input), contraseña (input con toggle de visibilidad), casilla "Recordarme", enlace "¿Olvidaste tu contraseña?" alineado a derecha.
- Botón primario de ancho completo: "Iniciar sesión".
- Divisor con texto "o continuar con".
- Botón secundario: "Google" / "GitHub" (opcional, proveedor OAuth).
- Enlace inferior: "¿No tienes cuenta? Crear cuenta".

**Componentes:**
- Input con estado de error (borde rojo si falla validación).
- Botón primario y secundario.
- Link de texto.
- Badge de seguridad (icono de candado pequeño junto al título).

**Rationale de diseño:**
Un formulario de login debe ser invisible: sin distracciones, enfocado exclusivamente en la credencial. El centrado vertical y horizontal reduce la carga cognitiva. El candado comunica seguridad financiera desde el primer segundo (valor Stripe: confianza).

---

### 5.2 Pantalla: Registro de cuenta

**Flujo de usuario:**
1. Usuario clica "Crear cuenta" desde el login o la landing.
2. Ingresa nombre completo, email, contraseña (mínimo 8 caracteres, confirmación).
3. Acepta términos de servicio y política de privacidad (casilla obligatoria).
4. Clica "Crear cuenta".
5. Se envía correo de verificación.
6. Redirección a pantalla de verificación de email.
7. Después de verificar, entra al onboarding guiado.

**Layout:**
- Misma estructura centrada que el login, pero tarjeta más alta.
- Campos: nombre, email, contraseña, confirmar contraseña.
- Casilla de términos con enlace a documentos.
- Botón primario: "Crear cuenta".
- Enlace inferior: "Ya tienes cuenta? Iniciar sesión".

**Componentes:**
- Input con indicador de fortaleza de contraseña (barra de progreso debajo del campo).
- Casilla de verificación con texto y enlaces.
- Toast de éxito al enviar.

**Rationale de diseño:**
La fortaleza de contraseña en tiempo real reduce errores y fricción (valor Linear: feedback inmediato). Los términos son obligatorios por cumplimiento financiero (GDPR), pero se presentan de forma discreta para no intimidar.

---

### 5.3 Pantalla: Onboarding guiado (4 pasos)

**Flujo de usuario:**
1. Después de verificar el email, el usuario entra al onboarding.
2. Paso 1 de 4: "¿Cómo te llamas?" (nombre para mostrar).
3. Paso 2 de 4: "Selecciona tu moneda base" (USD, EUR, etc.).
4. Paso 3 de 4: "Importar portafolio" (opcional: subir CSV o capturar manualmente después).
5. Paso 4 de 4: "Configurar MFA" (recomendado, omitible si plan gratuito).
6. Clic en "Finalizar" → Dashboard.

**Layout:**
- Pantalla completa con sidebar de progreso a la izquierda (numerado 1-4, línea vertical conectando los pasos activos).
- Contenido principal a la derecha con el formulario del paso actual.
- Botón "Atrás" (deshabilitado en paso 1) y "Siguiente" (primario, deshabilitado hasta completar campos requeridos).
- Indicador de salto: "Omitir configuración avanzada" en pasos opcionales.

**Componentes:**
- Progress stepper (línea vertical con círculos numerados).
- Select de moneda con banderas opcionales.
- Zona de arrastre para CSV (área con borde punteado, ícono de nube con flecha).
- Toggle para MFA.

**Rationale de diseño:**
El paso progresivo vertical (valor Notion: modularidad) da sensación de avance sin abrumar. Importar CSV es opcional para no bloquear al usuario que quiere empezar rápido. El MFA se presenta como recomendación de seguridad financiera, no como barrera.

---

### 5.4 Pantalla: Dashboard (inicio)

**Flujo de usuario:**
1. Pantalla de entrada tras autenticación.
2. Usuario ve resumen de su portafolio, watchlist reciente y alertas pendientes.
3. Puede clicar en cualquier activo para ir al análisis de empresa.
4. Puede clicar en una posición para ir al detalle del portafolio.
5. Clica "+ Nuevo" para agregar posición o activo a watchlist.

**Layout (desktop, 3 columnas):**

```
┌─────────────────────────────────────────────────────────────────┐
│ Sidebar navega│ Dashboard                                    👤 │
│               │                                                 │
│   Dashboard   │  Resumen del portafolio                         │
│   Watchlist   │  ┌──────────┬──────────┬──────────┬──────────┐ │
│   Portfolio   │  │  Valor   │ Rendim.  │ Rendim.  │ Benchmark│ │
│               │  │  total   │ día      │ total    │ S&P 500  │ │
│   + Nuevo     │  │  $12.450 │ +$1.230  │ +10.9%   │ +8.2%    │ │
│               │  └──────────┴──────────┴──────────┴──────────┘ │
│   Alertas     │                                                 │
│   Configuración│  Watchlist reciente                             │
│               │  ┌─────────┬────────┬────────┬────────┬─────┐ │
│   Ayuda       │  │ Ticker  │ Precio │ Var día│ Var 1m │ ⋮   │ │
│               │  │ AAPL    │ $187.3 │ +1.2%  │ +5.4%  │ ⋮   │ │
│               │  │ TSLA    │ $210.5 │ -0.8%  │ -2.1%  │ ⋮   │ │
│               │  └─────────┴────────┴────────┴────────┴─────┘ │
│               │                                                 │
│               │  Actividad reciente                             │
│               │  [ Alerta disparada: AAPL alcanzó $190 ]       │
│               │  [ Tesis actualizada: TSLA ]                   │
│               │                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Layout (móvil):**
- Stack vertical: métricas en tarjetas de ancho completo (2 por fila si espacio lo permite, 1 en pantallas pequeñas).
- Watchlist como lista scrollable horizontal o tarjetas apiladas.
- Actividad reciente como lista simple.

**Componentes:**
- Stat Cards (4 en fila superior).
- Asset Cards o tabla compacta para watchlist.
- Lista de actividad con íconos pequeños (campana para alerta, pluma para tesis).
- Botón "+ Nuevo" flotante o en barra superior.

**Rationale de diseño:**
El dashboard debe responder en un vistazo: "¿Cómo va mi dinero?" (valor Apple: claridad). Las 4 métricas principales cubren valor, rendimiento diario, rendimiento total y comparación contra benchmark. La watchlist reciente da acceso rápido a lo que el usuario sigue activamente. La actividad reciente cierra el bucle: el usuario ve que algo sucedió y puede actuar.

---

### 5.5 Pantalla: Watchlist (lista de activos seguidos)

**Flujo de usuario:**
1. Usuario navega a Watchlist desde el sidebar.
2. Ve todos los activos que sigue, agrupados por watchlist (puede tener múltiples listas).
3. Clica en un activo → va al análisis de empresa de ese activo.
4. Desliza a la izquierda (móvil) o clica menú ⋮ (desktop) → opciones: "Mover a otra lista", "Eliminar de watchlist", "Crear alerta".
5. Clica "+ Agregar activo" → buscador para agregar nuevo ticker.

**Layout (desktop):**

```
┌─────────────────────────────────────────────────────────────────┐
│ Sidebar          Watchlist                          [ + Agregar ]│
│                                                              ▲   │
│   Dashboard      ▼ Todas mis listas (filtro desplegable)      │
│   Watchlist ▼                                                         │
│   Portfolio    ┌─────────────────────────────────────────────┐   │
│                │ AAPL   Apple Inc.    $187.30   +1.2%   ★   ⋮ │   │
│   + Nuevo      │ TSLA   Tesla Inc.    $210.50   -0.8%   ★   ⋮ │   │
│                │ NVDA   NVIDIA Corp.  $450.20   +3.4%   ★   ⋮ │   │
│   Alertas      └─────────────────────────────────────────────┘   │
│   Configuración                                                      │
│                                                                   │
│   [ Tarjeta vacía si no hay activos: "Tus activos seguidos       │
│     aparecen aquí. Agrega tu primera acción o ETF." ]           │
└─────────────────────────────────────────────────────────────────┘
```

**Componentes:**
- Select de "Todas mis listas" para filtrar por watchlist específica.
- Tabla o filas de activo con: ticker, nombre, precio, variación día, botón estrella (seguir/ignorar), menú ⋮.
- Estado vacío con ilustración sutil y CTA claro.

**Rationale de diseño:**
La watchlist es el módulo de seguimiento pasivo. Debe ser densa pero escaneable: el usuario quiere ver precios y variaciones a simple vista. El filtro por lista soporta a usuarios con múltiples estrategias (valor, dividendo, especulativo). El botón estrella permite dejar de seguir sin borrar datos históricos asociados.

---

### 5.6 Pantalla: Detalle de activo en watchlist

**Flujo de usuario:**
1. Desde la watchlist, clic en un activo abre un panel deslizable (slide-over) o pantalla completa.
2. Muestra precio, gráfico mini de 1 día, variaciones.
3. Opciones: "Ir al análisis completo", "Crear alerta de precio", "Eliminar de watchlist".
4. Cerrar vuelve a la lista.

**Layout (panel deslizable):**
- Encabezado: nombre + ticker, precio grande, variación del día.
- Mini gráfico de sparkline (7 días).
- Fila de datos: apertura, máximo, mínimo, volumen, capitalización.
- Acciones: botón secundario "Ver análisis completo", botón outline "Crear alerta", botón peligro "Eliminar de watchlist".

**Rationale de diseño:**
El panel deslizable mantiene el contexto de la lista (valor Linear: no perder el lugar). Ofrece información suficiente para decidir si vale la pena entrar al análisis completo o crear una alerta rápida.

---

### 5.7 Pantalla: Análisis de empresas (detalle de activo)

Esta es la pantalla más importante del producto. Combina gráfico, tesis de inversión y datos fundamentales.

**Flujo de usuario:**
1. Usuario llega desde dashboard, watchlist, portfolio o buscador.
2. Ve el gráfico principal con precio actual y timeframe seleccionado.
3. Debajo o a un lado, lee la tesis de inversión asociada (si existe).
4. Puede editar la tesis, crear una alerta, o agregar el activo a su portafolio.
5. Ve datos fundamentales: P/E, ROE, dividend yield, etc.
6. Puede comparar este activo con otro (añadir al gráfico).

**Layout (desktop, 2 columnas):**

```
┌─────────────────────────────────────────────────────────────────┐
│ Sidebar          AAPL                       $187.30   +1.2%   │
│                                                      [ Seguir ] │
│   Dashboard      ┌─────────────────────────────────────────┐   │
│   Watchlist      │  [1D][1W][1M][3M][1Y][5Y][Todo]         │   │
│   Portfolio      │                                         │   │
│   + Nuevo        │         [ GRÁFICO PRINCIPAL ]           │   │
│                  │                                         │   │
│   Alertas        │  Línea de precio actual: $187.30 ───────│   │
│   Configuración  │                                         │   │
│                  │  Precio objetivo: $220   Stop: $160     │   │
│                  └─────────────────────────────────────────┘   │
│                  ┌─────────────────────────────────────────┐   │
│                  │          TESIS DE INVERSIÓN             │   │
│                  │                                         │   │
│                  │  Por qué comprar:                       │   │
│                  │  "Apple tiene margen de servicios..."   │   │
│                  │                                         │   │
│                  │  Condiciones de venta:                  │   │
│                  │  "Si P/E supera 35 o servicios caen..." │   │
│                  │                                         │   │
│                  │  [ Editar tesis ] [ Revisar tesis ]     │   │
│                  └─────────────────────────────────────────┘   │
│                  ┌─────────────────────────────────────────┐   │
│                  │      DATOS FUNDAMENTALES (V1)           │   │
│                  │  P/E: 28.4   ROE: 45.2%   Div: 0.5%     │   │
│                  │  Cap. mercado: $2.9T   Beta: 1.2        │   │
│                  └─────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

**Layout (móvil):**
- Stack vertical: encabezado con precio, timeframes, gráfico (ancho completo), sección tesis (colapsable por defecto), sección fundamentales (colapsable).
- Botón flotante "Editar tesis" en esquina inferior derecha si el usuario es dueño de la tesis.

**Componentes:**
- Selector de timeframes (chips horizontales).
- Gráfico financiero principal (módulo definido en 4.4).
- Tarjeta de tesis con campo de texto rico, precio objetivo y stop loss como campos numéricos separados.
- Botones de acción: "Editar tesis", "Crear alerta", "Agregar a portafolio".
- Tabla de dos columnas para datos fundamentales (etiqueta | valor).

**Rationale de diseño:**
Esta pantalla es el corazón del producto: une el "qué está pasando" (gráfico) con el "por qué lo tengo" (tesis) y el "qué vale la empresa" (fundamentales). El gráfico ocupa la parte superior por jerarquía visual; la tesis es el diferenciador y recibe igual peso visual. Los datos fundamentales están en una sección secundaria porque son consulta, no decisión diaria (valor Apple: jerarquía de información).

---

### 5.8 Pantalla: Crear / editar tesis de inversión (V1)

**Flujo de usuario:**
1. Desde el análisis de empresa, clic en "Editar tesis" o "Crear tesis".
2. Se abre pantalla completa o panel deslizable.
3. Usuario escribe: tesis (texto libre), precio objetivo, stop loss, condiciones de venta.
4. Clica "Guardar tesis".
5. La tesis se asocia al activo y aparece en su detalle.
6. Se programa un recordatorio de revisión (30, 60, 90 días).

**Layout:**
- Formulario de una sola columna, ancho máximo 640px, centrado.
- Campos:
  - Ticker (solo lectura, mostrado arriba).
  - Tesis (textarea grande, 10-15 líneas, placeholder: "Escribe por qué crees que este activo es una buena inversión...").
  - Precio objetivo (input numérico con símbolo de moneda).
  - Stop loss (input numérico con símbolo de moneda).
  - Condiciones de venta (textarea opcional).
  - Fecha de revisión sugerida (select: 30, 60, 90 días o personalizada).
- Botones: "Guardar" (primario), "Cancelar" (secundario), "Eliminar tesis" (peligro, solo en edición).

**Componentes:**
- Texarea con contador de caracteres y expansión automática.
- Inputs numéricos con formato de moneda.
- Select de fecha.
- Botón peligro con texto rojo y fondo transparente.

**Rationale de diseño:**
La tesis es un acto de escritura reflexiva. El formulario de una sola columna y ancho limitado evita que el texto se estire demasiado (valor Stripe: legibilidad). Los campos de precio objetivo y stop loss están separados para que el usuario piense en ambos explícitamente. El botón de eliminar es visualmente distinto para evitar borrados accidentales (valor Apple: seguridad).

---

### 5.9 Pantalla: Portfolio (resumen y posiciones)

**Flujo de usuario:**
1. Usuario navega a Portfolio desde el sidebar.
2. Ve resumen general: valor total, rendimiento día, rendimiento total, distribución por activo.
3. Clica en una posición → va al detalle de esa posición.
4. Clica "+ Agregar posición" → formulario para capturar ticker, cantidad, precio promedio, fecha.
5. Puede filtrar por portafolio si tiene varios (dropdown superior).
6. Puede exportar a CSV o JSON.

**Layout (desktop):**

```
┌─────────────────────────────────────────────────────────────────┐
│ Sidebar          Portfolio: "Largo plazo"        [ ⚙️ ] [ + ]   │
│                                                              ▲   │
│   Dashboard      ┌──────────┬──────────┬──────────┬──────────┐ │
│   Watchlist      │  Valor   │ Rendim.  │ Rendim.  │ Dividendos│ │
│   Portfolio ▼    │  total   │ día      │ total    │ recibidos │ │
│                  │  $12.450 │ +$1.230  │ +10.9%   │ $124.00   │ │
│   + Nuevo        └──────────┴──────────┴──────────┴──────────┘ │
│                  ┌─────────────────────────────────────────────┐ │
│                  │     Distribución por activo (gráfico donut) │ │
│                  │                                             │ │
│                  └─────────────────────────────────────────────┘ │
│                  ┌─────────────────────────────────────────────┐ │
│                  │ Ticker │ Cantidad │ Precio prom │ Precio   │ │
│                  │        │          │             │ actual   │ │
│                  │ AAPL   │ 10       │ $170.00     │ $187.30  │ │
│                  │ TSLA   │ 5        │ $220.00     │ $210.50  │ │
│                  │ NVDA   │ 2        │ $420.00     │ $450.20  │ │
│                  └─────────────────────────────────────────────┘ │
│                  [ Exportar CSV ] [ Exportar JSON ]             │
└─────────────────────────────────────────────────────────────────┘
```

**Layout (móvil):**
- Métricas en tarjetas apiladas (una por fila o dos en fila si hay ancho).
- Gráfico donut de distribución (si hay espacio, si no, lista de porcentajes).
- Lista de posiciones scrollable.
- Botón flotante "+ Agregar posición".

**Componentes:**
- Select de portafolio múltiple.
- Stat Cards (4).
- Gráfico donut (distribución por ticker o sector).
- Tabla de posiciones (módulo 4.3).
- Botones de exportación (CSV, JSON) — secundarios, alineados a derecha.

**Rationale de diseño:**
El portfolio debe responder inmediatamente: "¿Cuánto vale y cómo va?" Las métricas arriba, la distribución visual en medio (donut comunica proporción sin numerales abrumadores), y la tabla de posiciones abajo para el detalle. La exportación es visible porque el usuario es developer-first y quiere sus datos (valor de diseño: datos del usuario, propiedad del usuario).

---

### 5.10 Pantalla: Detalle de posición individual

**Flujo de usuario:**
1. Desde la tabla de portfolio, clic en una fila o en el menú ⋮ → "Ver detalle".
2. Ve la posición individual con su gráfico, precio de entrada, rendimiento de esa posición específica.
3. Puede editar cantidad o precio promedio (si cometió error al capturar).
4. Puede eliminar la posición.
5. Puede vincular una tesis de inversión a esta posición.

**Layout:**
- Encabezado: ticker, nombre, precio actual, variación.
- Métricas de la posición: cantidad, precio promedio, valor actual, rendimiento de la posición ($ y %).
- Gráfico de precio con línea horizontal marcada en el precio promedio de entrada.
- Acciones: "Editar posición", "Eliminar posición", "Vincular tesis".

**Rationale de diseño:**
La línea horizontal en el precio de entrada permite ver de un golpe si la posición está en ganancia o pérdida respecto a lo que pagó (valor Apple: claridad visual inmediata). Editar/eliminar son acciones destructivas, por lo que van en un menú secundario o requieren confirmación.

---

### 5.11 Pantalla: Agregar posición (formulario)

**Flujo de usuario:**
1. Desde portfolio o análisis de empresa, clic en "+ Agregar posición".
2. Busca y selecciona el activo (ticker autocompletado).
3. Ingresa cantidad, precio promedio de compra, fecha de compra.
4. Opcional: notas de la compra.
5. Clica "Guardar posición".
6. La posición aparece en el portfolio y el dashboard se actualiza.

**Layout:**
- Formulario de una sola columna, panel deslizable o pantalla completa.
- Campos: buscador de activo, cantidad, precio promedio, fecha (datepicker), notas.
- Resumen lateral: "Valor estimado de la posición: $X" que se actualiza al escribir.

**Componentes:**
- Autocomplete de ticker con sugerencias (nombre empresa + ticker).
- Inputs numéricos con formato.
- Datepicker con calendario.
- Área de texto para notas.

**Rationale de diseño:**
El resumen en tiempo real evita que el usuario tenga que calcular mentalmente el valor total (valor Linear: feedback inmediato). El autocompletado reduce errores de ticker (valor Stripe: precisión).

---

### 5.12 Pantalla: Configuración — Perfil y cuenta

**Flujo de usuario:**
1. Usuario va a Configuración desde el sidebar o avatar.
2. Ve pestañas: Perfil, Seguridad, Notificaciones, Suscripción, Exportación, Zona de peligro.
3. En Perfil: edita nombre, email, moneda base, zona horaria, avatar.
4. Clica "Guardar cambios".

**Layout:**
- Sidebar de configuración a la izquierda con las pestañas como lista.
- Contenido a la derecha con el formulario de la pestaña activa.
- Campos de perfil en tarjeta blanca.
- Botón "Guardar cambios" al final del formulario.

**Componentes:**
- Input de texto, select de moneda, input de email.
- Upload de avatar (zona de arrastre o clic).
- Botón primario de guardar.

**Rationale de diseño:**
Las pestañas laterales (valor Notion: navegación modular) permiten cambiar de sección sin recargar contexto. El formulario de perfil es simple porque los datos financieros sensibles no se editan aquí (eso va en portfolio).

---

### 5.13 Pantalla: Configuración — Seguridad

**Flujo de usuario:**
1. Usuario selecciona "Seguridad" en configuración.
2. Ve: cambio de contraseña, estado MFA (activado/desactivado), sesiones activas.
3. Para cambiar contraseña: actual, nueva, confirmar.
4. Para MFA: botón "Activar MFA" muestra QR y códigos de respaldo.
5. Sesiones activas: lista de dispositivos con ubicación y última actividad, botón "Cerrar sesión en todos los demás".

**Layout:**
- Tarjetas separadas por sección: Contraseña, Autenticación de dos factores, Sesiones activas.
- Cada tarjeta con título, descripción breve, y acciones.

**Componentes:**
- Input de contraseña con toggle de visibilidad y indicador de fortaleza.
- Tarjeta de MFA con estado (chip verde "Activado" o gris "Desactivado").
- Tabla de sesiones: dispositivo, navegador, ubicación, última actividad, botón "Cerrar sesión".

**Rationale de seguridad visual:**
El chip de estado de MFA comunica inmediatamente si la cuenta está protegida (valor Stripe: confianza). Las sesiones activas dan control al usuario sobre su acceso, importante en una app financiera.

---

### 5.14 Pantalla: Configuración — Notificaciones

**Flujo de usuario:**
1. Usuario selecciona "Notificaciones".
2. Ve tipos de alerta: precio alcanzado, variación porcentual, noticias de empresa, recordatorio de tesis, resumen semanal.
3. Para cada tipo: canales activos (email, push web) con toggles.
4. Clica "Guardar preferencias".

**Layout:**
- Lista de tipos de notificación, cada uno con:
  - Nombre y descripción breve.
  - Toggle de activación general.
  - Sub-toggles para canales: Email, Push web.
  - (V2) Webhook URL (solo visible si plan de pago).

**Componentes:**
- Toggle switch (estado encendido/apagado).
- Campo de texto para webhook (solo V2, condicional).

**Rationale de diseño:**
El control granular por canal respeta la atención del usuario (valor Apple: no molestar sin permiso). Los toggles son binarios y claros: encendido o apagado, sin estados intermedios confusos.

---

### 5.15 Pantalla: Configuración — Suscripción y facturación

**Flujo de usuario:**
1. Usuario selecciona "Suscripción".
2. Ve plan actual (Gratuito o de pago), fecha de renovación, método de pago.
3. Puede cambiar a plan de pago (mensual/anual) con comparación de características.
4. Puede actualizar método de pago (abre Stripe Checkout o portal del cliente).
5. Puede descargar facturas.

**Layout:**
- Tarjeta de plan actual: nombre del plan, precio, ciclo, estado.
- Tabla comparativa: Gratuito vs. Pago (filas: portafolios, watchlists, alertas, datos en tiempo real, tesis, exportación).
- Botón "Cambiar a plan de pago" o "Gestionar suscripción".
- Historial de facturas: tabla con fecha, monto, descarga PDF.

**Componentes:**
- Tarjeta de plan con chip "Activo" o "Vence pronto".
- Tabla comparativa con checkmarks y cruces.
- Botones de acción (primario para upgrade, secundario para gestionar).

**Rationale de diseño:**
La tabla comparativa hace evidente el valor del plan de pago sin ser agresivo (valor Stripe: transparencia). El historial de facturas da control administrativo al usuario.

---

### 5.16 Pantalla: Configuración — Exportación de datos

**Flujo de usuario:**
1. Usuario selecciona "Exportación de datos".
2. Ve qué puede exportar: portafolio, posiciones, watchlist, tesis, alertas, todo.
3. Selecciona formato: CSV o JSON.
4. Clica "Exportar".
5. Se genera el archivo y se inicia la descarga.
6. También puede importar CSV de portafolio (área de arrastre).

**Layout:**
- Dos columnas: "Exportar mis datos" (izquierda) e "Importar datos" (derecha).
- Cada una con select de formato, botón de acción, y nota sobre qué incluye.

**Componentes:**
- Select de formato.
- Botón de descarga.
- Zona de arrastre para importación (borde punteado, ícono de nube).
- Texto informativo: "Tus datos son tuyos. Puedes llevártelos en cualquier momento."

**Rationale de diseño:**
La exportación es un valor de marca fundamental (datos del usuario, propiedad del usuario). Se da visibilidad igual a exportar e importar para comunicar que no hay vendor lock-in.

---

### 5.17 Pantalla: Configuración — Zona de peligro

**Flujo de usuario:**
1. Usuario selecciona "Zona de peligro" (última pestaña, separada visualmente).
2. Ve: "Eliminar cuenta", "Descargar todos mis datos", "Solicitar eliminación de datos (derecho al olvido)".
3. Cada acción requiere confirmación (modal con escritura de "ELIMINAR" o contraseña).

**Layout:**
- Tarjeta con fondo rojo muy sutil (modo claro) o gris oscuro rojo (modo oscuro).
- Cada acción con descripción y botón secundario de texto rojo.
- Al clicar, aparece modal de confirmación con explicación de consecuencias.

**Componentes:**
- Botón de texto peligro (sin fondo, color rojo).
- Modal de confirmación con dos botones: "Cancelar" y "Confirmar [acción]".

**Rationale de diseño:**
La separación visual y el texto rojo comunican que estas acciones son irreversibles. El doble confirmación protege contra clics accidentales en una app financiera (valor Apple: prevención de errores).

---

## 6. Estados de vacía, carga y error

### 6.1 Estado vacío (Empty State)

Cada lista que puede estar vacía muestra:
- Ilustración sutil (línea fina, monocromática, color gris secundario).
- Título: "Tus [watchlist/posiciones/alertas] aparecen aquí".
- Descripción: una oración de qué se puede hacer.
- CTA principal: botón que lleva a la acción correspondiente (agregar activo, agregar posición, crear alerta).

### 6.2 Estados de carga

- Esqueletos (skeletons) para tarjetas de métricas y tabla de posiciones mientras cargan datos de mercado.
- Spinner pequeño dentro de botones durante acciones de guardado.
- Línea de progreso superior para exportaciones de archivos grandes.

### 6.3 Estados de error

- Mensaje en línea debajo del campo (input error) o tarjeta de error centrada para errores de página.
- Texto claro y accionable: "No se pudo cargar el precio de AAPL. Inténtalo de nuevo."
- Botón "Reintentar" cuando corresponde.

---

## 7. Rationale de diseño general

**Por qué esta estructura:**

1. **Un solo dashboard de entrada:** El usuario no necesita navegar a tres sitios para ver precios, portafolio y tesis. Todo está en un solo lugar (resuelve el problema de fragmentación del PRD).

2. **La tesis como ciudadano de primera clase:** No es una nota escondida; tiene su propia pantalla, su propio módulo en el análisis de empresa, y recordatorios. Esto diferencia a TryHard Investors de TradingView (gráficos sin tesis) y de brókeres (posiciones sin tesis).

3. **Developer-first en la configuración:** Exportación CSV/JSON visible, webhooks en alertas, y API pública (V2) se comunican visualmente desde la configuración, no se esconden.

4. **Mobile-first sin sacrificar densidad:** La barra inferior da acceso a los 4 módulos principales con un pulgar. El desktop expande el mismo diseño con columnas adicionales, no rediseña desde cero.

5. **Seguridad visible:** MFA, sesiones activas, y zona de peligro están en configuración, no escondidos. El usuario debe sentir que su dinero y sus datos están protegidos.

---

**Fin de la especificación de pantallas.**

Siguiente paso del workflow: este documento sirve de referencia para el agente Frontend Engineer al implementar los componentes, y para el agente QA Engineer al definir los casos de prueba de interfaz. No se ha generado código, componentes ni pantallas reales.