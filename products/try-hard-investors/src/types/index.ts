export type Empresa = {
  id: string
  ticker: string
  nombre: string
  sector?: string
  industria?: string
  pais?: string
  descripcion?: string
  mercadoCapitalizacion?: number
  moneda: string
  exchange?: string
}

export type PrecioEmpresa = {
  id: string
  empresaId: string
  precio: number
  cambio?: number
  cambioPorcentaje?: number
  volumen?: number
  actualizadoEn: Date
}

export type Fundamental = {
  id: string
  empresaId: string
  periodo: string
  ingresos?: number
  beneficioNeto?: number
  flujoCajaLibre?: number
  peRatio?: number
  pbRatio?: number
  roe?: number
  roic?: number
  deudaEquity?: number
  currentRatio?: number
  dividendYield?: number
  beta?: number
  forwardPeRatio?: number
  pegRatio?: number
  eps?: number
  revenueGrowth?: number
  earningsGrowth?: number
  fcfYield?: number
  grossMargin?: number
  operatingMargin?: number
  netMargin?: number
  creadoEn: Date
}

export type ScoreEmpresa = {
  id: string
  empresaId: string
  valoracion: number
  calidad: number
  crecimiento: number
  saludFinanciera: number
  riesgo: number
  total: number
  veredicto: 'COMPRAR' | 'MANTENER' | 'EVITAR'
  creadoEn: Date
  actualizadoEn: Date
}

export type TesisInversion = {
  id: string
  usuarioId: string
  empresaId: string
  titulo?: string
  motivoCompra?: string
  valorIntrinsecoEstimado?: number
  precioObjetivo?: number
  riesgosPrincipales?: string
  catalizadores?: string
  condicionesVenta?: string
  invalidacionTesis?: string
  precioEntrada?: number
  acciones?: number
  version: number
  estado: 'ACTIVE' | 'CLOSED' | 'DRAFT'
  proximaRevisionEn?: Date
  creadoEn: Date
  actualizadoEn: Date
}

export type WatchlistItem = {
  id: string
  usuarioId: string
  empresaId: string
  notas?: string
  agregadoEn: Date
}

export type AlertaPrecio = {
  id: string
  usuarioId: string
  empresaId: string
  tipo: 'PRICE_ABOVE' | 'PRICE_BELOW'
  umbral: number
  activo: boolean
  creadoEn: Date
  actualizadoEn: Date
}

export type Usuario = {
  id: string
  email: string
  nombre?: string
  imagen?: string
  rol: string
}
