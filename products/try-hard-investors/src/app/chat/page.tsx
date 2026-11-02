'use client'

import { AiChat } from '@/components/chat/ai-chat'

export default function ChatPage({
  searchParams,
}: {
  searchParams: { ticker?: string }
}) {
  return <AiChat ticker={searchParams.ticker?.toUpperCase()} />
}
