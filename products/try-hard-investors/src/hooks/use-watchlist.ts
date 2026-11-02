import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

export function useWatchlist() {
  return useQuery({
    queryKey: ['watchlist'],
    queryFn: async () => {
      const res = await fetch('/api/watchlist')
      if (!res.ok) throw new Error('Error al cargar watchlist')
      return res.json()
    },
  })
}

export function useAgregarWatchlist() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (body: unknown) => {
      const res = await fetch('/api/watchlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) throw new Error('Error al agregar a watchlist')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlist'] })
    },
  })
}
