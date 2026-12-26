"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import LoadingSpinner from "./LoadingSpinner";

// Wait for the session check before redirecting, so reloads stay logged in.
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
