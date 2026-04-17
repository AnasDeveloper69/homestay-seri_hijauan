import { Users, CheckCircle, MessageCircle, Tag } from 'lucide-react'
import { ROOMS, OWNER_WHATSAPP } from '../../data/rooms'

function buildWhatsAppLink(roomName) {
  const message = encodeURIComponent(
    `Hi, saya berminat untuk menempah Bilik ${roomName} di Homestay Seri Hijauan. Boleh saya tahu ketersediaan tarikh?`
  )
  return `https://wa.me/${OWNER_WHATSAPP}?text=${message}`
}

function PriceBadge({ room }) {
  if (room.priceExtraPax) {
    return (
      <div className="space-y-1">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-green-700">RM{room.pricePerNight}</span>
          <span className="text-gray-400 text-sm">/ malam</span>
        </div>
        <p className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded-md inline-flex items-center gap-1">
          <Tag size={11} />
          RM{room.priceExtraPax}/malam jika &gt;6 orang
        </p>
      </div>
    )
  }
  return (
    <div className="flex items-baseline gap-1">
      <span className="text-2xl font-bold text-green-700">RM{room.pricePerNight}</span>
      <span className="text-gray-400 text-sm">/ malam</span>
    </div>
  )
}

export default function Rooms() {
  return (
    <section id="rooms" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-green-700 font-semibold text-sm uppercase tracking-wider">Bilik Kami</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Pilih Bilik Yang Sesuai
          </h2>
          <p className="text-gray-400 mt-2 max-w-md mx-auto text-sm">
            Semua bilik dilengkapi aircond, Wi-Fi percuma dan kemudahan asas untuk keselesaan anda
          </p>
        </div>

        {/* Room cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {ROOMS.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow"
            >
              {/* Image */}
              <div className="bg-gradient-to-br from-green-100 to-emerald-200 h-52 flex items-center justify-center relative">
                <p className="text-green-700 text-xs font-medium bg-white/70 px-3 py-1.5 rounded-full">
                  📸 Gambar Bilik {room.name}
                </p>
                {/* Room name overlay */}
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5">
                  <p className="font-bold text-gray-900 text-sm">Bilik {room.name}</p>
                  <p className="text-green-600 text-xs">{room.tagline}</p>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{room.description}</p>

                {/* Capacity */}
                <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-4">
                  <Users size={14} />
                  <span>Sehingga {room.capacity} orang</span>
                </div>

                {/* Amenities */}
                <div className="grid grid-cols-2 gap-1.5 mb-5">
                  {room.amenities.map((item) => (
                    <div key={item} className="flex items-center gap-1.5 text-xs text-gray-500">
                      <CheckCircle size={12} className="text-green-500 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="mt-auto border-t border-gray-100 pt-4 space-y-3">
                  <PriceBadge room={room} />

                  <a
                    href={buildWhatsAppLink(room.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-green-700 text-white text-sm font-semibold py-3 rounded-xl hover:bg-green-800 active:scale-95 transition-all"
                  >
                    <MessageCircle size={16} />
                    Tanya / Tempah via WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-gray-400 text-xs mt-8">
          * Harga boleh berubah mengikut musim. Sila hubungi tuan rumah untuk pengesahan.
        </p>
      </div>
    </section>
  )
}
