import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { sql } from "@/lib/db";
import { ADMIN_ROUTES } from "@/lib/site";
import { auth } from "./server";

// GitHub's numeric account id, not the login: a login can be renamed and then claimed by someone else.
const ADMIN_GITHUB_ID = "9342798";

/**
 * Neon Auth lets anyone sign in with GitHub, so a session alone grants nothing: only the session whose GitHub
 * account is the site owner's counts as the admin. Every admin page and server action checks this itself;
 * server actions are public endpoints, so a guard in a layout or the proxy would not cover them.
 */
export const getAdmin = cache(async () => {
  const { data: session } = await auth.getSession();
  if (!session?.user) return null;
  const [ownerAccount] = await sql`
    select 1 from neon_auth.account
    where "userId" = ${session.user.id} and "providerId" = 'github' and "accountId" = ${ADMIN_GITHUB_ID}`;
  return ownerAccount ? session.user : null;
});

export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect(ADMIN_ROUTES.signIn);
  return admin;
}
