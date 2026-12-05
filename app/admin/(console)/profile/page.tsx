import { requireAdmin } from "@/lib/auth/admin";
import { getProfile } from "@/lib/profile";
import { PageHeader } from "../../_components/page-header";
import { ProfileForm } from "../../_components/profile-form";

export default async function AdminProfile() {
  await requireAdmin();

  return (
    <main className="flex flex-col gap-6">
      <PageHeader title="Profile" description="Your links, email and CV, everywhere the site shows them." />
      <ProfileForm profile={await getProfile()} />
    </main>
  );
}
