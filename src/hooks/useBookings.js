import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

// Returns all booked date ranges for a given room
export function useBookings(roomId) {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!roomId) return

    async function fetchBookings() {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('bookings')
        .select('check_in, check_out')
        .eq('room_id', roomId)
        .eq('status', 'confirmed')
        .gte('check_out', new Date().toISOString().split('T')[0]) // only future/ongoing

      if (error) {
        setError(error.message)
      } else {
        setBookings(data || [])
      }
      setLoading(false)
    }

    fetchBookings()
  }, [roomId])

  return { bookings, loading, error }
}

// Returns a Set of booked date strings 'YYYY-MM-DD' for fast lookup
export function getBookedDates(bookings) {
  const booked = new Set()

  for (const { check_in, check_out } of bookings) {
    const start = new Date(check_in)
    const end = new Date(check_out)

    // Mark every date from check_in up to (but not including) check_out
    const current = new Date(start)
    while (current < end) {
      booked.add(current.toISOString().split('T')[0])
      current.setDate(current.getDate() + 1)
    }
  }

  return booked
}
