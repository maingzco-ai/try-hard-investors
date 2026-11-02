'use client'

import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useRouter, usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  Search,
  Menu,
  Bell,
  UserCircle,
  ChevronDown,
  LayoutDashboard,
  List,
  LogOut,
  MessageSquare,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { DropdownMenu } from '@/components/ui/dropdown-menu'
import {
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'

export function Header() {
  const { data: session } = useSession()
  const router = useRouter()
  const pathname = usePathname()
  const [openUserMenu, setOpenUserMenu] = useState(false)

  const handleLogout = () => {
    router.push('/api/auth/signout')
  }

  return (
    <header className="fixed top-0 left-0 right-0 h-16 border-b border-background bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
      <div className="flex items-center justify-between h-full px-4">
        <div className="flex items-center gap-4">
          <button className="lg:hidden rounded-lg p-2 text-foreground/50 hover:text-foreground hover:bg-accent">
            <Menu className="h-4 w-4" />
          </button>
          <Link href="/dashboard" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <span className="text-primary">TryHard</span>
            <span className="text-foreground">Investors</span>
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Buscar empresa o ticker..."
              className="w-64 rounded-lg border border-input bg-background px-3 py-2 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  const ticker = (e.target as HTMLInputElement).value
                  if (ticker.trim()) {
                    router.push(`/empresas/${ticker.trim().toUpperCase()}`)
                  }
                }
              }}
            />
          </div>

          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link
              href="/dashboard"
              className={cn(
                'flex items-center gap-2 px-3 py-2 rounded-lg transition-colors',
                pathname === '/dashboard'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <LayoutDashboard className="h-4 w-4" /> Dashboard
            </Link>
            <Link
              href="/watchlist"
              className={cn(
                'flex items-center gap-2 px-3 py-2 rounded-lg transition-colors',
                pathname === '/watchlist'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <List className="h-4 w-4" /> Watchlist
            </Link>
            <Link
              href="/chat"
              className={cn(
                'flex items-center gap-2 px-3 py-2 rounded-lg transition-colors',
                pathname === '/chat'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <MessageSquare className="h-4 w-4" /> Chat IA
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            {session?.user ? (
              <DropdownMenu
                open={openUserMenu}
                onOpenChange={setOpenUserMenu}
              >
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 px-3 py-2 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 text-sm font-medium">
                    <UserCircle className="h-5 w-5 rounded-full border border-border" />
                    <span className="hidden sm:inline">{session.user.name || session.user.email}</span>
                    <ChevronDown className="ml-1 h-3 w-3 text-muted-foreground" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <UserCircle className="mr-2 h-4 w-4" /> Perfil
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4 text-destructive" /> Cerrar sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login" className="text-sm font-medium text-foreground hover:text-primary">
                  Iniciar sesión
                </Link>
                <Link href="/register" className="px-3 py-1.5 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90">
                  Crear cuenta
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
