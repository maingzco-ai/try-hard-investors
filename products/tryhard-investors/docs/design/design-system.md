# Design System — TryHard Investors

## Principios de diseño

- **Apple:** Claridad, mínima carga visual, atención al detalle.
- **Stripe:** Diseño financiero confiable, tipografía limpia, uso intencional del espacio.
- **Notion:** Flexibilidad, modos claro y oscuro, componentes composables.
- **Linear:** Rapidez, atajos de teclado, estados de carga micro, feedback inmediato.

## Tokens de diseño

### Colores
- **Fondo (surface):** blanco / gris muy oscuro (modo claro y oscuro).
- **Primario:** azul financiero confiable (acciones principales, enlaces).
- **Éxito:** verde (rentabilidad positiva, compra).
- **Peligro:** rojo (rentabilidad negativa, venta, stop loss).
- **Advertencia:** ámbar (alertas, atención).
- **Texto principal:** gris oscuro casi negro.
- **Texto secundario:** gris medio (etiquetas, subtítulos).
- **Borde:** gris claro suave (divisores, inputs).

### Tipografía
- **Títulos:** Sans-serif, peso semibold, jerarquía clara (h1-h4).
- **Cuerpo:** Sans-serif, legible, interlineado cómodo.
- **Datos numéricos:** Mono-spaced opcional para precios y métricas (alineación visual de decimales).
- **Precio y variación:** tamaño prominent en tarjetas de activos.

### Espaciado
- Escala base de 4px (4, 8, 12, 16, 24, 32, 48, 64).
- Tarjetas con padding generoso y bordes redondeados suaves (8-12px).

### Componentes (shadcn/ui base)
- Botón primario, secundario, fantasma, peligro.
- Input, Select, Switch, Checkbox.
- Tarjeta (Card) con variante neutral y destacada.
- Badge para etiquetas de sector, moneda, estado de alerta.
- Tabla para portafolios y watchlists.
- Diálogo y drawer para formularios (agregar posición, tesis, alerta).
- Toast para notificaciones de éxito/error.
- Esqueleto (skeleton) para estados de carga de precios y gráficos.

## Diseño de accesibilidad

- Contraste WCAG AA mínimo en texto y componentes.
- Navegación completa por teclado.
- Etiquetas ARIA en gráficos y componentes interactivos.
- Modo oscuro completo (no solo parcial).
- Tamaño de fuente mínimo 14px en cuerpo.

## Mobile-first

- Breakpoints: móvil (< 768px), tablet (768-1024px), desktop (> 1024px).
- Navegación inferior en móvil para secciones principales (Dashboard, Portafolio, Watchlist, Buscar, Perfil).
- Gráficos adaptables a pantallas pequeñas con controles táctiles (zoom, pan).
