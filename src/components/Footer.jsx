export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-slate-900 text-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h4 className="text-white font-semibold mb-4">About</h4>
            <p className="text-sm leading-relaxed text-slate-400">
              We are passionate that go beyond the surface, nurturing your skin with care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('shop')} className="text-slate-400 hover:text-white transition-colors">
                  Shop
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="text-slate-400 hover:text-white transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Need Help */}
          <div>
            <h4 className="text-white font-semibold mb-4">Need Help</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('contact')} className="text-slate-400 hover:text-white transition-colors">
                  Contact Us
                </button>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>📍 6847 Strelng Rd, Dania, Florida, US</li>
              <li>
                <a href="mailto:info@magnet.com" className="hover:text-white transition-colors">
                  info@magnet.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-slate-400">
              Copyright © Magnet 2025. All rights reserved.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-lg" title="Facebook">
                f
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-lg" title="Instagram">
                📷
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-lg" title="Twitter">
                𝕏
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-lg" title="LinkedIn">
                in
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
