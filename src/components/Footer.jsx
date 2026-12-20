import React from 'react'
import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#0b0f19] text-slate-400 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <p>© {new Date().getFullYear()} Chaitanya. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Built with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> using React & Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
