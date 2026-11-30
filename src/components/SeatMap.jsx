import React, { useState } from 'react';
import {
  ROWS,
  COLS,
  getSeatTier,
  findBestContiguousSeats,
} from '../utils/seatPerspective';

export default function SeatMap({
  selectedSeats = [],
  occupiedSeats = [],
  onToggleSeat,
  onBulkSelectSeats,
  onHoverSeat,
}) {
  const [partySize, setPartySize] = useState(2);

  const handleAutoPick = () => {
    const recommended = findBestContiguousSeats(occupiedSeats, partySize);
    if (recommended.length > 0 && onBulkSelectSeats) {
      onBulkSelectSeats(recommended);
      if (onHoverSeat) onHoverSeat(recommended[0]);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-6">
      {/* Smart Seat Finder Toolbar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-500/30 bg-indigo-950/25 p-3">
        <div>
          <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
            Smart Seat Finder
          </p>
          <p className="text-xs text-slate-300">
            Auto-select the highest-rated sightline block for your group
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={partySize}
            onChange={(e) => setPartySize(Number(e.target.value))}
            className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white focus:border-indigo-500 focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleAutoPick}
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition cursor-pointer"
          >
            Auto-Pick Best Seats
          </button>
        </div>
      </div>

      {/* Curved Screen Indicator */}
      <div className="mb-6 text-center">
        <div className="mx-auto h-2.5 w-4/5 rounded-t-full bg-gradient-to-r from-transparent via-indigo-400 to-transparent shadow-[0_6px_24px_rgba(99,102,241,0.75)]" />
        <span className="mt-1.5 inline-block text-[10px] font-semibold tracking-[0.3em] text-slate-400 uppercase">
          Cinema Screen This Way
        </span>
      </div>

      {/* Auditorium Rows */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[500px] space-y-2">
          {ROWS.map((row) => {
            const tier = getSeatTier(row);
            return (
              <div key={row} className="flex items-center justify-center gap-1.5">
                <span className="w-5 text-center text-xs font-bold text-slate-400">{row}</span>

                <div className="flex items-center gap-1.5">
                  {COLS.map((col) => {
                    const seatId = `${row}${col}`;
                    const isOccupied = occupiedSeats.includes(seatId);
                    const isSelected = selectedSeats.includes(seatId);

                    let seatClasses =
                      'border-slate-700 bg-slate-800/90 text-slate-300 hover:border-indigo-400 hover:bg-indigo-500/20';

                    if (tier.color === 'indigo') {
                      seatClasses =
                        'border-indigo-500/40 bg-indigo-950/50 text-indigo-200 hover:border-indigo-400 hover:bg-indigo-600/30';
                    } else if (tier.color === 'amber') {
                      seatClasses =
                        'border-amber-500/40 bg-amber-950/40 text-amber-200 hover:border-amber-400 hover:bg-amber-600/30';
                    }

                    if (isOccupied) {
                      seatClasses =
                        'border-slate-800 bg-slate-900/40 text-slate-600 cursor-not-allowed opacity-45';
                    } else if (isSelected) {
                      seatClasses =
                        'border-emerald-300 bg-emerald-500 text-slate-950 font-extrabold shadow-[0_0_12px_rgba(16,185,129,0.65)] scale-105';
                    }

                    return (
                      <React.Fragment key={seatId}>
                        <button
                          type="button"
                          disabled={isOccupied}
                          onMouseEnter={() => !isOccupied && onHoverSeat && onHoverSeat(seatId)}
                          onMouseLeave={() => onHoverSeat && onHoverSeat(null)}
                          onClick={() => onToggleSeat(seatId)}
                          title={`${seatId} • ${tier.name} ($${tier.price})`}
                          className={`h-7 w-7 sm:h-8 sm:w-8 rounded-t-lg border text-[11px] font-semibold transition-all duration-150 ${seatClasses}`}
                        >
                          {col}
                        </button>
                        {/* Center Aisle Gap after Column 6 */}
                        {col === 6 && <div className="w-4 sm:w-6" />}
                      </React.Fragment>
                    );
                  })}
                </div>

                <span className="w-5 text-center text-xs font-bold text-slate-400">{row}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tier & Status Legend */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t border-slate-800 pt-4 text-xs text-slate-300">
        <div className="flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-t border border-slate-600 bg-slate-800" />
          <span>Standard ($12)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-t border border-indigo-500/50 bg-indigo-950" />
          <span>Executive ($16)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-t border border-amber-500/50 bg-amber-950" />
          <span>VIP Recliner ($22)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-t bg-emerald-500" />
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-t bg-slate-900 opacity-50 border border-slate-800" />
          <span>Booked</span>
        </div>
      </div>
    </div>
  );
}