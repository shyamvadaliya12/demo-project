export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <h1 className="text-2xl font-bold text-slate-900">
            Magnet
          </h1>

          {/* Navigation */}
          <nav className="hidden md:flex gap-8">
            <a href="#" className="text-slate-700 hover:text-slate-900 font-medium transition-colors">
              Home
            </a>
            <a href="#" className="text-slate-700 hover:text-slate-900 font-medium transition-colors">
              Shop
            </a>
            <a href="#" className="text-slate-700 hover:text-slate-900 font-medium transition-colors">
              About Us
            </a>
            <a href="#" className="text-slate-700 hover:text-slate-900 font-medium transition-colors">
              Contact Us
            </a>
            <a href="#" className="text-slate-700 hover:text-slate-900 font-medium transition-colors">
              FAQs
            </a>
          </nav>

          {/* Icons */}
          <div className="flex gap-6 items-center">
            <button className="text-slate-700 hover:text-slate-900 transition-colors" title="Search">
              🔍
            </button>
            <button className="text-slate-700 hover:text-slate-900 transition-colors" title="Account">
              👤
            </button>
            <button className="text-slate-700 hover:text-slate-900 transition-colors" title="Cart">
              🛒
            </button>
            <button className="hidden sm:block text-slate-700 hover:text-slate-900 transition-colors" title="Menu">
              ☰
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
