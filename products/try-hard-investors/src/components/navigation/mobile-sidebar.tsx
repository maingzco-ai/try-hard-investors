'use client'

import { useSession } from 'next-auth/react'
import Link from 'next/link'
import {
  X,
  User,
  LayoutDashboard,
  Search,
  List,
  FileText,
  MessageSquare,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function MobileSidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { data: session } = useSession()

  return (
    <aside
      className={cn(
        'fixed inset-0 z-50 flex flex-col bg-background border-l border-border transform transition-transform duration-300',
        isOpen ? 'translate-x-0' : '-translate-x-full',
        'lg:hidden'
      )}
    >
      <div className="flex items-center justify-between h-16 px-4 border-b border-border">
        <span className="font-semibold text-xl tracking-tight">TryHard Investors</span>
        <button onClick={onClose} className="rounded-lg p-2 text-foreground/50 hover:text-foreground hover:bg-accent">
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium bg-primary text-primary-foreground"
        >
          <LayoutDashboard className="h-4 w-4" /> Dashboard
        </Link>
        <Link
          href="/empresas"
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <Search className="h-4 w-4" /> Buscar Empresa
        </Link>
        <Link
          href="/watchlist"
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <List className="h-4 w-4" /> Watchlist
        </Link>
        <Link
          href="/tesis"
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <FileText className="h-4 w-4" /> Mis Tesis
        </Link>
        <Link
          href="/chat"
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <MessageSquare className="h-4 w-4" /> Chat IA
        </Link>
      </nav>

      <div className="p-4 border-t border-border">
        {session?.user ? (
          <div
            onClick={() => {
              window.location.href = '/api/auth/signout'
            }}
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer"
          >
            <User className="h-4 w-4 text-destructive" />
            <span className="text-destructive">Cerrar sesión</span>
          </div>
        ) : (
          <Link
            href="/login"
            className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
          >
            <User className="h-4 w-4" />
            <span>Iniciar sesión</span>
          </Link>
        )}
      </div>
    </aside>
  )
}
