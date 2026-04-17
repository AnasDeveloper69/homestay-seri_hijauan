import { MapPin, ChevronDown, Star } from 'lucide-react'
import { HOMESTAY_NAME, HOMESTAY_LOCATION, HOMESTAY_TAGLINE } from '../../data/rooms'

const STATS = [
  { value: '3', label: 'Bilik Tersedia' },
  { value: '10+', label: 'Kapasiti Orang' },
  { value: '⭐ 5.0', label: 'Kepuasan Tetamu' },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pt-16"
    >
      <div className="max-w-6xl mx-auto px-4 text-center w-full">
        {/* Location badge */}
        <div className="inline-flex items-center gap-1.5 bg-white text-green-700 text-sm font-medium px-4 py-2 rounded-full shadow-sm mb-6 border border-green-100">
          <MapPin size={14} />
          <span>{HOMESTAY_LOCATION}</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-4 leading-tight tracking-tight">
          {HOMESTAY_NAME}
        </h1>

        <p className="text-lg md:text-xl text-gray-500 mb-8 max-w-lg mx-auto leading-relaxed">
          {HOMESTAY_TAGLINE}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
          <a
            href="#rooms"
            className="bg-green-700 text-white font-semibold px-8 py-3.5 rounded-full hover:bg-green-800 active:scale-95 transition-all w-full sm:w-auto shadow-md shadow-green-200"
          >
            Lihat Bilik
          </a>
          <a
            href="#availability"
            className="bg-white text-green-700 font-semibold px-8 py-3.5 rounded-full border border-green-200 hover:bg-green-50 active:scale-95 transition-all w-full sm:w-auto"
          >
            Semak Ketersediaan
          </a>
        </div>

        {/* Stats row */}
        <div className="flex items-center justify-center gap-6 md:gap-12 mb-10">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-bold text-green-700">{value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Hero image */}
        <div className="rounded-2xl overflow-hidden shadow-2xl max-w-4xl mx-auto bg-gradient-to-br from-green-200 to-emerald-300 h-64 md:h-[420px] flex items-center justify-center border border-green-100">
          <p className="text-green-800 font-medium text-sm bg-white/60 px-4 py-2 rounded-full">
            📸 Gambar Homestay — Akan Ditambah
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={24} className="text-green-500" />
      </div>
    </section>
  )
}
