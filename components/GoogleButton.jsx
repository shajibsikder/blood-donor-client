"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaGoogle } from "react-icons/fa";
import { signIn } from "@/lib/auth-client";

export default function GoogleButton() {
  const [busy, setBusy] = useState(false);

  async function go() {
    setBusy(true);
    const { error } = await signIn.social({
      provider: "google",
      callbackURL: "/dashboard/profile",
    });
    if (error) {
      setBusy(false);
      toast.error(error.message || "Google sign-in failed. Please try again.");
    }
  }

  return (
    <>
      <div className="divider text-xs text-gray-400 my-5">OR</div>
      <button
        type="button"
        onClick={go}
        disabled={busy}
        className="btn w-full bg-white hover:bg-gray-50 text-gray-800 border border-gray-300"
      >
        <FaGoogle className="text-[#B91C1C]" />
        {busy ? "Opening Google..." : "Continue with Google"}
      </button>
    </>
  );
}
