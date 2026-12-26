"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import LoadingSpinner from "./LoadingSpinner";

// Shows a spinner while the session is loading (e.g. after a page reload)
// and only redirects once we know there is really no session.
export default function AuthGuard({ children }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  useEffect(() => {
    if (!isPending && !session) router.replace("/login");
  }, [isPending, session, router]);
  if (isPending) return <LoadingSpinner text="Checking your session..." />;
  if (!session) return <LoadingSpinner text="Redirecting to login..." />;
  return children;
}
