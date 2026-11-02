import { NextResponse } from 'next/server'
import { obtenerFundamentales } from '@/lib/market-data'

export async function GET(
  _req: Request,
  { params }: { params: { ticker: string } },
) {
  const fundamentales = await obtenerFundamentales(params.ticker)

  if (!fundamentales) {
    return NextResponse.json(
      { error: `No se encontraron fundamentales para ${params.ticker}` },
      { status: 404 },
    )
  }

  return NextResponse.json(fundamentales)
}
