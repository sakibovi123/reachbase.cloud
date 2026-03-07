'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import {
  Zap,
  LayoutDashboard,
  FolderKanban,
  ListChecks,
  Users,
  Settings,
  HelpCircle,
  LogOut,
  Plus,
} from 'lucide-react'

interface WorkspaceSidebarProps {
  workspaceId: string
  workspaceName: string
  userRole: 'ADMIN' | 'MEMBER'
}

function NavItem({
  href,
  icon: Icon,
  label,
  active,
  trailing,
}: {
  href: string
  icon: React.ElementType
  label: string
  active: boolean
  trailing?: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
        active
          ? 'bg-gray-100 text-gray-900'
          : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
      }`}
    >
      <Icon size={18} strokeWidth={1.8} />
      <span className="flex-1">{label}</span>
      {trailing}
    </Link>
  )
}

export default function WorkspaceSidebar({
  workspaceId,
  workspaceName,
  userRole,
}: WorkspaceSidebarProps) {
  const pathname = usePathname()
  const base     = `/dashboard/${workspaceId}`

  const navItems = [
    { href: base,                  icon: LayoutDashboard, label: 'Home'     },
    { href: `${base}/projects`,    icon: FolderKanban,    label: 'Projects', hasAdd: true },
    { href: `${base}/tasks`,       icon: ListChecks,      label: 'Tasks',    hasAdd: true },
    { href: `${base}/team`,        icon: Users,           label: 'Team'     },
    { href: `${base}/settings`,    icon: Settings,        label: 'Settings' },
  ]

  return (
    <aside className="w-[260px] flex-shrink-0 flex flex-col border-r border-gray-200 bg-white">

      {/* Logo */}
      <div className="px-5 pt-6 pb-5">
        <Link href={base} className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
            <Zap size={15} className="text-white" fill="white" />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-gray-900">
            Reach<span className="text-blue-500">Forge</span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 flex flex-col gap-0.5 overflow-y-auto">
        {navItems.map((item) => (
          <NavItem
            key={item.href}
            href={item.href}
            icon={item.icon}
            label={item.label}
            active={
              item.href === base
                ? pathname === item.href
                : pathname.startsWith(item.href)
            }
            trailing={
              item.hasAdd ? (
                <span className="w-5 h-5 rounded-md flex items-center justify-center text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors">
                  <Plus size={14} />
                </span>
              ) : undefined
            }
          />
        ))}
      </nav>

      {/* Upgrade card */}
      <div className="mx-4 mb-4">
        <div className="rounded-2xl bg-gray-50 border border-gray-100 p-4">
          <p className="text-sm font-bold text-gray-900 mb-0.5">Upgrade to Pro</p>
          <p className="text-xs text-gray-500 mb-3">Get 1 month free and unlock</p>
          <button className="w-full py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold transition-colors">
            Upgrade
          </button>
        </div>
      </div>

      {/* Bottom links */}
      <div className="px-3 pb-5 flex flex-col gap-0.5 border-t border-gray-100 pt-3">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-all w-full text-left">
          <HelpCircle size={18} strokeWidth={1.8} />
          Help & information
        </button>
        <div className="flex items-center gap-3 px-3 py-2.5">
          <UserButton
            appearance={{
              elements: {
                avatarBox: 'w-5 h-5',
              },
            }}
          />
          <span className="text-sm text-gray-500 font-medium">Log out</span>
        </div>
      </div>
    </aside>
  )
}
