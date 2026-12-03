import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { createSupabaseAdminClient } from "@/lib/supabaseAdmin";

function hashSecret(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const adminPassword = process.env.ADMIN_DASHBOARD_PASSWORD;
  const cookieValue = (await cookies()).get("via_blue_admin")?.value;

  if (!adminPassword || cookieValue !== hashSecret(adminPassword)) {
    return Response.json({ success: false, error: "Unauthorized." }, { status: 401 });
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return Response.json({ success: false, error: "Booking database is not configured." }, { status: 503 });
  }

  const { id } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return Response.json({ success: false, error: "Invalid booking reference." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("booking_requests")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("Admin booking deletion failed:", error.message);
    return Response.json({ success: false, error: "Could not delete this booking. Please try again." }, { status: 500 });
  }

  if (!data) {
    return Response.json({ success: false, error: "Booking not found. It may already have been deleted." }, { status: 404 });
  }

  return Response.json({ success: true, deletedId: data.id });
}
