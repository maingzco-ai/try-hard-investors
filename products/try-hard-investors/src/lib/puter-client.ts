'use client'

import type { Puter } from '@heyputer/puter.js'

const PUTER_SCRIPT = 'https://js.puter.com/v2/'

let loading: Promise<Puter> | null = null

export function getPuter(): Promise<Puter> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Puter.js solo funciona en el navegador.'))
  }

  if (window.puter) {
    return Promise.resolve(window.puter)
  }

  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>(
        `script[src="${PUTER_SCRIPT}"]`
      )

      const onReady = () => {
        if (window.puter) {
          resolve(window.puter)
          return
        }
        loading = null
        reject(new Error('Puter.js no se inicializó.'))
      }

      if (existing) {
        existing.addEventListener('load', onReady, { once: true })
        existing.addEventListener(
          'error',
          () => {
            loading = null
            reject(new Error('No se pudo cargar Puter.js.'))
          },
          { once: true }
        )
        return
      }

      const script = document.createElement('script')
      script.src = PUTER_SCRIPT
      script.async = true
      script.onload = onReady
      script.onerror = () => {
        loading = null
        reject(new Error('No se pudo cargar Puter.js.'))
      }
      document.head.appendChild(script)
    })
  }

  return loading
}

export function errorMessage(error: unknown): string {
  if (error && typeof error === 'object') {
    const record = error as { message?: unknown; name?: unknown }
    if (record.name === 'AbortError') {
      return 'Generación detenida.'
    }
    if (typeof record.message === 'string' && record.message.trim()) {
      return record.message
    }
  }
  if (error instanceof Error && error.message) {
    return error.message
  }
  return 'No se pudo completar la respuesta. Inténtalo de nuevo.'
}
