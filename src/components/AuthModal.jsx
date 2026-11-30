import React, { useState } from 'react';
import { registerMember, loginMember } from '../utils/memberStore';

export default function AuthModal({ isOpen, onClose, onAuthSuccess, initialTab = 'register' }) {
  const [tab, setTab] = useState(initialTab);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    const res = registerMember({ fullName, phone, email, password });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    if (onAuthSuccess) onAuthSuccess(res.member);
    onClose();
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    const res = loginMember({ identifier, password });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    if (onAuthSuccess) onAuthSuccess(res.member);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-sky-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-black/30 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider">
              eMovieTicket Club Rewards
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-black/25 px-2.5 py-1 text-xs font-bold hover:bg-black/40 cursor-pointer"
            >
              ✕
            </button>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold">
            {tab === 'register' ? 'Join & Get +100 Points' : 'Welcome Back, Member'}
          </h2>
          <p className="mt-1 text-xs text-indigo-100">
            Earn 10%–15% loyalty points on every movie ticket across Nepal & redeem for free seats.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 border-b border-slate-800 bg-slate-950/60 p-1.5">
          <button
            type="button"
            onClick={() => {
              setTab('register');
              setError('');
            }}
            className={`rounded-xl py-2 text-xs font-extrabold transition cursor-pointer ${
              tab === 'register' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            New Registration (+100 Pts)
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('login');
              setError('');
            }}
            className={`rounded-xl py-2 text-xs font-extrabold transition cursor-pointer ${
              tab === 'login' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Member Sign In
          </button>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 rounded-xl border border-rose-500/40 bg-rose-950/40 px-3.5 py-2.5 text-xs font-semibold text-rose-200">
              {error}
            </div>
          )}

          {tab === 'register' ? (
            <form onSubmit={handleRegister} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Samir Parajuli"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Mobile Number (Nepal) *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98XXXXXXXX"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Email Address (for QR Ticket)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Password *</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-emerald-500 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition cursor-pointer"
              >
                Create Account & Claim 100 Points →
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Mobile Number or Email
                </label>
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="98XXXXXXXX or email"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-extrabold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition cursor-pointer"
              >
                Sign In to Member Wallet →
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}