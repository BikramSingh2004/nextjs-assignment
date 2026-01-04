"use client";
import { useState } from "react";
import { toast } from "sonner";
import Image from "next/image";

export function PaymentOffersSection2() {
  const handleUnlock = () => {
    toast.success("Action successful (UI demo only)");
  };

  const [True, setTrue] = useState(true);

  return (
    <section id="payment-offers" className="mt-8 px-4 pb-8 scroll-mt-32">
      <h2 className="font-bold text-zinc-800 mb-4">Payment offers:</h2>

      <div className="bg-brand-muted rounded-xl p-5 flex justify-between items-center mb-4 border border-zinc-100">
        <div className="flex-1">
          <p className="text-zinc-600 text-[13px] mb-1">
            Save more on your bookings
          </p>
          <h3 className="text-2xl font-extrabold text-brand-dark">
            upto 15% Off
          </h3>
          <p className="text-zinc-700 text-[13px] font-medium">
            on select payment methods
          </p>
        </div>

        <div className="w-24 h-24 relative">
          <Image
            src="/payment-bank-icons-cards-qr.jpg"
            alt="Payment methods"
            width={100}
            height={100}
            className="object-contain"
          />
        </div>
      </div>

      <button
        onClick={handleUnlock}
        className="w-full bg-brand-primary text-white py-3.5 rounded-md font-semibold text-base active:bg-brand-dark transition-colors"
      >
        Unlock offers »
      </button>
    </section>
  );
}
