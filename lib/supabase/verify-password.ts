import "server-only";

import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/types/database.types";

export type PasswordCheck = "ok" | "wrong-password" | "unavailable";

/**
 * Checks a password by signing in on a throwaway client, so the visitor's own
 * session cookies are never replaced. The extra session is closed right away.
 */
export async function verifyCurrentPassword(phone: string, password: string): Promise<PasswordCheck> {
  const client = createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
  // Supabase stores phone numbers without the leading "+".
  const { error } = await client.auth.signInWithPassword({
    phone: phone.startsWith("+") ? phone : `+${phone}`,
    password,
  });

  if (error) {
    return error.code === "invalid_credentials" ? "wrong-password" : "unavailable";
  }

  // "local" ends only this throwaway session, not the visitor's other devices.
  await client.auth.signOut({ scope: "local" });
  return "ok";
}
