import { useState } from 'react'
import { MessageCircle, AlertCircle, RefreshCw } from 'lucide-react'
import Calendar from '../ui/Calendar'
import { useBookings, getBookedDates } from '../../hooks/useBookings'
import { ROOMS, OWNER_WHATSAPP } from '../../data/rooms'

function RoomCalendar({ room }) {
  const { bookings, loading, error } = useBookings(room.id)
  const bookedDates = getBookedDates(bookings)

  const waLink = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(
    `Hi, saya berminat untuk menempah Bilik ${room.name}. Boleh saya tahu ketersediaan tarikh?`
  )}`

  if (error) {
    return (
      <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-center">
        <AlertCircle size={24} className="text-red-400 mx-auto mb-2" />
        <p className="text-red-600 text-sm font-medium">Gagal memuatkan data</p>
        <p className="text-red-400 text-xs mt-1">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-3 inline-flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700"
        >
          <RefreshCw size={12} /> Cuba semula
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <Calendar bookedDates={bookedDates} loading={loading} />

      {/* Quick booking note */}
      <div className="bg-green-50 rounded-xl p-4 flex items-start gap-3">
        <MessageCircle size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-800 mb-0.5">
            Tarikh yang anda nak masih kosong?
          </p>
          <p className="text-xs text-gray-500 mb-3">
            Hubungi tuan rumah terus untuk mengesahkan dan membuat tempahan.
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-green-700 text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-green-800 transition-colors"
          >
            <MessageCircle size={13} />
            Tempah Bilik {room.name}
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Availability() {
  const [activeRoom, setActiveRoom] = useState(ROOMS[0].id)
  const selectedRoom = ROOMS.find((r) => r.id === activeRoom)

  return (
    <section id="availability" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-green-700 font-semibold text-sm uppercase tracking-wider">Ketersediaan</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Semak Tarikh Kosong
          </h2>
          <p className="text-gray-400 mt-2 text-sm max-w-md mx-auto">
            Pilih bilik di bawah untuk melihat tarikh yang masih ada
          </p>
        </div>

        <div className="max-w-2xl mx-auto">

          {/* Room tabs */}
          <div className="flex bg-white rounded-2xl p-1.5 border border-gray-100 shadow-sm mb-6">
            {ROOMS.map((room) => (
              <button
                key={room.id}
                onClick={() => setActiveRoom(room.id)}
                className={`flex-1 py-2.5 px-3 rounded-xl text-sm font-semibold transition-all ${
                  activeRoom === room.id
                    ? 'bg-green-700 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                {room.name}
              </button>
            ))}
          </div>

          {/* Room info strip */}
          <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3 border border-gray-100 mb-4">
            <div>
              <p className="font-bold text-gray-900 text-sm">Bilik {selectedRoom.name}</p>
              <p className="text-xs text-gray-400">{selectedRoom.tagline} · Sehingga {selectedRoom.capacity} orang</p>
            </div>
            <p className="text-green-700 font-bold text-sm">{selectedRoom.pricingNote}</p>
          </div>

          {/* Calendar */}
          <RoomCalendar key={activeRoom} room={selectedRoom} />

        </div>
      </div>
    </section>
  )
}
