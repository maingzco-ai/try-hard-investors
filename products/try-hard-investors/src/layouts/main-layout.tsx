'use client'

import { Sidebar } from '@/components/navigation/sidebar'
import { Header } from '@/components/navigation/header'
import { MobileSidebar } from '@/components/navigation/mobile-sidebar'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const pathname = usePathname()
  const isChat = pathname === '/chat'

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <MobileSidebar
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
      />
      <div className="flex flex-col lg:pl-64 pt-16">
        <main className={cn('flex-1', isChat ? 'p-3 lg:p-4' : 'p-4 lg:p-8')}>
          {children}
        </main>
        <Sidebar />
      </div>
    </div>
  )
}
