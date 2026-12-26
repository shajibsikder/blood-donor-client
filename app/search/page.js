"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaSearch, FaPrint, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import GeoSelects from "@/components/GeoSelects";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import { apiFetch } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/constants";

export default function SearchPage() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [donors, setDonors] = useState(null); // null = not searched yet
  const [loading, setLoading] = useState(false);

  async function search(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const q = new URLSearchParams();
      if (bloodGroup) q.set("bloodGroup", bloodGroup);
      if (district) q.set("district", district);
      if (upazila) q.set("upazila", upazila);
      const data = await apiFetch(`/api/donors/search?${q.toString()}`);
      setDonors(data.donors || []);
    } catch (err) { toast.error(err.message); setDonors([]); }
    setLoading(false);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold">Search Donors</h1>
      <p className="text-gray-500 mt-1">Choose a blood group and area, then press Search.</p>

      <form onSubmit={search} className="card-box p-5 mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end no-print">
        <div>
          <label className="label-text2">Blood group</label>
          <select className="select-field" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)}>
            <option value="">All groups</option>
            {BLOOD_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <GeoSelects district={district} upazila={upazila} onDistrict={setDistrict} onUpazila={setUpazila} required={false} />
        <button className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none" disabled={loading}>
          <FaSearch /> {loading ? "Searching..." : "Search"}
        </button>
      </form>

      <div className="mt-7">
        {loading ? <LoadingSpinner text="Searching donors..." />
          : donors === null ? (
            <EmptyState title="No search yet" text="Pick a blood group and area above to find donors near the patient." />
          ) : donors.length === 0 ? (
            <EmptyState title="No donors found" text="Try a nearby district, or post a donation request so donors can respond." />
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <p className="font-semibold">{donors.length} donor{donors.length === 1 ? "" : "s"} found</p>
                <button onClick={() => window.print()} className="btn btn-sm bg-white border border-gray-300 no-print">
                  <FaPrint /> Download / Print PDF
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {donors.map((d) => (
                  <div key={d.id || d.email} className="card-box p-5 flex gap-4 h-full">
                    {d.image
                      ? <img src={d.image} alt={d.name} className="w-16 h-16 rounded-full object-cover border shrink-0" />
                      : <span className="w-16 h-16 rounded-full bg-red-50 text-[#B91C1C] flex items-center justify-center font-bold text-xl shrink-0">
                          {d.name?.split(" ").map((x) => x[0]).slice(0, 2).join("").toUpperCase() || "D"}
                        </span>}
                    <div className="min-w-0">
                      <p className="font-semibold flex items-center gap-2 flex-wrap">{d.name}
                        <span className="bg-[#B91C1C] text-white text-xs font-bold px-2 py-0.5 rounded">{d.bloodGroup}</span>
                      </p>
                      <p className="text-sm text-gray-600 flex items-center gap-1.5 mt-1.5"><FaMapMarkerAlt className="text-[#B91C1C] shrink-0" />{d.upazila}, {d.district}</p>
                      <p className="text-sm text-gray-600 flex items-center gap-1.5 mt-1 break-all"><FaEnvelope className="text-[#B91C1C] shrink-0" />{d.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
      </div>
    </div>
  );
}
