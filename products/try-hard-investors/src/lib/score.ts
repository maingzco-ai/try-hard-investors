/**
 * Motor de puntuación TryHard Investors (0-100).
 *
 * Ponderación:
 *   - Valoración:      30%
 *   - Calidad:         25%
 *   - Crecimiento:     20%
 *   - Salud financiera:15%
 *   - Riesgo:          10%
 *
 * Cada métrica se mapea de su valor bruto a una puntuación 0-100 dentro de
 * su componente. El total es la suma ponderada.
 *
 * Si una métrica no está disponible (undefined), se omite y el componente
 * se calcula solo con las disponibles. Nunca se inventan valores.
 */

export type ScoreComponentes = {
  valoracion: number // 0-30
  calidad: number // 0-25
  crecimiento: number // 0-20
  saludFinanciera: number // 0-15
  riesgo: number // 0-10
  total: number // 0-100
  veredicto: 'COMPRAR' | 'MANTENER' | 'EVITAR'
}

/**
 * Mapea un valor numérico a una puntuación 0-100 usando escalones.
 * `umbrales` ordenados de mayor a menor: el primer umbral que se cumple
 * determina los puntos.
 */
function escalar(
  valor: number | undefined,
  umbrales: { valor: number; puntos: number }[],
): number {
  if (valor === undefined) return 0
  for (const { valor: u, puntos } of umbrales) {
    if (valor >= u) return puntos
  }
  return 0
}

/**
 * Componente Valoración (0-30 puntos).
 * Métricas: P/E, Forward P/E, PEG, P/B, margen de seguridad.
 */
function puntuacionValoracion(f: {
  peRatio?: number
  forwardPeRatio?: number
  pegRatio?: number
  pbRatio?: number
  margenSeguridad?: number
}): number {
  let puntos = 0
  let usados = 0

  if (f.peRatio !== undefined) {
    puntos += escalar(f.peRatio, [
      { valor: 0, puntos: 10 },
      { valor: 8, puntos: 8 },
      { valor: 15, puntos: 6 },
      { valor: 25, puntos: 3 },
      { valor: 40, puntos: 1 },
    ])
    usados++
  }

  if (f.forwardPeRatio !== undefined) {
    puntos += escalar(f.forwardPeRatio, [
      { valor: 0, puntos: 8 },
      { valor: 12, puntos: 6 },
      { valor: 20, puntos: 4 },
      { valor: 30, puntos: 2 },
    ])
    usados++
  }

  if (f.pegRatio !== undefined) {
    puntos += escalar(f.pegRatio, [
      { valor: 0, puntos: 8 },
      { valor: 1, puntos: 6 },
      { valor: 1.5, puntos: 3 },
      { valor: 2, puntos: 1 },
    ])
    usados++
  }

  if (f.pbRatio !== undefined) {
    puntos += escalar(f.pbRatio, [
      { valor: 0, puntos: 4 },
      { valor: 1, puntos: 3 },
      { valor: 3, puntos: 2 },
      { valor: 5, puntos: 1 },
    ])
    usados++
  }

  if (f.margenSeguridad !== undefined) {
    puntos += escalar(f.margenSeguridad, [
      { valor: 30, puntos: 10 },
      { valor: 20, puntos: 7 },
      { valor: 10, puntos: 4 },
      { valor: 0, puntos: 1 },
      { valor: -100, puntos: 0 },
    ])
    usados++
  }

  if (usados === 0) return 0
  const maxPosible = usados * 10
  return Math.round((puntos / maxPosible) * 30)
}

/**
 * Componente Calidad (0-25 puntos).
 * Métricas: ROE, ROIC, márgenes.
 */
