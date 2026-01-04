"use client"

import { Copy } from "lucide-react"
import { toast } from "sonner"

export function CouponCard({ amount, code, description }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    toast.success("Code copied to clipboard!")
  }

  const handleReadMore = (e) => {
    e.preventDefault()
    toast.info("More details coming soon!")
  }

  return (
    <div className="flex bg-brand-muted rounded-lg overflow-hidden border border-zinc-100 mb-4 min-h-[160px]">
      {/* Left Strip */}
      <div className="bg-brand-primary w-20 md:w-24 flex items-center justify-center relative shrink-0">
        <div className="absolute top-0 -right-[1px] h-full w-[1px] border-r-2 border-dashed border-white/50 z-10" />

        <span className="text-white font-black text-2xl md:text-3xl rotate-90 whitespace-nowrap tracking-tight">
          {amount}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-zinc-800 tracking-wide text-lg uppercase">{code}</h3>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-brand-dark font-semibold text-sm active:opacity-70"
          >
            <Copy size={16} />
            <span>Copy</span>
          </button>
        </div>

        <p className="text-zinc-500 text-[13px] leading-relaxed mb-4">{description}</p>

        <div className="pt-2 border-t border-zinc-200 mt-auto">
          <button onClick={handleReadMore} className="text-zinc-600 font-semibold text-[13px] active:underline">
            Read more
          </button>
        </div>
      </div>
    </div>
  )
}
