export default function Header({ onNavigate, currentPage }) {
  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' },
    { id: 'faq', label: 'FAQs' }
  ]

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="text-2xl font-bold text-slate-900 hover:text-slate-700 transition-colors"
          >
            Magnet
          </button>

          {/* Navigation */}
          <nav className="hidden md:flex gap-8">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`font-medium transition-colors ${
                  currentPage === link.id
                    ? 'text-slate-900 border-b-2 border-slate-900'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                {link.label}
              </button>
            ))}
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
