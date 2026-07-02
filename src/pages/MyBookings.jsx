import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2, Plane, Calendar, MapPin, X, User,
  Download, AlertTriangle, Loader2, XCircle, RefreshCw
} from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

// ─── helpers ────────────────────────────────────────────────────────────────

const formatAmount = (amount) =>
  amount ? `₹${Number(amount).toLocaleString('en-IN')}` : '—';

const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
};

// Status badge colours — real DB values are uppercase strings
const STATUS_STYLES = {
  CONFIRMED: 'bg-green-100 text-green-700',
  PENDING:   'bg-yellow-100 text-yellow-700',
  CANCELLED: 'bg-red-100   text-red-700',
  FAILED:    'bg-gray-100  text-gray-500',
};

// ─── sub-components ─────────────────────────────────────────────────────────

const StatusBadge = ({ status }) => (
  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_STYLES[status] ?? 'bg-gray-100 text-gray-500'}`}>
    {status ?? 'Unknown'}
  </span>
);

// ─── CancelModal ─────────────────────────────────────────────────────────────
// Shown when user clicks "Cancel ticket".
// Step 1: fetches charges from backend, Step 2: user confirms, Step 3: calls cancel.

const CancelModal = ({ booking, onClose, onCancelled }) => {
  const [step, setStep]       = useState('loading'); // loading | charges | confirm | cancelling | error
  const [charges, setCharges] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // The flight_bookings record (nested inside the booking)
  const flightBooking = booking?.flight_bookings?.[0] ?? booking?.flight_bookings ?? null;

  // Pull TraceId from raw_response — it's stored as a JSON blob in the DB
  const traceId = flightBooking?.raw_response?.TraceId
    ?? flightBooking?.raw_response?.Response?.TraceId
    ?? null;

  const providerBookingId = flightBooking?.provider_booking_id ?? null;
  const flightBookingId   = flightBooking?.id ?? null;

  useEffect(() => {
    fetchCharges();
  }, []);

  const fetchCharges = async () => {
    setStep('loading');
    try {
      if (!providerBookingId || !traceId) {
        // TraceId missing from raw_response — show charges unavailable but still allow cancel
        setCharges(null);
        setStep('charges');
        return;
      }
      const res = await api.get(
        `/api/v2/flight-bookings/${flightBookingId}/cancellation-charges`,
        { params: { bookingId: providerBookingId, traceId } }
      );
      if (res.data.success) {
        setCharges(res.data.data);
        setStep('charges');
      } else {
        setCharges(null);
        setStep('charges');
      }
    } catch {
      // Charges fetch failed — don't block cancellation, just show warning
      setCharges(null);
      setStep('charges');
    }
  };

  const handleConfirmCancel = async () => {
    setStep('cancelling');
    try {
      const res = await api.post(
        `/api/v2/flight-bookings/${flightBookingId}/cancel`,
        {
          bookingId: providerBookingId,
          traceId,
          remarks: 'Customer requested cancellation',
        }
      );
      if (res.data.success) {
        onCancelled(booking.booking_id);
      } else {
        setErrorMsg(res.data.message ?? 'Cancellation failed. Please try again.');
        setStep('error');
      }
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message ?? 'Something went wrong. Please try again or contact support.'
      );
      setStep('error');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <XCircle className="text-red-500" size={22} />
            <h2 className="text-base font-semibold text-gray-900">Cancel ticket</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Booking summary */}
        <div className="bg-gray-50 rounded-xl px-4 py-3 mb-5 text-sm">
          <p className="font-medium text-gray-800">
            {flightBooking?.origin ?? '—'} → {flightBooking?.destination ?? '—'}
          </p>
          <p className="text-gray-500 text-xs mt-0.5">
            Booking ID: {booking.booking_id} &nbsp;·&nbsp; PNR: {flightBooking?.pnr ?? '—'}
          </p>
        </div>

        {/* ── STEP: loading ── */}
        {step === 'loading' && (
          <div className="flex flex-col items-center gap-3 py-6 text-gray-500">
            <Loader2 className="animate-spin text-red-400" size={28} />
            <p className="text-sm">Fetching cancellation charges…</p>
          </div>
        )}

        {/* ── STEP: charges ── */}
        {step === 'charges' && (
          <>
            {charges ? (
              <div className="space-y-2 mb-5">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Cancellation fee</span>
                  <span className="font-medium text-red-600">
                    {formatAmount(charges.CancellationCharge ?? charges.cancellationCharge)}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Refund amount</span>
                  <span className="font-medium text-green-600">
                    {formatAmount(charges.RefundAmount ?? charges.refundAmount)}
                  </span>
                </div>
                <div className="border-t pt-2 flex justify-between text-sm font-semibold text-gray-800">
                  <span>You paid</span>
                  <span>{formatAmount(booking.total_amount)}</span>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5">
                <AlertTriangle size={16} className="text-amber-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-amber-700">
                  Cancellation charges could not be fetched. You can still proceed —
                  refund details will be shared by the airline within 5–7 business days.
                </p>
              </div>
            )}

            {/* Non-refundable warning */}
            {charges?.NonRefundable && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-5">
                <AlertTriangle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-red-700">
                  This ticket is <strong>non-refundable</strong>. No amount will be credited back.
                </p>
              </div>
            )}

            <p className="text-xs text-gray-400 mb-5">
              This action cannot be undone. The ticket will be cancelled with the airline immediately.
            </p>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Keep ticket
              </button>
              <button
                onClick={handleConfirmCancel}
                className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors"
              >
                Yes, cancel ticket
              </button>
            </div>
          </>
        )}

        {/* ── STEP: cancelling ── */}
        {step === 'cancelling' && (
          <div className="flex flex-col items-center gap-3 py-6 text-gray-500">
            <Loader2 className="animate-spin text-red-400" size={28} />
            <p className="text-sm">Cancelling your ticket…</p>
            <p className="text-xs text-gray-400">Please don't close this window.</p>
          </div>
        )}

        {/* ── STEP: error ── */}
        {step === 'error' && (
          <>
            <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-5">
              <XCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-red-700">{errorMsg}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={fetchCharges}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors"
              >
                <RefreshCw size={14} /> Try again
              </button>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
};

// ─── BookingCard ─────────────────────────────────────────────────────────────

const BookingCard = ({ booking, onCancelClick }) => {
  const fb = booking.flight_bookings?.[0] ?? booking.flight_bookings ?? {};
  const isCancellable = booking.status === 'CONFIRMED' || booking.status === 'PENDING';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-5"
    >
      {/* Top row — route + status */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2 text-base font-semibold text-gray-900">
            <span>{fb.origin_airport ?? '—'}</span>
            <Plane size={15} className="text-red-400 rotate-90" />
            <span>{fb.destination_airport ?? '—'}</span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            {fb.validating_airline ?? '—'} &nbsp;·&nbsp; PNR: <span className="font-mono">{fb.pnr ?? '—'}</span>
          </p>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      {/* Detail row */}
      <div className="grid grid-cols-3 gap-3 mb-4 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <Calendar size={13} className="text-gray-400" />
          <span>{formatDate(fb.departure_date ?? booking.created_at)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <MapPin size={13} className="text-gray-400" />
          <span>{fb.raw_response?.Segments?.[0]?.[0]?.CabinClass ?? 'Economy'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <User size={13} className="text-gray-400" />
          <span>{booking.flight_booking_passengers?.length ?? 1} pax</span>
        </div>
      </div>

      {/* Amount + actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <div>
          <p className="text-xs text-gray-400">Total paid</p>
          <p className="text-base font-semibold text-gray-900">
            {formatAmount(booking.total_amount)}
          </p>
        </div>
        <div className="flex gap-2">
          <a
            href={`/api/booking/invoice/${booking.booking_id}/download`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-xs text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <Download size={13} /> Invoice
          </a>
          {isCancellable && (
            <button
              onClick={() => onCancelClick(booking)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-red-200 text-xs text-red-500 hover:bg-red-50 transition-colors"
            >
              <XCircle size={13} /> Cancel ticket
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// ─── MyBookings (main page) ───────────────────────────────────────────────────

const MyBookings = () => {
  const { user } = useAuth();

  const [bookings, setBookings]           = useState([]);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState(null);
  const [cancelTarget, setCancelTarget]   = useState(null); // booking being cancelled

  useEffect(() => {
    if (user?.id) fetchBookings();
  }, [user]);

  const fetchBookings = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/api/v2/bookings/user?userId=${user.id}`);
      if (res.data.success) {
        setBookings(res.data.data);
      } else {
        setError('Could not load bookings. Please try again.');
      }
    } catch {
      setError('Could not load bookings. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  // After a successful cancellation, update the booking status in local state
  // without a full page reload
  const handleCancelled = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.booking_id === bookingId ? { ...b, status: 'CANCELLED' } : b
      )
    );
    setCancelTarget(null);
  };

  // ── render ──

  if (loading) {
    return (
      <DashboardLayout title="My Bookings" subtitle="View and manage your travel history" icon={CheckCircle2}>
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-gray-400">
          <Loader2 className="animate-spin" size={28} />
          <p className="text-sm">Loading your bookings…</p>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout title="My Bookings" subtitle="View and manage your travel history" icon={CheckCircle2}>
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <XCircle size={36} className="text-red-300" />
          <p className="text-sm text-gray-500">{error}</p>
          <button
            onClick={fetchBookings}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500 text-white text-sm hover:bg-red-600 transition-colors"
          >
            <RefreshCw size={14} /> Retry
          </button>
        </div>
      </DashboardLayout>
    );
  }

  if (bookings.length === 0) {
    return (
      <DashboardLayout title="My Bookings" subtitle="View and manage your travel history" icon={CheckCircle2}>
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
          <Plane size={36} className="text-gray-200" />
          <p className="text-sm font-medium text-gray-500">No bookings yet</p>
          <p className="text-xs text-gray-400">Your confirmed flights will appear here.</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="My Bookings" subtitle="View and manage your travel history" icon={CheckCircle2}>
      <div className="space-y-4">
        {bookings.map((booking) => (
          <BookingCard
            key={booking.booking_id}
            booking={booking}
            onCancelClick={setCancelTarget}
          />
        ))}
      </div>

      {/* Cancel modal */}
      <AnimatePresence>
        {cancelTarget && (
          <CancelModal
            booking={cancelTarget}
            onClose={() => setCancelTarget(null)}
            onCancelled={handleCancelled}
          />
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
};

export default MyBookings;
