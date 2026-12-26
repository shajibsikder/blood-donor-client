"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import GeoSelects from "@/components/GeoSelects";
import LoadingSpinner from "@/components/LoadingSpinner";
import { apiFetch } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/constants";

export default function ProfilePage() {
  const [saved, setSaved] = useState(null);
  const [form, setForm] = useState(null);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    apiFetch("/api/users/me", { auth: true }).then((d) => {
      setSaved(d.user);
      setForm({ name: d.user.name || "", bloodGroup: d.user.bloodGroup || "", district: d.user.district || "", upazila: d.user.upazila || "" });
    }).catch((e) => toast.error(e.message));
  }, []);

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const d = await apiFetch("/api/users/me", { method: "PATCH", auth: true, body: form });
      const user = d.user || { ...saved, ...form };
      setSaved(user);
      setForm({ name: user.name || "", bloodGroup: user.bloodGroup || "", district: user.district || "", upazila: user.upazila || "" });
      setEditing(false);
      toast.success("Profile updated.");
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  }
  function cancel() {
    setForm({ name: saved.name || "", bloodGroup: saved.bloodGroup || "", district: saved.district || "", upazila: saved.upazila || "" });
    setEditing(false);
  }

  if (!saved || !form) return <LoadingSpinner />;
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold">My Profile</h1>
      {(!saved.bloodGroup || !saved.district || !saved.upazila) && (
        <p className="mt-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-sm px-4 py-3">
          Please complete your blood group, district and upazila below so patients can find you in donor search.
        </p>
      )}
      <form onSubmit={save} className="card-box p-6 mt-6">
        <div className="flex items-center gap-4">
          {saved.image
            ? <img src={saved.image} alt={saved.name} className="w-20 h-20 rounded-full object-cover border" />
            : <span className="w-20 h-20 rounded-full bg-red-50 text-[#B91C1C] flex items-center justify-center font-bold text-3xl">{saved.name?.[0]?.toUpperCase() || "U"}</span>}
          <div>
            <p className="font-bold text-lg">{saved.name}</p>
            <p className="text-sm text-gray-500">{saved.email}</p>
            <span className="inline-block mt-1 bg-red-50 text-[#B91C1C] text-xs font-bold px-2 py-0.5 rounded capitalize">{saved.role}</span>
            {saved.bloodGroup && <span className="inline-block mt-1 ml-1 bg-[#B91C1C] text-white text-xs font-bold px-2 py-0.5 rounded">{saved.bloodGroup}</span>}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4 mt-7">
          <div><label className="label-text2">Name</label>
            <input className="input-field" required disabled={!editing} value={form.name} onChange={(e) => set("name", e.target.value)} /></div>
          <div><label className="label-text2">Email (cannot be changed)</label>
            <input className="input-field bg-gray-50" readOnly value={saved.email || ""} /></div>
          <div><label className="label-text2">Blood group</label>
            <select className="select-field" disabled={!editing} value={form.bloodGroup} onChange={(e) => set("bloodGroup", e.target.value)}>
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select></div>
          <div className="hidden sm:block" />
          <GeoSelects district={form.district} upazila={form.upazila} disabled={!editing}
            onDistrict={(v) => set("district", v)} onUpazila={(v) => set("upazila", v)} />
        </div>
        <div className="flex gap-2 mt-7">
          {!editing
            ? <button type="button" onClick={() => setEditing(true)} className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none">Edit Profile</button>
            : <>
                <button className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none" disabled={busy}>{busy ? "Saving..." : "Save"}</button>
                <button type="button" onClick={cancel} className="btn bg-white border border-gray-300">Cancel</button>
              </>}
        </div>
      </form>
    </div>
  );
}
