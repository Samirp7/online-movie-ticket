import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { getMemberTier } from '../utils/memberStore';

const PAYMENT_METHODS = [
  { id: 'esewa', name: 'eSewa Wallet', tag: 'Instant', accent: 'emerald' },
  { id: 'khalti', name: 'Khalti Wallet', tag: 'Popular', accent: 'purple' },
  { id: 'fonepay', name: 'Fonepay QR', tag: 'Scan & Pay', accent: 'rose' },
];

export default function PaymentModal({
  isOpen,
  onClose,
  bookingDraft,
  member,
  onOpenAuth,
  onPaymentSuccess,
}) {
  const [method, setMethod] = useState('esewa');
  const [walletId, setWalletId] = useState(member?.phone || '');
  const [customerName, setCustomerName] = useState(member?.fullName || '');
  const [customerPhone, setCustomerPhone] = useState(member?.phone || '');
  const [usePoints, setUsePoints] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (member) {
      setWalletId(member.phone || '');
      setCustomerName(member.fullName || '');
      setCustomerPhone(member.phone || '');
    }
  }, [member]);

  if (!isOpen || !bookingDraft) return null;

  const subtotal = bookingDraft.subtotal || 0;
  const maxRedeemable = member ? Math.min(member.points, Math.max(0, subtotal - 50)) : 0;
  const pointsRedeemed = usePoints && member ? maxRedeemable : 0;
  const finalPayable = Math.max(0, subtotal - pointsRedeemed);

  const tier = member ? getMemberTier(member.lifetimePoints) : { earnRate: 0.1 };
  const projectedEarnedPoints = member
    ? Math.max(10, Math.round(finalPayable * tier.earnRate))
    : Math.max(10, Math.round(finalPayable * 0.1));

  const handlePayNow = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentSuccess({
        paymentMethod: method.toUpperCase(),
        customerName: customerName || 'Guest Moviegoer',
        customerPhone: customerPhone || '9800000000',
        pointsRedeemed,
        finalPayable,
      });
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl my-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-6 py-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
              Secure Nepal Checkout
            </span>
            <h3 className="text-lg font-extrabold text-white">{bookingDraft.movieTitle}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-800 px-2.5 py-1 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handlePayNow} className="p-6 space-y-5">
          {/* Member Loyalty Banner */}
          {member ? (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-950/25 p-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-extrabold text-amber-300">
                    ★ {member.fullName} ({member.points} Pts Available)
                  </span>
                  <p className="text-[11px] text-slate-300">
                    You will earn <strong className="text-emerald-300">+{projectedEarnedPoints} points</strong> from this order!
                  </p>
                </div>

                {maxRedeemable > 0 && (
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-white">
                    <input
                      type="checkbox"
                      checked={usePoints}
                      onChange={(e) => setUsePoints(e.target.checked)}
                      className="h-4 w-4 rounded accent-emerald-500"
                    />
                    <span>Redeem {maxRedeemable} Pts (-Rs. {maxRedeemable})</span>
                  </label>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-indigo-500/35 bg-indigo-950/35 p-3.5">
              <div>
                <p className="text-xs font-extrabold text-indigo-200">
                  Don’t miss +{projectedEarnedPoints} Loyalty Points!
                </p>
                <p className="text-[11px] text-slate-300">
                  Register free to get +100 bonus points + points on every ticket.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenAuth}
                className="shrink-0 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-extrabold text-white hover:bg-indigo-500 cursor-pointer"
              >
                Join / Sign In
              </button>
            </div>
          )}

          {/* Customer Contact Details for Ticket */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">
                Ticket Holder Name *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="98XXXXXXXX"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Payment Gateway Selector */}
          <div>
            <span className="block text-[11px] font-bold text-slate-400 uppercase mb-2">
              Select Payment Method
            </span>
            <div className="grid grid-cols-3 gap-2.5">
              {PAYMENT_METHODS.map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setMethod(pm.id)}
                  className={`rounded-xl border p-3 text-left transition cursor-pointer ${
                    method === pm.id
                      ? 'border-emerald-400 bg-emerald-950/35 shadow-lg'
                      : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                  }`}
                >
                  <span className="block text-xs font-extrabold text-white">{pm.name}</span>
                  <span className="text-[10px] text-emerald-300">{pm.tag}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Gateway Input or Fonepay QR */}
          {method === 'fonepay' ? (
            <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <div className="rounded-xl bg-white p-2 shrink-0">
                <QRCodeSVG
                  value={`fonepay://pay?pa=emovieticket@fonepay&am=${finalPayable}&tn=${bookingDraft.movieTitle}`}
                  size={84}
                />
              </div>
              <div className="text-xs">
                <p className="font-extrabold text-white">Scan via any Nepal Mobile Banking App</p>
                <p className="mt-1 text-slate-400">
                  Supports eSewa, Khalti, NIC Asia, Global IME, Nabil & Prabhu Pay. Click confirm once scanned.
                </p>
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">
                {method === 'esewa' ? 'eSewa ID (Mobile / Email)' : 'Khalti Mobile Number'} *
              </label>
              <input
                type="text"
                required
                value={walletId}
                onChange={(e) => setWalletId(e.target.value)}
                placeholder="98XXXXXXXX"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          )}

          {/* Price Breakdown */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-4 space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Seats ({bookingDraft.seats.join(', ')})</span>
              <span>Rs. {subtotal.toLocaleString()}</span>
            </div>
            {pointsRedeemed > 0 && (
              <div className="flex justify-between text-amber-300 font-semibold">
                <span>Loyalty Points Discount</span>
                <span>- Rs. {pointsRedeemed.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-slate-800 pt-2 text-base font-extrabold text-white">
              <span>Total Payable</span>
              <span className="text-emerald-400">Rs. {finalPayable.toLocaleString()}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full rounded-2xl bg-emerald-500 py-3.5 text-sm font-extrabold text-slate-950 shadow-xl shadow-emerald-500/25 hover:bg-emerald-400 transition cursor-pointer"
          >
            {isProcessing
              ? 'Verifying Payment...'
              : `Pay Rs. ${finalPayable.toLocaleString()} & Issue QR Ticket →`}
          </button>
        </form>
      </div>
    </div>
  );
}