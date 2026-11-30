import React from 'react';
import { ROWS, COLS, SEAT_TIERS, getTierForRow } from '../data/mockCinemaData';
import { Eye } from 'lucide-react';

export default function SeatMap({
  occupiedSeats,
  selectedSeats,
  activePovSeat,
  onToggleSeat,
  onHoverSeat,
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-6">
      {/* Header & Legend */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-white sm:text-lg">
            Select Your Auditorium Seats
          </h3>
          <p className="text-xs text-slate-400">
            Click any seat to select it and immediately preview the screen view from that seat.
          </p>
        </div>

        {/* Pricing Tier Legend */}
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          {Object.values(SEAT_TIERS).map((tier) => (
            <span
              key={tier.id}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-medium ${tier.badgeClass}`}
            >
              <span>{tier.label}</span>
              <span className="font-bold">${tier.price}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Curved Screen Graphic */}
      <div className="mx-auto mb-7 max-w-xl text-center">
        <div className="relative mx-auto h-7 w-full overflow-hidden">
          <div className="mx-auto h-14 w-[92%] rounded-t-[100%] border-t-4 border-amber-400 bg-gradient-to-b from-amber-400/25 to-transparent shadow-[0_-8px_28px_rgba(251,191,36,0.35)]" />
        </div>
        <p className="-mt-1 text-[10px] font-bold uppercase tracking-[0.3em] text-amber-300/90">
          Curved IMAX Laser Screen — All Eyes This Way
        </p>
      </div>

      {/* Interactive Seat Grid */}
      <div className="overflow-x-auto pb-2">
        <div className="mx-auto min-w-[540px] max-w-2xl space-y-2">
          {ROWS.map((row) => {
            const tier = getTierForRow(row);
            return (
              <div key={row} className="flex items-center justify-center gap-1.5 sm:gap-2">
                {/* Left Row Label */}
                <span className="w-5 text-center text-xs font-bold text-slate-500">{row}</span>

                {/* Left Block (Cols 1-6) */}
                <div className="flex items-center gap-1 sm:gap-1.5">
                  {COLS.slice(0, 6).map((col) => {
                    const seatId = `${row}${col}`;
                    const isOccupied = occupiedSeats.includes(seatId);
                    const isSelected = selectedSeats.includes(seatId);
                    const isActivePov = activePovSeat === seatId;

                    return (
                      <SeatButton
                        key={seatId}
                        seatId={seatId}
                        col={col}
                        tier={tier}
                        isOccupied={isOccupied}
                        isSelected={isSelected}
                        isActivePov={isActivePov}
                        onToggle={() => onToggleSeat(seatId)}
                        onHover={() => onHoverSeat(seatId)}
                      />
                    );
                  })}
                </div>

                {/* Center Aisle */}
                <div className="w-5 text-center text-[9px] font-semibold text-slate-700">|</div>

                {/* Right Block (Cols 7-12) */}
                <div className="flex items-center gap-1 sm:gap-1.5">
                  {COLS.slice(6, 12).map((col) => {
                    const seatId = `${row}${col}`;
                    const isOccupied = occupiedSeats.includes(seatId);
                    const isSelected = selectedSeats.includes(seatId);
                    const isActivePov = activePovSeat === seatId;

                    return (
                      <SeatButton
                        key={seatId}
                        seatId={seatId}
                        col={col}
                        tier={tier}
                        isOccupied={isOccupied}
                        isSelected={isSelected}
                        isActivePov={isActivePov}
                        onToggle={() => onToggleSeat(seatId)}
                        onHover={() => onHoverSeat(seatId)}
                      />
                    );
                  })}
                </div>

                {/* Right Row Label */}
                <span className="w-5 text-center text-xs font-bold text-slate-500">{row}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Status Footer Legend */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-5 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
        <span className="inline-flex items-center gap-2">
          <span className="h-4 w-4 rounded border border-emerald-400/50 bg-emerald-500/20" />
          Available
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-4 w-4 rounded bg-amber-400 shadow-sm shadow-amber-400/50" />
          Selected Seat
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded border-2 border-cyan-300 bg-cyan-500/20">
            <Eye className="h-2.5 w-2.5 text-cyan-300" />
          </span>
          Active 3D POV Camera
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-4 w-4 rounded border border-slate-800 bg-slate-800/80 opacity-50" />
          Occupied
        </span>
      </div>
    </div>
  );
}

function SeatButton({
  seatId,
  col,
  tier,
  isOccupied,
  isSelected,
  isActivePov,
  onToggle,
  onHover,
}) {
  let stateClass = tier.colorClass;
  if (isOccupied) {
    stateClass =
      'cursor-not-allowed border-slate-800 bg-slate-800/60 text-slate-600 opacity-45';
  } else if (isSelected) {
    stateClass =
      'border-amber-300 bg-amber-400 text-slate-950 font-extrabold shadow-md shadow-amber-500/30 scale-105';
  }

  return (
    <button
      type="button"
      disabled={isOccupied}
      onClick={onToggle}
      onMouseEnter={() => {
        if (!isOccupied) onHover();
      }}
      title={
        isOccupied
          ? `${seatId} — Occupied`
          : `${seatId} • ${tier.label} ($${tier.price}) — Click to select & preview POV`
      }
      className={`relative flex h-7 w-7 items-center justify-center rounded-t-lg border text-[11px] font-semibold transition-all duration-150 sm:h-8 sm:w-8 ${stateClass} ${
        isActivePov && !isOccupied
          ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-950'
          : ''
      }`}
    >
      {col}
    </button>
  );
}
