import { useQuery } from '@tanstack/react-query'

export function useEmpresa(ticker: string) {
  return useQuery({
    queryKey: ['empresa', ticker],
    queryFn: async () => {
      const res = await fetch(`/api/empresas/${encodeURIComponent(ticker)}`)
      if (!res.ok) throw new Error('Error al cargar la empresa')
      return res.json()
    },
    enabled: !!ticker,
  })
}

export function useEmpresas() {
  return useQuery({
    queryKey: ['empresas'],
    queryFn: async () => {
      const res = await fetch('/api/empresas')
      if (!res.ok) throw new Error('Error al cargar empresas')
      return res.json()
    },
  })
}

export function useSerieTemporal(
  ticker: string,
  periodo: string = '1Y',
) {
  return useQuery({
    queryKey: ['serie-temporal', ticker, periodo],
    queryFn: async () => {
      const res = await fetch(
        `/api/grafico/${encodeURIComponent(ticker)}?periodo=${encodeURIComponent(periodo)}`,
      )
      if (!res.ok) throw new Error('Error al cargar el gráfico')
      return res.json()
    },
    enabled: !!ticker,
  })
}

export function useFundamentales(ticker: string) {
  return useQuery({
    queryKey: ['fundamentales', ticker],
    queryFn: async () => {
      const res = await fetch(
        `/api/fundamentales/${encodeURIComponent(ticker)}`,
      )
      if (!res.ok) throw new Error('Error al cargar los fundamentales')
      return res.json()
    },
    enabled: !!ticker,
  })
}
