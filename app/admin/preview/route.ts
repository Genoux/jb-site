import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";

export async function GET() {
  await requireAdmin();
  (await draftMode()).enable();
  redirect("/");
}
