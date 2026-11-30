import React, { useState } from 'react';
import { calculateSeatPerspective } from '../utils/seatPerspective';
import { buildPosterDataUri } from '../data/mockCinemaData';

export default function SeatPovViewport({
  activeSeat = 'E6',
  movieTitle = 'FEATURE PRESENTATION',
  moviePoster = '',
  cinemaName = 'QFX Cinemas — Labim Mall',
  hallName = 'Audi 1 (Dolby Atmos)',
  isHoveredPreview = false,
}) {
  const [lookOffset, setLookOffset] = useState({ x: 0, y: 0 });
  const [curvedScreen, setCurvedScreen] = useState(true);

  const pov = calculateSeatPerspective(activeSeat);
  const screenArt = moviePoster || buildPosterDataUri(movieTitle, cinemaName);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setLookOffset({
      x: +(normX * 7).toFixed(2),
      y: +(-normY * 5).toFixed(2),
    });
  };

  const resetLook = () => setLookOffset({ x: 0, y: 0 });
  const frontRowCount = Math.min(7, pov.rowIndex);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-4 shadow-2xl">
      {/* Top HUD Bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
          <h3 className="text-sm font-bold tracking-wide text-white uppercase">
            3D Seat POV — <span className="text-indigo-400">{pov.seatId}</span>
          </h3>
          {isHoveredPreview && (
            <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-medium text-amber-300 border border-amber-500/30">
              Hover Preview
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurvedScreen((prev) => !prev)}
            className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-300 hover:border-indigo-500 hover:text-white transition"
          >
            {curvedScreen ? 'Curved Laser' : 'Flat Scope'}
          </button>
          <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30">
            {pov.immersionScore}% Score
          </span>
        </div>
      </div>

      {/* 3D Perspective Auditorium Stage */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={resetLook}
        className="relative h-64 sm:h-72 w-full overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-black select-none cursor-crosshair"
        style={{ perspective: '920px' }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-45 blur-2xl transition-all duration-500"
          style={{
            background:
              'radial-gradient(circle at 50% 38%, rgba(99, 102, 241, 0.55), rgba(14, 165, 233, 0.2) 45%, transparent 75%)',
            transform: `translateX(${pov.translateX * 0.6}px)`,
          }}
        />

        {/* 3D Camera Rig */}
        <div
          className="relative flex h-full w-full items-center justify-center transition-transform duration-300 ease-out"
          style={{
            transformStyle: 'preserve-3d',
            transform: `
              translate3d(${pov.translateX}px, ${pov.translateY}px, 0px)
              scale(${pov.scale})
              rotateX(${pov.rotateX + lookOffset.y}deg)
              rotateY(${pov.rotateY + lookOffset.x}deg)
            `,
          }}
        >
          {/* Left 3D Acoustic Wall */}
          <div
            className="pointer-events-none absolute -left-16 h-64 w-36 border-r border-indigo-500/30 bg-gradient-to-r from-slate-950 via-slate-900/90 to-indigo-950/30"
            style={{ transform: 'rotateY(68deg) translateZ(-30px)' }}
          >
            <div className="mt-10 flex flex-col gap-8 px-4">
              <div className="h-1.5 w-full rounded-full bg-indigo-500/40 shadow-[0_0_12px_#6366f1]" />
              <div className="h-1.5 w-full rounded-full bg-sky-500/30 shadow-[0_0_10px_#0ea5e9]" />
              <div className="h-1.5 w-full rounded-full bg-indigo-500/40 shadow-[0_0_12px_#6366f1]" />
            </div>
          </div>

          {/* Right 3D Acoustic Wall */}
          <div
            className="pointer-events-none absolute -right-16 h-64 w-36 border-l border-indigo-500/30 bg-gradient-to-l from-slate-950 via-slate-900/90 to-indigo-950/30"
            style={{ transform: 'rotateY(-68deg) translateZ(-30px)' }}
          >
            <div className="mt-10 flex flex-col gap-8 px-4">
              <div className="h-1.5 w-full rounded-full bg-indigo-500/40 shadow-[0_0_12px_#6366f1]" />
              <div className="h-1.5 w-full rounded-full bg-sky-500/30 shadow-[0_0_10px_#0ea5e9]" />
              <div className="h-1.5 w-full rounded-full bg-indigo-500/40 shadow-[0_0_12px_#6366f1]" />
            </div>
          </div>

          {/* Ceiling */}
          <div
            className="pointer-events-none absolute -top-6 h-24 w-72 border-b border-slate-800/80 bg-gradient-to-b from-black to-slate-900/40"
            style={{ transform: 'rotateX(-65deg)' }}
          />

          {/* Main Cinema Screen with Live Movie Artwork */}
          <div
            className={`relative z-10 flex h-36 w-64 sm:h-40 sm:w-76 flex-col items-center justify-between overflow-hidden border-2 border-indigo-300/60 bg-slate-950 p-3 shadow-[0_0_45px_rgba(99,102,241,0.5)] transition-all duration-300 ${
              curvedScreen ? 'rounded-[22px]' : 'rounded-md'
            }`}
          >
            <img
              src={screenArt}
              alt={movieTitle}
              onError={(e) => {
                e.currentTarget.src = buildPosterDataUri(movieTitle, cinemaName);
              }}
              className="absolute inset-0 h-full w-full object-cover opacity-55 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/80" />

            <div className="relative z-10 flex w-full items-center justify-between gap-2 text-[9px] font-mono tracking-wider text-indigo-200 uppercase">
              <span className="truncate">{cinemaName}</span>
              <span className="shrink-0">{hallName}</span>
            </div>

            <div className="relative z-10 text-center px-2">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-sky-300 uppercase">
                Live Screen Angle
              </p>
              <h4 className="mt-1 line-clamp-1 text-sm sm:text-base font-extrabold tracking-wide text-white drop-shadow">
                {movieTitle}
              </h4>
            </div>

            <div className="relative z-10 flex w-full items-center justify-between text-[9px] text-slate-200">
              <span>{pov.audioBalance}</span>
              <span>{pov.distanceMeters}m from screen</span>
            </div>
          </div>

          {/* Auditorium Floor Grid */}
          <div
            className="pointer-events-none absolute -bottom-12 h-28 w-96 border-t border-indigo-500/20 bg-[linear-gradient(to_right,rgba(99,102,241,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.12)_1px,transparent_1px)] bg-[size:22px_14px]"
            style={{ transform: 'rotateX(68deg)' }}
          />
        </div>

        {/* Foreground Seat Silhouettes */}
        {frontRowCount > 0 && (
          <div className="pointer-events-none absolute bottom-0 inset-x-0 z-20 flex items-end justify-center gap-3 px-6 opacity-85">
            {Array.from({ length: 9 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-t-xl bg-slate-950 border-t border-slate-800 transition-all duration-300"
                style={{
                  width: `${Math.max(24, 42 - frontRowCount * 2)}px`,
                  height: `${Math.max(12, 26 - frontRowCount * 1.6)}px`,
                }}
              />
            ))}
          </div>
        )}

        <div className="pointer-events-none absolute top-2.5 right-3 z-20 rounded bg-black/60 px-2 py-0.5 text-[10px] text-slate-300 backdrop-blur-sm">
          Move cursor to look around
        </div>
      </div>

      {/* Telemetry Metrics Footer */}
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div className="rounded-xl border border-slate-800/90 bg-slate-900/70 p-2.5">
          <span className="block text-[10px] text-slate-400 uppercase">View Verdict</span>
          <span className="font-semibold text-white">{pov.verdictLabel}</span>
        </div>
        <div className="rounded-xl border border-slate-800/90 bg-slate-900/70 p-2.5">
          <span className="block text-[10px] text-slate-400 uppercase">Screen Distance</span>
          <span className="font-semibold text-sky-300">{pov.distanceMeters} meters</span>
        </div>
        <div className="rounded-xl border border-slate-800/90 bg-slate-900/70 p-2.5">
          <span className="block text-[10px] text-slate-400 uppercase">Neck Tilt Angle</span>
          <span className="font-semibold text-indigo-300">{pov.neckTiltDeg}° elevation</span>
        </div>
        <div className="rounded-xl border border-slate-800/90 bg-slate-900/70 p-2.5">
          <span className="block text-[10px] text-slate-400 uppercase">Seat Tier</span>
          <span className="font-semibold text-amber-300">
            {pov.tier.name} (Rs. {pov.tier.price})
          </span>
        </div>
      </div>
    </div>
  );
}