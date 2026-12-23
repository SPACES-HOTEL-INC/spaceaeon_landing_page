import { useState } from 'react';
import { ArrowUpRight, CalendarDays, MapPin, ShieldCheck, Star } from 'lucide-react';
import { routes } from '../config/routes';

const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;

const ROOM_OPTIONS = [
  { id: 'standard', name: 'Standard King Room', rate: 149 },
  { id: 'deluxe', name: 'Deluxe Queen Room', rate: 189 },
  { id: 'suite', name: 'Ocean View Suite', rate: 249 },
];

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function nextDate(value) {
  if (!value) return '';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return '';
  date.setDate(date.getDate() + 1);
  return formatDate(date);
}

function countNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const toUtcDay = (value) => {
    const [year, month, day] = value.split('-').map(Number);
    return Date.UTC(year, month - 1, day);
  };
  const duration = toUtcDay(checkOut) - toUtcDay(checkIn);
  return duration > 0 ? duration / DAY_IN_MILLISECONDS : 0;
}

export default function BookingPreview() {
  const [checkIn, setCheckIn] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return formatDate(tomorrow);
  });
  const [checkOut, setCheckOut] = useState(() => {
    const arrival = new Date();
    arrival.setDate(arrival.getDate() + 1);
    arrival.setDate(arrival.getDate() + 3);
    return formatDate(arrival);
  });
  const [guests, setGuests] = useState('2');
  const [roomType, setRoomType] = useState(ROOM_OPTIONS[0].id);

  const selectedRoom = ROOM_OPTIONS.find((room) => room.id === roomType) || ROOM_OPTIONS[0];
  const nights = countNights(checkIn, checkOut);
  const total = nights * selectedRoom.rate;

  function updateCheckIn(value) {
    setCheckIn(value);
    if (value && (!checkOut || checkOut <= value)) {
      setCheckOut(nextDate(value));
    }
  }

  return (
    <div className="reveal mx-auto mt-12 max-w-5xl overflow-hidden rounded-3xl border border-line bg-white shadow-[0_18px_50px_rgba(11,31,77,0.10)]">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-64 overflow-hidden sm:min-h-80">
          <img
            src="https://images.pexels.com/photos/8134775/pexels-photo-8134775.jpeg?auto=compress&cs=tinysrgb&w=900"
            alt="Bright, welcoming hotel room with a king bed"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
          <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy shadow-sm">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
            Guest favorite
          </span>
          <div className="absolute inset-x-5 bottom-5 text-white">
            <h3 className="font-display text-2xl font-bold">Aegean Coast Stay</h3>
            <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-white/85">
              <MapPin className="h-4 w-4" />
              Banana Island, Ikoyi
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-navy">Booking preview</span>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-ink">Book Your Stay</h3>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-verified-soft px-3 py-1.5 text-xs font-semibold text-verified-dark">
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-ink/70" htmlFor="booking-check-in">
              Check-in
              <span className="mt-1.5 flex items-center gap-2 rounded-xl border border-line px-3 py-2.5 text-sm text-ink">
                <CalendarDays className="h-4 w-4 shrink-0 text-navy" />
                <input
                  id="booking-check-in"
                  type="date"
                  min={formatDate(new Date())}
                  value={checkIn}
                  onChange={(event) => updateCheckIn(event.target.value)}
                  className="min-w-0 w-full bg-transparent text-sm text-ink outline-none"
                />
              </span>
            </label>
            <label className="block text-xs font-semibold text-ink/70" htmlFor="booking-check-out">
              Check-out
              <span className="mt-1.5 flex items-center gap-2 rounded-xl border border-line px-3 py-2.5 text-sm text-ink">
                <CalendarDays className="h-4 w-4 shrink-0 text-navy" />
                <input
                  id="booking-check-out"
                  type="date"
                  min={nextDate(checkIn) || formatDate(new Date())}
                  value={checkOut}
                  onChange={(event) => setCheckOut(event.target.value)}
                  className="min-w-0 w-full bg-transparent text-sm text-ink outline-none"
                />
              </span>
            </label>
            <label className="block text-xs font-semibold text-ink/70" htmlFor="booking-guests">
              Guests
              <select
                id="booking-guests"
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
                className="mt-1.5 block min-h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink"
              >
                {Array.from({ length: 6 }, (_, index) => index + 1).map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? 'guest' : 'guests'}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-semibold text-ink/70" htmlFor="booking-room">
              Room type
              <select
                id="booking-room"
                value={roomType}
                onChange={(event) => setRoomType(event.target.value)}
                className="mt-1.5 block min-h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink"
              >
                {ROOM_OPTIONS.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-5 flex items-end justify-between gap-4 border-t border-line pt-4">
            <div>
              <p className="text-sm text-ink/70">
                {nights} {nights === 1 ? 'night' : 'nights'} × ${selectedRoom.rate}/night
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">Total</p>
            </div>
            <p className="font-display text-2xl font-extrabold text-ink">${total.toLocaleString('en-US')}</p>
          </div>

          <a
            href={routes.client.explore}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(0,51,173,0.24)] transition-colors hover:bg-navy-700"
          >
            Book Now
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
