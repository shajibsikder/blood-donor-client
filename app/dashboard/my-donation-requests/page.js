"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import RequestsTable from "@/components/RequestsTable";
import Pagination from "@/components/Pagination";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import { apiFetch } from "@/lib/api";
import { STATUSES } from "@/lib/constants";

export default function MyRequestsPage() {
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);

  const load = useCallback(() => {
    setData(null);
    const q = status === "all" ? "" : `status=${status}&`;
    apiFetch(`/api/donation-requests/my?${q}page=${page}&limit=10`, { auth: true })
      .then(setData).catch(() => setData({ requests: [], totalPages: 1 }));
  }, [status, page]);
  useEffect(load, [load]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">My Donation Requests</h1>
        <Link href="/dashboard/create-donation-request" className="btn btn-sm bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none">Create Request</Link>
      </div>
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
              <RequestsTable requests={data.requests} canEdit canDelete canFinish onChanged={load} />
              <Pagination page={page} totalPages={data.totalPages} onPage={setPage} />
            </>}
      </div>
    </div>
  );
}
