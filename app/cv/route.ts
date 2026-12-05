import { redirect } from "next/navigation";
import { loadProfile } from "@/lib/profile";

// A stable address for the CV, so every link to it survives a new upload.
export async function GET() {
  redirect((await loadProfile()).resumeUrl);
}
