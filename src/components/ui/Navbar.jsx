import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { HOMESTAY_NAME } from '../../data/rooms'

const NAV_LINKS = [
  { label: 'Bilik', href: '#rooms' },
  { label: 'Ketersediaan', href: '#availability' },
  { label: 'Galeri', href: '#gallery' },
  { label: 'Lokasi', href: '#location' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#hero" className="text-green-700 font-bold text-lg tracking-tight">
          {HOMESTAY_NAME}
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-gray-600 hover:text-green-700 text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#rooms"
              className="bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-green-800 transition-colors"
            >
              Tempah Sekarang
            </a>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gray-600"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-gray-700 font-medium text-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#rooms"
                className="block bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-full text-center"
                onClick={() => setMenuOpen(false)}
              >
                Tempah Sekarang
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}
