"use client"

import { Menu } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-zinc-100 h-16 flex items-center justify-center">
      <div className="max-w-2xl w-full px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 border-2 border-brand-dark flex items-center justify-center rounded-sm">
            <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-brand-dark -translate-y-[1px]" />
          </div>
          <span className="font-bold tracking-widest text-brand-dark text-lg uppercase">SpaceZ</span>
        </div>
        <button
          className="p-2 -mr-2 active:bg-zinc-100 rounded-full transition-colors h-11 w-11 flex items-center justify-center"
          aria-label="Menu"
        >
          <Menu className="w-6 h-6 text-zinc-600" />
        </button>
      </div>
    </header>
  )
}
