"use client";
import { SessionProvider } from "next-auth/react";

/**
 * ClientSessionProvider wraps the NextAuth SessionProvider
 * and should be used in the root layout to provide session context
 * to all descendant client components.
 */
export default function ClientSessionProvider({ children }) {
  return <SessionProvider>{children}</SessionProvider>;
}
