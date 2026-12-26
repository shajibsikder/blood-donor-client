"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import GeoSelects from "@/components/GeoSelects";
import { signUp } from "@/lib/auth-client";
import { BLOOD_GROUPS } from "@/lib/constants";
import GoogleButton from "@/components/GoogleButton";

const IMAGEBB_KEY = process.env.NEXT_PUBLIC_IMAGEBB_API_KEY;

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", bloodGroup: "", district: "", upazila: "" });
  const [avatar, setAvatar] = useState(null);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  async function uploadAvatar() {
    if (!avatar || !IMAGEBB_KEY) return undefined;
    const body = new FormData();
    body.append("image", avatar);
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMAGEBB_KEY}`, { method: "POST", body });
    const data = await res.json();
    if (!res.ok || !data?.data?.url) throw new Error("Avatar upload failed. Try a smaller image.");
    return data.data.url;
  }

  async function submit(e) {
    e.preventDefault();
    if (form.password.length < 6) return toast.error("Password must be at least 6 characters.");
    if (form.password !== form.confirm) return toast.error("Passwords do not match.");
    if (!form.bloodGroup || !form.district || !form.upazila) return toast.error("Please select blood group, district and upazila.");
    setBusy(true);
    try {
      const image = await uploadAvatar();
      const { error } = await signUp.email({
        name: form.name, email: form.email, password: form.password, image,
        bloodGroup: form.bloodGroup, district: form.district, upazila: form.upazila,
      });
      if (error) throw new Error(error.message || "Registration failed.");
      toast.success("Registration successful. Welcome to RoktoSetu!");
      router.push("/dashboard");
      router.refresh();
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="card-box p-7">
        <h1 className="text-2xl font-bold">Join as a Donor</h1>
        <p className="text-sm text-gray-500 mt-1">Create your account so patients near you can find you.</p>
        <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4 mt-6">
          <div><label className="label-text2">Full name *</label>
            <input required className="input-field" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" /></div>
          <div><label className="label-text2">Email *</label>
            <input type="email" required className="input-field" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" /></div>
          <div className="sm:col-span-2"><label className="label-text2">Avatar photo</label>
            <input type="file" accept="image/*" className="file-input file-input-bordered w-full rounded-lg bg-white"
              onChange={(e) => setAvatar(e.target.files?.[0] || null)} />
            {!IMAGEBB_KEY && <p className="text-xs text-amber-700 mt-1">Note: avatar upload is not configured yet (NEXT_PUBLIC_IMAGEBB_API_KEY missing), so you can register without a photo.</p>}
          </div>
          <div><label className="label-text2">Blood group *</label>
            <select required className="select-field" value={form.bloodGroup} onChange={(e) => set("bloodGroup", e.target.value)}>
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select></div>
          <div className="hidden sm:block" />
          <GeoSelects district={form.district} upazila={form.upazila}
            onDistrict={(v) => set("district", v)} onUpazila={(v) => set("upazila", v)} />
          <div><label className="label-text2">Password *</label>
            <input type="password" required className="input-field" value={form.password} onChange={(e) => set("password", e.target.value)} placeholder="At least 6 characters" /></div>
          <div><label className="label-text2">Confirm password *</label>
            <input type="password" required className="input-field" value={form.confirm} onChange={(e) => set("confirm", e.target.value)} placeholder="Type it again" /></div>
          <div className="sm:col-span-2">
            <button className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none w-full" disabled={busy}>
              {busy ? "Creating account..." : "Register"}
            </button>
          </div>
        </form>
        <GoogleButton />
        <p className="text-sm text-center mt-5">Already have an account? <Link href="/login" className="text-[#B91C1C] font-semibold">Login</Link></p>
      </div>
    </div>
  );
}
