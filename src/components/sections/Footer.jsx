import { MessageCircle, MapPin, Heart } from 'lucide-react'
import { HOMESTAY_NAME, HOMESTAY_LOCATION, OWNER_WHATSAPP } from '../../data/rooms'

const NAV_LINKS = [
  { label: 'Bilik', href: '#rooms' },
  { label: 'Ketersediaan', href: '#availability' },
  { label: 'Cara Tempah', href: '#how-to-book' },
  { label: 'Galeri', href: '#gallery' },
  { label: 'Lokasi', href: '#location' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  const waLink = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent('Hi, saya ingin bertanya tentang penginapan di Homestay Seri Hijauan.')}`

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">

          {/* Brand */}
          <div>
            <p className="text-white font-bold text-lg mb-2">{HOMESTAY_NAME}</p>
            <div className="flex items-center gap-1.5 text-sm mb-4">
              <MapPin size={14} className="text-green-500" />
              <span>{HOMESTAY_LOCATION}</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              Penginapan selesa untuk keluarga dan rakan-rakan di Sekinchan.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Navigasi</p>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-green-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Hubungi Kami</p>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-green-700 transition-colors"
            >
              <MessageCircle size={16} />
              WhatsApp Kami
            </a>
            <p className="text-xs text-gray-600 mt-3">{OWNER_WHATSAPP}</p>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <p>© {year} {HOMESTAY_NAME}. Hak Cipta Terpelihara.</p>
          <p className="flex items-center gap-1">
            Dibuat dengan <Heart size={12} className="text-red-500 fill-red-500" /> untuk Seri Hijauan
          </p>
        </div>
      </div>
    </footer>
  )
}
