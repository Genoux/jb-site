// Neon Auth's blocking user.before_create hook (https://neon.com/docs/auth/guides/webhooks). GitHub OAuth has no
// "disable sign-up" switch, and the owner's account already exists, so every new account is refused. Returning
// sign-ins don't fire this event. The signature isn't checked: a refusal is safe to give any caller.
export function POST() {
  return Response.json({ allowed: false, error_message: "Sign-ups are closed.", error_code: "SIGNUP_CLOSED" });
}
