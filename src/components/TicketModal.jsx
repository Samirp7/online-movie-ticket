import React from 'react';
import { X, CheckCircle2, Calendar, Clock, MapPin, Armchair, QrCode } from 'lucide-react';

export default function TicketModal({ booking, onClose }) {
  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-900 shadow-2xl">
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-5 text-slate-950">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
              <CheckCircle2 className="h-3.5 w-3.5" /> Booking Confirmed
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-slate-950/15 p-1.5 text-slate-950 transition hover:bg-slate-950/25"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight">{booking.movieTitle}</h2>
          <p className="text-xs font-semibold opacity-85">{booking.hall}</p>
        </div>

        {/* Ticket Body */}
        <div className="space-y-4 p-6">
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-xs">
            <div>
              <span className="flex items-center gap-1 text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-amber-400" /> Theater
              </span>
              <p className="mt-1 font-bold text-slate-100">{booking.theaterName}</p>
            </div>
            <div>
              <span className="flex items-center gap-1 text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-amber-400" /> Date
              </span>
              <p className="mt-1 font-bold text-slate-100">{booking.dateLabel}</p>
            </div>
            <div>
              <span className="flex items-center gap-1 text-slate-500">
                <Clock className="h-3.5 w-3.5 text-amber-400" /> Showtime
              </span>
              <p className="mt-1 font-bold text-slate-100">{booking.showtime}</p>
            </div>
            <div>
              <span className="flex items-center gap-1 text-slate-500">
                <Armchair className="h-3.5 w-3.5 text-amber-400" /> Seats ({booking.seats.length})
              </span>
              <p className="mt-1 font-extrabold text-amber-400">{booking.seats.join(', ')}</p>
            </div>
          </div>

          {/* Perforated Divider */}
          <div className="relative flex items-center justify-between py-1">
            <div className="-ml-9 h-6 w-6 rounded-full bg-slate-950" />
            <div className="w-full border-t-2 border-dashed border-slate-700" />
            <div className="-mr-9 h-6 w-6 rounded-full bg-slate-950" />
          </div>

          {/* QR Code & Booking Reference */}
          <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/90 p-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                Booking Reference
              </p>
              <p className="mt-0.5 font-mono text-lg font-extrabold text-white">{booking.id}</p>
              <p className="mt-1 text-xs text-slate-400">
                Total Paid: <span className="font-bold text-emerald-400">${booking.totalAmount.toFixed(2)}</span>
              </p>
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white p-2 text-slate-950">
              <QrCode className="h-12 w-12" />
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
