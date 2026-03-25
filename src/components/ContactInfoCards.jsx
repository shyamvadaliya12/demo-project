export default function ContactInfoCards() {
  const infoCards = [
    {
      id: 1,
      icon: '📍',
      title: 'Address',
      content: '6847 Strelng Rd, Dania, Florida, US'
    },
    {
      id: 2,
      icon: '📞',
      title: 'Phone Number',
      content: '(237) 5553108'
    },
    {
      id: 3,
      icon: '✉️',
      title: 'Email',
      content: 'info@magnet.com'
    }
  ]

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {infoCards.map(card => (
            <div key={card.id} className="border border-slate-200 rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-200">
              <div className="text-4xl mb-4">
                {card.icon}
              </div>
              <h3 className="text-slate-900 font-semibold text-lg mb-2">
                {card.title}
              </h3>
              <p className="text-slate-600 text-base">
                {card.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
