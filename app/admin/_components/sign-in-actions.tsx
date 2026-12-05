"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth/client";
import { ADMIN_ROUTES } from "@/lib/site";
import { Button } from "./button";

// Started from the browser: the OAuth state cookie has to be set on this origin, through the /api/auth proxy.
export function GitHubSignInButton() {
  const [isRedirecting, setIsRedirecting] = useState(false);
  return (
    <Button
      tone="primary"
      disabled={isRedirecting}
      onClick={() => {
        setIsRedirecting(true);
        authClient.signIn.social({ provider: "github", callbackURL: ADMIN_ROUTES.projects });
      }}
    >
      {isRedirecting ? "Opening GitHub…" : "Continue with GitHub"}
    </Button>
  );
}

export function SignOutButton({ className }: { className?: string }) {
  const router = useRouter();
  return (
    <Button
      tone="quiet"
      className={className}
      onClick={async () => {
        await authClient.signOut();
        router.refresh();
      }}
    >
      Sign out
    </Button>
  );
}
