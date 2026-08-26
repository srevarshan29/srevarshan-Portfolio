import type { User } from "@supabase/supabase-js";
import { getAdminEmail } from "@/lib/supabase/env";

export function isAdminUser(user: User | null | undefined) {
  if (!user?.email) return false;
  const adminEmail = getAdminEmail();
  if (!adminEmail) return false;
  return user.email.toLowerCase() === adminEmail;
}
