// lib/auth.ts
import { auth } from "@clerk/nextjs/server";

export async function getUserRole() {
  const { userId, sessionClaims } = await auth();
  const role = (sessionClaims?.metadata as { role?: string })?.role;
  const currentUserId = userId;
  return [role, currentUserId];
}
