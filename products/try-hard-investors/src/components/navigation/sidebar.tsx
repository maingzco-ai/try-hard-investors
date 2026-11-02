'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Search,
  List,
  FileText,
  MessageSquare,
  Bell,
  User,
  LogOut,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Buscar Empresa', href: '/empresas', icon: Search },
  { name: 'Watchlist', href: '/watchlist', icon: List },
  { name: 'Mis Tesis', href: '/tesis', icon: FileText },
  { name: 'Chat IA', href: '/chat', icon: MessageSquare },
]

const userNavigation = [
  { name: 'Perfil', href: '/perfil', icon: User },
  { name: 'Configuración', href: '/configuracion', icon: Bell },
  { name: 'Cerrar sesión', href: '/api/auth/signout', icon: LogOut },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex lg:w-64 flex-col border-r border-border h-screen">
      <div className="flex items-center justify-between h-16 px-4">
        <span className="font-semibold text-xl tracking-tight">
          TryHard
        </span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-3 border-t border-border">
        {userNavigation.map((item) => {
          const isExternal = item.href.startsWith('/api')
          return (
            <div
              key={item.name}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors text-foreground hover:bg-accent hover:text-accent-foreground"
            >
              {isExternal ? (
                <a
                  href={item.href}
                  className="flex items-center gap-3 w-full"
                  onClick={(e) => {
                    e.preventDefault()
                    window.location.href = item.href
                  }}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </a>
              ) : (
                <Link href={item.href} className="flex items-center gap-3 w-full">
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              )}
              {item.name === 'Cerrar sesión' && (
                <ChevronRight className="ml-auto h-3 w-3 text-muted-foreground" />
              )}
            </div>
          )
        })}
      </div>
    </aside>
  )
}
