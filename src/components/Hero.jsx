export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-slate-100 to-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left - Products Image */}
          <div className="flex justify-center">
            <div className="bg-slate-200 rounded-lg h-80 w-full flex items-center justify-center">
              <div className="text-center">
                <span className="text-5xl">🧴</span>
                <p className="text-slate-600 mt-4">Beauty Products Showcase</p>
              </div>
            </div>
          </div>

          {/* Right - Tagline */}
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-6 italic">
              Clean. Effective. Essential.
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Discover our curated collection of skincare essentials designed to transform your beauty routine. Each product is carefully selected for its effectiveness and quality.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
