"use client"

import { Search, Tag, Calendar, Heart, User } from "lucide-react"

export function BottomNav() {
  const navItems = [
    { label: "Explore", icon: Search, active: false },
    { label: "Offers", icon: Tag, active: true },
    { label: "Bookings", icon: Calendar, active: false },
    { label: "Wishlist", icon: Heart, active: false },
    { label: "Sign In", icon: User, active: false },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-zinc-100 px-2 py-3 md:hidden z-50 safe-area-bottom">
      <div className="flex justify-between items-center max-w-2xl mx-auto px-2 py-2 h-16">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors ${
              item.active ? "text-brand-dark" : "text-zinc-400"
            }`}
          >
            <item.icon size={20} className={item.active ? "fill-brand-dark/10" : ""} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
