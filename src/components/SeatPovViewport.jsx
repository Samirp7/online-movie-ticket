import React, { useEffect, useRef, useState } from 'react';
import {
  Eye,
  Maximize2,
  Minimize2,
  Sun,
  Moon,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  MoveHorizontal,
  MoveVertical,
  Sparkles,
} from 'lucide-react';
import { calculateSeatPerspective, stepSeatId } from '../utils/seatPerspective';
import { COLS } from '../data/mockCinemaData';

export default function SeatPovViewport({
  movie,
  activeSeatId,
  selectedSeats,
  occupiedSeats,
  onStepSeat,
  onSelectPovSeat,
}) {
  const [houseLightsOn, setHouseLightsOn] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const canvasRef = useRef(null);

  const pov = calculateSeatPerspective(activeSeatId);

  // Keyboard arrow navigation when POV viewer is active
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        onStepSeat(stepSeatId(activeSeatId, -1, 0));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        onStepSeat(stepSeatId(activeSeatId, 1, 0));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onStepSeat(stepSeatId(activeSeatId, 0, -1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onStepSeat(stepSeatId(activeSeatId, 0, 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSeatId, onStepSeat]);

  // Live animated movie screen preview on HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let frame = 0;

    const stars = Array.from({ length: 55 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      z: 0.4 + (i % 5) * 0.35,
    }));

    const render = () => {
      frame += 1;
      const w = canvas.width;
      const h = canvas.height;

      // Background gradient per movie theme
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#040814');
      bg.addColorStop(0.5, movie?.secondary ? `${movie.secondary}44` : '#1e1b4b');
      bg.addColorStop(1, '#020617');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const accent = movie?.accent || '#38bdf8';
      const pulse = 0.7 + 0.3 * Math.sin(frame * 0.04);

      if (movie?.theme === 'scifi' || movie?.theme === 'animation') {
        // Animated starfield + central luminous planet/portal
        stars.forEach((s) => {
          const sx = ((s.x + frame * 0.0008 * s.z) % 1) * w;
          const sy = s.y * h;
          ctx.fillStyle = `rgba(255,255,255,${0.35 + 0.4 * s.z})`;
          ctx.fillRect(sx, sy, 1.8 * s.z, 1.8 * s.z);
        });

        const grad = ctx.createRadialGradient(w * 0.5, h * 0.48, 6, w * 0.5, h * 0.48, h * 0.45);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.25, accent);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.globalAlpha = 0.65 * pulse;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, h * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else if (movie?.theme === 'cyberpunk') {
        // Neon horizon grid & rain streaks
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.35;
        for (let i = 0; i < 8; i++) {
          const y = h * 0.55 + i * (h * 0.06);
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = accent;
        ctx.fillRect(w * 0.22, h * 0.24, 24, h * 0.45);
        ctx.fillStyle = movie.secondary || '#c084fc';
        ctx.fillRect(w * 0.68, h * 0.18, 30, h * 0.51);
        ctx.globalAlpha = 1;
      } else {
        // Cinematic spotlight & sweeping waves
        const sweepX = w * (0.5 + 0.22 * Math.sin(frame * 0.025));
        const spot = ctx.createRadialGradient(sweepX, h * 0.45, 10, sweepX, h * 0.45, h * 0.52);
        spot.addColorStop(0, accent);
        spot.addColorStop(1, 'transparent');
        ctx.fillStyle = spot;
        ctx.globalAlpha = 0.55;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;
      }

      // Widescreen cinema letterbox bars & movie title watermark
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillRect(0, 0, w, h * 0.11);
      ctx.fillRect(0, h * 0.89, w, h * 0.11);

      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.font = 'bold 13px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText((movie?.title || 'NOW PLAYING').toUpperCase(), w * 0.5, h * 0.52);

      ctx.fillStyle = 'rgba(226,232,240,0.7)';
      ctx.font = '10px Inter, system-ui, sans-serif';
      ctx.fillText('IMAX LASER • 2.39:1 ANAMORPHIC PREVIEW', w * 0.5, h * 0.64);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [movie]);

  const badgeColors = {
    emerald: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
    sky: 'border-sky-400/40 bg-sky-500/15 text-sky-300',
    amber: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
  };

  const renderViewportStage = (expanded = false) => (
    <div
      className={`relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950 select-none ${
        expanded ? 'h-[68vh] w-full' : 'h-72 sm:h-80 w-full'
      }`}
    >
      {/* Ambient Auditorium Ceiling & Wall Lighting */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: houseLightsOn
            ? 'radial-gradient(circle at 50% 10%, rgba(251,191,36,0.28), rgba(15,23,42,0.94) 75%)'
            : `radial-gradient(circle at ${50 + pov.panXPercent * 0.5}% 34%, ${
                movie?.accent || '#38bdf8'
              }26, rgba(2,6,23,0.98) 72%)`,
        }}
      />

      {/* Acoustic Side Walls Parallax */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-16 border-r border-slate-800/70 bg-gradient-to-r from-slate-900/95 to-transparent transition-transform duration-300"
        style={{
          transform: `translateX(${Math.max(-36, pov.panXPercent * 1.4)}px)`,
          opacity: pov.colNorm < 0.35 ? 0.9 : 0.25,
        }}
      >
        <div className="mt-12 ml-2 h-16 w-1 rounded-full bg-amber-400/40 shadow-[0_0_12px_rgba(251,191,36,0.5)]" />
        <div className="mt-20 ml-2 h-16 w-1 rounded-full bg-amber-400/40 shadow-[0_0_12px_rgba(251,191,36,0.5)]" />
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-16 border-l border-slate-800/70 bg-gradient-to-l from-slate-900/95 to-transparent transition-transform duration-300"
        style={{
          transform: `translateX(${Math.min(36, pov.panXPercent * 1.4)}px)`,
          opacity: pov.colNorm > -0.35 ? 0.9 : 0.25,
        }}
      >
        <div className="mt-12 mr-2 ml-auto h-16 w-1 rounded-full bg-amber-400/40 shadow-[0_0_12px_rgba(251,191,36,0.5)]" />
        <div className="mt-20 mr-2 ml-auto h-16 w-1 rounded-full bg-amber-400/40 shadow-[0_0_12px_rgba(251,191,36,0.5)]" />
      </div>

      {/* 3D Perspective Auditorium Stage */}
      <div className="perspective-auditorium absolute inset-0 flex items-center justify-center">
        <div
          className="relative flex flex-col items-center transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${pov.panXPercent}%, ${pov.panYPercent}%, 0px) rotateY(${pov.rotateYDeg}deg) rotateX(${pov.rotateXDeg}deg) scale(${pov.screenScale})`,
          }}
        >
          {/* Red Velvet Curtains + Curved Cinema Screen Frame */}
          <div className="relative flex items-center">
            <div className="h-36 w-4 rounded-l-lg bg-gradient-to-r from-rose-950 via-rose-800 to-rose-950 shadow-lg sm:h-44 sm:w-5" />
            <div
              className="relative overflow-hidden rounded-md border-[3px] border-slate-800 bg-black shadow-2xl"
              style={{
                boxShadow: `0 0 45px ${movie?.accent || '#38bdf8'}45`,
              }}
            >
              <canvas
                ref={canvasRef}
                width={360}
                height={185}
                className="block h-36 w-64 sm:h-44 sm:w-80"
              />
              {/* Subtle curved screen gloss */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/25" />
            </div>
            <div className="h-36 w-4 rounded-r-lg bg-gradient-to-l from-rose-950 via-rose-800 to-rose-950 shadow-lg sm:h-44 sm:w-5" />
          </div>

          {/* Stage Apron & Floor Reflection */}
          <div
            className="mt-1.5 h-3 w-64 rounded-full opacity-50 blur-md sm:w-80"
            style={{ backgroundColor: movie?.accent || '#38bdf8' }}
          />
        </div>
      </div>

      {/* Dynamic Foreground Tiered Stadium Seat Rows Ahead */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center justify-end">
        {Array.from({ length: Math.min(4, pov.rowsAhead) }).map((_, idx) => {
          const depth = idx + 1; // 1 = closest foreground row, 4 = furthest visible row ahead
          const scale = 1.08 - depth * 0.13;
          const translateY = (4 - depth) * 7;
          const rowAheadIdx = pov.rowIndex - depth;
          const rowAheadLetter = rowAheadIdx >= 0 ? String.fromCharCode(65 + rowAheadIdx) : 'A';

          return (
            <div
              key={depth}
              className="flex items-end justify-center gap-1.5 transition-all duration-300"
              style={{
                transform: `translateY(${translateY}px) scale(${scale})`,
                opacity: 1 - depth * 0.14,
                zIndex: 20 - depth,
              }}
            >
              {COLS.slice(1, 11).map((col) => {
                const seatCode = `${rowAheadLetter}${col}`;
                const hasViewer = occupiedSeats.includes(seatCode);
                return (
                  <div key={col} className="relative flex flex-col items-center">
                    {/* Silhouette head if seat ahead is occupied */}
                    {hasViewer && (
                      <div className="mb-0.5 h-3.5 w-3.5 rounded-full bg-slate-900 border border-slate-700/70 shadow" />
                    )}
                    {/* Plush Theater Headrest */}
                    <div
                      className={`h-6 w-7 rounded-t-lg border-t border-slate-600/50 shadow-md ${
                        houseLightsOn
                          ? 'bg-gradient-to-b from-rose-900 to-slate-900'
                          : 'bg-gradient-to-b from-slate-800 to-slate-950'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          );
        })}

        {/* Aisle Step LED Accent Strip */}
        <div className="flex w-full items-center justify-between px-6 pb-1.5 pt-1">
          <span className="h-1 w-10 rounded-full bg-sky-400/70 shadow-[0_0_8px_#38bdf8]" />
          <span className="text-[10px] font-medium tracking-wider text-slate-500">
            {pov.rowsAhead === 0
              ? 'FRONT ROW — ZERO HEADS AHEAD'
              : `${pov.rowsAhead} TIERED ROW${pov.rowsAhead > 1 ? 'S' : ''} AHEAD`}
          </span>
          <span className="h-1 w-10 rounded-full bg-sky-400/70 shadow-[0_0_8px_#38bdf8]" />
        </div>
      </div>

      {/* Top HUD Overlay: Active Seat Badge & Controls */}
      <div className="absolute left-3 right-3 top-3 z-30 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-950/85 px-2.5 py-1.5 backdrop-blur-md">
          <Eye className="h-3.5 w-3.5 text-cyan-400" />
          <span className="text-xs font-extrabold text-white">Seat {pov.seatId}</span>
          <span
            className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${
              badgeColors[pov.badgeTone]
            }`}
          >
            {pov.sightlineBadge}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setHouseLightsOn((v) => !v)}
            title="Toggle Auditorium House Lights"
            className="flex items-center gap-1 rounded-xl border border-slate-700/80 bg-slate-950/85 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 backdrop-blur-md transition hover:border-amber-400/50"
          >
            {houseLightsOn ? (
              <>
                <Moon className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden sm:inline">Movie Mode</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden sm:inline">House Lights</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            title={isFullscreen ? 'Exit Fullscreen POV' : 'Expand Fullscreen POV'}
            className="rounded-xl border border-slate-700/80 bg-slate-950/85 p-1.5 text-slate-200 backdrop-blur-md transition hover:border-cyan-400/50 hover:text-cyan-300"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/90 p-4 shadow-xl shadow-cyan-950/20">
        {/* Section Title */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-white">Live View From Seat {pov.seatId}</h3>
              <p className="text-[11px] text-slate-400">
                Real-time 3D sightline & screen perspective
              </p>
            </div>
          </div>
          <span className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2 py-1 text-xs font-extrabold text-cyan-300">
            {pov.sightlineScore}% Match
          </span>
        </div>

        {/* 3D Seat-to-Screen Viewport */}
        {renderViewportStage(false)}

        {/* Selected Seats Quick Switcher */}
        {selectedSeats.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-slate-400">Your Selected Seats:</span>
            {selectedSeats.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => onSelectPovSeat(s)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  s === activeSeatId
                    ? 'bg-cyan-400 text-slate-950 shadow-sm shadow-cyan-400/40'
                    : 'border border-slate-700 bg-slate-800 text-slate-200 hover:border-cyan-400/50'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Sightline Telemetry Metrics */}
        <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl border border-slate-800 bg-slate-950/75 p-2.5 text-center">
          <div>
            <div className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-slate-500">
              <Compass className="h-3 w-3 text-cyan-400" /> Distance
            </div>
            <div className="mt-0.5 text-xs font-bold text-slate-100">{pov.distanceMeters}m</div>
          </div>
          <div className="border-x border-slate-800">
            <div className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-slate-500">
              <MoveHorizontal className="h-3 w-3 text-amber-400" /> Angle
            </div>
            <div className="mt-0.5 text-xs font-bold text-slate-100">
              {pov.horizontalAngleDeg === 0
                ? '0° Center'
                : `${Math.abs(pov.horizontalAngleDeg)}° ${
                    pov.horizontalAngleDeg < 0 ? 'Left' : 'Right'
                  }`}
            </div>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-slate-500">
              <MoveVertical className="h-3 w-3 text-emerald-400" /> Neck Tilt
            </div>
            <div className="mt-0.5 text-xs font-bold text-slate-100">
              {pov.verticalTiltDeg > 0
                ? `+${pov.verticalTiltDeg}° Up`
                : pov.verticalTiltDeg < 0
                ? `${pov.verticalTiltDeg}° Down`
                : '0° Eye-Level'}
            </div>
          </div>
        </div>

        {/* Directional Seat Stepper */}
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-slate-800/90 bg-slate-950/50 px-3 py-2">
          <span className="text-[11px] text-slate-400">Step camera seat (or use arrow keys):</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onStepSeat(stepSeatId(activeSeatId, 0, -1))}
              title="Move Left"
              className="rounded-lg border border-slate-700 bg-slate-800 p-1 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onStepSeat(stepSeatId(activeSeatId, -1, 0))}
              title="Move Forward (Closer to Screen)"
              className="rounded-lg border border-slate-700 bg-slate-800 p-1 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onStepSeat(stepSeatId(activeSeatId, 1, 0))}
              title="Move Back (Higher Tier)"
              className="rounded-lg border border-slate-700 bg-slate-800 p-1 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onStepSeat(stepSeatId(activeSeatId, 0, 1))}
              title="Move Right"
              className="rounded-lg border border-slate-700 bg-slate-800 p-1 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Modal Overlay */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-center bg-slate-950/95 p-4 backdrop-blur-xl sm:p-8">
          <div className="mx-auto w-full max-w-5xl">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">
                  First-Person Auditorium View — Seat {pov.seatId} ({pov.tier.label})
                </h2>
                <p className="text-xs text-slate-400">
                  Use arrow keys (← ↑ ↓ →) to walk between rows and compare screen perspective
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:border-amber-400"
              >
                Close Fullscreen
              </button>
            </div>
            {renderViewportStage(true)}
          </div>
        </div>
      )}
    </>
  );
}
