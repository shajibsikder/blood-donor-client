"use client";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaEye, FaEdit, FaTrash, FaCheck, FaBan } from "react-icons/fa";
import StatusBadge from "./StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatDate, STATUSES } from "@/lib/constants";

// Shared table. Props decide which actions are visible:
// canEdit / canDelete (owner or admin), canFinish (done/cancel when inprogress),
// statusOnly (volunteer: change status from a dropdown, nothing else).
export default function RequestsTable({ requests, canEdit = false, canDelete = false, canFinish = false, statusOnly = false, onChanged }) {
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  async function changeStatus(id, status) {
    setBusy(true);
    try {
      await apiFetch(`/api/donation-requests/${id}/status`, { method: "PATCH", auth: true, body: { status } });
      toast.success(`Request marked ${status}`);
      onChanged?.();
    } catch (e) { toast.error(e.message); }
    setBusy(false);
  }
  async function doDelete() {
    setBusy(true);
    try {
      await apiFetch(`/api/donation-requests/${deleteTarget._id}`, { method: "DELETE", auth: true });
      toast.success("Request deleted");
      setDeleteTarget(null);
      onChanged?.();
    } catch (e) { toast.error(e.message); }
    setBusy(false);
  }
  return (
    <div className="card-box overflow-x-auto">
      <table className="table w-full min-w-[760px]">
        <thead><tr className="bg-[#FAF7F2]">
          <th>Recipient</th><th>Location</th><th>Date</th><th>Time</th>
          <th>Blood</th><th>Status</th><th>Donor</th><th className="text-right">Actions</th>
        </tr></thead>
        <tbody>
          {requests.map((r) => (
            <tr key={r._id}>
              <td className="font-medium">{r.recipientName}</td>
              <td>{r.recipientUpazila}, {r.recipientDistrict}</td>
              <td className="whitespace-nowrap">{formatDate(r.donationDate)}</td>
              <td>{r.donationTime}</td>
              <td><span className="bg-red-100 text-[#B91C1C] font-bold px-2 py-0.5 rounded text-xs">{r.bloodGroup}</span></td>
              <td><StatusBadge status={r.donationStatus} /></td>
              <td className="text-sm">
                {r.donationStatus === "inprogress" && r.donorName
                  ? <>{r.donorName}<br /><span className="text-gray-500 text-xs">{r.donorEmail}</span></>
                  : <span className="text-gray-400">-</span>}
              </td>
              <td>
                <div className="flex items-center justify-end gap-1">
                  <Link href={`/donation-requests/${r._id}`} title="View" className="btn btn-xs bg-white border"><FaEye /></Link>
                  {canEdit && <Link href={`/dashboard/edit-donation-request/${r._id}`} title="Edit" className="btn btn-xs bg-white border"><FaEdit /></Link>}
                  {canDelete && <button title="Delete" className="btn btn-xs bg-white border text-[#B91C1C]" onClick={() => setDeleteTarget(r)}><FaTrash /></button>}
                  {canFinish && r.donationStatus === "inprogress" && (<>
                    <button title="Mark done" disabled={busy} className="btn btn-xs bg-green-600 text-white border-none" onClick={() => changeStatus(r._id, "done")}><FaCheck /> Done</button>
                    <button title="Cancel" disabled={busy} className="btn btn-xs bg-gray-600 text-white border-none" onClick={() => changeStatus(r._id, "canceled")}><FaBan /> Cancel</button>
                  </>)}
                  {statusOnly && (
                    <select className="select select-bordered select-xs rounded-lg" value={r.donationStatus} disabled={busy}
                      onChange={(e) => changeStatus(r._id, e.target.value)}>
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full">
            <h3 className="font-bold text-lg">Delete this request?</h3>
            <p className="text-sm text-gray-600 mt-2">The request for {deleteTarget.recipientName} will be removed permanently.</p>
            <div className="flex justify-end gap-2 mt-5">
              <button className="btn btn-sm bg-white border" onClick={() => setDeleteTarget(null)}>Keep</button>
              <button className="btn btn-sm bg-[#B91C1C] text-white border-none" disabled={busy} onClick={doDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
