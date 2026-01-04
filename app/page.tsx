"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Tabs } from "@/components/tabs"
import { CouponCard } from "@/components/coupon-card"
import { GiftCardsSection1 } from "@/components/gift-cards-section"
import { PaymentOffersSection1} from "@/components/payment-offers-section"
import { GiftCardsSection2 } from "@/components/gift-cards-section2"
import { PaymentOffersSection2 } from "@/components/payment-offers-section2"
import { BottomNav } from "@/components/bottom-nav"
import { toast } from "sonner"
import { Divide } from "lucide-react"

export default function OffersPage() {
  const [activeTab, setActiveTab] = useState("Coupons") ;

  const coupons = [
    {
      amount: "₹1,500",
      code: "LONGSTAY",
      description: "15% off when you book for 5 days or more and 20% off when you book for 30 days or more.",
    },

    {
      amount: "₹3,000",
      code: "EARLYBIRD",
      description: "15% off when you book for 5 days or more and 20% off when you book for 30 days or more.",
    },

    {
      amount: "Flat 10%",
      code: "RUSHDEAL",
      description: "15% off when you book for 5 days or more and 20% off when you book for 30 days or more.",
    },
  ]

  const [signedUp, setSignedUp] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["coupons", "giftcards", "payment-offers"]
      const current = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 140 && rect.bottom > 140
        }
        return false
      })

      if (current) {
        const tabMap = {
          coupons: "Coupons",
          giftcards: "Giftcards",
          "payment-offers": "Payment Offers",
        }
        setActiveTab(tabMap[current])
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-white max-w-2xl mx-auto shadow-sm pb-20 relative scroll-smooth">
      <Header />
      {/* Title Section */}
      <div className="px-4 py-6">
        <h1 className="text-3xl font-bold text-zinc-900 mb-2">Offers</h1>

        {signedUp ? (
          <p className=" text-zinc-500 text-sm ">book directly to get offer</p>
        ) : (
          <>
            <p className="text-zinc-500 text-sm mb-6">
              Sign in to unlock exclusive additional rewards
            </p>
            <button
              onClick={() => setSignedUp(true)}
              className="w-full bg-brand-primary text-white py-3.5 rounded-md font-semibold text-base active:bg-brand-dark transition-all duration-200"
            >
              Sign in
            </button>
          </>
        )}
      </div>
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      {/* Dynamic Content based on tabs - For this demo showing all sections as per reference */}
      <div className="mt-6">
        <div id="coupons" className="px-4 scroll-mt-32">
          <h2 className="font-bold text-zinc-800 mb-4">Sitewide coupons:</h2>
          {coupons.map((coupon, index) => (
            <CouponCard key={index} {...coupon} />
          ))}
        </div>

        {signedUp ? (
          <>
            <GiftCardsSection2 />
            <PaymentOffersSection2 />
          </>
        ) : (
          <>
            {" "}
            <GiftCardsSection1 />
            <PaymentOffersSection1 />{" "}
          </>
        )}
      </div>
      <BottomNav />
    </main>
  );
}
