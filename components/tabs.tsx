"use client"

export function Tabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "coupons", label: "Coupons" },
    { id: "giftcards", label: "Giftcards" },
    { id: "payment-offers", label: "Payment Offers" },
  ]

  const handleTabClick = (tab) => {
    setActiveTab(tab.label)
    const element = document.getElementById(tab.id)
    if (element) {
      const offset = 120 // Header + Tabs height
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="sticky top-16 z-40 bg-white border-b border-zinc-100">
      <div className="max-w-2xl mx-auto flex px-4 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab)}
            className={`
              flex-1 py-5 text-sm font-semibold whitespace-nowrap transition-colors relative min-h-[56px]
              ${activeTab === tab.label ? "text-zinc-900" : "text-zinc-400"}
            `}
          >
            {tab.label}
            {activeTab === tab.label && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-zinc-800 rounded-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
