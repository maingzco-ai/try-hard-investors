import { NextResponse } from 'next/server'
import { obtenerEmpresa } from '@/lib/market-data'

export async function GET(
  _req: Request,
  { params }: { params: { ticker: string } },
) {
  const data = await obtenerEmpresa(params.ticker)

  if (!data) {
    return NextResponse.json(
      { error: `No se encontraron datos para ${params.ticker}` },
      { status: 404 },
    )
  }

  return NextResponse.json(data)
}
