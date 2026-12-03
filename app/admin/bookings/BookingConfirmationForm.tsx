"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useMemo, useState } from "react";

type BookingField = { label: string; value: string };

type Props = {
  booking: {
    id: string;
    status: string;
    customer_email: string | null;
    total_price: string | null;
    pickup_time: string | null;
    fields: BookingField[];
  };
};

type PaymentArrangement =
  | "collect_at_hotel"
  | "already_paid"
  | "pay_supplier"
  | "no_payment";

function fieldValue(fields: BookingField[], ...labels: string[]) {
  const wanted = labels.map((label) => label.toLowerCase());
  return fields.find((field) => wanted.includes(field.label.toLowerCase()))?.value || "";
}

export default function BookingConfirmationForm({ booking }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pickupTime, setPickupTime] = useState(booking.pickup_time || "");
  const [paymentArrangement, setPaymentArrangement] = useState<PaymentArrangement | "">("");
  const [amountDue, setAmountDue] = useState(booking.total_price || "");
  const [currency, setCurrency] = useState(
    fieldValue(booking.fields, "Payment Currency", "Currency") || "EUR"
  );
  const [additionalNote, setAdditionalNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [cashOpen, setCashOpen] = useState(false);
  const [cashAmount, setCashAmount] = useState(booking.total_price || "");
  const [cashCurrency, setCashCurrency] = useState(fieldValue(booking.fields, "Currency") || "EUR");
  const [cashLoading, setCashLoading] = useState(false);
  const [cashError, setCashError] = useState("");
  const [cashSent, setCashSent] = useState(fieldValue(booking.fields, "Payment Status") === "FULLY PAID");

  const needsCollection = paymentArrangement === "collect_at_hotel";
  const canSubmit = useMemo(
    () =>
      Boolean(
        pickupTime.trim() &&
          paymentArrangement &&
          (!needsCollection ||
            (amountDue.trim() && Number.isFinite(Number(amountDue)) && Number(amountDue) > 0))
      ),
    [pickupTime, paymentArrangement, needsCollection, amountDue]
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit || loading) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/admin/bookings/${encodeURIComponent(booking.id)}/confirmation`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            pickupTime: pickupTime.trim(),
            paymentArrangement,
            amountDue: needsCollection ? amountDue.trim() : "",
            currency: currency.trim().toUpperCase(),
            additionalNote: additionalNote.trim(),
          }),
        }
      );

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "The confirmation email could not be sent.");
      }

      setSent(true);
      setOpen(false);
      router.refresh();
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "The confirmation email could not be sent. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  if (!booking.customer_email) {
    return (
      <p className="mt-4 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-500">
        Add a customer email before sending a confirmation.
      </p>
    );
  }

  return (
    <div className="mt-5 border-t border-slate-100 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
            Guest confirmation
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Send the final trip details to {booking.customer_email}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => { setOpen((value) => !value); setError(""); setCashOpen(false); }} className="rounded-xl bg-blue-950 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-blue-900">
            {sent || booking.status === "confirmed" ? "Send Confirmation Again" : "Send Confirmation"}
          </button>
          <button type="button" disabled={cashSent} onClick={() => { setCashOpen((value) => !value); setCashError(""); setOpen(false); }} className="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-default disabled:bg-emerald-100 disabled:text-emerald-800">
            {cashSent ? "✓ Payment Fully Paid" : "Confirm Cash Payment"}
          </button>
        </div>
      </div>

      {cashOpen && (
        <form onSubmit={async (event) => {
          event.preventDefault();
          if (cashLoading || !cashAmount.trim() || !Number.isFinite(Number(cashAmount)) || Number(cashAmount) <= 0) return;
          setCashLoading(true); setCashError("");
          try {
            const response = await fetch(`/api/admin/bookings/${encodeURIComponent(booking.id)}/cash-payment`, {
              method: "POST", headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ amountReceived: cashAmount.trim(), currency: cashCurrency.trim().toUpperCase() }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.error || "The payment receipt could not be sent.");
            setCashSent(true); setCashOpen(false); router.refresh();
          } catch (caught) {
            setCashError(caught instanceof Error ? caught.message : "The payment receipt could not be sent. Please try again.");
          } finally { setCashLoading(false); }
        }} className="mt-4 grid gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-emerald-800">Cash payment receipt</p>
            <p className="mt-1 text-xs leading-5 text-emerald-700">Use this only after you have physically received the full payment from the guest.</p>
          </div>
          <label className="block">
            <span className="text-xs font-bold text-slate-700">Amount received *</span>
            <input type="number" min="0.01" step="0.01" required value={cashAmount} onChange={(event) => setCashAmount(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-500" />
          </label>
          <label className="block">
            <span className="text-xs font-bold text-slate-700">Currency *</span>
            <input type="text" required maxLength={8} value={cashCurrency} onChange={(event) => setCashCurrency(event.target.value)} placeholder="EUR" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-500" />
          </label>
          <div className="sm:col-span-2 rounded-xl border border-emerald-200 bg-white px-3 py-3 text-xs leading-5 text-emerald-900">
            The guest will receive a branded Via Blue email confirming <strong>FULLY PAID</strong>, cash received, and an outstanding balance of <strong>0.00</strong>.
          </div>
          {cashError && <p role="alert" className="sm:col-span-2 rounded-xl bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-700">{cashError}</p>}
          <div className="flex flex-wrap justify-end gap-2 sm:col-span-2">
            <button type="button" onClick={() => setCashOpen(false)} disabled={cashLoading} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600">Cancel</button>
            <button type="submit" disabled={cashLoading || !cashAmount.trim() || !Number.isFinite(Number(cashAmount)) || Number(cashAmount) <= 0} className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50">
              {cashLoading ? "Sending..." : "Send Payment Receipt"}
            </button>
          </div>
        </form>
      )}

      {open && (
        <form
          onSubmit={handleSubmit}
          className="mt-4 grid gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 sm:grid-cols-2"
        >
          <label className="block">
            <span className="text-xs font-bold text-slate-700">Hotel pickup time *</span>
            <input
              type="text"
              required
              maxLength={40}
              value={pickupTime}
              onChange={(event) => setPickupTime(event.target.value)}
              placeholder="e.g. 08:30 AM"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold text-slate-700">Payment arrangement *</span>
            <select
              required
              value={paymentArrangement}
              onChange={(event) => setPaymentArrangement(event.target.value as PaymentArrangement | "")}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
            >
              <option value="">Choose payment arrangement</option>
              <option value="collect_at_hotel">Cash collection at the hotel</option>
              <option value="already_paid">Already paid — no amount due</option>
              <option value="pay_supplier">Pay directly to the service provider</option>
              <option value="no_payment">No payment required</option>
            </select>
          </label>

          {needsCollection && (
            <>
              <label className="block">
                <span className="text-xs font-bold text-slate-700">Amount to collect *</span>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  value={amountDue}
                  onChange={(event) => setAmountDue(event.target.value)}
                  placeholder="Amount"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-slate-700">Currency</span>
                <input
                  type="text"
                  required
                  maxLength={8}
                  value={currency}
                  onChange={(event) => setCurrency(event.target.value)}
                  placeholder="EUR"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
              </label>
            </>
          )}

          <label className="block sm:col-span-2">
            <span className="text-xs font-bold text-slate-700">Additional message (optional)</span>
            <textarea
              rows={2}
              maxLength={600}
              value={additionalNote}
              onChange={(event) => setAdditionalNote(event.target.value)}
              placeholder="Any extra instructions for the guest..."
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
            />
          </label>

          {needsCollection && (
            <p className="sm:col-span-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-5 text-amber-900">
              The email will tell the guest that a Via Blue representative will contact them and visit their hotel to collect the payment.
            </p>
          )}

          {error && (
            <p role="alert" className="sm:col-span-2 rounded-xl bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-700">
              {error}
            </p>
          )}

          <div className="flex flex-wrap justify-end gap-2 sm:col-span-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              disabled={loading}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSubmit || loading}
              className="rounded-xl bg-orange-500 px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Email"}
            </button>
          </div>
        </form>
      )}

      {cashSent && !cashOpen && <p className="mt-3 text-xs font-semibold text-emerald-700">Cash payment receipt sent — booking marked fully paid.</p>}

      {sent && !open && (
        <p className="mt-3 text-xs font-semibold text-emerald-700">
          Confirmation email sent successfully.
        </p>
      )}
    </div>
  );
}
