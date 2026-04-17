import { Home, Wifi, Car, Utensils, Waves, TreePine } from 'lucide-react'
import { HOMESTAY_NAME, HOMESTAY_LOCATION } from '../../data/rooms'

const HIGHLIGHTS = [
  { icon: Home, label: '3 Bilik Selesa', desc: 'Seroja, Dahlia & Adelia' },
  { icon: Wifi, label: 'Wi-Fi Percuma', desc: 'Sambungan pantas' },
  { icon: Car, label: 'Parkir Percuma', desc: 'Kawasan luas & selamat' },
  { icon: Utensils, label: 'Dapur Bersama', desc: 'Lengkap dengan peralatan' },
  { icon: Waves, label: 'Berdekatan Pantai', desc: 'Sekinchan Beach ~5 min' },
  { icon: TreePine, label: 'Sawah Padi', desc: 'Pemandangan hijau yang tenang' },
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Image placeholder left */}
          <div className="relative">
            <div className="bg-gradient-to-br from-green-100 to-emerald-200 rounded-2xl h-72 md:h-96 flex items-center justify-center">
              <p className="text-green-700 text-sm font-medium bg-white/60 px-4 py-2 rounded-full">
                📸 Gambar Suasana — Akan Ditambah
              </p>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-green-700 text-white rounded-2xl px-5 py-3 shadow-lg">
              <p className="text-2xl font-bold">3</p>
              <p className="text-xs text-green-200">Bilik Tersedia</p>
            </div>
          </div>

          {/* Text right */}
          <div>
            <span className="text-green-700 font-semibold text-sm uppercase tracking-wider">Tentang Kami</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4 leading-tight">
              Selamat Datang ke<br />{HOMESTAY_NAME}
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Terletak di tengah-tengah {HOMESTAY_LOCATION}, homestay kami menawarkan pengalaman menginap yang
              selesa, bersih dan penuh dengan suasana kekeluargaan.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Sesuai untuk percutian keluarga, trip bersama rakan-rakan, atau sekadar ingin berehat jauh dari
              kesibukan kota. Kami pastikan setiap tetamu rasa seperti di rumah sendiri.
            </p>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 gap-3">
              {HIGHLIGHTS.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex items-start gap-3 bg-gray-50 rounded-xl p-3">
                  <div className="bg-green-100 text-green-700 w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-xs">{label}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
