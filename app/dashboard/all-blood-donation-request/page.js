"use client";
import { useCallback, useEffect, useState } from "react";
import RequestsTable from "@/components/RequestsTable";
import Pagination from "@/components/Pagination";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import { apiFetch } from "@/lib/api";
import { STATUSES } from "@/lib/constants";

export default function AllRequestsPage() {
  const [me, setMe] = useState(null);
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);

  useEffect(() => {
    apiFetch("/api/users/me", { auth: true }).then((d) => setMe(d.user)).catch(() => setMe({}));
  }, []);

  const load = useCallback(() => {
    if (!me || (me.role !== "admin" && me.role !== "volunteer")) return;
    setData(null);
    const q = status === "all" ? "" : `status=${status}&`;
    apiFetch(`/api/donation-requests?${q}page=${page}&limit=10`, { auth: true })
      .then(setData).catch(() => setData({ requests: [], totalPages: 1 }));
  }, [me, status, page]);
  useEffect(load, [load]);

  if (!me) return <LoadingSpinner />;
  if (me.role !== "admin" && me.role !== "volunteer") {
    return <EmptyState title="Not allowed" text="Only admins and volunteers can view all donation requests." />;
  }
  const isAdmin = me.role === "admin";
  return (
    <div>
      <h1 className="text-2xl font-bold">All Blood Donation Requests</h1>
      <p className="text-gray-500 text-sm mt-1">
        {isAdmin ? "You can edit, delete, and update the status of any request." : "As a volunteer you can update request status."}
      </p>
      <div className="flex flex-wrap gap-1 mt-5">
        {["all", ...STATUSES].map((s) => (
          <button key={s} onClick={() => { setStatus(s); setPage(1); }}
            className={`btn btn-sm capitalize ${status === s ? "bg-[#B91C1C] text-white border-none" : "bg-white border"}`}>{s}</button>
        ))}
      </div>
      <div className="mt-5">
        {data === null ? <LoadingSpinner />
          : data.requests.length === 0 ? <EmptyState title="No requests found" text="No donation requests match this filter." />
          : <>
              <RequestsTable requests={data.requests}
                canEdit={isAdmin} canDelete={isAdmin} canFinish={isAdmin}
                statusOnly={!isAdmin} onChanged={load} />
              <Pagination page={page} totalPages={data.totalPages} onPage={setPage} />
            </>}
      </div>
    </div>
  );
}
