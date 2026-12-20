import React, { useState } from 'react'
import { Home } from 'lucide-react'

export default function Navbar() {
  const [activeTab, setActiveTab] = useState('Home')

  const navItems = [
    { name: 'Home', icon: Home, href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
      <div className="flex items-center gap-1 p-1.5 rounded-full bg-black text-white border border-zinc-900 shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
        {navItems.map((item) => {
          const isActive = activeTab === item.name
          const Icon = item.icon

          return (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setActiveTab(item.name)}
              className={`relative flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${isActive
                ? 'bg-white text-black shadow-sm'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
            >
              {Icon && <Icon className="w-3.5 h-3.5 stroke-[2.5]" />}
              <span>{item.name}</span>
            </a>
          )
        })}
      </div>
    </nav>
  )
}
