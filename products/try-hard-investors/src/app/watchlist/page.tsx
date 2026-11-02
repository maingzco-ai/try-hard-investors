export default function WatchlistPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Watchlist</h1>
        <p className="text-muted-foreground">
          Empresas que estás siguiendo para analizar en profundidad.
        </p>
      </div>
      <div className="rounded-xl border border-background p-6">
        <h2 className="font-semibold mb-4">En desarrollo</h2>
        <p className="text-sm text-muted-foreground">
          Aquí aparecerá tu lista de empresas vigiladas con sus precios y variaciones.
        </p>
      </div>
    </div>
  )
}
