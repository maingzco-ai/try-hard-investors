/**
 * Cliente para proveedores de datos de mercado.
 *
 * Arquitectura:
 * - Yahoo Finance (v8/finance/chart): precio, cambio %, volumen, histórico, exchange, nombre
 * - Financial Modeling Prep (FMP): fundamentales, ratios, market cap, sector, industria, país
 */

import {
  obtenerFundamentales as fmpObtenerFundamentales,
  obtenerEmpresa as fmpObtenerEmpresa,
  obtenerSerieTemporal as fmpObtenerSerieTemporal,
} from './fmp'

const YAHOO_CHART_URL = 'https://query1.finance.yahoo.com/v8/finance/chart'

const YAHOO_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
  Accept: 'application/json',
}

export interface DatosEmpresa {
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
}

export interface DatosFundamentales {
  ticker: string
  periodo: string
  ingresos: number | null
  beneficioNeto: number | null
  flujoCajaLibre: number | null
  peRatio: number | null
  pbRatio: number | null
  roe: number | null
  roic: number | null
  deudaEquity: number | null
  currentRatio: number | null
  dividendYield: number | null
  beta: number | null
  forwardPeRatio: number | null
  pegRatio: number | null
  eps: number | null
  revenueGrowth: number | null
  earningsGrowth: number | null
  fcfYield: number | null
  grossMargin: number | null
  operatingMargin: number | null
  netMargin: number | null
}

export interface SerieTemporal {
  fecha: string
  precio: number
  volumen?: number
}

/* ------------------------------------------------------------------ */
/* Tipos internos de Yahoo Finance                                    */
/* ------------------------------------------------------------------ */

interface YahooChartMeta {
  currency?: string
  symbol?: string
  exchangeName?: string
  regularMarketPrice?: number
  regularMarketChange?: number
  regularMarketChangePercent?: number
  longName?: string
  shortName?: string
}

interface YahooChartQuote {
  close?: number[]
  volume?: number[]
  open?: number[]
  high?: number[]
  low?: number[]
}

interface YahooChartResult {
  meta: YahooChartMeta
  timestamp?: number[]
  indicators: {
    quote: YahooChartQuote[]
  }
}

interface YahooChartResponse {
  chart: { result: YahooChartResult[] | null }
}

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

