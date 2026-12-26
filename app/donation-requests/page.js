"use client";
import { useEffect, useState } from "react";
import RequestCard from "@/components/RequestCard";
import Pagination from "@/components/Pagination";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import { apiFetch } from "@/lib/api";

export default function DonationRequestsPage() {
  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    setData(null);
    apiFetch(`/api/donation-requests/pending?page=${page}&limit=9`)
      .then(setData).catch((e) => { setError(e.message); setData({ requests: [] }); });
  }, [page]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold">Donation Requests</h1>
      <p className="text-gray-500 mt-1">Pending requests waiting for a donor. Open one to respond.</p>
      <div className="mt-7">
        {data === null ? <LoadingSpinner />
          : error ? <EmptyState title="Could not load requests" text={error} />
          : data.requests.length === 0 ? <EmptyState title="No pending requests" text="There are no pending requests right now." />
          : <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {data.requests.map((r) => <RequestCard key={r._id} r={r} />)}
              </div>
              <Pagination page={page} totalPages={data.totalPages} onPage={setPage} />
            </>}
      </div>
    </div>
  );
}
