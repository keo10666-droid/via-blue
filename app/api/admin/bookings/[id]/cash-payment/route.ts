import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { Resend } from "resend";
import { createSupabaseAdminClient } from "@/lib/supabaseAdmin";

type BookingField = { label: string; value: string };

function hashSecret(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function getField(fields: BookingField[], ...labels: string[]) {
  const wanted = labels.map((label) => label.toLowerCase());
  return fields.find((field) => wanted.includes(field.label.toLowerCase()))?.value || "";
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const adminPassword = process.env.ADMIN_DASHBOARD_PASSWORD;
  const cookieValue = (await cookies()).get("via_blue_admin")?.value;
  if (!adminPassword || cookieValue !== hashSecret(adminPassword)) {
    return Response.json({ success: false, error: "Unauthorized." }, { status: 401 });
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (!resendKey) return Response.json({ success: false, error: "Email service is not configured." }, { status: 503 });

  const supabase = createSupabaseAdminClient();
  if (!supabase) return Response.json({ success: false, error: "Booking database is not configured." }, { status: 503 });

  const { id } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return Response.json({ success: false, error: "Invalid booking reference." }, { status: 400 });

  let body: { amountReceived?: unknown; currency?: unknown };
  try { body = await request.json(); } catch {
    return Response.json({ success: false, error: "Invalid request." }, { status: 400 });
  }

  const amountReceived = typeof body.amountReceived === "string" ? body.amountReceived.trim() : "";
  const currency = typeof body.currency === "string" ? body.currency.trim().toUpperCase() : "";
  if (!amountReceived || amountReceived.length > 24 || !Number.isFinite(Number(amountReceived)) || Number(amountReceived) <= 0) {
    return Response.json({ success: false, error: "Enter a valid amount received." }, { status: 400 });
  }
  if (!/^[A-Z]{3,8}$/.test(currency)) {
    return Response.json({ success: false, error: "Enter a valid currency." }, { status: 400 });
  }

  const { data: booking, error: bookingError } = await supabase.from("booking_requests").select("*").eq("id", id).single();
  if (bookingError || !booking) return Response.json({ success: false, error: "Booking not found." }, { status: 404 });

  const customerEmail = typeof booking.customer_email === "string" ? booking.customer_email.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail) || customerEmail.length > 254) {
    return Response.json({ success: false, error: "This booking does not have a valid customer email." }, { status: 400 });
  }

  const fields: BookingField[] = Array.isArray(booking.fields)
    ? (booking.fields as BookingField[]).filter((field) => field && typeof field.label === "string" && typeof field.value === "string")
    : [];
  if (getField(fields, "Payment Status") === "FULLY PAID") {
    return Response.json({ success: false, error: "This booking is already marked as fully paid." }, { status: 409 });
  }

  const receivedAt = new Date().toISOString();
  const amount = Number(amountReceived).toFixed(2);
  const guestName = String(booking.customer_name || "Guest");
  const tourName = String(booking.booking_name || "Your selected tour");
  const reference = String(booking.reference_code || "");
  const paymentRows: Array<[string, string]> = [
    ["Booking reference", reference],
    ["Tour", tourName],
    ["Trip date", String(booking.trip_date || "")],
    ["Payment method", "Cash"],
    ["Amount received", amount + " " + currency],
    ["Payment status", "FULLY PAID"],
    ["Outstanding balance", "0.00 " + currency],
    ["Payment date", new Date(receivedAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Cairo" })],
  ];
  const rows = paymentRows.map(([label, value], index) => `
    <tr><td style="padding:13px 0;${index < paymentRows.length - 1 ? "border-bottom:1px solid #27364b;" : ""}">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
        <td width="42%" style="padding-right:12px;vertical-align:top;font-size:10px;line-height:17px;font-weight:700;color:#91a4bd;text-transform:uppercase;letter-spacing:.7px;">${escapeHtml(label)}</td>
        <td style="vertical-align:top;font-size:13px;line-height:20px;font-weight:700;color:${label === "Payment status" ? "#86efac" : "#f8fafc"};">${escapeHtml(value)}</td>
      </tr></table>
    </td></tr>`).join("");

  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Payment Confirmation - Via Blue</title></head>
  <body style="margin:0;padding:0;background:#080f1d;font-family:Arial,Helvetica,sans-serif;color:#f8fafc;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#080f1d;width:100%;"><tr><td align="center" style="padding:28px 12px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:660px;background:#0d1728;border:1px solid #24334a;border-radius:22px;overflow:hidden;">
  <tr><td style="padding:28px 26px 24px;background:#102d55;border-bottom:4px solid #f97316;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td width="54"><img src="https://images.weserv.nl/?url=www.viabluetours.com%2Fog%2Flogo.png&w=96&h=96&fit=contain&output=png" width="46" height="46" alt="Via Blue logo" style="display:block;width:46px;height:46px;object-fit:contain;border:0;border-radius:13px;" /></td>
  <td style="padding-left:12px;"><div style="font-size:10px;letter-spacing:3px;font-weight:800;color:#dbeafe;">VIA BLUE</div><div style="margin-top:5px;font-size:10px;color:#a9c4e7;">Your trusted tour operator in Egypt</div></td>
  <td align="right" style="font-size:9px;letter-spacing:1.5px;font-weight:800;color:#86efac;">PAYMENT RECEIVED</td></tr></table>
  <h1 style="margin:25px 0 0;font-size:25px;line-height:32px;color:#fff;">Your Payment Is Confirmed!</h1>
  <p style="margin:8px 0 0;font-size:13px;line-height:21px;color:#c5d8f0;">We have successfully received your payment in full.</p>
  </td></tr><tr><td style="padding:24px 22px 28px;">
  <p style="margin:0 0 16px;font-size:14px;line-height:23px;color:#e2e8f0;">Dear <strong style="color:#fff;">${escapeHtml(guestName)}</strong>,<br />Thank you. This email confirms that Via Blue has received your cash payment for the booking below. No further payment is due.</p>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #26364d;border-radius:16px;background:#111e31;"><tr><td style="padding:18px 20px 4px;">
  <div style="font-size:10px;letter-spacing:1.5px;font-weight:800;color:#f97316;text-transform:uppercase;">Payment receipt details</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;">${rows}</table></td></tr></table>
  <div style="margin-top:16px;padding:15px 18px;border:1px solid #166534;border-radius:14px;background:#102a22;text-align:center;">
  <div style="font-size:11px;letter-spacing:1.5px;font-weight:800;color:#86efac;">PAYMENT STATUS</div>
  <div style="margin-top:5px;font-size:22px;font-weight:900;color:#fff;">FULLY PAID</div>
  <div style="margin-top:4px;font-size:12px;color:#bbf7d0;">Outstanding balance: 0.00</div></div>
  <p style="margin:22px 0 0;font-size:13px;line-height:22px;color:#cbd5e1;">Please keep this email as your payment confirmation. If you have any questions, simply reply to this email and our team will be happy to help.</p>
  <div style="margin-top:25px;text-align:center;font-size:13px;line-height:22px;color:#cbd5e1;">Best regards,<br /><strong style="color:#fff;">Via Blue Team</strong></div>
  <div style="margin-top:17px;text-align:center;font-size:10px;line-height:17px;color:#8293aa;">Your trusted tour operator in Egypt<br /><a href="https://www.viabluetours.com" style="color:#7dd3fc;text-decoration:none;">www.viabluetours.com</a></div>
  </td></tr></table></td></tr></table></body></html>`;

  const resend = new Resend(resendKey);
  const { error: sendError } = await resend.emails.send({
    from: "Via Blue <booking@viabluetours.com>",
    to: [customerEmail],
    subject: `Payment Confirmation – Fully Paid | Via Blue | ${reference}`,
    html,
    replyTo: "viabluetours@gmail.com",
  });
  if (sendError) {
    console.error("Via Blue cash payment confirmation email failed.");
    return Response.json({ success: false, error: "Payment receipt email delivery failed. Please try again." }, { status: 502 });
  }

  const updatedFields = [
    ...fields.filter((field) => !["payment status", "payment method", "amount received", "payment currency", "payment received at"].includes(field.label.toLowerCase())),
    { label: "Payment Status", value: "FULLY PAID" },
    { label: "Payment Method", value: "Cash" },
    { label: "Amount Received", value: amount },
    { label: "Payment Currency", value: currency },
    { label: "Payment Received At", value: receivedAt },
  ];
  const { error: updateError } = await supabase.from("booking_requests").update({ fields: updatedFields }).eq("id", id);
  if (updateError) {
    console.error("Payment receipt sent, but booking payment fields could not be saved.");
    return Response.json({ success: false, error: "The email was sent, but the payment record could not be saved. Please contact support before retrying." }, { status: 500 });
  }

  return Response.json({ success: true, message: "Cash payment receipt sent and payment marked as fully paid." });
}
