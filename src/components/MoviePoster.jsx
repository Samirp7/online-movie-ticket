import React, { useState, useEffect } from 'react';

export default function MoviePoster({ movie, variant = 'poster', className = '' }) {
  const src = variant === 'backdrop' ? movie?.backdrop || movie?.poster : movie?.poster;
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  const accent = movie?.accent || '#4f46e5';

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={movie?.title || 'Movie Poster'}
        onError={() => setImgFailed(true)}
        className={`block h-full w-full object-cover ${className}`}
      />
    );
  }

  // Authentic Theatrical Billing Poster (for local Nepali releases without external poster URLs)
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-5 select-none ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 25%, ${accent}66 0%, #0f172a 60%, #020617 100%)`,
      }}
    >
      {/* Top Film Studio & Rating Strip */}
      <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.2em] text-white/75 uppercase">
        <span>NEPAL THEATRICAL</span>
        <span className="rounded border border-white/30 px-1.5 py-0.5 text-[9px]">
          {movie?.rating || 'PG'}
        </span>
      </div>

      {/* Center Typographic Poster Title */}
      <div className="my-auto text-center px-2">
        <p className="text-[10px] font-bold tracking-[0.28em] text-indigo-300 uppercase">
          {movie?.language || 'NEPALI'} • {movie?.genre?.split('/')[0] || 'FEATURE'}
        </p>
        <h4 className="mt-2 text-2xl sm:text-3xl font-black tracking-tight text-white uppercase leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
          {movie?.title}
        </h4>
        <div
          className="mx-auto mt-3 h-1 w-16 rounded-full"
          style={{ backgroundColor: accent }}
        />
      </div>

      {/* Bottom Theatrical Billing Block */}
      <div className="border-t border-white/15 pt-2.5 text-center">
        <p className="text-[9px] font-mono tracking-[0.2em] text-slate-300/80 uppercase">
          DOLBY ATMOS • 4K LASER • {movie?.duration || '2H 25M'}
        </p>
      </div>
    </div>
  );
}