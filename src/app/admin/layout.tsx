'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LuLayoutDashboard,
  LuCar,
  LuCalendar,
  LuArrowLeft
} from 'react-icons/lu'

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: <LuLayoutDashboard size={18} /> },
  { href: '/admin/cars', label: 'Cars', icon: <LuCar size={18} /> },
  { href: '/admin/bookings', label: 'Bookings', icon: <LuCalendar size={18} /> },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen flex bg-[#F5F0E8]">

      <aside className="fixed top-0 left-0 h-full w-60 bg-[#1A1A1A] text-white flex flex-col z-50">
        <div className="p-6 border-b border-white/10">
          <p className="text-[10px] tracking-widest text-gray-400 mb-1">ADMIN PANEL</p>
          <h1 className="text-lg font-black tracking-tight">RENT/CAR</h1>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map(item => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${isActive
                    ? 'bg-[#2563EB] text-white'
                    : 'text-gray-400 hover:bg-white/8 hover:text-white'
                  }`}
              >
                {item.icon}
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors"
          >
            <LuArrowLeft size={14} />
            Back to Website
          </Link>
        </div>
      </aside>

      <div className="ml-60 flex-1 flex flex-col min-h-screen">
        <main className="flex-1 p-8 pt-8">
          {children}
        </main>
      </div>

    </div>
  )
}
