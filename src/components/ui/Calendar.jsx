import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const DAYS = ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab']
const MONTHS = [
  'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
  'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember',
]

function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
}

function toDateStr(date) {
  return date.toISOString().split('T')[0]
}

export default function Calendar({ bookedDates = new Set(), loading = false }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1))

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()

  // Days in month
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  // Day of week the month starts on (0=Sun)
  const startDay = new Date(year, month, 1).getDay()

  function prevMonth() {
    setViewDate(new Date(year, month - 1, 1))
  }

  function nextMonth() {
    setViewDate(new Date(year, month + 1, 1))
  }

  // Build grid cells (null = empty padding)
  const cells = [
    ...Array(startDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  function getDayState(day) {
    if (!day) return 'empty'
    const date = new Date(year, month, day)
    if (date < today) return 'past'
    const str = toDateStr(date)
    if (bookedDates.has(str)) return 'booked'
    return 'available'
  }

  const DAY_STYLES = {
    empty: '',
    past: 'text-gray-300 cursor-default',
    booked: 'bg-red-100 text-red-500 line-through cursor-not-allowed',
    available: 'bg-green-50 text-green-700 font-semibold hover:bg-green-100 cursor-default',
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 w-full">
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={prevMonth}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-500"
          aria-label="Bulan sebelum"
        >
          <ChevronLeft size={18} />
        </button>

        <h3 className="font-bold text-gray-900 text-sm">
          {MONTHS[month]} {year}
        </h3>

        <button
          onClick={nextMonth}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-500"
          aria-label="Bulan seterusnya"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-xs font-semibold text-gray-400 py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Loading skeleton */}
      {loading ? (
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 35 }).map((_, i) => (
            <div key={i} className="h-9 rounded-lg bg-gray-100 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            const state = getDayState(day)
            return (
              <div
                key={i}
                className={`h-9 flex items-center justify-center rounded-lg text-sm transition-colors ${DAY_STYLES[state]}`}
              >
                {day}
              </div>
            )
          })}
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center justify-center gap-5 mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-green-100" />
          <span className="text-xs text-gray-500">Kosong</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-red-100" />
          <span className="text-xs text-gray-500">Ditempah</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-gray-100" />
          <span className="text-xs text-gray-500">Lepas</span>
        </div>
      </div>
    </div>
  )
}
