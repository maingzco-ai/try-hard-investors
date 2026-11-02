/**
 * Cliente Financial Modeling Prep (FMP) para fundamentales.
 *
 * Free tier: 250 requests/day con clave "demo" (solo AAPL).
 * Registro gratis en https://financialmodelingprep.com/developer/docs
 * Plan Starter: $20/mes = 1,000 req/día, todos los tickers.
 */

const FMP_URL = 'https://financialmodelingprep.com/api/v3'
const FMP_API_KEY = process.env.FMP_API_KEY ?? 'demo'

export interface FMPProfile {
  symbol: string
  price: number
  beta: number
  volAvg: number
  mktCap: number
  lastDiv: number
  range: string
  changes: number
  companyName: string
  currency: string
  cik: string
  isin: string
  cusip: string
  exchange: string
  exchangeShortName: string
  industry: string
  website: string
  description: string
  ceo: string
  sector: string
  country: string
  fullTimeEmployees: string
  phone: string
  address: string
  city: string
  state: string
  zip: string
  image: string
  ipoDate: string
  defaultImage: boolean
  isEtf: boolean
  isActivelyTrading: boolean
  isAdr: boolean
  isFund: boolean
}

export interface FMPratiosTTM {
  symbol: string
  period: string
  // Valoración
  peRatioTTM: number
  forwardPERatio: number
  pegRatio: number
  pbRatioTTM: number
  psRatioTTM: number
  // Calidad
  roeTTM: number
  roicTTM: number
  roaTTM: number
  // Márgenes
  grossProfitMarginTTM: number
  operatingProfitMarginTTM: number
  netProfitMarginTTM: number
  // Crecimiento
  revenueGrowthTTM: number
  earningsGrowthTTM: number
  // Salud
  debtToEquityTTM: number
  currentRatioTTM: number
  quickRatioTTM: number
  // Riesgo
  beta: number
  // Otros
  dividendYieldTTM: number
  payoutRatioTTM: number
  // Campos adicionales disponibles
  [key: string]: unknown
}

export interface FMPKeyMetricsTTM {
  symbol: string
  period: string
  revenueTTM: number
  netIncomeTTM: number
  freeCashFlowTTM: number
  operatingCashFlowTTM: number
  [key: string]: unknown
}

export interface FMPHistoricalPrice {
  symbol: string
  historical: Array<{
    date: string
    open: number
    high: number
    low: number
    close: number
    volume: number
    adjClose: number
    change: number
    changePercent: number
    vwap: number
    label: string
    changeOverTime: number
  }>
}

async function fetchFMP<T>(endpoint: string): Promise<T | null> {
  try {
    const res = await fetch(`${FMP_URL}${endpoint}?apikey=${FMP_API_KEY}`, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      next: { revalidate: 3600 },
    })
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        console.warn('[FMP] API key inválida o límite excedido. Registrate en financialmodelingprep.com')
      }
      return null
    }
    const data = await res.json()
    return Array.isArray(data) && data.length > 0 ? data[0] : null
  } catch (err) {
    console.error('[FMP] Error:', err)
    return null
  }
}

/**
 * Obtiene fundamentales completos desde FMP.
 * Ratios TTM + Key Metrics + Profile (para market cap).
 * CERO cálculo manual: FMP entrega ratios ya calculados.
 */
