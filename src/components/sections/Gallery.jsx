// Photos will be added when Anas transfers from phone
// Each placeholder maps to a real photo slot
const PHOTO_SLOTS = [
  { label: 'Bilik Seroja', size: 'large' },
  { label: 'Bilik Dahlia', size: 'small' },
  { label: 'Bilik Adelia', size: 'small' },
  { label: 'Ruang Tamu', size: 'small' },
  { label: 'Dapur', size: 'small' },
  { label: 'Kawasan Luar', size: 'large' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-green-700 font-semibold text-sm uppercase tracking-wider">Galeri</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Lihat Sendiri</h2>
          <p className="text-gray-400 mt-2 text-sm">Suasana dan kemudahan yang kami sediakan</p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {PHOTO_SLOTS.map((slot, i) => (
            <div
              key={i}
              className={`bg-gradient-to-br from-green-100 to-emerald-200 rounded-xl overflow-hidden flex items-center justify-center ${
                slot.size === 'large' ? 'aspect-[4/3]' : 'aspect-square'
              }`}
            >
              <div className="text-center">
                <p className="text-2xl mb-1">📸</p>
                <p className="text-green-700 text-xs font-medium">{slot.label}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-400 text-xs mt-6">
          * Gambar sebenar akan dikemaskini tidak lama lagi
        </p>
      </div>
    </section>
  )
}