function puntuacionCalidad(f: {
  roe?: number
  roic?: number
  grossMargin?: number
  operatingMargin?: number
  netMargin?: number
}): number {
  let puntos = 0
  let usados = 0

  if (f.roe !== undefined) {
    puntos += escalar(f.roe, [
      { valor: 25, puntos: 8 },
      { valor: 15, puntos: 6 },
      { valor: 10, puntos: 4 },
      { valor: 5, puntos: 2 },
    ])
    usados++
  }

  if (f.roic !== undefined) {
    puntos += escalar(f.roic, [
      { valor: 20, puntos: 8 },
      { valor: 12, puntos: 6 },
      { valor: 8, puntos: 4 },
      { valor: 4, puntos: 2 },
    ])
    usados++
  }

  if (f.grossMargin !== undefined) {
    puntos += escalar(f.grossMargin, [
      { valor: 60, puntos: 4 },
      { valor: 40, puntos: 3 },
      { valor: 25, puntos: 2 },
      { valor: 15, puntos: 1 },
    ])
    usados++
  }

  if (f.operatingMargin !== undefined) {
    puntos += escalar(f.operatingMargin, [
      { valor: 30, puntos: 3 },
      { valor: 20, puntos: 2 },
      { valor: 10, puntos: 1 },
    ])
    usados++
  }

  if (f.netMargin !== undefined) {
    puntos += escalar(f.netMargin, [
      { valor: 20, puntos: 2 },
      { valor: 10, puntos: 1 },
    ])
    usados++
  }

  if (usados === 0) return 0
  const maxPosible = usados * 8
  return Math.round((puntos / maxPosible) * 25)
}

/**
 * Componente Crecimiento (0-20 puntos).
 * Métricas: Revenue Growth, Earnings Growth.
 */
function puntuacionCrecimiento(f: {
  revenueGrowth?: number
  earningsGrowth?: number
}): number {
  let puntos = 0
  let usados = 0

  if (f.revenueGrowth !== undefined) {
    puntos += escalar(f.revenueGrowth, [
      { valor: 20, puntos: 10 },
      { valor: 10, puntos: 7 },
      { valor: 5, puntos: 4 },
      { valor: 0, puntos: 1 },
    ])
    usados++
  }

  if (f.earningsGrowth !== undefined) {
    puntos += escalar(f.earningsGrowth, [
      { valor: 20, puntos: 10 },
      { valor: 10, puntos: 7 },
      { valor: 5, puntos: 4 },
      { valor: 0, puntos: 1 },
    ])
    usados++
  }

  if (usados === 0) return 0
  const maxPosible = usados * 10
  return Math.round((puntos / maxPosible) * 20)
}

/**
 * Componente Salud Financiera (0-15 puntos).
 * Métricas: Debt/Equity (menor=mejor), Current Ratio (mayor=mejor).
 */
function puntuacionSalud(f: {
  deudaEquity?: number
  currentRatio?: number
}): number {
  let puntos = 0
  let usados = 0

  if (f.deudaEquity !== undefined) {
    const d = f.deudaEquity
    let deudaPuntos = 0
    if (d <= 0) deudaPuntos = 8
    else if (d < 0.5) deudaPuntos = 6
    else if (d < 1.0) deudaPuntos = 4
    else if (d < 2.0) deudaPuntos = 2
    else deudaPuntos = 0
    puntos += deudaPuntos
    usados++
  }

  if (f.currentRatio !== undefined) {
    puntos += escalar(f.currentRatio, [
      { valor: 3, puntos: 7 },
      { valor: 2, puntos: 5 },
      { valor: 1.5, puntos: 3 },
      { valor: 1.0, puntos: 1 },
    ])
    usados++
  }

  if (usados === 0) return 0
  const maxPosible = usados * 8
  return Math.round((puntos / maxPosible) * 15)
}

/**
 * Componente Riesgo (0-10 puntos).
 * Métricas: Beta (menor=menos riesgo), Debt/Equity, Current Ratio.
 */
