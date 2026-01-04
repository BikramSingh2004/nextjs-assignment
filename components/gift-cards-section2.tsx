"use client";

import { toast } from "sonner";

export function GiftCardsSection2() {
  const handleClaim = () => {
    toast.success("Gift card claimed successfully!");
  };

  return (
    <section id="giftcards" className="mt-8 px-4 scroll-mt-32">
      <h2 className="font-bold text-zinc-800 mb-4">Bonus gift cards:</h2>

      <div className="bg-brand-muted rounded-xl p-5 relative overflow-hidden mb-4 border border-zinc-100">
        <div className="max-w-[60%]">
          <h3 className="font-bold text-zinc-700 text-sm leading-tight">
            Assured vouchers up to
          </h3>
          <p className="text-2xl font-bold text-zinc-900 my-1">₹1000</p>
          <p className="text-zinc-500 text-xs italic">of trending brands</p>
        </div>

        {/* Gift Card Graphics */}
        <div className="absolute right-[-10px] top-6 w-32 h-20">
          <div className="absolute right-4 top-0 bg-orange-500 rounded-md w-24 h-16 rotate-6 shadow-sm p-2 flex flex-col justify-between">
            <span className="text-white font-bold text-[10px]">₹400</span>
            <span className="text-white text-[8px] opacity-80">Gift card</span>
          </div>
          <div className="absolute right-0 top-6 bg-blue-700 rounded-md w-24 h-16 -rotate-6 shadow-md p-2 flex flex-col justify-between">
            <span className="text-white font-bold text-[10px]">₹500</span>
            <div className="flex justify-between items-end">
              <span className="text-white text-[8px] opacity-80">
                Gift card
              </span>
              <div className="flex gap-0.5">
                <div className="w-1 h-1 bg-white/20 rounded-full" />
                <div className="w-1 h-1 bg-white/40 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={handleClaim}
        className="w-full bg-brand-primary text-white py-3.5 rounded-md font-semibold text-base active:bg-brand-dark transition-colors"
      >
        Claim gift cards »
      </button>
    </section>
  );
}
