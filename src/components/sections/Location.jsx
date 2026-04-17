import { MapPin, Navigation, Clock, Car } from 'lucide-react'
import { HOMESTAY_NAME } from '../../data/rooms'

const NEARBY = [
  { icon: Car, label: 'KL Sentral', desc: '~1.5 jam memandu' },
  { icon: Car, label: 'Shah Alam', desc: '~1 jam memandu' },
  { icon: MapPin, label: 'Pantai Sekinchan', desc: '~5 minit' },
  { icon: MapPin, label: 'Sawah Padi', desc: 'Dalam kawasan' },
]

export default function Location() {
  // Replace with actual Google Maps embed URL from maps.google.com > Share > Embed
  const MAPS_EMBED_URL = ''

  return (
    <section id="location" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-green-700 font-semibold text-sm uppercase tracking-wider">Lokasi</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Di Mana Kami?</h2>
          <p className="text-gray-400 mt-2 text-sm">Mudah dijangkau dari KL dan Shah Alam</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* Map embed or placeholder */}
          <div className="rounded-2xl overflow-hidden shadow-md h-72 bg-green-100 flex items-center justify-center">
            {MAPS_EMBED_URL ? (
              <iframe
                src={MAPS_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Homestay Seri Hijauan"
              />
            ) : (
              <div className="text-center px-6">
                <p className="text-3xl mb-2">🗺️</p>
                <p className="text-green-700 font-medium text-sm">Google Maps</p>
                <p className="text-green-600 text-xs mt-1">Akan dikemaskini dengan embed URL</p>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            {/* Address */}
            <div className="flex items-start gap-3">
              <div className="bg-green-100 text-green-700 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <p className="font-bold text-gray-900">{HOMESTAY_NAME}</p>
                <p className="text-gray-500 text-sm mt-0.5">Sekinchan, Selangor, Malaysia</p>
              </div>
            </div>

            {/* Nearby places */}
            <div>
              <p className="font-semibold text-gray-700 text-sm mb-3">Tempat Berdekatan</p>
              <div className="grid grid-cols-2 gap-2">
                {NEARBY.map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="bg-white rounded-xl p-3 border border-gray-100">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon size={14} className="text-green-600" />
                      <p className="text-xs font-semibold text-gray-800">{label}</p>
                    </div>
                    <p className="text-xs text-gray-400">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Directions button */}
            <a
              href="https://maps.google.com/?q=Sekinchan+Selangor"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-700 text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-green-800 active:scale-95 transition-all"
            >
              <Navigation size={16} />
              Buka Google Maps
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}
