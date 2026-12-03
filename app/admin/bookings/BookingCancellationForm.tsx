"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type Props = {
  booking: {
    id: string;
    status: string;
    customer_email: string | null;
    booking_name: string;
    reference_code: string;
  };
};

export default function BookingCancellationForm({ booking }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (reason.trim().length < 3 || loading) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/bookings/${encodeURIComponent(booking.id)}/cancellation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: reason.trim() }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "The cancellation email could not be sent.");
      }
      setSent(true);
      setOpen(false);
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The cancellation email could not be sent. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!booking.customer_email) {
    return <p className="mt-3 text-xs font-semibold text-slate-500">Add a customer email before sending a cancellation notice.</p>;
  }

  return (
    <div className="mt-4 border-t border-slate-100 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">Booking cancellation</p>
          <p className="mt-1 text-xs text-slate-500">Send a cancellation notice to {booking.customer_email}</p>
        </div>
        <button
          type="button"
          onClick={() => { setOpen((value) => !value); setError(""); }}
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-extrabold text-red-700 transition hover:bg-red-100"
        >
          {sent || booking.status === "cancelled" ? "Send Cancellation Again" : "Cancel Booking"}
        </button>
      </div>
      {open && (
        <form onSubmit={handleSubmit} className="mt-4 grid gap-3 rounded-2xl border border-red-100 bg-red-50/60 p-4">
          <label className="block">
            <span className="text-xs font-bold text-slate-700">Reason for cancellation *</span>
            <textarea
              required
              minLength={3}
              maxLength={1000}
              rows={3}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Explain why this booking is being cancelled..."
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-400"
            />
          </label>
          <p className="text-xs leading-5 text-red-800">The guest will receive an email confirming that this booking has been cancelled and explaining the reason above.</p>
          {error && <p role="alert" className="rounded-xl bg-white px-3 py-2.5 text-xs font-semibold text-red-700">{error}</p>}
          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" onClick={() => setOpen(false)} disabled={loading} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600">Keep Booking</button>
            <button type="submit" disabled={reason.trim().length < 3 || loading} className="rounded-xl bg-red-600 px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50">
              {loading ? "Sending..." : "Confirm Cancellation & Email Guest"}
            </button>
          </div>
        </form>
      )}
      {sent && !open && <p className="mt-3 text-xs font-semibold text-emerald-700">Cancellation email sent successfully.</p>}
    </div>
  );
}
