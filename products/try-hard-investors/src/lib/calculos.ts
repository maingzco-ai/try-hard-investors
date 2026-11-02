/**
 * Cálculos financieros para el análisis de empresas.
 * Funciones puras sin dependencia de Next.js.
 */

/**
 * Calcula el valor intrínseco usando un DCF simplificado.
 * @param freeCashFlow Flujo de caja libre actual (anual)
 * @param discountRate Tasa de descuento (default 0.10 = 10%)
 * @param growthRate Tasa de crecimiento perpetuo (default 0.025 = 2.5%)
 * @param years Años de proyección (default 5)
 */
export function calcularValorIntrinseco({
  freeCashFlow,
  discountRate = 0.10,
  growthRate = 0.025,
  years = 5,
}: {
  freeCashFlow: number
  discountRate?: number
  growthRate?: number
  years?: number
}): number {
  let valorPresente = 0

  for (let i = 1; i <= years; i++) {
    const fcfProyectado = freeCashFlow * Math.pow(1 + growthRate, i)
    const descuento = Math.pow(1 + discountRate, i)
    valorPresente += fcfProyectado / descuento
  }

  // Valor terminal simplificado
  const fcfTerminal = freeCashFlow * Math.pow(1 + growthRate, years)
  const valorTerminal = fcfTerminal / (discountRate - growthRate)
  const valorTerminalDescontado = valorTerminal / Math.pow(1 + discountRate, years)

  return valorPresente + valorTerminalDescontado
}

/**
 * Calcula el margen de seguridad.
 * @param valorIntrinseco Valor intrínseco estimado
 * @param precioActual Precio de mercado actual
 * @returns Porcentaje de margen de seguridad (positivo = barato, negativo = caro)
 */
export function calcularMargenSeguridad(
  valorIntrinseco: number,
  precioActual: number
): number {
  return ((valorIntrinseco - precioActual) / precioActual) * 100
}

/**
 * Calcula el CAGR (Tasa de Crecimiento Anual Compuesta).
 * @param valorInicial Valor inicial
 * @param valorFinal Valor final
 * @param años Número de años
 */
export function calcularCAGR(
  valorInicial: number,
  valorFinal: number,
  años: number
): number {
  if (valorInicial <= 0 || años <= 0) return 0
  return (Math.pow(valorFinal / valorInicial, 1 / años) - 1) * 100
}

/**
 * Calcula la puntuación total de evaluación (0-100).
 * Basado en valoración (30), calidad del negocio (25), crecimiento (20),
 * salud financiera (15), tesis del usuario (10).
 */
export function calcularPuntuacionTotal(metricas: {
  margenSeguridad?: number
  peRatioSector?: number
  peRatioEmpresa?: number
  roe?: number
  roic?: number
  wacc?: number
  deudaEquity?: number
  currentRatio?: number
  flujoCajaLibrePositivo?: boolean
  dividendoConsistente?: boolean
  senalesRojas?: boolean
  cagrIngresos?: number
  cagrBeneficios?: number
  tesisEscrita?: boolean
  precioObjetivoDefinido?: boolean
  invalidecionDefinida?: boolean
}): number {
  let puntuacion = 0

  // --- Valoración (30 puntos) ---
  const ms = metricas.margenSeguridad ?? 0
  if (ms > 30) puntuacion += 15
  else if (ms > 20) puntuacion += 10
  else if (ms > 10) puntuacion += 5
  else if (ms > 0) puntuacion += 2

  if (metricas.peRatioEmpresa && metricas.peRatioSector) {
    if (metricas.peRatioEmpresa < metricas.peRatioSector) puntuacion += 10
    else if (metricas.peRatioEmpresa <= metricas.peRatioSector * 1.1) puntuacion += 5
  }

  if (metricas.peRatioEmpresa && metricas.peRatioSector) {
    // P/FCF simplificado usando P/E como proxy si no hay P/FCF separado
    puntuacion += 0 // Se omite en MVP para no sobrecargar
  }

  // --- Calidad del Negocio (25 puntos) ---
  const roe = metricas.roe ?? 0
  if (roe > 15) puntuacion += 8
  else if (roe > 10) puntuacion += 5

  const roic = metricas.roic ?? 0
  const wacc = metricas.wacc ?? 0.08
  if (roic > wacc * 100) puntuacion += 7

  const deudaEquity = metricas.deudaEquity ?? 0
  if (deudaEquity < 1.0) puntuacion += 5
  else if (deudaEquity < 2.0) puntuacion += 2

  const currentRatio = metricas.currentRatio ?? 0
  if (currentRatio > 1.5) puntuacion += 5
  else if (currentRatio > 1.0) puntuacion += 2

  // --- Crecimiento (20 puntos) ---
  const cagrIngresos = metricas.cagrIngresos ?? 0
  if (cagrIngresos > 10) puntuacion += 10
  else if (cagrIngresos > 5) puntuacion += 5

  const cagrBeneficios = metricas.cagrBeneficios ?? 0
  if (cagrBeneficios > 10) puntuacion += 10
  else if (cagrBeneficios > 5) puntuacion += 5

  // --- Salud Financiera (15 puntos) ---
  if (metricas.flujoCajaLibrePositivo) puntuacion += 5
  if (metricas.dividendoConsistente) puntuacion += 5
  if (!metricas.senalesRojas) puntuacion += 5

  // --- Tesis del Usuario (10 puntos) ---
  if (metricas.tesisEscrita) puntuacion += 5
  if (metricas.precioObjetivoDefinido) puntuacion += 3
  if (metricas.invalidecionDefinida) puntuacion += 2

  return Math.min(puntuacion, 100)
}

/**
 * Determina el veredicto basado en la puntuación.
 */
export function obtenerVeredicto(puntuacion: number): {
  label: string
  color: 'positivo' | 'neutral' | 'negativo'
  accion: string
} {
  if (puntuacion >= 80) {
    return { label: 'BARATA / EXCELENTE', color: 'positivo', accion: 'Comprar' }
  }
  if (puntuacion >= 60) {
    return { label: 'RAZONABLE', color: 'neutral', accion: 'Observar' }
  }
  if (puntuacion >= 40) {
    return { label: 'CARA / CAUTELA', color: 'negativo', accion: 'No comprar' }
  }
  return { label: 'DESCARTAR', color: 'negativo', accion: 'Pasar a otra empresa' }
}
