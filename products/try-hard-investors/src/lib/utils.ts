import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatearMoneda(
  valor: number,
  moneda = 'USD',
  decimales = 2,
): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: moneda,
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(valor)
}

export function formatearPorcentaje(valor: number): string {
  // Los ratios vienen como decimales (0.4691 = 46.91%). Multiplicar por 100 para mostrar.
  const porcentaje = valor * 100
  const signo = porcentaje >= 0 ? '+' : ''
  return `${signo}${porcentaje.toFixed(2)}%`
}

export function formatearNumero(valor: number, decimales = 2): string {
  return new Intl.NumberFormat('es-ES', {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(valor)
}

export function formatearMultiplo(valor: number): string {
  return `${valor.toFixed(2)}×`
}
