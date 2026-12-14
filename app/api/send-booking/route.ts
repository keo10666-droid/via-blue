import { Resend } from "resend";
import { supabase } from "@/lib/supabase";
import { createSupabaseAdminClient } from "@/lib/supabaseAdmin";
import { isIdentifierRateLimited, isRateLimited } from "@/lib/apiRateLimit";
import { tours } from "@/data/tours";
import { polishTourCopy } from "@/lib/polishTourCopy";
import { polishTransferRouteTitle } from "@/lib/polishTransferCopy";

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  return apiKey ? new Resend(apiKey) : null;
}

type BookingField = {
  label: string;
  value: string;
};

function decodeHtmlEntities(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function htmlToText(html: string) {
  return decodeHtmlEntities(
    html
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n")
      .replace(/<[^>]*>/g, "")
  );
}

function parseBookingHtml(html: string) {
  const text = htmlToText(html);

  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const title = lines[0] || "New Booking Request";

  const fields: BookingField[] = [];

  let currentLabel = "";
  let currentValue = "";

  const saveCurrent = () => {
    if (!currentLabel) return;

    fields.push({
      label: currentLabel.trim(),
      value: currentValue.trim() || "-",
    });

    currentLabel = "";
    currentValue = "";
  };

  for (let index = 1; index < lines.length; index++) {
    const line = lines[index];

    const separatorIndex = line.indexOf(":");

    if (separatorIndex > 0) {
      saveCurrent();

      currentLabel = line
        .slice(0, separatorIndex)
        .trim();

      currentValue = line
        .slice(separatorIndex + 1)
        .trim();
    } else if (currentLabel) {
      currentValue = currentValue
        ? `${currentValue} ${line}`
        : line;
    }
  }

  saveCurrent();

  return {
    title,
    fields,
  };
}

function getField(
  fields: BookingField[],
  ...labels: string[]
) {
  const normalizedLabels = labels.map((label) =>
    label.toLowerCase()
  );

  return (
    fields.find((field) =>
      normalizedLabels.includes(
        field.label.toLowerCase()
      )
    )?.value || ""
  );
}

function getFields(
  fields: BookingField[],
  labels: string[]
) {
  const normalizedLabels = labels.map((label) =>
    label.toLowerCase()
  );

  return fields.filter((field) =>
    normalizedLabels.includes(
      field.label.toLowerCase()
    )
  );
}

function renderFieldRows(
  fields: BookingField[]
) {
  return fields
    .map(
      (field, index) => `
        <tr>
          <td
            style="
              padding: 13px 0;
              ${
                index <
                fields.length - 1
                  ? "border-bottom: 1px solid #e8edf4;"
                  : ""
              }
            "
          >
            <table
              width="100%"
              cellpadding="0"
              cellspacing="0"
              border="0"
            >
              <tr>
                <td
                  width="42%"
                  style="
                    padding-right: 14px;
                    vertical-align: top;
                    font-size: 11px;
                    line-height: 18px;
                    font-weight: 700;
                    color: #64748b;
                    text-transform: uppercase;
                    letter-spacing: 0.7px;
                  "
                >
                  ${escapeHtml(field.label)}
                </td>

                <td
                  style="
                    vertical-align: top;
                    font-size: 14px;
                    line-height: 21px;
                    font-weight: 700;
                    color: #0f172a;
                  "
                >
                  ${escapeHtml(field.value)}
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `
    )
    .join("");
}

function renderSection(
  title: string,
  subtitle: string,
  fields: BookingField[],
  accent = "#f97316"
) {
  if (!fields.length) return "";

  return `
    <table
      width="100%"
      cellpadding="0"
      cellspacing="0"
      border="0"
      style="
        width: 100%;
        margin-top: 20px;
        border: 1px solid #e2e8f0;
        border-radius: 20px;
        background: #ffffff;
      "
    >
      <tr>
        <td style="padding: 20px 22px 0 22px;">
          <table
            width="100%"
            cellpadding="0"
            cellspacing="0"
            border="0"
          >
            <tr>
              <td
                style="
                  width: 7px;
                  height: 34px;
                  background: ${accent};
                  border-radius: 8px;
                  font-size: 0;
                "
              >
                &nbsp;
              </td>

              <td
                style="
                  padding-left: 12px;
                  vertical-align: middle;
                "
              >
                <div
                  style="
                    font-size: 15px;
                    line-height: 20px;
                    font-weight: 800;
                    color: #0b1f44;
                  "
                >
                  ${escapeHtml(title)}
                </div>

                <div
                  style="
                    margin-top: 2px;
                    font-size: 11px;
                    line-height: 16px;
                    color: #94a3b8;
                  "
                >
                  ${escapeHtml(subtitle)}
                </div>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <tr>
        <td style="padding: 10px 22px 16px 22px;">
          <table
            width="100%"
            cellpadding="0"
            cellspacing="0"
            border="0"
          >
            ${renderFieldRows(fields)}
          </table>
        </td>
      </tr>
    </table>
  `;
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    const isJsonRequest = /^application\/json(?:\s*;|$)/i.test(contentType);
    const isMultipartRequest = /^multipart\/form-data(?:\s*;|$)/i.test(contentType);
    if (!isJsonRequest && !isMultipartRequest) {
      return Response.json(
        { success: false, error: "Invalid booking request format." },
        { status: 415 },
      );
    }

    // Keep multipart uploads below the serverless request-body limit. Files are
    // processed in memory only and are never written to disk or object storage.
    const maxBodyBytes = isMultipartRequest ? 4 * 1024 * 1024 : 64 * 1024;
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > maxBodyBytes) {
      return Response.json(
        { success: false, error: "Booking request is too large." },
        { status: 413 },
      );
    }

    if (await isRateLimited(request, "booking-submit", 25, 3600)) {
      return Response.json(
        { success: false, error: "Too many booking attempts. Please try again later." },
        { status: 429 },
      );
    }

    // Enforce the limit while reading; Content-Length can be absent or untrusted.
    if (!request.body) {
      return Response.json(
        { success: false, error: "Invalid booking request." },
        { status: 400 },
      );
    }

    const reader = request.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      totalBytes += value.byteLength;
      if (totalBytes > maxBodyBytes) {
        await reader.cancel();
        return Response.json(
          { success: false, error: "Booking request is too large." },
          { status: 413 },
        );
      }

      chunks.push(value);
    }

    const bytes = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }

    let body: Record<string, unknown>;
    let passportFiles: File[] = [];

    try {
      if (isMultipartRequest) {
        const formData = await new Response(bytes.slice().buffer as ArrayBuffer, {
          headers: { "Content-Type": contentType },
        }).formData();

        const readText = (key: string) => {
          const value = formData.get(key);
          return typeof value === "string" ? value : null;
        };

        body = {
          subject: readText("subject"),
          html: readText("html"),
          accessToken: readText("accessToken"),
          tourSlug: readText("tourSlug"),
          couponCode: readText("couponCode"),
          locale: readText("locale"),
        };

        passportFiles = formData
          .getAll("passports")
          .filter((value): value is File => value instanceof File);
      } else {
        const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes));
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          return Response.json(
            { success: false, error: "Invalid booking request." },
            { status: 400 },
          );
        }
        body = parsed as Record<string, unknown>;
      }
    } catch {
      return Response.json(
        { success: false, error: "Invalid booking request." },
        { status: 400 },
      );
    }

    const {
      subject,
      html,
      accessToken,
      tourSlug,
      couponCode,
      locale,
    } = body;
    const customerLocale = locale === "pl" ? "pl" : "en";

    const bookingEmailValidationIssues: string[] = [];

    if (
      typeof subject !== "string" ||
      !subject.trim() ||
      /[\r\n]/.test(subject) ||
      subject.length > 180
    ) {
      bookingEmailValidationIssues.push("subject_invalid_or_too_long");
    }

    if (
      typeof html !== "string" ||
      !html.trim() ||
      html.length > 48 * 1024
    ) {
      bookingEmailValidationIssues.push("html_missing_or_too_long");
    }

    if (
      accessToken != null &&
      (typeof accessToken !== "string" ||
        accessToken.length > 4096)
    ) {
      bookingEmailValidationIssues.push("access_token_invalid_or_too_long");
    }

    if (bookingEmailValidationIssues.length > 0) {
      // Log validation categories and lengths only; never log customer data or tokens.
      console.warn("Booking email payload rejected by validation.", {
        issues: bookingEmailValidationIssues,
        subjectLength: typeof subject === "string" ? subject.length : null,
        htmlLength: typeof html === "string" ? html.length : null,
        accessTokenLength: typeof accessToken === "string" ? accessToken.length : null,
      });

      return Response.json(
        { success: false, error: "Invalid booking email data." },
        { status: 400 },
      );
    }

    // The validation above guarantees these values are strings.
    const validSubject = subject as string;
    const validHtml = html as string;

    // Re-check tour availability on the server; the browser can be bypassed.
    if (typeof tourSlug === "string" && tourSlug.trim()) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(tourSlug)) {
        return Response.json({ success: false, error: "Invalid tour." }, { status: 400 });
      }
      const isBuiltInTour =
        Object.prototype.hasOwnProperty.call(tours, tourSlug) ||
        ["luxor", "cairo", "alexandria", "aswan", "speed-boat", "quad-safari", "buggy-safari", "private-boat"].includes(tourSlug);
      const catalog = createSupabaseAdminClient();
      if (!catalog) {
        // Preserve built-in tour bookings when the optional admin database client is not configured.
        if (!isBuiltInTour) {
          return Response.json({ success: false, error: "Tour availability could not be verified. Please try again." }, { status: 503 });
        }
      } else {
        const { data: override, error: catalogError } = await catalog
          .from("tour_catalog_overrides")
          .select("slug,category,available")
          .eq("slug", tourSlug)
          .maybeSingle();
        if (catalogError) {
          return Response.json({ success: false, error: "Tour availability could not be verified. Please try again." }, { status: 503 });
        }
        if ((!override && !isBuiltInTour) || (override && override.available === false)) {
          return Response.json({ success: false, error: "This tour is currently unavailable. Please choose another tour." }, { status: 409 });
        }
      }
    }

    let authenticatedUserId: string | null = null;

    if (
      typeof accessToken === "string" &&
      accessToken.trim()
    ) {
      const {
        data: { user },
      } = await supabase.auth.getUser(
        accessToken.trim()
      );

      authenticatedUserId = user?.id || null;
    }

    const couponCodeValue = typeof couponCode === "string" ? couponCode.trim().toUpperCase() : "";
    if (couponCode != null && (typeof couponCode !== "string" || (couponCodeValue && !/^[A-Z0-9][A-Z0-9_-]{2,39}$/.test(couponCodeValue)))) {
      return Response.json({ success: false, error: "Invalid promo code." }, { status: 400 });
    }

    const {
      title,
      fields,
    } = parseBookingHtml(validHtml);

    const isPassengerTourBooking =
      /^New (?:Tour|Luxury Tour) Booking/i.test(validSubject);
    const passportEligibleSlugs = new Set([
      "cairo-over-day",
      "luxor-over-day",
      "aswan-over-day",
      "alexandria-over-day",
      "cairo",
      "luxor",
      "aswan",
      "alexandria",
    ]);
    const isPassportEligibleBooking =
      isPassengerTourBooking &&
      typeof tourSlug === "string" &&
      passportEligibleSlugs.has(tourSlug);

    const guideLanguageEligibleSlugs = new Set(["cairo-over-day", "luxor-over-day", "aswan-over-day", "alexandria-over-day", "cairo", "luxor", "aswan", "alexandria"]);
    const guideLanguageEligible = typeof tourSlug === "string" && guideLanguageEligibleSlugs.has(tourSlug);
    const guideLanguageValue = getField(fields, "Preferred Guide Language");
    const allowedGuideLanguages = new Set(["English", "German", "Russian", "French", "Italian", "Spanish", "Polish", "Romanian", "Dutch", "Czech", "Turkish", "Portuguese", "Lithuanian"]);
    if (guideLanguageEligible && !allowedGuideLanguages.has(guideLanguageValue)) {
      return Response.json({ success: false, error: "Please select a valid preferred guide language." }, { status: 400 });
    }
    if (!guideLanguageEligible && guideLanguageValue && guideLanguageValue !== "Not requested") {
      return Response.json({ success: false, error: "Guide language selection is not available for this booking." }, { status: 400 });
    }

    const passportAttachments: Array<{
      filename: string;
      content: Buffer;
      contentType: string;
    }> = [];

    if (isPassportEligibleBooking) {
      const passengerCounts = ["Adults", "Children", "Infants"].map((label) => {
        const rawValue = getField(fields, label);
        return rawValue ? Number.parseInt(rawValue, 10) : 0;
      });

      if (passengerCounts.some((count) => !Number.isInteger(count) || count < 0)) {
        return Response.json(
          { success: false, error: "Invalid passenger count in booking." },
          { status: 400 },
        );
      }

      const expectedPassengerCount = passengerCounts.reduce((sum, count) => sum + count, 0);
      if (expectedPassengerCount < 1 || expectedPassengerCount > 30 || passportFiles.length !== expectedPassengerCount) {
        return Response.json(
          {
            success: false,
            error: "Please upload one passport copy for every passenger before submitting your booking.",
          },
          { status: 400 },
        );
      }

      const totalPassportBytes = passportFiles.reduce((sum, file) => sum + file.size, 0);
      if (totalPassportBytes > 3.7 * 1024 * 1024) {
        return Response.json(
          { success: false, error: "Passport files are too large. Please upload smaller files and try again." },
          { status: 413 },
        );
      }

      for (let index = 0; index < passportFiles.length; index++) {
        const file = passportFiles[index];
        if (file.size <= 0 || file.size > 1.2 * 1024 * 1024) {
          return Response.json(
            { success: false, error: "Each passport file must be no larger than 1.2 MB." },
            { status: 413 },
          );
        }

        const content = Buffer.from(await file.arrayBuffer());
        const isJpeg = content.length >= 3 && content[0] === 0xff && content[1] === 0xd8 && content[2] === 0xff;
        const isPng = content.length >= 8 && content.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
        const isPdf = content.length >= 5 && content.subarray(0, 5).toString("ascii") === "%PDF-";

        if (!isJpeg && !isPng && !isPdf) {
          return Response.json(
            { success: false, error: "Passport files must be valid JPG, PNG or PDF documents." },
            { status: 400 },
          );
        }

        const extension = isJpeg ? "jpg" : isPng ? "png" : "pdf";
        const contentType = isJpeg ? "image/jpeg" : isPng ? "image/png" : "application/pdf";
        passportAttachments.push({
          filename: `passport-passenger-${index + 1}.${extension}`,
          content,
          contentType,
        });
      }
    } else if (passportFiles.length > 0) {
      return Response.json(
        { success: false, error: "Passport uploads are only accepted with Cairo, Luxor, Aswan or Alexandria over-day bookings." },
        { status: 400 },
      );
    }

    const emailForRateLimit = getField(fields, "Email").trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailForRateLimit) &&
      await isIdentifierRateLimited(emailForRateLimit.toLowerCase(), "booking-confirmation-email", 3, 3600)) {
      return Response.json({ success: false, error: "Too many booking requests for this email address. Please try again later." }, { status: 429 });
    }

    // Redeem server-side so the usage cap is enforced atomically at booking submission.
    if (couponCodeValue) {
      const couponDb = createSupabaseAdminClient();
      if (!couponDb) {
        return Response.json({ success: false, error: "Promo codes are temporarily unavailable. Please try again." }, { status: 503 });
      }

      const subtotalText = getField(fields, "Total Before Discount");
      const subtotal = Number(subtotalText.replace(/[^0-9.\-]/g, ""));
      if (!subtotalText || !Number.isFinite(subtotal) || subtotal < 0) {
        return Response.json({ success: false, error: "Could not verify the booking total for this promo code." }, { status: 400 });
      }

      const { data: redeemedRows, error: redeemError } = await couponDb.rpc("redeem_promo_coupon", { p_code: couponCodeValue });
      if (redeemError) {
        console.error("Promo code redemption failed:", redeemError.message);
        return Response.json({ success: false, error: "Could not redeem this promo code. Please try again." }, { status: 503 });
      }
      const redeemed = Array.isArray(redeemedRows) ? redeemedRows[0] : null;
      if (!redeemed) {
        return Response.json({ success: false, error: "This promo code is invalid, expired, inactive, or has reached its usage limit." }, { status: 409 });
      }

      const discountAmount = redeemed.discount_amount !== null && redeemed.discount_amount !== undefined
        ? Math.min(subtotal, Number(redeemed.discount_amount))
        : Math.round(subtotal * Number(redeemed.discount_percent)) / 100;
      const finalTotal = Math.max(0, Math.round((subtotal - discountAmount) * 100) / 100);
      const selectedCurrency = getField(fields, "Currency") || "EUR";
      const exchangeRateField = fields.find((field) => field.label.toLowerCase().startsWith("exchange rate"));
      const exchangeRateValue = Number(exchangeRateField?.value || 1);
      const displayRate = selectedCurrency === "EUR" ? 1 : Number.isFinite(exchangeRateValue) && exchangeRateValue > 0 ? exchangeRateValue : 1;
      const formatMoney = (amount: number) => new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: selectedCurrency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(amount * displayRate);
      const discountDescription = redeemed.discount_percent !== null && redeemed.discount_percent !== undefined
        ? `${redeemed.discount_percent}%`
        : `${formatMoney(Number(redeemed.discount_amount))} fixed discount`;
      for (let index = fields.length - 1; index >= 0; index--) {
        if (["promo code", "discount", "total price", "original eur total", "eur base total"].includes(fields[index].label.toLowerCase())) fields.splice(index, 1);
      }
      fields.push(
        { label: "Promo Code", value: redeemed.code },
        { label: "Discount", value: `${formatMoney(discountAmount)} (${discountDescription})` },
        { label: "Total Price", value: formatMoney(finalTotal) },
        { label: "Original EUR Total", value: `€${finalTotal.toFixed(2)}` },
      );
    }

    const guestFields = getFields(
      fields,
      [
        "Full Name",
        "Nationality",
        "Email",
        "WhatsApp",
        "Room Number",
      ]
    );

    const bookingFields = getFields(
      fields,
      [
        "Tour",
        "Type",
        "Transfer Type",
        "Museum",
        "Vehicle",
        "Preferred Guide Language",
      ]
    );

    const tripFields = getFields(
      fields,
      [
        "From",
        "To",
        "Hotel",
        "From Hotel",
        "To Hotel",
        "Tour Date",
        "Date",
        "Transfer Date",
        "Pickup Time",
        "Flight Number",
        "Adults",
        "Children",
        "Infants",
        "Total Guests",
        "Children Ages",
        "Infant Ages",
        "Passengers",
        "Luggage",
      ]
    );

    const priceFields = getFields(
      fields,
      [
        "Total Price",
        "Original EUR Total",
        "Currency",
        "Exchange Rate",
        "Exchange Rate (EUR to USD)",
        "Exchange Rate (EUR to GBP)",
        "Total Before Discount",
        "Discount",
        "Promo Code",
        "PRIVATE TOUR PRICE",
        "Price",
        "Lion Photo with the Lion",
        "Lion photo with the lion",
      ]
    );

    const notesFields = getFields(
      fields,
      ["Notes"]
    );

    const customerName = getField(
      fields,
      "Full Name"
    );

    const customerEmail = getField(
      fields,
      "Email"
    ).trim();

    const validCustomerEmail =
      customerEmail.length <= 254 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)
        ? customerEmail
        : "";

    const replyTo = validCustomerEmail;

    const priceValue =
      getField(
        fields,
        "Total Price",
        "PRIVATE TOUR PRICE",
        "Price"
      );
    const originalEurText = getField(fields, "Original EUR Total", "EUR Base Total");
    const originalEurValue = originalEurText
      ? Number(originalEurText.replace(/[^0-9.-]/g, ""))
      : null;

    const formattedTitle =
      title
        .replace(
          /^NEW\s+/i,
          ""
        )
        .replace(
          /\s+REQUEST$/i,
          ""
        )
        .trim() || "Booking";

    const bookingName =
      getField(fields, "Tour", "Service") ||
      validSubject
        .replace(
          /^New\s+(?:Tour|Luxury Tour|Transfer)\s+Booking\s*-\s*/i,
          ""
        )
        .trim() ||
      "Booking Request";

    const customerBookingName = customerLocale === "pl"
      ? (typeof tourSlug === "string" && tourSlug.trim()
          ? polishTourCopy(tourSlug, "name", bookingName)
          : (getField(fields, "From", "From Hotel", "Pickup Hotel") && getField(fields, "To", "To Hotel", "Destination Hotel")
              ? polishTransferRouteTitle(getField(fields, "From", "From Hotel", "Pickup Hotel"), getField(fields, "To", "To Hotel", "Destination Hotel"))
              : bookingName))
      : bookingName;

    const bookingType =
      validSubject.match(
        /^New\s+(Tour|Luxury Tour|Transfer)\s+Booking/i
      )?.[1] || "Booking";

    const customerWhatsApp = getField(
      fields,
      "WhatsApp",
      "Phone",
      "Mobile"
    );

    const tripDate = getField(
      fields,
      "Tour Date",
      "Transfer Date",
      "Date"
    );

    const pickupTime = getField(
      fields,
      "Pickup Time"
    );

    const notesValue = getField(
      fields,
      "Notes"
    );

    const emailHtml = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />

          <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0"
          />

          <title>${escapeHtml(validSubject)}</title>
        </head>

        <body
          style="
            margin: 0;
            padding: 0;
            background: #eef3f8;
            font-family: Arial, Helvetica, sans-serif;
            color: #0f172a;
          "
        >
          <table
            width="100%"
            cellpadding="0"
            cellspacing="0"
            border="0"
            style="
              width: 100%;
              background: #eef3f8;
              margin: 0;
              padding: 0;
            "
          >
            <tr>
              <td
                align="center"
                style="
                  padding: 34px 14px;
                "
              >
                <table
                  width="100%"
                  cellpadding="0"
                  cellspacing="0"
                  border="0"
                  style="
                    width: 100%;
                    max-width: 720px;
                    margin: 0 auto;
                    background: #ffffff;
                    border-radius: 26px;
                    overflow: hidden;
                    box-shadow:
                      0 20px 60px
                      rgba(15, 23, 42, 0.10);
                  "
                >
                  <!-- TOP HEADER -->

                  <tr>
                    <td
                      style="
                        background:
                          linear-gradient(
                            135deg,
                            #071b3d 0%,
                            #0b2b5c 100%
                          );
                        padding:
                          30px 32px 28px 32px;
                      "
                    >
                      <table
                        width="100%"
                        cellpadding="0"
                        cellspacing="0"
                        border="0"
                      >
                        <tr>
                          <td
                            style="
                              vertical-align: middle;
                            "
                          >
                            <table
                              cellpadding="0"
                              cellspacing="0"
                              border="0"
                            >
                              <tr>
                                <td
                                  style="
                                    width: 42px;
                                    height: 42px;
                                    background: #f97316;
                                    border-radius: 12px;
                                    text-align: center;
                                    vertical-align: middle;
                                    font-size: 15px;
                                    font-weight: 800;
                                    color: #ffffff;
                                    letter-spacing: 0.5px;
                                  "
                                >
                                  VB
                                </td>

                                <td
                                  style="
                                    padding-left: 12px;
                                    vertical-align: middle;
                                  "
                                >
                                  <div
                                    style="
                                      font-size: 10px;
                                      line-height: 14px;
                                      font-weight: 800;
                                      letter-spacing: 2.8px;
                                      text-transform: uppercase;
                                      color: #fb923c;
                                    "
                                  >
                                    VIA BLUE
                                  </div>

                                  <div
                                    style="
                                      margin-top: 2px;
                                      font-size: 11px;
                                      line-height: 15px;
                                      color: #cbd5e1;
                                    "
                                  >
                                    Tours & Transfers in Egypt
                                  </div>
                                </td>
                              </tr>
                            </table>
                          </td>

                          <td
                            align="right"
                            style="
                              vertical-align: middle;
                            "
                          >
                            <div
                              style="
                                display: inline-block;
                                padding: 7px 11px;
                                border: 1px solid
                                  rgba(255, 255, 255, 0.14);
                                border-radius: 999px;
                                background:
                                  rgba(
                                    255,
                                    255,
                                    255,
                                    0.08
                                  );
                                font-size: 9px;
                                font-weight: 800;
                                text-transform: uppercase;
                                letter-spacing: 1px;
                                color: #ffffff;
                              "
                            >
                              New Booking
                            </div>
                          </td>
                        </tr>
                      </table>

                      <div
                        style="
                          margin-top: 26px;
                          font-size: 28px;
                          line-height: 34px;
                          font-weight: 800;
                          color: #ffffff;
                        "
                      >
                        ${escapeHtml(formattedTitle)}
                      </div>

                      <div
                        style="
                          margin-top: 6px;
                          font-size: 13px;
                          line-height: 20px;
                          color: #bfdbfe;
                        "
                      >
                        ${escapeHtml(validSubject)}
                      </div>
                    </td>
                  </tr>

                  <!-- ORANGE ACCENT -->

                  <tr>
                    <td
                      style="
                        height: 5px;
                        background: #f97316;
                        font-size: 0;
                        line-height: 0;
                      "
                    >
                      &nbsp;
                    </td>
                  </tr>

                  <!-- BODY -->

                  <tr>
                    <td
                      style="
                        padding: 26px;
                        background: #f8fafc;
                      "
                    >
                      <!-- ACTION SUMMARY -->

                      <table
                        width="100%"
                        cellpadding="0"
                        cellspacing="0"
                        border="0"
                        style="
                          border: 1px solid #dbe4ef;
                          border-radius: 20px;
                          background: #ffffff;
                        "
                      >
                        <tr>
                          <td
                            style="
                              padding: 20px 22px;
                            "
                          >
                            <table
                              width="100%"
                              cellpadding="0"
                              cellspacing="0"
                              border="0"
                            >
                              <tr>
                                <td
                                  style="
                                    vertical-align: top;
                                  "
                                >
                                  <div
                                    style="
                                      font-size: 10px;
                                      line-height: 14px;
                                      font-weight: 800;
                                      text-transform: uppercase;
                                      letter-spacing: 1.4px;
                                      color: #f97316;
                                    "
                                  >
                                    Booking Status
                                  </div>

                                  <div
                                    style="
                                      margin-top: 4px;
                                      font-size: 18px;
                                      line-height: 24px;
                                      font-weight: 800;
                                      color: #0b1f44;
                                    "
                                  >
                                    Action Required
                                  </div>

                                  ${
                                    customerName
                                      ? `
                                        <div
                                          style="
                                            margin-top: 5px;
                                            font-size: 12px;
                                            line-height: 18px;
                                            color: #64748b;
                                          "
                                        >
                                          Customer:
                                          <strong
                                            style="
                                              color: #334155;
                                            "
                                          >
                                            ${escapeHtml(
                                              customerName
                                            )}
                                          </strong>
                                        </div>
                                      `
                                      : ""
                                  }
                                </td>

                                ${
                                  priceValue
                                    ? `
                                      <td
                                        align="right"
                                        style="
                                          vertical-align: top;
                                        "
                                      >
                                        <div
                                          style="
                                            font-size: 9px;
                                            line-height: 13px;
                                            font-weight: 800;
                                            text-transform: uppercase;
                                            letter-spacing: 1.2px;
                                            color: #94a3b8;
                                          "
                                        >
                                          Total
                                        </div>

                                        <div
                                          style="
                                            margin-top: 3px;
                                            font-size: 28px;
                                            line-height: 32px;
                                            font-weight: 800;
                                            color: #f97316;
                                          "
                                        >
                                          ${escapeHtml(
                                            priceValue
                                          )}
                                        </div>
                                      </td>
                                    `
                                    : ""
                                }
                              </tr>
                            </table>
                          </td>
                        </tr>
                      </table>

                      ${renderSection(
                        "Booking",
                        "Selected service and booking options",
                        bookingFields,
                        "#f97316"
                      )}

                      ${renderSection(
                        "Guest",
                        "Customer contact and personal details",
                        guestFields,
                        "#0b2b5c"
                      )}

                      ${renderSection(
                        "Trip Details",
                        "Date, route, passengers and transfer information",
                        tripFields,
                        "#f97316"
                      )}

                      ${renderSection(
                        "Pricing",
                        "Booking price details",
                        priceFields,
                        "#0b2b5c"
                      )}

                      ${
                        notesFields.length
                          ? `
                            <table
                              width="100%"
                              cellpadding="0"
                              cellspacing="0"
                              border="0"
                              style="
                                width: 100%;
                                margin-top: 20px;
                                border: 1px solid #fed7aa;
                                border-radius: 20px;
                                background: #fffaf5;
                              "
                            >
                              <tr>
                                <td
                                  style="
                                    padding: 20px 22px;
                                  "
                                >
                                  <div
                                    style="
                                      font-size: 10px;
                                      line-height: 14px;
                                      font-weight: 800;
                                      text-transform: uppercase;
                                      letter-spacing: 1.3px;
                                      color: #ea580c;
                                    "
                                  >
                                    Notes
                                  </div>

                                  <div
                                    style="
                                      margin-top: 9px;
                                      font-size: 14px;
                                      line-height: 22px;
                                      color: #334155;
                                    "
                                  >
                                    ${escapeHtml(
                                      notesFields[0]
                                        .value
                                    )}
                                  </div>
                                </td>
                              </tr>
                            </table>
                          `
                          : ""
                      }

                      <!-- CUSTOMER REPLY -->

                      ${
                        customerEmail ||
                        replyTo
                          ? `
                            <table
                              width="100%"
                              cellpadding="0"
                              cellspacing="0"
                              border="0"
                              style="
                                width: 100%;
                                margin-top: 20px;
                                border: 1px solid #bfdbfe;
                                border-radius: 20px;
                                background: #eff6ff;
                              "
                            >
                              <tr>
                                <td
                                  style="
                                    padding: 18px 22px;
                                  "
                                >
                                  <div
                                    style="
                                      font-size: 10px;
                                      line-height: 14px;
                                      font-weight: 800;
                                      text-transform: uppercase;
                                      letter-spacing: 1.2px;
                                      color: #2563eb;
                                    "
                                  >
                                    Customer Contact
                                  </div>

                                  <div
                                    style="
                                      margin-top: 6px;
                                      font-size: 14px;
                                      line-height: 20px;
                                      font-weight: 700;
                                      color: #0b1f44;
                                    "
                                  >
                                    ${escapeHtml(
                                      customerEmail ||
                                        replyTo ||
                                        ""
                                    )}
                                  </div>

                                  <div
                                    style="
                                      margin-top: 4px;
                                      font-size: 11px;
                                      line-height: 16px;
                                      color: #64748b;
                                    "
                                  >
                                    You can reply directly to the customer
                                    from this email
                                  </div>
                                </td>
                              </tr>
                            </table>
                          `
                          : ""
                      }

                      <!-- FOOTER -->

                      <table
                        width="100%"
                        cellpadding="0"
                        cellspacing="0"
                        border="0"
                        style="
                          margin-top: 26px;
                        "
                      >
                        <tr>
                          <td
                            align="center"
                            style="
                              padding-top: 22px;
                              border-top: 1px solid #dfe6ef;
                            "
                          >
                            <div
                              style="
                                font-size: 18px;
                                line-height: 22px;
                                font-weight: 800;
                                color: #0b1f44;
                              "
                            >
                              Via Blue
                            </div>

                            <div
                              style="
                                margin-top: 4px;
                                font-size: 11px;
                                line-height: 16px;
                                color: #64748b;
                              "
                            >
                              Tours & Transfers in Egypt
                            </div>

                            <div
                              style="
                                margin-top: 4px;
                                font-size: 10px;
                                line-height: 15px;
                                color: #94a3b8;
                              "
                            >
                              viabluetours.com
                            </div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    const resend = getResendClient();
    if (!resend) {
      console.error("Booking email service is not configured.");
      return Response.json(
        { success: false, error: "Booking email service is temporarily unavailable." },
        { status: 503 },
      );
    }

    const { error } =
      await resend.emails.send({
        from:
          "Via Blue Bookings <booking@viabluetours.com>",
        to: ["viabluetours@gmail.com"],
        subject: validSubject,
        html: emailHtml,
        ...(passportAttachments.length > 0 ? { attachments: passportAttachments } : {}),
        ...(validCustomerEmail
          ? {
              replyTo: validCustomerEmail,
            }
          : {}),
      });

    if (error) {
      console.error("Booking notification email failed to send.");

      return Response.json(
        {
          success: false,
          error: "Failed to send booking notification. Please try again later.",
        },
        {
          status: 500,
        }
      );
    }

    let bookingSaved = false;

    const bookingReference =
      `VB-${new Date().getFullYear()}-${crypto
        .randomUUID()
        .slice(0, 8)
        .toUpperCase()}`;

    const supabaseAdmin =
      createSupabaseAdminClient();

    if (supabaseAdmin) {
      const { error: bookingSaveError } =
        await supabaseAdmin
          .from("booking_requests")
          .insert({
            reference_code:
              bookingReference,
            booking_type:
              bookingType,
            booking_name:
              bookingName,
            customer_name:
              customerName || null,
            user_id:
              authenticatedUserId,
            customer_email:
              validCustomerEmail || null,
            customer_whatsapp:
              customerWhatsApp ||
              null,
            trip_date:
              tripDate || null,
            pickup_time:
              pickupTime || null,
            total_price:
              originalEurValue !== null && Number.isFinite(originalEurValue) ? originalEurValue : priceValue || null,
            notes:
              notesValue || null,
            status:
              "received",
            fields,
            source_subject: validSubject,
          });

      if (bookingSaveError) {
        console.error("Booking request could not be saved to the database.");
      } else {
        bookingSaved = true;
      }
    } else {
      console.warn(
        "Booking database save skipped because SUPABASE_SERVICE_ROLE_KEY is not configured"
      );
    }

    let customerEmailSent = false;

    if (validCustomerEmail) {
      const isPolishEmail = customerLocale === "pl";
      const customerEmailHtml = `<!DOCTYPE html>
<html lang="${isPolishEmail ? "pl" : "en"}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${isPolishEmail ? "Otrzymaliśmy Twoje zgłoszenie rezerwacji - Via Blue" : "We Received Your Booking Request - Via Blue"}</title>
</head>
<body style="margin:0;padding:0;background:#eef3f8;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background:#eef3f8;"><tr>
<td align="center" style="padding:34px 14px;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:680px;background:#ffffff;border-radius:26px;overflow:hidden;box-shadow:0 20px 60px rgba(15,23,42,0.10);">
<tr><td style="background:linear-gradient(135deg,#071b3d 0%,#0b2b5c 100%);padding:34px 32px 30px 32px;color:#ffffff;">
<div style="font-size:10px;line-height:14px;font-weight:800;letter-spacing:2.8px;text-transform:uppercase;color:#fb923c;">VIA BLUE</div>
<div style="margin-top:4px;font-size:11px;line-height:15px;color:#cbd5e1;">${isPolishEmail ? "Wycieczki i transfery w Egipcie" : "Tours &amp; Transfers in Egypt"}</div>
<div style="margin-top:28px;font-size:30px;line-height:36px;font-weight:800;color:#ffffff;">${isPolishEmail ? "Otrzymaliśmy zgłoszenie rezerwacji" : "Booking Request Received"}</div>
<div style="margin-top:7px;font-size:13px;line-height:20px;color:#bfdbfe;">${isPolishEmail ? "Dziękujemy za wybór Via Blue" : "Thank you for choosing Via Blue"}</div>
</td></tr>
<tr><td style="height:5px;background:#f97316;font-size:0;line-height:0;">&nbsp;</td></tr>
<tr><td style="padding:28px;background:#f8fafc;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #dbe4ef;border-radius:20px;background:#ffffff;"><tr><td style="padding:22px;">
<div style="font-size:11px;line-height:16px;font-weight:800;text-transform:uppercase;letter-spacing:1.3px;color:#f97316;">${isPolishEmail ? "Witaj" : "Hello"} ${escapeHtml(customerName || (isPolishEmail ? "Gościu" : "Guest"))}</div>
<div style="margin-top:9px;font-size:15px;line-height:24px;color:#334155;">${isPolishEmail ? "Pomyślnie otrzymaliśmy Twoje zgłoszenie rezerwacji dotyczące" : "We have successfully received your booking request for"} <strong style="color:#0b1f44;">${escapeHtml(customerBookingName)}</strong></div>
</td></tr></table>
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:18px;border:1px solid #e2e8f0;border-radius:20px;background:#ffffff;"><tr><td style="padding:20px 22px;">
<div style="font-size:10px;line-height:14px;font-weight:800;text-transform:uppercase;letter-spacing:1.2px;color:#0b2b5c;">${isPolishEmail ? "Co dalej?" : "What happens next"}</div>
<div style="margin-top:10px;font-size:13px;line-height:24px;color:#475569;">${isPolishEmail ? "Nasz zespół sprawdzi Twoje zgłoszenie i dostępność<br />Wkrótce skontaktujemy się z Tobą, aby potwierdzić szczegóły<br />Jeśli będziemy potrzebować dodatkowych informacji, skontaktujemy się z Tobą na podane dane" : "Our team will review your request and availability<br />We will contact you shortly to confirm the details<br />If we need anything else, we will contact you using the information you provided"}</div>
</td></tr></table>
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:18px;border:1px solid #fed7aa;border-radius:20px;background:#fffaf5;"><tr><td style="padding:20px 22px;">
<div style="font-size:10px;line-height:14px;font-weight:800;text-transform:uppercase;letter-spacing:1.2px;color:#ea580c;">${isPolishEmail ? "Ważne" : "Important"}</div>
<div style="margin-top:8px;font-size:12px;line-height:20px;color:#7c2d12;">${isPolishEmail ? "Ta wiadomość potwierdza otrzymanie zgłoszenia. Nie jest to jeszcze ostateczne potwierdzenie rezerwacji." : "This email confirms that we received your request. It is not the final booking confirmation yet"}</div>
</td></tr></table>
<div style="margin-top:26px;text-align:center;font-size:13px;line-height:21px;color:#64748b;">${isPolishEmail ? "Dziękujemy za wybór <strong style=\"color:#0b1f44;\">Via Blue</strong><br />Z przyjemnością powitamy Cię w Egipcie" : "Thank you for choosing <strong style=\"color:#0b1f44;\">Via Blue</strong><br />We look forward to welcoming you in Egypt"}</div>
<div style="margin-top:22px;text-align:center;font-size:10px;line-height:15px;color:#94a3b8;">viabluetours.com</div>
</td></tr></table></td></tr></table></body></html>`;

      const { error: customerError } =
        await resend.emails.send({
          from:
            "Via Blue <booking@viabluetours.com>",
          to: [validCustomerEmail],
          subject:
            isPolishEmail ? "Otrzymaliśmy Twoje zgłoszenie rezerwacji - Via Blue" : "We Received Your Booking Request - Via Blue",
          html: customerEmailHtml,
          replyTo: "viabluetours@gmail.com",
        });

      if (customerError) {
        console.error("Customer booking confirmation email failed to send.");
      } else {
        customerEmailSent = true;
      }
    }

    return Response.json({
      success: true,
      customerEmailSent,
      bookingSaved,
      bookingReference,
    });
  } catch (error) {
    console.error("Unexpected booking API failure.");

    return Response.json(
      {
        success: false,
        error: "Failed to process your booking request. Please try again later.",
      },
      {
        status: 500,
      }
    );
  }
}