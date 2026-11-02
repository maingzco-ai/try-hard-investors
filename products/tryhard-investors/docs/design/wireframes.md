# Wireframes (esbozos) — TryHard Investors

Estos son esbozos estructurales de las pantallas principales. No son diseños finales ni componentes; sirven de referencia para el agente UI/UX.

## Pantalla 1: Landing / Login

```
┌─────────────────────────────────────────────────────────────┐
│  TryHard Investors                    [ Iniciar sesión ]     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Tu portafolio, gráficos, tesis y alertas                  │
│   en un solo lugar. Para inversores individuales.           │
│                                                             │
│                    [ Empezar gratis ]                       │
│                                                             │
│   ● Portafolio unificado                                    │
│   ● Gráficos esenciales                                     │
│   ● Tesis de inversión                                      │
│   ● Alertas y exportación de datos                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Pantalla 2: Dashboard principal

```
┌─────────────────────────────────────────────────────────────┐
│  TryHard Investors      👤 Usuario      [ ⚙️ ] [ + Nuevo ]  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Resumen del portafolio                                     │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐ │
│  │ Valor total │ Rendimiento │ Rendimiento │ Benchmark   │ │
│  │   $12.450   │   +$1.230   │    +10.9%   │   S&P 500   │ │
│  │             │   (verde)   │   (verde)   │   +8.2%     │ │
│  └─────────────┴─────────────┴─────────────┴─────────────┘ │
│                                                             │
│  Watchlist                                                  │
│  ┌─────────┬────────┬────────┬────────┬────────┬────────┐ │
│  │ Ticker  │ Precio │ Var día│ Var 1m │ Alerta │ Acción │ │
│  │ AAPL    │ $187.3 │ +1.2%  │ +5.4%  │ △ 190  │ ⋮      │ │
│  │ TSLA    │ $210.5 │ -0.8%  │ -2.1%  │ —      │ ⋮      │ │
│  └─────────┴────────┴────────┴────────┴────────┴────────┘ │
│                                                             │
│  Activos principales (portafolio)                           │
│  [ Gráfico de donut o barra con distribución ]              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Pantalla 3: Portafolio (lista de posiciones)

```
┌─────────────────────────────────────────────────────────────┐
│  Portafolio: "Largo plazo"              [ + Agregar ] [ ⚙️ ]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────┬──────────┬──────────┬──────────┬──────────┐ │
│  │ Ticker  │ Cantidad │ Precio   │ Precio   │ Rendim.  │ │
│  │         │          │ promedio │ actual   │ total    │ │
│  ├─────────┼──────────┼──────────┼──────────┼──────────┤ │
│  │ AAPL    │ 10       │ $170.00  │ $187.30  │ +$173.00 │ │
│  │ TSLA    │ 5        │ $220.00  │ $210.50  │ -$47.50  │ │
│  └─────────┴──────────┴──────────┴──────────┴──────────┘ │
│                                                             │
│  [ Exportar CSV ] [ Exportar JSON ]                         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Pantalla 4: Detalle de activo (gráfico + tesis)

```
┌─────────────────────────────────────────────────────────────┐
│  AAPL                      $187.30   +1.2%   [ Seguir ]    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  [ 1D ][ 1W ][ 1M ][ 3M ][ 1Y ][ 5Y ][ Todo ]              │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                 [ GRÁFICO DE VELAS ]                │   │
│  │                                                     │   │
│  │                                                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                    TESIS DE INVERSIÓN               │   │
│  │                                                     │   │
│  │  Por qué comprar: ...                               │   │
│  │  Condiciones de venta: ...                          │   │
│  │  Precio objetivo: $220     Stop loss: $160          │   │
│  │                                                     │   │
│  │  [ Editar tesis ] [ Revisar tesis ]                 │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              DATOS FUNDAMENTALES (V1)               │   │
│  │  P/E: 28.4   ROE: 45.2%   Div. yield: 0.5%          │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Pantalla 5: Configuración y exportación

```
┌─────────────────────────────────────────────────────────────┐
│  Configuración                        [ Plan: Gratuito ⭐ ]  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ● Perfil                                                   │
│  ● Seguridad (contraseña, MFA)                              │
│  ● Notificaciones (email, push web)                         │
│  ● Suscripción y facturación                                │
│                                                             │
│  ── Exportación de datos ──                                 │
│                                                             │
│  [ Exportar portafolio (CSV) ] [ Exportar todo (JSON) ]    │
│                                                             │
│  ── Zona de peligro ──                                      │
│                                                             │
│  [ Eliminar cuenta ]                                        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Nota para UI/UX:** Estos esbozos se refinan en la fase de diseño (Fase 2 del workflow) con componentes del design system, estados de carga, vacíos y errores.
