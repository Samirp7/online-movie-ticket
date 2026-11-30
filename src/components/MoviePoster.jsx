import React, { useState, useEffect } from 'react';

export default function MoviePoster({ movie, variant = 'poster', className = '' }) {
  const src = variant === 'backdrop' ? movie?.backdrop || movie?.poster : movie?.poster;
  const [imgFailed, setImgFailed] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setIsLoaded(false);
  }, [src]);

  const accent = movie?.accent || '#6366f1';

  if (src && !imgFailed) {
    return (
      <div className="relative h-full w-full bg-slate-950 overflow-hidden">
        {!isLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950" />
        )}
        <img
          src={src}
          alt={movie?.title || 'Official Movie Poster'}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setImgFailed(true)}
          className={`block h-full w-full object-cover object-top transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-5 select-none ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 22%, ${accent}77 0%, #0f172a 58%, #020617 100%)`,
      }}
    >
      {/* Subtle Cinema Light Beams */}
      <div
        className="pointer-events-none absolute -top-12 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full blur-3xl opacity-40"
        style={{ backgroundColor: accent }}
      />

      {/* Top Film Studio & Rating Strip */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-bold tracking-[0.2em] text-white/80 uppercase">
        <span>NEPAL MULTIPLEX</span>
        <span className="rounded border border-white/30 bg-black/30 px-1.5 py-0.5 text-[9px]">
          {movie?.rating || 'PG'}
        </span>
      </div>

      {/* Center Typographic Poster Title */}
      <div className="relative z-10 my-auto text-center px-2">
        <p className="text-[10px] font-bold tracking-[0.26em] text-indigo-200 uppercase">
          {movie?.language || 'NEPALI'} • {movie?.genre?.split('/')[0]?.trim() || 'THEATRICAL'}
        </p>
        <h4 className="mt-2.5 text-2xl sm:text-3xl font-black tracking-tight text-white uppercase leading-tight drop-shadow-[0_6px_20px_rgba(0,0,0,0.9)]">
          {movie?.title}
        </h4>
        <div
          className="mx-auto mt-3.5 h-1 w-16 rounded-full shadow-lg"
          style={{ backgroundColor: accent }}
        />
      </div>

      {/* Bottom Theatrical Billing Block */}
      <div className="relative z-10 border-t border-white/15 pt-2.5 text-center">
        <p className="text-[9px] font-mono tracking-[0.2em] text-slate-300/85 uppercase">
          DOLBY ATMOS • 4K LASER • {movie?.duration || '2H 25M'}
        </p>
      </div>
    </div>
  );
}