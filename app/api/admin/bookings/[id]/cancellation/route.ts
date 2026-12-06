import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { Resend } from "resend";
import { createSupabaseAdminClient } from "@/lib/supabaseAdmin";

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

  let body: { reason?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, error: "Invalid request." }, { status: 400 });
  }

  const reason = typeof body.reason === "string" ? body.reason.trim() : "";
  if (reason.length < 3 || reason.length > 1000) {
    return Response.json({ success: false, error: "Enter a cancellation reason (3–1000 characters)." }, { status: 400 });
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

  const guestName = typeof booking.customer_name === "string" && booking.customer_name.trim()
    ? booking.customer_name.trim()
    : "Guest";
  const bookingName = typeof booking.booking_name === "string" && booking.booking_name.trim()
    ? booking.booking_name.trim()
    : "Your selected trip";
  const reference = typeof booking.reference_code === "string" ? booking.reference_code : "";

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Booking Cancellation - Via Blue</title></head>
<body style="margin:0;padding:0;background:#080f1d;font-family:Arial,Helvetica,sans-serif;color:#f8fafc;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#080f1d;width:100%;">
<tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:620px;background:#0d1728;border:1px solid #24334a;border-radius:22px;overflow:hidden;">
<tr><td style="padding:28px 26px 24px;background:#102d55;border-bottom:4px solid #dc2626;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td width="54" valign="middle"><img src="https://images.weserv.nl/?url=www.viabluetours.com%2Fog%2Flogo.png&w=96&h=96&fit=contain&output=png" width="46" height="46" alt="Via Blue logo" style="display:block;width:46px;height:46px;object-fit:contain;border:0;border-radius:13px;" /></td>
<td valign="middle" style="padding-left:12px;"><div style="font-size:10px;letter-spacing:3px;font-weight:800;color:#dbeafe;">VIA BLUE</div><div style="margin-top:5px;font-size:10px;color:#a9c4e7;">Your trusted tour operator in Egypt</div></td>
<td align="right" valign="middle" style="font-size:9px;letter-spacing:1.5px;font-weight:800;color:#fecaca;">BOOKING CANCELLED</td>
</tr></table>
<h1 style="margin:25px 0 0;font-size:25px;line-height:32px;color:#fff;">Your Booking Has Been Cancelled</h1>
<p style="margin:8px 0 0;font-size:13px;line-height:21px;color:#c5d8f0;">We're sorry that we won't be able to host you on this trip.</p>
</td></tr>
<tr><td style="padding:24px 22px 28px;">
<p style="margin:0 0 16px;font-size:14px;line-height:23px;color:#e2e8f0;">Dear <strong style="color:#fff;">${escapeHtml(guestName)}</strong>,<br />We regret to inform you that your booking with Via Blue has been cancelled.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #26364d;border-radius:16px;background:#111e31;">
<tr><td style="padding:18px 20px;">
<div style="font-size:10px;letter-spacing:1.5px;font-weight:800;color:#fca5a5;text-transform:uppercase;">Cancelled booking details</div>
<p style="margin:12px 0 0;font-size:13px;line-height:22px;color:#cbd5e1;">Trip: <strong style="color:#fff;">${escapeHtml(bookingName)}</strong></p>
<p style="margin:5px 0 0;font-size:13px;line-height:22px;color:#cbd5e1;">Booking reference: <strong style="color:#fff;">${escapeHtml(reference || "Not available")}</strong></p>
</td></tr></table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;border:1px solid #57303a;border-radius:16px;background:#211923;">
<tr><td style="padding:18px 20px;">
<div style="font-size:10px;letter-spacing:1.5px;font-weight:800;color:#fca5a5;text-transform:uppercase;">Reason for cancellation</div>
<div style="margin-top:9px;font-size:13px;line-height:22px;color:#f8e7e9;white-space:pre-wrap;">${escapeHtml(reason)}</div>
</td></tr></table>
<p style="margin:22px 0 0;font-size:13px;line-height:22px;color:#cbd5e1;">We sincerely apologize for any inconvenience. If you have questions or need assistance, simply reply to this email and our team will be happy to help.</p>
<div style="margin-top:25px;text-align:center;font-size:13px;line-height:22px;color:#cbd5e1;">Best regards,<br /><strong style="color:#fff;">Via Blue Team</strong></div>
<div style="margin-top:17px;text-align:center;font-size:10px;line-height:17px;color:#8293aa;">Your trusted tour operator in Egypt<br /><a href="https://www.viabluetours.com" style="color:#7dd3fc;text-decoration:none;">www.viabluetours.com</a></div>
</td></tr></table></td></tr></table>
</body></html>`;

  const resend = new Resend(resendKey);
  const { error: sendError } = await resend.emails.send({
    from: "Via Blue <booking@viabluetours.com>",
    to: [customerEmail],
    subject: `Booking Cancelled - ${bookingName} | Via Blue`,
    html,
    replyTo: "viabluetours@gmail.com",
  });

  if (sendError) {
    console.error("Via Blue booking cancellation email failed.");
    return Response.json({ success: false, error: "Email delivery failed. Booking status was not changed." }, { status: 502 });
  }

  const { error: updateError } = await supabase
    .from("booking_requests")
    .update({ status: "cancelled" })
    .eq("id", id);

  if (updateError) {
    console.error("Cancellation email sent, but booking status could not be updated.");
    return Response.json({ success: true, bookingUpdated: false, message: "Cancellation email sent, but booking status could not be updated." });
  }

  return Response.json({ success: true, bookingUpdated: true, message: "Cancellation email sent and booking marked as cancelled." });
}
