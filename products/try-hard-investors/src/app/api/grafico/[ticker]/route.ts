import { NextResponse } from 'next/server'
import { obtenerSerieTemporal } from '@/lib/market-data'

export async function GET(
  _req: Request,
  { params }: { params: { ticker: string } },
) {
  const { searchParams } = new URL(_req.url)
  const periodo = (searchParams.get('periodo') ?? '1Y') as
    | '1D'
    | '5D'
    | '1M'
    | '3M'
    | '6M'
    | '1Y'
    | '5Y'
    | 'Todo'

  const serie = await obtenerSerieTemporal(params.ticker, periodo)

  if (serie.length === 0) {
    return NextResponse.json(
      { error: `No se encontraron datos de gráfico para ${params.ticker}` },
      { status: 404 },
    )
  }

  return NextResponse.json({ ticker: params.ticker.toUpperCase(), periodo, serie })
}
