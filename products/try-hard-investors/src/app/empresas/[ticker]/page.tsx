'use client'

import React from 'react'
import {
  useEmpresa,
  useSerieTemporal,
  useFundamentales,
} from '@/hooks/use-empresa'
import { cn } from '@/lib/utils'
import {
  formatearMoneda,
  formatearPorcentaje,
  formatearNumero,
} from '@/lib/utils'
import { calcularScore } from '@/lib/score'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { GraficoPrecio } from '@/components/charts/GraficoPrecio'

const PERIODOS: { label: string; value: '1D' | '5D' | '1M' | '3M' | '6M' | '1Y' | '5Y' | 'Todo' }[] = [
  { label: '1 día', value: '1D' },
  { label: '5 días', value: '5D' },
  { label: '1 mes', value: '1M' },
  { label: '6 meses', value: '6M' },
  { label: '1 año', value: '1Y' },
  { label: '5 años', value: '5Y' },
]

export default function CompanyAnalysisPage({
  params,
}: {
  params: { ticker: string }
}) {
  const ticker = params.ticker.toUpperCase()
  const { data: empresa, isLoading: cargaEmpresa, error: errorEmpresa } =
    useEmpresa(ticker)
  const {
    data: fundamentos,
    isLoading: cargaFundamentos,
    error: errorFundamentos,
  } = useFundamentales(ticker)

  const [periodo, setPeriodo] = React.useState<
    '1D' | '5D' | '1M' | '3M' | '6M' | '1Y' | '5Y' | 'Todo'
  >('1Y')

  const { data: serie, isLoading: cargaGrafico } = useSerieTemporal(ticker, periodo)

  const isLoading = cargaEmpresa || cargaGrafico || cargaFundamentos

  // Score (computado desde fundamentales)
  const score = React.useMemo(() => {
    if (!fundamentos) return null
    return calcularScore({
      peRatio: fundamentos.peRatio,
      forwardPeRatio: fundamentos.forwardPeRatio,
      pegRatio: fundamentos.pegRatio,
      pbRatio: fundamentos.pbRatio,
      roe: fundamentos.roe,
      roic: fundamentos.roic,
      grossMargin: fundamentos.grossMargin,
      operatingMargin: fundamentos.operatingMargin,
      netMargin: fundamentos.netMargin,
      revenueGrowth: fundamentos.revenueGrowth,
      earningsGrowth: fundamentos.earningsGrowth,
      deudaEquity: fundamentos.deudaEquity,
      currentRatio: fundamentos.currentRatio,
      beta: fundamentos.beta,
    })
  }, [fundamentos])

  const esPositivo = empresa?.cambioPorcentaje ?? 0 >= 0

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto py-8 px-4 text-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-1/3 h-8 rounded bg-muted" />
          <div className="w-full h-32 rounded bg-muted" />
          <div className="w-1/2 h-4 rounded bg-muted" />
        </div>
      </div>
    )
  }

  if (errorEmpresa || !empresa) {
    return (
      <div className="max-w-6xl mx-auto py-8 px-4 text-center">
        <h2 className="text-lg font-medium">
          No se pudo cargar {ticker}
        </h2>
        <p className="text-muted-foreground">
          Verifica el ticker e intenta de nuevo.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {empresa.nombre}
            <span className="text-muted-foreground text-sm font-normal ml-2">
              ({empresa.ticker})
            </span>
          </h1>
          <p className="text-muted-foreground mt-1">
            {empresa.sector ?? 'Sector no disponible'} ·{' '}
            {empresa.industria ?? 'Industria no disponible'} ·{' '}
            {empresa.pais ?? 'País no disponible'} ·{' '}
            {empresa.exchange ?? 'Exchange no disponible'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`px-2 py-1 rounded text-xs font-medium ${
              esPositivo
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {formatearPorcentaje(empresa.cambioPorcentaje)}
          </span>
        </div>
      </div>

      {/* Métricas principales */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen del mercado</CardTitle>
          <CardDescription>
            Datos de mercado en tiempo real (Yahoo Finance, Twelve Data,
            companiesmarketcap.com).
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <Metrica
            label="Precio actual"
            valor={formatearMoneda(empresa.precio)}
            cambio={empresa.cambio}
            cambioPorcentaje={empresa.cambioPorcentaje}
          />
          <Metrica
            label="Variación %"
            valor={formatearPorcentaje(empresa.cambioPorcentaje)}
            cambio={empresa.cambio}
            cambioPorcentaje={empresa.cambioPorcentaje}
          />
          <Metrica
            label="Market Cap"
            valor={empresa.capitalizacionMercado
              ? formatearMoneda(empresa.capitalizacionMercado, 'USD', 0)
              : 'N/D'}
          />
          <Metrica
            label="Volumen"
            valor={empresa.volumen
              ? formatearNumero(empresa.volumen, 0)
              : 'N/D'}
          />
          <Metrica label="Sector" valor={empresa.sector ?? 'N/D'} />
          <Metrica label="Industria" valor={empresa.industria ?? 'N/D'} />
          <Metrica label="País" valor={empresa.pais ?? 'N/D'} />
          <Metrica label="Exchange" valor={empresa.exchange ?? 'N/D'} />
        </CardContent>
      </Card>

      {/* Gráfico */}
      <Card>
        <CardHeader>
          <CardTitle>Gráfico de precio</CardTitle>
          <CardDescription>
            Serie histórica desde Yahoo Finance. Sin datos falsos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-2">
              {PERIODOS.map((p) => (
                <Button
                  key={p.value}
                  size="sm"
                  variant={periodo === p.value ? 'default' : 'outline'}
                  onClick={() => setPeriodo(p.value)}
                >
                  {p.label}
                </Button>
              ))}
            </div>
            <GraficoPrecio
              serie={serie?.serie ?? []}
              altura={260}
              precioActual={empresa.precio}
              cambioPorcentaje={empresa.cambioPorcentaje}
            />
          </div>
        </CardContent>
      </Card>

      {/* Fundamentales y ratios */}
      <Card>
        <CardHeader>
          <CardTitle>Ratios fundamentales</CardTitle>
          <CardDescription>
            Métricas de valoración, calidad, crecimiento, salud financiera y
            riesgo. 'N/D' cuando el dato no está disponible.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <Ratio label="P/E" valor={fundamentos?.peRatio} formato="multiplo" />
          <Ratio
            label="Forward P/E"
            valor={fundamentos?.forwardPeRatio}
            formato="multiplo"
          />
          <Ratio label="PEG" valor={fundamentos?.pegRatio} formato="multiplo" />
          <Ratio label="P/B" valor={fundamentos?.pbRatio} formato="multiplo" />
          <Ratio label="Beta" valor={fundamentos?.beta} formato="numero" />
          <Ratio label="ROE" valor={fundamentos?.roe} formato="porcentaje" />
          <Ratio label="ROIC" valor={fundamentos?.roic} formato="porcentaje" />
          <Ratio
            label="Debt/Equity"
            valor={fundamentos?.deudaEquity}
            formato="multiplo"
          />
          <Ratio
            label="Current Ratio"
            valor={fundamentos?.currentRatio}
            formato="multiplo"
          />
          <Ratio
            label="Gross Margin"
            valor={fundamentos?.grossMargin}
            formato="porcentaje"
          />
          <Ratio
            label="Operating Margin"
            valor={fundamentos?.operatingMargin}
            formato="porcentaje"
          />
          <Ratio label="Net Margin" valor={fundamentos?.netMargin} formato="porcentaje" />
          <Ratio label="FCF Yield" valor={fundamentos?.fcfYield} formato="porcentaje" />
          <Ratio label="EPS" valor={fundamentos?.eps} formato="moneda" />
          <Ratio
            label="Revenue Growth"
            valor={fundamentos?.revenueGrowth}
            formato="porcentaje"
          />
          <Ratio
            label="Earnings Growth"
            valor={fundamentos?.earningsGrowth}
            formato="porcentaje"
          />
        </CardContent>
      </Card>

      {/* Score 0-100 */}
      <Card>
        <CardHeader>
          <CardTitle>Score de inversión (0-100)</CardTitle>
          <CardDescription>
            Valoración 30% · Calidad 25% · Crecimiento 20% · Salud financiera
            15% · Riesgo 10%.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
          <div className="flex-1 min-w-[200px]">
            <div className="flex items-center gap-3 mb-4">
              <div
                className={cn(
                  'w-20 h-20 rounded-full flex items-center justify-center font-bold text-xl border-8',
                  score?.veredicto === 'COMPRAR'
                    ? 'border-financial-positive text-financial-positive'
                    : score?.veredicto === 'MANTENER'
                      ? 'border-financial-neutral text-financial-neutral'
                      : 'border-financial-negative text-financial-negative',
                )}
              >
                {score?.total ?? '—'}
              </div>
              <div>
                <div className="text-lg font-bold">
                  {score?.veredicto === 'COMPRAR'
                    ? '✅ Comprar'
                    : score?.veredicto === 'MANTENER'
                      ? '🟡 Mantener'
                      : '🔴 Evitar'}
                </div>
                <p className="text-sm text-muted-foreground">
                  Score {score?.total ?? 0}/100
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Valoración</span>
                <span className="text-sm font-medium">{score?.valoracion ?? '—'}/30</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Calidad</span>
                <span className="text-sm font-medium">{score?.calidad ?? '—'}/25</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Crecimiento</span>
                <span className="text-sm font-medium">{score?.crecimiento ?? '—'}/20</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Salud financiera</span>
                <span className="text-sm font-medium">{score?.saludFinanciera ?? '—'}/15</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Riesgo</span>
                <span className="text-sm font-medium">{score?.riesgo ?? '—'}/10</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function Metrica({
  label,
  valor,
  cambio,
  cambioPorcentaje,
}: {
  label: string
  valor: string | number
  cambio?: number
  cambioPorcentaje?: number
}) {
  const esPositivo = cambioPorcentaje != null && cambioPorcentaje >= 0
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="text-xl font-bold">{valor}</div>
      {cambio != null && cambioPorcentaje != null ? (
        <p
          className={cn(
            'text-sm font-medium',
            esPositivo ? 'text-financial-positive' : 'text-financial-negative',
          )}
        >
          {formatearPorcentaje(cambioPorcentaje)}
        </p>
      ) : null}
    </div>
  )
}

function Ratio({
  label,
  valor,
  formato,
}: {
  label: string
  valor: number | undefined | null
  formato?: 'multiplo' | 'porcentaje' | 'numero' | 'moneda'
}) {
  const renderValor = () => {
    if (valor == null) return 'N/D'
    if (formato === 'porcentaje') return formatearPorcentaje(valor)
    if (formato === 'multiplo') return formatearNumero(valor, 2) + '×'
    if (formato === 'moneda') return formatearMoneda(valor)
    return formatearNumero(valor, 2)
  }
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="text-xl font-bold">{renderValor()}</div>
    </div>
  )
}