export async function obtenerFundamentales(ticker: string): Promise<{
  ticker: string
  periodo: string
  ingresos: number | null
  beneficioNeto: number | null
  flujoCajaLibre: number | null
  peRatio: number | null
  forwardPeRatio: number | null
  pegRatio: number | null
  pbRatio: number | null
  roe: number | null
  roic: number | null
  grossMargin: number | null
  operatingMargin: number | null
  netMargin: number | null
  revenueGrowth: number | null
  earningsGrowth: number | null
  deudaEquity: number | null
  currentRatio: number | null
  beta: number | null
  dividendYield: number | null
  eps: number | null
  fcfYield: number | null
} | null> {
  const simbolo = ticker.toUpperCase().trim()

  const [ratios, metrics, profile] = await Promise.allSettled([
    fetchFMP<FMPratiosTTM>(`/ratios-ttm/${simbolo}`),
    fetchFMP<FMPKeyMetricsTTM>(`/key-metrics-ttm/${simbolo}`),
    fetchFMP<FMPProfile>(`/profile/${simbolo}`),
  ])

  const r = ratios.status === 'fulfilled' ? ratios.value : null
  const m = metrics.status === 'fulfilled' ? metrics.value : null
  const p = profile.status === 'fulfilled' ? profile.value : null

  if (!r) return null

  // FCF Yield = freeCashFlow / marketCap
  const fcfYield = m?.freeCashFlowTTM != null && p?.mktCap != null && p.mktCap !== 0
    ? m.freeCashFlowTTM / p.mktCap
    : null

  // EPS no viene en ratios-ttm; usar key-metrics o income-statement si se necesita
  // FMP key-metrics-ttm no tiene EPS directo; dejar null por ahora
  const eps = null

  return {
    ticker: simbolo,
    periodo: r.period ?? '',
    ingresos: m?.revenueTTM ?? null,
    beneficioNeto: m?.netIncomeTTM ?? null,
    flujoCajaLibre: m?.freeCashFlowTTM ?? null,
    // Valoración — DIRECTOS DE FMP
    peRatio: r.peRatioTTM ?? null,
    forwardPeRatio: r.forwardPERatio ?? null,
    pegRatio: r.pegRatio ?? null,
    pbRatio: r.pbRatioTTM ?? null,
    // Calidad
    roe: r.roeTTM ?? null,
    roic: r.roicTTM ?? null,
    // Márgenes
    grossMargin: r.grossProfitMarginTTM ?? null,
    operatingMargin: r.operatingProfitMarginTTM ?? null,
    netMargin: r.netProfitMarginTTM ?? null,
    // Crecimiento
    revenueGrowth: r.revenueGrowthTTM ?? null,
    earningsGrowth: r.earningsGrowthTTM ?? null,
    // Salud
    deudaEquity: r.debtToEquityTTM ?? null,
    currentRatio: r.currentRatioTTM ?? null,
    // Riesgo
    beta: r.beta ?? null,
    dividendYield: r.dividendYieldTTM ?? null,
    // Otros
    eps,
    fcfYield,
  }
}

/**
 * Obtiene datos de empresa (precio, market cap, sector, industria, etc.) desde FMP.
 * Usa /profile + /quote en paralelo.
 */
export async function obtenerEmpresa(ticker: string): Promise<{
  ticker: string
  nombre: string
  sector?: string
  industria?: string
  pais?: string
  descripcion?: string
  precio: number
  cambio: number
  cambioPorcentaje: number
  capitalizacionMercado?: number
  volumen?: number
  exchange?: string
} | null> {
  const simbolo = ticker.toUpperCase().trim()

  const [profile, quote] = await Promise.allSettled([
    fetchFMP<FMPProfile>(`/profile/${simbolo}`),
    fetchFMP<{ symbol: string; price: number; change: number; changesPercentage: number; volume: number; marketCap: number }>(`/quote/${simbolo}`),
  ])

  const prof = profile.status === 'fulfilled' ? profile.value : null
  const q = quote.status === 'fulfilled' ? quote.value : null

  if (!prof) return null

  return {
    ticker: prof.symbol,
    nombre: prof.companyName,
    sector: prof.sector || undefined,
    industria: prof.industry || undefined,
    pais: prof.country || undefined,
    descripcion: prof.description || undefined,
    precio: q?.price ?? prof.price ?? 0,
    cambio: q?.change ?? 0,
    cambioPorcentaje: q?.changesPercentage ?? 0,
    capitalizacionMercado: prof.mktCap ?? q?.marketCap,
    volumen: q?.volume ?? prof.volAvg,
    exchange: prof.exchangeShortName || prof.exchange,
  }
}

/**
 * Obtiene serie temporal histórica desde FMP.
 * Alternativa a Yahoo Finance para gráficos.
 */
export async function obtenerSerieTemporal(
  ticker: string,
  _periodo: '1D' | '5D' | '1M' | '3M' | '6M' | '1Y' | '5Y' | 'Todo' = '1Y',
): Promise<Array<{ fecha: string; precio: number; volumen?: number }>> {
  const simbolo = ticker.toUpperCase().trim()
  const res = await fetchFMP<FMPHistoricalPrice>(`/historical-price-full/${simbolo}?timeseries=500`)
  if (!res) return []

  return res.historical
    .map(h => ({ fecha: h.date, precio: h.close, volumen: h.volume }))
    .reverse() // FMP devuelve desc, chart espera asc
}