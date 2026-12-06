import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { Resend } from "resend";
import { createSupabaseAdminClient } from "@/lib/supabaseAdmin";

type BookingField = { label: string; value: string };
type PaymentArrangement =
  | "collect_at_hotel"
  | "already_paid"
  | "pay_supplier"
  | "no_payment";

function hashSecret(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getField(fields: BookingField[], ...labels: string[]) {
  const wanted = labels.map((label) => label.toLowerCase());
  return fields.find((field) => wanted.includes(field.label.toLowerCase()))?.value || "";
}

function renderRows(rows: Array<[string, string]>) {
  return rows
    .filter(([, value]) => Boolean(value && value.trim()))
    .map(
      ([label, value], index, visibleRows) => `
        <tr>
          <td style="padding:13px 0;${index < visibleRows.length - 1 ? "border-bottom:1px solid #27364b;" : ""}">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="42%" style="padding-right:12px;vertical-align:top;font-size:10px;line-height:17px;font-weight:700;color:#91a4bd;text-transform:uppercase;letter-spacing:.7px;">${escapeHtml(label)}</td>
                <td style="vertical-align:top;font-size:13px;line-height:20px;font-weight:700;color:#f8fafc;">${escapeHtml(value)}</td>
              </tr>
            </table>
          </td>
        </tr>
      `
    )
    .join("");
}

function paymentCopy(arrangement: PaymentArrangement, amountDue: string, currency: string) {
  switch (arrangement) {
    case "collect_at_hotel":
      return {
        title: "Payment to be collected",
        body: `Amount due: <strong>${escapeHtml(amountDue)} ${escapeHtml(currency)}</strong><br />A Via Blue representative will contact you and arrange a visit to your hotel to collect the payment.`,
      };
    case "already_paid":
      return {
        title: "Payment received",
        body: "Thank you. We have marked this booking as paid, and no further payment is required.",
      };
    case "pay_supplier":
      return {
        title: "Payment information",
        body: "Please arrange payment directly with the service provider. If you need any assistance, contact the Via Blue team.",
      };
    default:
      return {
        title: "Payment information",
        body: "No payment is required for this booking.",
      };
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const adminPassword = process.env.ADMIN_DASHBOARD_PASSWORD;
  const cookieValue = (await cookies()).get("via_blue_admin")?.value;

  if (!adminPassword || cookieValue !== hashSecret(adminPassword)) {
    return Response.json({ success: false, error: "Unauthorized." }, { status: 401 });
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (!resendKey) {
    return Response.json({ success: false, error: "Email service is not configured." }, { status: 503 });
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return Response.json({ success: false, error: "Booking database is not configured." }, { status: 503 });
  }

  const { id } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return Response.json({ success: false, error: "Invalid booking reference." }, { status: 400 });
  }

  let body: {
    pickupTime?: unknown;
    paymentArrangement?: unknown;
    amountDue?: unknown;
    currency?: unknown;
    additionalNote?: unknown;
  };

  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, error: "Invalid request." }, { status: 400 });
  }

  const pickupTime = typeof body.pickupTime === "string" ? body.pickupTime.trim() : "";
  const arrangement = body.paymentArrangement as PaymentArrangement;
  const allowedArrangements: PaymentArrangement[] = [
    "collect_at_hotel",
    "already_paid",
    "pay_supplier",
    "no_payment",
  ];
  const amountDue = typeof body.amountDue === "string" ? body.amountDue.trim() : "";
  const currency = typeof body.currency === "string" ? body.currency.trim().toUpperCase() : "EUR";
  const additionalNote = typeof body.additionalNote === "string" ? body.additionalNote.trim() : "";

  if (!pickupTime || pickupTime.length > 40) {
    return Response.json({ success: false, error: "Enter a valid hotel pickup time." }, { status: 400 });
  }
  if (!allowedArrangements.includes(arrangement)) {
    return Response.json({ success: false, error: "Choose a payment arrangement." }, { status: 400 });
  }
  if (arrangement === "collect_at_hotel" &&
      (!amountDue || amountDue.length > 24 || !Number.isFinite(Number(amountDue)) || Number(amountDue) <= 0)) {
    return Response.json({ success: false, error: "Enter a valid amount to collect." }, { status: 400 });
  }
  if (!/^[A-Z]{3,8}$/.test(currency) || additionalNote.length > 600) {
    return Response.json({ success: false, error: "Check the currency or additional message." }, { status: 400 });
  }

  const { data: booking, error: bookingError } = await supabase
    .from("booking_requests")
    .select("*")
    .eq("id", id)
    .single();

  if (bookingError || !booking) {
    return Response.json({ success: false, error: "Booking not found." }, { status: 404 });
  }

  const customerEmail = typeof booking.customer_email === "string" ? booking.customer_email.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail) || customerEmail.length > 254) {
    return Response.json({ success: false, error: "This booking does not have a valid customer email." }, { status: 400 });
  }

  const fields = Array.isArray(booking.fields)
    ? (booking.fields as BookingField[]).filter(
        (field) =>
          field &&
          typeof field.label === "string" &&
          typeof field.value === "string"
      )
    : [];

  const tourName = booking.booking_name || "Your selected tour";
  const guestName = booking.customer_name || "Guest";
  const payment = paymentCopy(arrangement, amountDue, currency);
  const hotel = getField(fields, "Hotel", "Hotel Name", "Accommodation");
  const guests = [
    getField(fields, "Adults") ? `${getField(fields, "Adults")} adults` : "",
    getField(fields, "Children") ? `${getField(fields, "Children")} children` : "",
    getField(fields, "Infants") ? `${getField(fields, "Infants")} infants` : "",
  ].filter(Boolean).join(", ");

  const bookingRows: Array<[string, string]> = [
    ["Booking reference", String(booking.reference_code || "")],
    ["Tour", String(tourName)],
    ["Booking type", String(booking.booking_type || "")],
    ["Date", String(booking.trip_date || "")],
    ["Hotel", hotel],
    ["Pickup time", pickupTime],
    ["Guests", guests],
    ["Room number", getField(fields, "Room Number", "Room No.")],
  ];

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Your Booking Confirmation - Via Blue</title></head>
<body style="margin:0;padding:0;background:#080f1d;font-family:Arial,Helvetica,sans-serif;color:#f8fafc;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#080f1d;width:100%;">
<tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:660px;background:#0d1728;border:1px solid #24334a;border-radius:22px;overflow:hidden;">
<tr><td style="padding:28px 26px 24px;background:#102d55;border-bottom:4px solid #f97316;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td width="54" valign="middle"><img src="https://images.weserv.nl/?url=www.viabluetours.com%2Fog%2Flogo.png&w=96&h=96&fit=contain&output=png" width="46" height="46" alt="Via Blue logo" style="display:block;width:46px;height:46px;object-fit:contain;border:0;border-radius:13px;" /></td>
<td valign="middle" style="padding-left:12px;"><div style="font-size:10px;letter-spacing:3px;font-weight:800;color:#dbeafe;">VIA BLUE</div><div style="margin-top:5px;font-size:10px;color:#a9c4e7;">Your trusted tour operator in Egypt</div></td>
<td align="right" valign="middle" style="font-size:9px;letter-spacing:1.5px;font-weight:800;color:#dbeafe;">BOOKING CONFIRMED</td>
</tr></table>
<h1 style="margin:25px 0 0;font-size:25px;line-height:32px;color:#fff;">Your Booking Is Confirmed!</h1>
<p style="margin:8px 0 0;font-size:13px;line-height:21px;color:#c5d8f0;">We're delighted to be part of your Egyptian experience.</p>
</td></tr>
<tr><td style="padding:24px 22px 28px;">
<p style="margin:0 0 16px;font-size:14px;line-height:23px;color:#e2e8f0;">Dear <strong style="color:#fff;">${escapeHtml(guestName)}</strong>,<br />Thank you for choosing Via Blue. Your booking details are confirmed below.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #26364d;border-radius:16px;background:#111e31;">
<tr><td style="padding:18px 20px 4px;"><div style="font-size:10px;letter-spacing:1.5px;font-weight:800;color:#f97316;text-transform:uppercase;">Your trip details</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;">${renderRows(bookingRows)}</table>
</td></tr></table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;border:1px solid #26364d;border-radius:16px;background:#111e31;">
<tr><td style="padding:18px 20px;">
<div style="font-size:10px;letter-spacing:1.5px;font-weight:800;color:#7dd3fc;text-transform:uppercase;">${escapeHtml(payment.title)}</div>
<div style="margin-top:9px;font-size:13px;line-height:22px;color:#e2e8f0;">${payment.body}</div>
</td></tr></table>
${additionalNote ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;border:1px solid #34445a;border-radius:16px;background:#172235;"><tr><td style="padding:16px 20px;"><div style="font-size:10px;letter-spacing:1.3px;font-weight:800;color:#fbbf24;text-transform:uppercase;">Additional information</div><div style="margin-top:8px;font-size:13px;line-height:21px;color:#e2e8f0;">${escapeHtml(additionalNote)}</div></td></tr></table>` : ""}
<p style="margin:22px 0 0;font-size:13px;line-height:22px;color:#cbd5e1;">If you have any questions or need assistance, simply reply to this email and our team will be happy to help.</p>
<div style="margin-top:25px;text-align:center;font-size:13px;line-height:22px;color:#cbd5e1;">Best regards,<br /><strong style="color:#fff;">Via Blue Team</strong></div>
<div style="margin-top:17px;text-align:center;font-size:10px;line-height:17px;color:#8293aa;">Your trusted tour operator in Egypt<br /><a href="https://www.viabluetours.com" style="color:#7dd3fc;text-decoration:none;">www.viabluetours.com</a></div>
</td></tr></table></td></tr></table>
</body></html>`;

  const resend = new Resend(resendKey);
  const { error: sendError } = await resend.emails.send({
    from: "Via Blue <booking@viabluetours.com>",
    to: [customerEmail],
    subject: `Your Booking Confirmation - ${tourName} | Via Blue`,
    html,
    replyTo: "viabluetours@gmail.com",
  });

  if (sendError) {
    console.error("Via Blue booking confirmation email failed.");
    return Response.json({ success: false, error: "Email delivery failed. Please try again." }, { status: 502 });
  }

  const { error: updateError } = await supabase
    .from("booking_requests")
    .update({ status: "confirmed", pickup_time: pickupTime })
    .eq("id", id);

  if (updateError) {
    console.error("Confirmation email sent, but booking status could not be updated.");
  }

  return Response.json({
    success: true,
    bookingUpdated: !updateError,
    message: "Confirmation email sent.",
  });
}
