import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

export default function TicketModal({ booking, onClose, onGoToBookings }) {
  if (!booking) return null;

  const cinemaName = booking.cinemaName || 'Infinity Movies';
  const cinemaLocation = booking.cinemaLocation || 'New Baneshwor, Kathmandu';
  const auditorium = booking.auditorium || 'Infinity Audi 1 (Dolby Atmos)';

  const qrPayload = JSON.stringify({
    app: 'eMovieTicket Nepal',
    ref: booking.bookingId,
    holder: booking.customerName || 'Guest',
    phone: booking.customerPhone || '',
    movie: booking.movieTitle,
    cinema: cinemaName,
    location: cinemaLocation,
    hall: auditorium,
    date: booking.date,
    time: booking.showtime,
    seats: booking.seats,
    paidNPR: booking.totalPrice,
    paymentVia: booking.paymentMethod || 'ESEWA',
    verified: true,
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl">
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-sky-600 p-5 text-white">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-black/30 px-3 py-1 text-[11px] font-bold tracking-wider uppercase">
              Confirmed E-Pass • {booking.paymentMethod || 'PAID'}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-black/25 px-2.5 py-1 text-xs font-bold hover:bg-black/40 cursor-pointer"
            >
              ✕
            </button>
          </div>
          <h3 className="mt-3 text-xl font-extrabold leading-tight">{booking.movieTitle}</h3>
          <p className="mt-1 text-xs font-semibold text-white/95">
            {cinemaName} • {auditorium}
          </p>
          <p className="text-[11px] text-indigo-100">
            📍 {cinemaLocation} • {booking.date} at {booking.showtime}
          </p>
        </div>

        <div className="p-6">
          {booking.earnedPoints > 0 && (
            <div className="mb-4 rounded-xl border border-amber-500/40 bg-amber-500/15 px-3.5 py-2 text-center text-xs font-extrabold text-amber-300">
              ★ +{booking.earnedPoints} Loyalty Points Credited to Your Account!
            </div>
          )}

          <div className="grid grid-cols-2 gap-3.5 text-xs">
            <div>
              <span className="block text-slate-400 uppercase">Seats</span>
              <span className="text-base font-extrabold text-emerald-400">
                {booking.seats.join(', ')}
              </span>
            </div>
            <div className="text-right">
              <span className="block text-slate-400 uppercase">Amount Paid</span>
              <span className="text-base font-extrabold text-white">
                Rs. {Number(booking.totalPrice || 0).toLocaleString()}
              </span>
            </div>
            <div>
              <span className="block text-slate-400 uppercase">Ticket Holder</span>
              <span className="font-semibold text-white">
                {booking.customerName || 'Guest'}
              </span>
            </div>
            <div className="text-right">
              <span className="block text-slate-400 uppercase">Booking Ref</span>
              <span className="font-mono font-semibold text-indigo-300">{booking.bookingId}</span>
            </div>
          </div>

          <div className="relative my-5 border-t-2 border-dashed border-slate-700">
            <span className="absolute -left-9 -top-3 h-6 w-6 rounded-full bg-black" />
            <span className="absolute -right-9 -top-3 h-6 w-6 rounded-full bg-black" />
          </div>

          <div className="flex flex-col items-center justify-center">
            <div className="rounded-2xl bg-white p-3.5 shadow-lg">
              <QRCodeSVG
                value={qrPayload}
                size={164}
                bgColor="#ffffff"
                fgColor="#0f172a"
                level="M"
                marginSize={2}
              />
            </div>
            <p className="mt-3 text-center text-xs font-medium text-slate-300">
              Scan at {cinemaName} gate for instant entry
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-xl border border-slate-700 bg-slate-800 py-2.5 text-xs font-bold text-white hover:bg-slate-700 transition cursor-pointer"
            >
              Print / Save PDF
            </button>
            {onGoToBookings ? (
              <button
                type="button"
                onClick={onGoToBookings}
                className="rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 transition cursor-pointer"
              >
                My Bookings →
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 transition cursor-pointer"
              >
                Done
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}