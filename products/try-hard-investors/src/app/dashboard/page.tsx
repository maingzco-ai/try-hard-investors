export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Resumen de tu actividad de análisis de empresas.
        </p>
      </div>
      <div className="rounded-xl border border-background p-6">
        <h2 className="font-semibold mb-4">En desarrollo</h2>
        <p className="text-sm text-muted-foreground">
          Esta pantalla mostrará tu resumen de análisis recientes, empresas seguidas y alertas activas.
        </p>
      </div>
    </div>
  )
}
