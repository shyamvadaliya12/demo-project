export default function ContactHero() {
  return (
    <section className="bg-gradient-to-r from-slate-100 to-slate-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left - Products */}
          <div className="flex justify-center">
            <div className="bg-slate-200 rounded-lg h-80 w-full flex items-center justify-center">
              <div className="text-center">
                <span className="text-5xl">🧴</span>
                <p className="text-slate-600 mt-4">Beauty Products</p>
              </div>
            </div>
          </div>

          {/* Right - Title */}
          <div className="flex flex-col justify-center">
            <h1 className="text-5xl md:text-6xl font-light text-slate-900 italic">
              Contact Us
            </h1>
            <p className="text-slate-600 text-lg mt-4">
              We'd love to hear from you. Get in touch with our team and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
