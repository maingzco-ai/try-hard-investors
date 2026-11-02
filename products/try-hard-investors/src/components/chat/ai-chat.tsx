'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Loader2,
  MessageSquarePlus,
  Send,
  Square,
  Trash2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatearMoneda, formatearPorcentaje } from '@/lib/utils'
import {
  CHAT_MODELS,
  type ChatMessage,
  type Conversation,
  createConversation,
  createId,
  DEFAULT_CHAT_MODEL,
  loadConversations,
  saveConversations,
  SYSTEM_PROMPT,
  titleFromPrompt,
} from '@/lib/chat-storage'
import { errorMessage, getPuter } from '@/lib/puter-client'

interface AiChatProps {
  ticker?: string
}

export function AiChat({ ticker: tickerProp }: AiChatProps) {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [activeId, setActiveId] = useState<string>('')
  const [input, setInput] = useState('')
  const [ready, setReady] = useState(false)
  const [signedIn, setSignedIn] = useState(false)
  const [puterUser, setPuterUser] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [initError, setInitError] = useState<string | null>(null)
  const [empresaContexto, setEmpresaContexto] = useState<{
    nombre: string
    ticker: string
    precio: number
    cambioPorcentaje: number
    capitalizacionMercado?: number
    sector?: string
    industria?: string
    peRatio?: number
    roe?: number
    total?: number
    veredicto?: string
  } | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const active = useMemo(
    () => conversations.find((item) => item.id === activeId) ?? conversations[0],
    [conversations, activeId]
  )

  // Cargar contexto de empresa cuando hay un ticker
  useEffect(() => {
    if (!tickerProp) {
      setEmpresaContexto(null)
      return
    }
    const cargar = async () => {
      try {
        const res = await fetch(`/api/empresas/${encodeURIComponent(tickerProp)}`)
        if (!res.ok) return
        const data = await res.json()
        setEmpresaContexto({
          nombre: data.nombre,
          ticker: data.ticker,
          precio: data.precio,
          cambioPorcentaje: data.cambioPorcentaje,
          capitalizacionMercado: data.capitalizacionMercado,
          sector: data.sector,
          industria: data.industria,
        })
      } catch {
        setEmpresaContexto(null)
      }
    }
    cargar()
  }, [tickerProp])

  useEffect(() => {
    const stored = loadConversations()
    if (stored.length > 0) {
      setConversations(stored)
      setActiveId(stored[0].id)
    } else {
      const first = createConversation()
      setConversations([first])
      setActiveId(first.id)
    }
  }, [])

  useEffect(() => {
    if (conversations.length === 0) return
    saveConversations(conversations)
  }, [conversations])

  useEffect(() => {
    let cancelled = false
    getPuter()
      .then(async (puter) => {
        if (cancelled) return
        setReady(true)
        const isSigned = Boolean(puter.auth.isSignedIn())
        setSignedIn(isSigned)
        if (isSigned) {
          const user = await puter.auth.getUser()
          if (!cancelled) {
            setPuterUser(user?.username ?? null)
          }
        }
      })
      .catch((err) => {
        if (!cancelled) setInitError(errorMessage(err))
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [active?.messages, busy])

  const updateActive = useCallback(
    (updater: (conversation: Conversation) => Conversation) => {
      setConversations((current) =>
        current.map((item) => (item.id === activeId ? updater(item) : item))
      )
    },
    [activeId]
  )

  const handleSignIn = async () => {
    setError(null)
    try {
      const puter = await getPuter()
      await puter.auth.signIn()
      setSignedIn(Boolean(puter.auth.isSignedIn()))
      const user = await puter.auth.getUser()
      setPuterUser(user?.username ?? null)
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  const startNewChat = () => {
    const next = createConversation(active?.model ?? DEFAULT_CHAT_MODEL)
    setConversations((current) => [next, ...current])
    setActiveId(next.id)
    setInput('')
    setError(null)
    textareaRef.current?.focus()
  }

  const deleteChat = (id: string) => {
    setConversations((current) => {
      const remaining = current.filter((item) => item.id !== id)
      if (remaining.length === 0) {
        const next = createConversation()
        setActiveId(next.id)
        return [next]
      }
      if (id === activeId) {
        setActiveId(remaining[0].id)
      }
      return remaining
    })
  }

  const stopGeneration = () => {
    abortRef.current?.abort()
  }

  const sendMessage = async () => {
    const prompt = input.trim()
    if (!prompt || busy || !active) return

    setInput('')
    setError(null)
    setBusy(true)

    const userMessage: ChatMessage = {
      id: createId(),
      role: 'user',
      content: prompt,
    }
    const assistantId = createId()
    const history = [...active.messages, userMessage]
    const model = active.model

    updateActive((conversation) => ({
      ...conversation,
      title:
        conversation.messages.length === 0
          ? titleFromPrompt(prompt)
          : conversation.title,
      updatedAt: Date.now(),
      messages: [
        ...history,
        { id: assistantId, role: 'assistant', content: '' },
      ],
    }))

    const controller = new AbortController()
    abortRef.current = controller

    // Construir system prompt con contexto de empresa si está disponible
    let systemContent = SYSTEM_PROMPT
    if (empresaContexto) {
      systemContent += `\n\nContexto de la empresa ${empresaContexto.ticker} (${empresaContexto.nombre}):\n- Precio actual: ${formatearMoneda(empresaContexto.precio)}\n- Variación: ${formatearPorcentaje(empresaContexto.cambioPorcentaje)}\n- Market Cap: ${empresaContexto.capitalizacionMercado ? formatearMoneda(empresaContexto.capitalizacionMercado) : 'N/D'}\n- Sector: ${empresaContexto.sector ?? 'N/D'}\n- Industria: ${empresaContexto.industria ?? 'N/D'}\nResponde usando estos datos como referencia cuando el usuario pregunte por esta empresa.`
    }

    try {
      const puter = await getPuter()
      if (!puter.auth.isSignedIn()) {
        await puter.auth.signIn()
        setSignedIn(true)
        const user = await puter.auth.getUser()
        setPuterUser(user?.username ?? null)
      }

      const response = await puter.ai.chat(
        [
          { role: 'system', content: systemContent },
          ...history.map((message) => ({
            role: message.role,
            content: message.content,
          })),
        ],
        {
          model,
          stream: true,
          signal: controller.signal,
        }
      )

      let assembled = ''
      for await (const part of response) {
        if (part?.type === 'error') {
          throw new Error(part.message || 'El modelo interrumpió la respuesta.')
        }
        const chunk = typeof part?.text === 'string' ? part.text : ''
        if (!chunk) continue
        assembled += chunk
        const snapshot = assembled
        setConversations((current) =>
          current.map((item) =>
            item.id === activeId
              ? {
                  ...item,
                  updatedAt: Date.now(),
                  messages: item.messages.map((message) =>
                    message.id === assistantId
                      ? { ...message, content: snapshot }
                      : message
                  ),
                }
              : item
          )
        )
      }

      if (!assembled.trim()) {
        setConversations((current) =>
          current.map((item) =>
            item.id === activeId
              ? {
                  ...item,
                  messages: item.messages.map((message) =>
                    message.id === assistantId
                      ? {
                          ...message,
                          content: 'No recibí texto del modelo. Prueba de nuevo.',
                        }
                      : message
                  ),
                }
              : item
          )
        )
      }
    } catch (err) {
      const message = errorMessage(err)
      if (message !== 'Generación detenida.') {
        setError(message)
      }
      setConversations((current) =>
        current.map((item) =>
          item.id === activeId
            ? {
                ...item,
                messages: item.messages.flatMap((chatMessage) => {
                  if (chatMessage.id !== assistantId) return [chatMessage]
                  if (chatMessage.content.trim()) return [chatMessage]
                  return []
                }),
              }
            : item
        )
      )
    } finally {
      abortRef.current = null
      setBusy(false)
    }
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      void sendMessage()
    }
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] min-h-[520px] overflow-hidden rounded-xl border border-input bg-card">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-input bg-muted/40 md:flex">
        <div className="flex items-center justify-between gap-2 p-3">
          <p className="text-sm font-semibold">Conversaciones</p>
          <Button size="sm" variant="outline" onClick={startNewChat}>
            <MessageSquarePlus className="mr-1 h-4 w-4" />
            Nueva
          </Button>
        </div>
        <div className="flex-1 space-y-1 overflow-y-auto px-2 pb-3">
          {conversations.map((conversation) => (
            <div
              key={conversation.id}
              className={cn(
                'group flex items-center gap-1 rounded-lg px-2 py-2 text-left text-sm',
                conversation.id === active?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-accent'
              )}
            >
              <button
                type="button"
                className="min-w-0 flex-1 truncate text-left"
                onClick={() => setActiveId(conversation.id)}
              >
                {conversation.title}
              </button>
              <button
                type="button"
                className={cn(
                  'rounded p-1 opacity-0 group-hover:opacity-100',
                  conversation.id === active?.id
                    ? 'hover:bg-primary-foreground/20'
                    : 'hover:bg-background'
                )}
                onClick={() => deleteChat(conversation.id)}
                aria-label="Eliminar conversación"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-col gap-3 border-b border-input px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-lg font-semibold tracking-tight">
              Chat IA{empresaContexto ? ` — ${empresaContexto.ticker}` : ''}
            </h1>
            <p className="text-sm text-muted-foreground">
              {empresaContexto
                ? `Analiza ${empresaContexto.nombre} (${empresaContexto.ticker}). Pregunta sobre su valoración, riesgos y tesis.`
                : 'Pregunta sobre empresas, valoración y riesgos.'}
              No es asesoramiento financiero.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              value={active?.model ?? DEFAULT_CHAT_MODEL}
              onChange={(event) =>
                updateActive((conversation) => ({
                  ...conversation,
                  model: event.target.value,
                }))
              }
              disabled={busy}
            >
              {CHAT_MODELS.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.label}
                </option>
              ))}
            </select>
            <Button className="md:hidden" size="sm" variant="outline" onClick={startNewChat}>
              Nueva
            </Button>
          </div>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
          {initError && (
            <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {initError}
            </p>
          )}

          {active?.messages.length === 0 && (
            <div className="mx-auto max-w-xl space-y-4 py-10 text-center">
              <h2 className="text-xl font-semibold">¿Qué quieres analizar?</h2>
              <p className="text-sm text-muted-foreground">
                El chat corre en el navegador con Puter.js. Tú pagas el uso con tu cuenta de Puter; no hace falta API key del servidor.
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  empresaContexto
                    ? `¿Por qué el score de ${empresaContexto.ticker} es lo que es?`
                    : 'Explica el moat de NVIDIA en 5 puntos.',
                  empresaContexto
                    ? `¿Cuáles son los riesgos de ${empresaContexto.ticker}?`
                    : '¿Cómo interpreto un P/E alto en un banco?',
                  empresaContexto
                    ? `Compara ${empresaContexto.ticker} con Google.`
                    : 'Qué riesgos vigilar en una empresa cíclica.',
                  empresaContexto
                    ? `¿Está sobrevalorada ${empresaContexto.ticker}?`
                    : 'Compara ROIC y ROE con un ejemplo.',
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    className="rounded-lg border border-input bg-background px-3 py-2 text-left text-sm hover:bg-accent"
                    onClick={() => setInput(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {active?.messages.map((message) => (
            <article
              key={message.id}
              className={cn(
                'max-w-3xl rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap',
                message.role === 'user'
                  ? 'ml-auto bg-primary text-primary-foreground'
                  : 'mr-auto bg-muted'
              )}
            >
              {message.content || (busy ? '…' : '')}
            </article>
          ))}
          <div ref={bottomRef} />
        </div>

        <footer className="border-t border-input p-4">
          {error && (
            <p className="mb-3 text-sm text-destructive">{error}</p>
          )}
          <div className="flex items-end gap-2">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={onKeyDown}
              rows={2}
              placeholder="Escribe un mensaje… (Enter para enviar, Shift+Enter para salto de línea)"
              className="min-h-[72px] flex-1 resize-none rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              disabled={!ready || busy}
            />
            {busy ? (
              <Button type="button" variant="outline" onClick={stopGeneration} aria-label="Detener">
                <Square className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={() => void sendMessage()}
                disabled={!ready || !input.trim()}
                aria-label="Enviar"
              >
                {!ready ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            )}
          </div>
          <div className="mt-3 flex flex-col gap-1 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>
              {signedIn
                ? `Puter: ${puterUser ?? 'sesión activa'}`
                : 'Al enviar, Puter pedirá iniciar sesión para usar el modelo.'}
              {!signedIn && (
                <>
                  {' '}
                  <button type="button" className="underline" onClick={() => void handleSignIn()}>
                    Iniciar sesión con Puter
                  </button>
                </>
              )}
            </p>
            <a
              href="https://developer.puter.com"
              target="_blank"
              rel="noreferrer"
              className="underline-offset-2 hover:underline"
            >
              Powered by Puter
            </a>
          </div>
        </footer>
      </section>
    </div>
  )
}