async function fetchJson<T>(
  url: string,
  headers: Record<string, string>,
): Promise<T> {
  const res = await fetch(url, {
    headers,
    cache: 'no-store',
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Proveedor respondió ${res.status} para ${url}: ${text}`)
  }
  return (await res.json()) as T
}

/* ------------------------------------------------------------------ */
/* API pública                                                        */
/* ------------------------------------------------------------------ */

/**
 * Busca empresas por ticker o nombre.
 * Implementación placeholder para MVP.
 */
export async function buscarEmpresas(query: string): Promise<DatosEmpresa[]> {
  return []
}

/**
 * Obtiene datos de una empresa por ticker (precio, cambio, market cap, nombre, sector, industria, exchange, volumen).
 * Yahoo Finance para precio/cambio/volumen + FMP para sector/industria/pais/market cap.
 */
export async function obtenerEmpresa(
  ticker: string,
): Promise<DatosEmpresa | null> {
  const simbolo = ticker.toUpperCase().trim()

  // Precio y datos de mercado desde Yahoo Finance (rápido, sin key)
  const url = `${YAHOO_CHART_URL}/${encodeURIComponent(simbolo)}?range=1d&interval=1d`

  try {
    const [yahooData, fmpEmpresa] = await Promise.allSettled([
      fetchJson<YahooChartResponse>(url, YAHOO_HEADERS),
      fmpObtenerEmpresa(simbolo),
    ])

    let candidato: DatosEmpresa

    if (yahooData.status === 'fulfilled') {
      const data = yahooData.value
      const result = data.chart?.result?.[0]
      if (!result) return null

      const meta = result.meta
      const quote = result.indicators?.quote?.[0]
      const volumen = quote?.volume?.[quote.volume.length - 1]

      candidato = {
        ticker: meta?.symbol || simbolo,
        nombre: meta?.longName || meta?.shortName || simbolo,
        sector: undefined,
        industria: undefined,
        pais: undefined,
        descripcion: undefined,
        precio: typeof meta?.regularMarketPrice === 'number' ? meta.regularMarketPrice : 0,
        cambio: typeof meta?.regularMarketChange === 'number' ? meta.regularMarketChange : 0,
        cambioPorcentaje: typeof meta?.regularMarketChangePercent === 'number'
          ? meta.regularMarketChangePercent
          : 0,
        capitalizacionMercado: undefined,
        volumen: typeof volumen === 'number' ? volumen : undefined,
        exchange: meta?.exchangeName,
      }
    } else {
      // Fallback si Yahoo falla
      candidato = {
        ticker: simbolo,
        nombre: simbolo,
        precio: 0,
        cambio: 0,
        cambioPorcentaje: 0,
      }
    }

    // Enriquecer con FMP (sector, industria, país, market cap, descripción)
    if (fmpEmpresa.status === 'fulfilled' && fmpEmpresa.value) {
      const fmp = fmpEmpresa.value
      if (fmp.sector) candidato.sector = fmp.sector
      if (fmp.industria) candidato.industria = fmp.industria
      if (fmp.pais) candidato.pais = fmp.pais
      if (fmp.descripcion) candidato.descripcion = fmp.descripcion
      if (fmp.capitalizacionMercado) candidato.capitalizacionMercado = fmp.capitalizacionMercado
      if (fmp.volumen && !candidato.volumen) candidato.volumen = fmp.volumen
      if (fmp.exchange && !candidato.exchange) candidato.exchange = fmp.exchange
      // FMP price puede ser más actualizado
      if (fmp.precio > 0) candidato.precio = fmp.precio
      if (fmp.cambio !== 0) candidato.cambio = fmp.cambio
      if (fmp.cambioPorcentaje !== 0) candidato.cambioPorcentaje = fmp.cambioPorcentaje
    }

    return candidato
  } catch (err) {
    console.error('[market-data] error obteniendo empresa', simbolo, err)
    // Intentar solo FMP como último recurso
    const fmpEmpresa = await fmpObtenerEmpresa(simbolo)
    return fmpEmpresa
  }
}

/**
 * Obtiene fundamentales de una empresa.
 * Fuente: FMP (ratios-ttm, key-metrics-ttm, profile).
 * Ratios ya calculados por FMP — cero lógica manual.
 */
export async function obtenerFundamentales(
  ticker: string,
): Promise<DatosFundamentales | null> {
  return fmpObtenerFundamentales(ticker)
}

/**
 * Obtiene serie temporal para gráfico de precio.
 * Rangos soportados: 1D, 5D, 1M, 3M, 6M, 1Y, 5Y
 * Usa Yahoo Finance (gratis, sin key, estable para charts).
 */
export async function obtenerSerieTemporal(
  ticker: string,
  periodo: '1D' | '5D' | '1M' | '3M' | '6M' | '1Y' | '5Y' | 'Todo' = '1Y',
): Promise<SerieTemporal[]> {
  const simbolo = ticker.toUpperCase().trim()

  // Mapeo de periodos de la app a rangos de Yahoo Finance
  const rangoPorPeriodo: Record<string, string> = {
    '1D': '1d',
    '5D': '5d',
    '1M': '1mo',
    '3M': '6mo',
    '6M': '6mo',
    '1Y': '1y',
    '5Y': '5y',
    Todo: '5y',
  }
  const rango = rangoPorPeriodo[periodo] ?? '1y'

  const url = `${YAHOO_CHART_URL}/${encodeURIComponent(simbolo)}?range=${rango}&interval=1d`

  try {
    const data = await fetchJson<YahooChartResponse>(url, YAHOO_HEADERS)
    const result = data.chart?.result?.[0]
    if (!result) return []

    const timestamps = result.timestamp ?? []
    const quote = result.indicators?.quote?.[0]
    const closes = quote?.close ?? []
    const volumes = quote?.volume ?? []

    const serie: SerieTemporal[] = []
    for (let i = 0; i < timestamps.length; i++) {
      const precio = closes[i]
      if (typeof precio !== 'number') continue
      const fecha = new Date(timestamps[i] * 1000).toISOString().split('T')[0]
      serie.push({
        fecha,
        precio,
        volumen: typeof volumes[i] === 'number' ? volumes[i] : undefined,
      })
    }

    return serie
  } catch (err) {
    console.error('[market-data] error obteniendo serie temporal', simbolo, err)
    // Fallback a FMP si Yahoo falla
    return fmpObtenerSerieTemporal(simbolo, periodo)
  }
}