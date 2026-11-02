# User Flows — TryHard Investors

## Flujo 1: Onboarding y creación de cuenta

1. Usuario llega a la landing page.
2. Clica "Empezar gratis" → formulario de registro (email, contraseña).
3. Verificación de email.
4. Configuración de MFA (TOTP) — obligatorio para plan de pago, opcional para gratuito.
5. Creación del primer portafolio (nombre, moneda base).
6. Importación de posiciones vía CSV o captura manual (ticker, cantidad, precio promedio, fecha).
7. Redirección al dashboard principal.

## Flujo 2: Agregar un activo al portafolio

1. Desde el dashboard, clic en "Agregar posición".
2. Buscar activo (ticker o nombre).
3. Seleccionar activo → se muestra precio actual y gráfico rápido.
4. Ingresar cantidad, precio promedio de compra y fecha.
5. Guardar → el portafolio y el dashboard se actualizan en tiempo real.

## Flujo 3: Seguir un activo (watchlist)

1. Desde la vista de un activo o buscador, clic en "Seguir".
2. Seleccionar watchlist (o crear nueva).
3. Opcional: configurar alerta de precio para ese activo.
4. El activo aparece en la watchlist del dashboard con precio y variación.

## Flujo 4: Escribir una tesis de inversión (V1)

1. Desde el detalle de un activo en portafolio o watchlist, clic en "Escribir tesis".
2. Formulario: por qué comprar, condiciones de venta, precio objetivo, stop loss.
3. Guardar → la tesis queda vinculada al activo y visible en su tarjeta.
4. El usuario recibe recordatorios periódicos para revisar si la tesis sigue vigente.

## Flujo 5: Configurar una alerta (V1)

1. Desde un activo, clic en "Crear alerta".
2. Elegir tipo: precio (alcanzar X), variación (subir/bajar X%), técnica (RSI, cruce de medias).
3. Elegir canal: email, push web, webhook (V2).
4. Guardar → el sistema monitorea y notifica cuando se cumpla la condición.

## Flujo 6: Exportar datos (developer-first)

1. Desde configuración o portafolio, clic en "Exportar datos".
2. Elegir formato: CSV o JSON.
3. Descargar archivo con portafolio, posiciones, watchlist y tesis.
4. El usuario puede importar ese archivo en cualquier momento en otra instancia o herramienta propia.
