import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth/admin";
import { auth } from "@/lib/auth/server";
import { ADMIN_ROUTES } from "@/lib/site";
import { GitHubSignInButton, SignOutButton } from "../_components/sign-in-actions";

export default async function AdminSignIn() {
  if (await getAdmin()) redirect(ADMIN_ROUTES.projects);
  const { data: session } = await auth.getSession();

  return (
    <main className="flex min-h-svh items-center justify-center px-4">
      <div className="flex w-full max-w-sm flex-col gap-8 rounded-[4px] border border-line bg-cell p-8">
        <div className="flex flex-col gap-2">
          <h1 className="font-pixel text-4xl">Admin</h1>
          <p className="text-sm text-muted">
            {session?.user
              ? `Signed in as ${session.user.name}, which is not the site owner's account.`
              : "Edit the site's projects and copy."}
          </p>
        </div>
        {session?.user ? <SignOutButton /> : <GitHubSignInButton />}
      </div>
    </main>
  );
}
