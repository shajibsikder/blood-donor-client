"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { signIn } from "@/lib/auth-client";
import GoogleButton from "@/components/GoogleButton";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    const { error } = await signIn.email({ email, password });
    setBusy(false);
    if (error) return toast.error(error.message || "Login failed. Check your email and password.");
    toast.success("Welcome back!");
    router.push("/dashboard");
    router.refresh();
  }
  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="card-box p-7">
        <h1 className="text-2xl font-bold">Login</h1>
        <p className="text-sm text-gray-500 mt-1">Login to manage your requests and donations.</p>
        <form onSubmit={submit} className="space-y-4 mt-6">
          <div><label className="label-text2">Email *</label>
            <input type="email" required className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
          <div><label className="label-text2">Password *</label>
            <input type="password" required className="input-field" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" /></div>
          <button className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none w-full" disabled={busy}>
            {busy ? "Logging in..." : "Login"}
          </button>
        </form>
        <GoogleButton />
        <p className="text-sm text-center mt-5">New to RoktoSetu? <Link href="/register" className="text-[#B91C1C] font-semibold">Register as a donor</Link></p>
      </div>
    </div>
  );
}
