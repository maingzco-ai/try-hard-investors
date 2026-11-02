'use client'

import Link from 'next/link'
import { useSession } from 'next-auth/react'

export default function HomePage() {
  const { data: session } = useSession()

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 text-center">
      <h1 className="text-4xl font-bold tracking-tight mb-6">
        TryHard Investors
      </h1>
      <p className="text-lg text-muted-foreground mb-8">
        Analiza empresas profundamente y ayuda a decidir si invertir o no.
      </p>
      {session?.user ? (
        <Link href="/dashboard" className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
          Ir al panel
        </Link>
      ) : (
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/login" className="px-5 py-2.5 text-sm font-medium text-foreground hover:bg-accent rounded-lg transition-colors border border-input">
            Iniciar sesión
          </Link>
          <Link href="/register" className="px-5 py-2.5 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-colors">
            Crear cuenta
          </Link>
        </div>
      )}
    </div>
  )
}