-- Homestay Seri Hijauan — Supabase Schema
-- Run this in Supabase SQL Editor

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  room_id TEXT NOT NULL CHECK (room_id IN ('seroja', 'dahlia', 'adelia')),
  guest_name TEXT NOT NULL,
  guest_phone TEXT NOT NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  num_guests INTEGER NOT NULL DEFAULT 1,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for fast availability queries
CREATE INDEX IF NOT EXISTS idx_bookings_room_dates
  ON bookings (room_id, check_in, check_out)
  WHERE status = 'confirmed';

-- Enable Row Level Security
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Public read-only policy (website visitors can check availability)
CREATE POLICY "Public can read confirmed bookings"
  ON bookings
  FOR SELECT
  USING (status = 'confirmed');

-- Only authenticated users (owner) can insert/update/delete
CREATE POLICY "Owner can manage bookings"
  ON bookings
  FOR ALL
  USING (auth.role() = 'authenticated');
