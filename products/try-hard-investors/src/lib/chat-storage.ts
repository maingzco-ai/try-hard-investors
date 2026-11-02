export type ChatRole = 'user' | 'assistant'

export type ChatMessage = {
  id: string
  role: ChatRole
  content: string
}

export type Conversation = {
  id: string
  title: string
  model: string
  updatedAt: number
  messages: ChatMessage[]
}

const STORAGE_KEY = 'thi-puter-chats-v1'

export const CHAT_MODELS = [
  { id: 'gpt-5.4-nano', label: 'GPT-5.4 Nano' },
  { id: 'gpt-5.6-luna', label: 'GPT-5.6 Luna' },
  { id: 'claude-sonnet-4-6', label: 'Claude Sonnet 4.6' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash Lite' },
] as const

export const DEFAULT_CHAT_MODEL = CHAT_MODELS[0].id

export const SYSTEM_PROMPT = `Eres el asistente de análisis de TryHard Investors.
Ayudas a inversores individuales a entender empresas, estados financieros, valoración y riesgos.
Responde en el idioma del usuario. Sé claro, concreto y honesto sobre incertidumbre.
No das recomendaciones personalizadas de compra o venta. Recuerda que no es asesoramiento financiero.`

export function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function createConversation(model: string = DEFAULT_CHAT_MODEL): Conversation {
  return {
    id: createId(),
    title: 'Nueva conversación',
    model,
    updatedAt: Date.now(),
    messages: [],
  }
}

export function loadConversations(): Conversation[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Conversation[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveConversations(conversations: Conversation[]) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations))
}

export function titleFromPrompt(prompt: string): string {
  const compact = prompt.replace(/\s+/g, ' ').trim()
  if (!compact) return 'Nueva conversación'
  return compact.length > 42 ? `${compact.slice(0, 42)}…` : compact
}
