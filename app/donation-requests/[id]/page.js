"use client";
import { use, useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaTint } from "react-icons/fa";
import AuthGuard from "@/components/AuthGuard";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/constants";
import { useSession } from "@/lib/auth-client";

function Details({ id }) {
  const { data: session } = useSession();
  const [request, setRequest] = useState(null);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    apiFetch(`/api/donation-requests/${id}`, { auth: true })
      .then((d) => setRequest(d.request)).catch((e) => setError(e.message));
  }, [id]);
  useEffect(load, [load]);

  async function confirmDonate() {
    setBusy(true);
    try {
      await apiFetch(`/api/donation-requests/${id}/donate`, { method: "POST", auth: true });
      toast.success("Thank you! You are now the donor for this request.");
      setShowModal(false);
      load();
    } catch (e) { toast.error(e.message); }
    setBusy(false);
  }

  if (error) return <div className="max-w-3xl mx-auto px-4 py-10"><EmptyState title="Request not found" text={error} /></div>;
  if (!request) return <LoadingSpinner />;
  const r = request;
  const rows = [
    ["Recipient name", r.recipientName], ["Blood group", r.bloodGroup],
    ["District", r.recipientDistrict], ["Upazila", r.recipientUpazila],
    ["Hospital", r.hospitalName], ["Full address", r.fullAddress],
    ["Donation date", formatDate(r.donationDate)], ["Donation time", r.donationTime],
    ["Requested by", `${r.requesterName} (${r.requesterEmail})`],
  ];
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="card-box p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Blood needed for {r.recipientName}</h1>
            <p className="text-gray-500 text-sm mt-1">{r.hospitalName}, {r.recipientUpazila}, {r.recipientDistrict}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-[#B91C1C] text-white font-bold px-3 py-1.5 rounded-lg flex items-center gap-1"><FaTint size={13} />{r.bloodGroup}</span>
            <StatusBadge status={r.donationStatus} />
          </div>
        </div>
        <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4 mt-7">
          {rows.map(([k, v]) => (
            <div key={k}><dt className="text-xs font-semibold uppercase tracking-wide text-gray-400">{k}</dt><dd className="font-medium mt-0.5">{v || "-"}</dd></div>
          ))}
        </dl>
        {r.requestMessage && (
          <div className="bg-[#FAF7F2] border border-[#E7E0D6] rounded-lg p-4 mt-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">Message from requester</p>
            <p className="text-sm leading-relaxed">{r.requestMessage}</p>
          </div>
        )}
        {r.donationStatus === "pending" && (
          <button onClick={() => setShowModal(true)} className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none w-full mt-7">
            <FaTint /> Donate Blood
          </button>
        )}
        {r.donationStatus === "inprogress" && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-7 text-sm">
            <p className="font-semibold">A donor has already responded.</p>
            <p className="mt-1">Donor: {r.donorName} ({r.donorEmail})</p>
          </div>
        )}
        {(r.donationStatus === "done" || r.donationStatus === "canceled") && (
          <p className="text-center text-gray-500 mt-7">This request is {r.donationStatus} and no longer needs a donor.</p>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="font-bold text-lg">Confirm your donation</h3>
            <p className="text-sm text-gray-600 mt-1">You are agreeing to donate {r.bloodGroup} blood for {r.recipientName} on {formatDate(r.donationDate)} at {r.donationTime}.</p>
            <div className="space-y-3 mt-4">
              <div><label className="label-text2">Your name</label>
                <input className="input-field bg-gray-50" readOnly value={session?.user?.name || ""} /></div>
              <div><label className="label-text2">Your email</label>
                <input className="input-field bg-gray-50" readOnly value={session?.user?.email || ""} /></div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button className="btn btn-sm bg-white border" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-sm bg-[#B91C1C] text-white border-none" disabled={busy} onClick={confirmDonate}>
                {busy ? "Confirming..." : "Confirm Donation"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function RequestDetailsPage({ params }) {
  const { id } = use(params);
  return <AuthGuard><Details id={id} /></AuthGuard>;
}
