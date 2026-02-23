'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import {
  Zap,
  LayoutDashboard,
  Users,
  Mail,
  Search,
  BookOpen,
  BarChart3,
  MessageSquare,
  Repeat2,
  Settings,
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
}: {
  href: string
  icon: React.ElementType
  label: string
  active: boolean
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
        active
          ? 'bg-blue-600/20 text-blue-400 border border-blue-500/20'
          : 'text-gray-500 hover:text-gray-200 hover:bg-white/[0.04]'
      }`}
    >
      <Icon size={16} />
      {label}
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
    { href: base,                        icon: LayoutDashboard, label: 'Overview'   },
    { href: `${base}/leads`,             icon: Search,          label: 'Leads'      },
    { href: `${base}/sequences`,         icon: Repeat2,         label: 'Sequences'  },
    { href: `${base}/messages`,          icon: Mail,            label: 'Messages'   },
    { href: `${base}/inbox`,             icon: MessageSquare,   label: 'Inbox'      },
    { href: `${base}/playbook`,          icon: BookOpen,        label: 'Playbook'   },
    { href: `${base}/analytics`,         icon: BarChart3,       label: 'Analytics'  },
  ]

  const adminItems = userRole === 'ADMIN'
    ? [{ href: `${base}/members`, icon: Users, label: 'Members' }]
    : []

  return (
    <aside className="w-64 flex-shrink-0 flex flex-col border-r border-white/[0.06] bg-[#06061a]/80 backdrop-blur-xl">

      {/* Logo + workspace name */}
      <div className="px-5 py-5 border-b border-white/[0.06]">
        <Link href={base} className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Zap size={15} className="text-white" fill="white" />
          </div>
          <span className="text-base font-extrabold tracking-tight">
            Reach<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Forge</span>
          </span>
        </Link>

        {/* Workspace name pill */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.06]">
          <div className="w-5 h-5 rounded-md bg-gradient-to-br from-purple-500 to-blue-500 flex-shrink-0" />
          <span className="text-xs font-semibold text-gray-300 truncate">{workspaceName}</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavItem
            key={item.href}
            href={item.href}
            icon={item.icon}
            label={item.label}
            active={pathname === item.href || (item.href !== base && pathname.startsWith(item.href))}
          />
        ))}

        {adminItems.length > 0 && (
          <>
            <div className="my-2 border-t border-white/[0.06]" />
            {adminItems.map((item) => (
              <NavItem
                key={item.href}
                href={item.href}
                icon={item.icon}
                label={item.label}
                active={pathname.startsWith(item.href)}
              />
            ))}
          </>
        )}
      </nav>

      {/* Bottom: settings + user */}
      <div className="px-3 py-4 border-t border-white/[0.06] flex flex-col gap-2">
        <NavItem
          href={`${base}/settings`}
          icon={Settings}
          label="Settings"
          active={pathname.startsWith(`${base}/settings`)}
        />
        <div className="flex items-center gap-3 px-3 py-2">
          <UserButton
            appearance={{
              elements: {
                avatarBox: 'w-7 h-7',
              },
            }}
          />
          <span className="text-xs text-gray-500 truncate">Account</span>
        </div>
      </div>
    </aside>
  )
}
