"use client";
import GeoSelects from "./GeoSelects";
import { BLOOD_GROUPS } from "@/lib/constants";

// Shared create/edit form. `form` holds all fields, `set` updates one field.
export default function RequestForm({ form, set, onSubmit, submitLabel, busy, requesterName, requesterEmail, disabled = false }) {
  return (
    <form onSubmit={onSubmit} className="card-box p-6 grid sm:grid-cols-2 gap-4">
      <div><label className="label-text2">Requester name</label>
        <input className="input-field bg-gray-50" readOnly value={requesterName || ""} /></div>
      <div><label className="label-text2">Requester email</label>
        <input className="input-field bg-gray-50" readOnly value={requesterEmail || ""} /></div>
      <div><label className="label-text2">Recipient name *</label>
        <input required className="input-field" value={form.recipientName} onChange={(e) => set("recipientName", e.target.value)} placeholder="Patient name" /></div>
      <div><label className="label-text2">Blood group *</label>
        <select required className="select-field" value={form.bloodGroup} onChange={(e) => set("bloodGroup", e.target.value)}>
          <option value="">Select blood group</option>
          {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
        </select></div>
      <GeoSelects district={form.recipientDistrict} upazila={form.recipientUpazila}
        onDistrict={(v) => set("recipientDistrict", v)} onUpazila={(v) => set("recipientUpazila", v)} />
      <div><label className="label-text2">Hospital name *</label>
        <input required className="input-field" value={form.hospitalName} onChange={(e) => set("hospitalName", e.target.value)} placeholder="Hospital / clinic name" /></div>
      <div><label className="label-text2">Full address *</label>
        <input required className="input-field" value={form.fullAddress} onChange={(e) => set("fullAddress", e.target.value)} placeholder="Ward, road, area..." /></div>
      <div><label className="label-text2">Donation date *</label>
        <input type="date" required className="input-field" value={form.donationDate} onChange={(e) => set("donationDate", e.target.value)} /></div>
      <div><label className="label-text2">Donation time *</label>
        <input type="time" required className="input-field" value={form.donationTime} onChange={(e) => set("donationTime", e.target.value)} /></div>
      <div className="sm:col-span-2"><label className="label-text2">Request message</label>
        <textarea rows={4} className="textarea textarea-bordered w-full bg-white rounded-lg" value={form.requestMessage}
          onChange={(e) => set("requestMessage", e.target.value)}
          placeholder="Why is the blood needed? Any details a donor should know?" /></div>
      <div className="sm:col-span-2">
        <button className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none w-full sm:w-auto" disabled={busy || disabled}>
          {busy ? "Please wait..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
export const EMPTY_REQUEST = {
  recipientName: "", recipientDistrict: "", recipientUpazila: "", hospitalName: "",
  fullAddress: "", bloodGroup: "", donationDate: "", donationTime: "", requestMessage: "",
};