function puntuacionRiesgo(f: {
  beta?: number
  deudaEquity?: number
  currentRatio?: number
}): number {
  let puntos = 0
  let usados = 0

  if (f.beta !== undefined) {
    const b = f.beta
    let betaPuntos = 0
    if (b <= 0.5) betaPuntos = 5
    else if (b <= 0.8) betaPuntos = 4
    else if (b <= 1.2) betaPuntos = 2
    else if (b <= 1.5) betaPuntos = 1
    else betaPuntos = 0
    puntos += betaPuntos
    usados++
  }

  if (f.deudaEquity !== undefined) {
    const d = f.deudaEquity
    let deudaPuntos = 0
    if (d <= 0.5) deudaPuntos = 3
    else if (d < 1.0) deudaPuntos = 2
    else if (d < 2.0) deudaPuntos = 1
    else deudaPuntos = 0
    puntos += deudaPuntos
    usados++
  }

  if (f.currentRatio !== undefined) {
    const c = f.currentRatio
    let crPuntos = 0
    if (c >= 2) crPuntos = 2
    else if (c >= 1.5) crPuntos = 1
    else crPuntos = 0
    puntos += crPuntos
    usados++
  }

  if (usados === 0) return 5
  const maxPosible = usados * 4
  return Math.round((puntos / maxPosible) * 10)
}

/**
 * Convierte ratios decimales (0.4691) a porcentajes (46.91) para el motor de scoring.
 * Los fundamentales vienen como decimales; los umbrales del score están en porcentaje.
 */
function aPorcentaje(valor: number | undefined): number | undefined {
  return valor != null ? valor * 100 : undefined
}

/**
 * Calcula el score total 0-100 y el veredicto.
 */
export function calcularScore(fundamentales: {
  peRatio?: number
  forwardPeRatio?: number
  pegRatio?: number
  pbRatio?: number
  roe?: number
  roic?: number
  grossMargin?: number
  operatingMargin?: number
  netMargin?: number
  revenueGrowth?: number
  earningsGrowth?: number
  deudaEquity?: number
  currentRatio?: number
  beta?: number
  margenSeguridad?: number
}): ScoreComponentes {
  // Convertir métricas porcentuales de decimal a porcentaje
  const f = {
    ...fundamentales,
    roe: aPorcentaje(fundamentales.roe),
    roic: aPorcentaje(fundamentales.roic),
    grossMargin: aPorcentaje(fundamentales.grossMargin),
    operatingMargin: aPorcentaje(fundamentales.operatingMargin),
    netMargin: aPorcentaje(fundamentales.netMargin),
    revenueGrowth: aPorcentaje(fundamentales.revenueGrowth),
    earningsGrowth: aPorcentaje(fundamentales.earningsGrowth),
  }

  const valoracion = puntuacionValoracion({
    peRatio: f.peRatio,
    forwardPeRatio: f.forwardPeRatio,
    pegRatio: f.pegRatio,
    pbRatio: f.pbRatio,
    margenSeguridad: f.margenSeguridad,
  })

  const calidad = puntuacionCalidad({
    roe: f.roe,
    roic: f.roic,
    grossMargin: f.grossMargin,
    operatingMargin: f.operatingMargin,
    netMargin: f.netMargin,
  })

  const crecimiento = puntuacionCrecimiento({
    revenueGrowth: f.revenueGrowth,
    earningsGrowth: f.earningsGrowth,
  })

  const saludFinanciera = puntuacionSalud({
    deudaEquity: f.deudaEquity,
    currentRatio: f.currentRatio,
  })

  const riesgo = puntuacionRiesgo({
    beta: f.beta,
    deudaEquity: f.deudaEquity,
    currentRatio: f.currentRatio,
  })

  const total = Math.min(
    100,
    valoracion + calidad + crecimiento + saludFinanciera + riesgo,
  )

  let veredicto: ScoreComponentes['veredicto']
  if (total >= 80) veredicto = 'COMPRAR'
  else if (total >= 60) veredicto = 'MANTENER'
  else veredicto = 'EVITAR'

  return {
    valoracion,
    calidad,
    crecimiento,
    saludFinanciera,
    riesgo,
    total,
    veredicto,
  }
}
