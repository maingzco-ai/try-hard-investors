'use client'

import { useEffect, useRef } from 'react'
import {
  createChart,
  IChartApi,
  ISeriesApi,
  LineSeriesPartialOptions,
  Time,
  ColorType,
  SolidColor,
} from 'lightweight-charts'
import 'lightweight-charts/css/lightweight-charts.css'

interface SeriePoint {
  time: Time
  value: number
}

interface GraficoPrecioProps {
  serie: Array<{ fecha: string; precio: number; volumen?: number }>
  altura?: number
  precioActual?: number
  cambioPorcentaje?: number
}

const backgroundColor: SolidColor = {
  type: ColorType.Solid,
  color: 'transparent',
}

export function GraficoPrecio({
  serie,
  altura = 300,
  precioActual,
  cambioPorcentaje,
}: GraficoPrecioProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)
  const seriesRef = useRef<any>(null) // eslint-disable-line @typescript-eslint/no-explicit-any

  useEffect(() => {
    if (!containerRef.current || serie.length === 0) return

    const chart = createChart(containerRef.current, {
      width: containerRef.current.clientWidth,
      height: altura,
      layout: {
        background: backgroundColor,
        textColor: '#9ca3af',
        fontSize: 11,
        fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      },
      grid: {
        vertLines: { color: '#374151', style: 2, visible: true },
        horzLines: { color: '#374151', style: 2, visible: true },
      },
      rightPriceScale: {
        borderColor: '#374151',
        scaleMargins: { top: 0.1, bottom: 0.1 },
        autoScale: true,
        mode: 0,
        invertScale: false,
        alignLabels: false,
        borderVisible: true,
        entireTextOnly: false,
        ticksVisible: true,
        minimumWidth: 0,
        visible: true,
      },
      timeScale: {
        borderColor: '#374151',
        timeVisible: true,
        secondsVisible: false,
        fixLeftEdge: false,
        fixRightEdge: false,
        rightOffset: 5,
        barSpacing: 8,
        minBarSpacing: 4,
        maxBarSpacing: 16,
        lockVisibleTimeRangeOnResize: false,
        rightBarStaysOnScroll: false,
        borderVisible: true,
        visible: true,
        ticksVisible: true,
        uniformDistribution: false,
        shiftVisibleRangeOnNewBar: true,
      },
      crosshair: {
        mode: 1,
        vertLine: {
          color: '#6b7280',
          width: 1,
          style: 2,
          labelBackgroundColor: '#1f2937',
          visible: true,
          labelVisible: true,
        },
        horzLine: {
          color: '#6b7280',
          width: 1,
          style: 2,
          labelBackgroundColor: '#1f2937',
          visible: true,
          labelVisible: true,
        },
      },
      handleScroll: {
        mouseWheel: true,
        pressedMouseMove: true,
        horzTouchDrag: true,
        vertTouchDrag: true,
      },
      handleScale: {
        mouseWheel: true,
        pinch: true,
        axisPressedMouseMove: {
          time: true,
          price: true,
        },
        axisDoubleClickReset: true,
      },
    })

    const lineSeries = (chart as any).addLineSeries({
      color: cambioPorcentaje != null && cambioPorcentaje >= 0 ? '#10b981' : '#ef4444',
      lineWidth: 2,
      crosshairMarkerVisible: true,
      crosshairMarkerRadius: 4,
      lastPriceAnimation: 1,
      priceLineVisible: true,
      priceLineWidth: 1,
      priceLineColor: 'rgba(255,255,255,0.5)',
      priceFormat: {
        type: 'price',
        precision: 2,
        minMove: 0.01,
      },
    } as LineSeriesPartialOptions)

    // Formatear datos para lightweight-charts
    const data: SeriePoint[] = serie
      .filter(d => d.precio != null && d.precio > 0)
      .map(d => ({
        time: d.fecha,
        value: d.precio,
      }))

    if (data.length > 0) {
      lineSeries.setData(data)
    }

    chartRef.current = chart
    seriesRef.current = lineSeries as any // eslint-disable-line @typescript-eslint/no-explicit-any

    // Resize handler
    const resizeObserver = new ResizeObserver(() => {
      if (chartRef.current && containerRef.current) {
        chartRef.current.applyOptions({ width: containerRef.current.clientWidth })
      }
    })
    resizeObserver.observe(containerRef.current)

    return () => {
      resizeObserver.disconnect()
      chart.remove()
    }
  }, [serie, altura, cambioPorcentaje])

  return (
    <div
      ref={containerRef}
      className="w-full rounded-xl border border-input bg-card shadow-sm"
      style={{ height: altura }}
    >
      {precioActual != null && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-input">
          <span className="text-xs font-mono text-muted-foreground">
            {serie[0]?.fecha} → {serie[serie.length - 1]?.fecha}
          </span>
          <span className={`text-sm font-semibold ${cambioPorcentaje != null && cambioPorcentaje >= 0 ? 'text-financial-positive' : 'text-financial-negative'}`}>
            {precioActual.toLocaleString('es-ES', {
              style: 'currency',
              currency: 'USD',
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
            {cambioPorcentaje != null && (
              <span className={`ml-2 ${cambioPorcentaje >= 0 ? 'text-financial-positive' : 'text-financial-negative'}`}>
                ({cambioPorcentaje >= 0 ? '+' : ''}{cambioPorcentaje.toFixed(2)}%)
              </span>
            )}
          </span>
        </div>
      )}
      <div className="w-full h-full" style={{ height: altura - (precioActual != null ? 50 : 0) }} />
    </div>
  )
}