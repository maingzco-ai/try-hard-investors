import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

export function useAlertas() {
  return useQuery({
    queryKey: ['alertas'],
    queryFn: async () => {
      const res = await fetch('/api/alertas')
      if (!res.ok) throw new Error('Error al cargar alertas')
      return res.json()
    },
  })
}

export function useCrearAlerta() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (body: unknown) => {
      const res = await fetch('/api/alertas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) throw new Error('Error al crear la alerta')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alertas'] })
    },
  })
}
