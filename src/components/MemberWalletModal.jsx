import React from 'react';
import { getMemberTier } from '../utils/memberStore';

export default function MemberWalletModal({ member, onClose, onLogout }) {
  if (!member) return null;

  const tier = getMemberTier(member.lifetimePoints);
  const nextMilestone = member.lifetimePoints < 500 ? 500 : 1500;
  const progressPct = Math.min(100, Math.round((member.lifetimePoints / nextMilestone) * 100));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl">
        {/* Digital Membership Card */}
        <div className="bg-gradient-to-br from-indigo-600 via-purple-700 to-slate-900 p-6 text-white">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-black/35 px-3 py-1 text-[11px] font-extrabold tracking-wider uppercase">
              {tier.name} • {Math.round(tier.earnRate * 100)}% Points Back
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-black/30 px-2.5 py-1 text-xs font-bold hover:bg-black/50 cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-xs text-indigo-200 font-mono">{member.memberId}</p>
              <h3 className="text-xl font-extrabold">{member.fullName}</h3>
              <p className="text-xs text-indigo-100">📱 {member.phone}</p>
            </div>
            <div className="text-right">
              <span className="block text-[11px] uppercase text-indigo-200">Available Balance</span>
              <span className="text-3xl font-black text-amber-300">
                {member.points.toLocaleString()} <span className="text-sm">Pts</span>
              </span>
              <span className="block text-[11px] text-emerald-300">
                = Rs. {member.points.toLocaleString()} Ticket Value
              </span>
            </div>
          </div>

          {/* Tier Progress */}
          <div className="mt-4">
            <div className="flex justify-between text-[11px] text-indigo-200 mb-1">
              <span>Lifetime Earned: {member.lifetimePoints} pts</span>
              <span>Next Tier: {nextMilestone} pts</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-black/40">
              <div
                className="h-full rounded-full bg-amber-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Points Transaction History */}
        <div className="p-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Points Activity Ledger
          </h4>

          <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
            {(member.history || []).map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-xs"
              >
                <div>
                  <p className="font-bold text-white">{tx.reason}</p>
                  <p className="text-[11px] text-slate-400">{tx.date}</p>
                </div>
                <span
                  className={`font-mono font-extrabold ${
                    tx.points >= 0 ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  {tx.points >= 0 ? `+${tx.points}` : tx.points} pts
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="rounded-xl border border-rose-500/40 px-4 py-2 text-xs font-bold text-rose-300 hover:bg-rose-950/40 transition cursor-pointer"
            >
              Sign Out
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white hover:bg-indigo-500 transition cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}