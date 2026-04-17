import { Search, MessageCircle, CheckCircle, ArrowRight } from 'lucide-react'
import { OWNER_WHATSAPP } from '../../data/rooms'

const STEPS = [
  {
    step: '01',
    icon: Search,
    title: 'Pilih Bilik',
    desc: 'Tatal ke bawah dan semak bilik yang ada. Pilih yang sesuai dengan bilangan orang dan bajet anda.',
  },
  {
    step: '02',
    icon: MessageCircle,
    title: 'Hubungi via WhatsApp',
    desc: 'Tekan butang "Tanya / Tempah" dan mesej akan dihantar terus kepada tuan rumah secara automatik.',
  },
  {
    step: '03',
    icon: CheckCircle,
    title: 'Sahkan & Check-in',
    desc: 'Setelah tarikh disahkan oleh tuan rumah, datang pada hari yang ditetapkan dan nikmati penginapan!',
  },
]

export default function HowToBook() {
  const waLink = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent('Hi, saya ingin bertanya tentang penginapan di Homestay Seri Hijauan.')}`

  return (
    <section id="how-to-book" className="py-20 bg-green-700 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-green-600 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-green-800 rounded-full translate-y-1/2 -translate-x-1/2 opacity-40" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-14">
          <span className="text-green-300 font-semibold text-sm uppercase tracking-wider">Mudah & Pantas</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Cara Membuat Tempahan</h2>
          <p className="text-green-200 mt-2 text-sm">Tiada app diperlukan. Terus WhatsApp tuan rumah.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {STEPS.map(({ step, icon: Icon, title, desc }, i) => (
            <div key={step} className="relative text-center">
              {/* Connector arrow (desktop only) */}
              {i < STEPS.length - 1 && (
                <div className="hidden md:flex absolute top-8 -right-4 z-10 text-green-400">
                  <ArrowRight size={20} />
                </div>
              )}

              <div className="relative inline-flex items-center justify-center mb-5">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Icon size={28} className="text-white" />
                </div>
                <span className="absolute -top-2 -right-2 bg-green-400 text-green-900 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {step}
                </span>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
              <p className="text-green-200 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-green-700 font-bold px-8 py-3.5 rounded-full hover:bg-green-50 active:scale-95 transition-all shadow-lg"
          >
            <MessageCircle size={18} />
            WhatsApp Tuan Rumah Sekarang
          </a>
        </div>
      </div>
    </section>
  )
}
