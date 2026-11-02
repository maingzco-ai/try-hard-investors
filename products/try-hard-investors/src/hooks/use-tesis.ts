import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

export function useTesis() {
  return useQuery({
    queryKey: ['tesis'],
    queryFn: async () => {
      const res = await fetch('/api/tesis')
      if (!res.ok) throw new Error('Error al cargar tesis')
      return res.json()
    },
  })
}

export function useCrearTesis() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (body: unknown) => {
      const res = await fetch('/api/tesis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) throw new Error('Error al crear la tesis')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tesis'] })
    },
  })
}
