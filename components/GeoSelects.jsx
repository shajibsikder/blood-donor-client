"use client";
import geo from "@/data/bd-geo.json";

// District select filters the upazila select.
export default function GeoSelects({ district, upazila, onDistrict, onUpazila, required = true, disabled = false }) {
  const upazilas = geo.find((g) => g.district === district)?.upazilas || [];
  return (
    <>
      <div>
        <label className="label-text2">District{required && " *"}</label>
        <select className="select-field" value={district || ""} required={required} disabled={disabled}
          onChange={(e) => { onDistrict(e.target.value); onUpazila(""); }}>
          <option value="">Select district</option>
          {geo.map((g) => <option key={g.district} value={g.district}>{g.district}</option>)}
        </select>
      </div>
      <div>
        <label className="label-text2">Upazila{required && " *"}</label>
        <select className="select-field" value={upazila || ""} required={required} disabled={disabled || !district}
          onChange={(e) => onUpazila(e.target.value)}>
          <option value="">{district ? "Select upazila" : "Select district first"}</option>
          {upazilas.map((u) => <option key={u} value={u}>{u}</option>)}
        </select>
      </div>
    </>
  );
}
