"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  bookingId: string;
  bookingName: string;
  referenceCode: string;
};

export default function DeleteBookingButton({
  bookingId,
  bookingName,
  referenceCode,
}: Props) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function deleteBooking() {
    if (loading) return;
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/admin/bookings/${encodeURIComponent(bookingId)}`,
        { method: "DELETE" }
      );
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Could not delete this booking.");
      }

      router.refresh();
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Could not delete this booking. Please try again."
      );
      setLoading(false);
    }
  }

  return (
    <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
      {error ? (
        <p role="alert" className="mr-auto text-xs font-semibold text-red-600">
          {error}
        </p>
      ) : null}

      {!confirming ? (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="rounded-xl border border-red-200 bg-white px-4 py-2.5 text-xs font-extrabold text-red-600 transition hover:bg-red-50"
        >
          Delete Booking
        </button>
      ) : (
        <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-3">
          <p className="min-w-0 flex-1 text-xs font-semibold leading-5 text-red-800">
            Delete <strong>{bookingName}</strong> ({referenceCode}) permanently? This cannot be undone.
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => setConfirming(false)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={deleteBooking}
              className="rounded-lg bg-red-600 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-red-700 disabled:opacity-50"
            >
              {loading ? "Deleting..." : "Yes, Delete"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
