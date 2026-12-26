"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaUsers, FaHandHoldingHeart, FaTint } from "react-icons/fa";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import RequestsTable from "@/components/RequestsTable";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/constants";

export default function DashboardHome() {
  const [me, setMe] = useState(null);
  const [recent, setRecent] = useState(null);
  const [stats, setStats] = useState(null);
  const [range, setRange] = useState("daily");
  const [chart, setChart] = useState([]);

  useEffect(() => {
    apiFetch("/api/users/me", { auth: true }).then((d) => setMe(d.user)).catch(() => setMe({}));
  }, []);
  const isStaff = me && (me.role === "admin" || me.role === "volunteer");

  useEffect(() => {
    if (!me) return;
    if (isStaff) {
      apiFetch("/api/stats", { auth: true }).then(setStats).catch(() => setStats({}));
    } else {
      apiFetch("/api/donation-requests/recent", { auth: true })
        .then((d) => setRecent(d.requests || [])).catch(() => setRecent([]));
    }
  }, [me, isStaff]);

  useEffect(() => {
    if (!isStaff) return;
    apiFetch(`/api/stats/chart?range=${range}`, { auth: true })
      .then((d) => setChart(d.chart || [])).catch(() => setChart([]));
  }, [isStaff, range]);

  if (!me) return <LoadingSpinner />;
  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold">Welcome, {me.name || "Donor"}</h1>
      <p className="text-gray-500 text-sm mt-1 capitalize">{me.role || "donor"} dashboard</p>

      {!isStaff && (
        <div className="mt-7">
          <h2 className="text-lg font-bold mb-3">Your Recent Donation Requests</h2>
          {recent === null ? <LoadingSpinner />
            : recent.length === 0 ? <EmptyState title="No requests yet" text="Create your first donation request when someone needs blood." />
            : <RequestsTable requests={recent.slice(0, 3)} />}
          <Link href="/dashboard/my-donation-requests" className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none mt-5">
            View My All Requests
          </Link>
        </div>
      )}

      {isStaff && (
        <>
          <div className="grid sm:grid-cols-3 gap-5 mt-7">
            {[
              [FaUsers, "Total Users", stats?.totalUsers ?? "-"],
              [FaHandHoldingHeart, "Total Funding", stats ? `৳${Number(stats.totalFunding || 0).toLocaleString()}` : "-"],
              [FaTint, "Total Requests", stats?.totalRequests ?? "-"],
            ].map(([Icon, label, value]) => (
              <div key={label} className="card-box p-5 flex items-center gap-4 h-full">
                <span className="bg-red-50 text-[#B91C1C] p-3 rounded-lg"><Icon size={22} /></span>
                <div><p className="text-sm text-gray-500">{label}</p><p className="text-2xl font-extrabold">{value}</p></div>
              </div>
            ))}
          </div>

          <div className="card-box p-5 mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="font-bold text-lg">Donation Requests</h2>
              <div className="flex gap-1">
                {["daily", "weekly", "monthly"].map((r) => (
                  <button key={r} onClick={() => setRange(r)}
                    className={`btn btn-sm capitalize ${range === r ? "bg-[#B91C1C] text-white border-none" : "bg-white border"}`}>{r}</button>
                ))}
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chart}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="count" name="Requests" fill="#B91C1C" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-box p-5 mt-6">
            <h2 className="font-bold text-lg mb-3">Recent Requests</h2>
            {!stats ? <LoadingSpinner />
              : !stats.recentRequests?.length ? <p className="text-sm text-gray-500">No requests yet.</p>
              : <ul className="divide-y">
                  {stats.recentRequests.map((r) => (
                    <li key={r._id} className="py-3 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <Link href={`/donation-requests/${r._id}`} className="font-medium hover:text-[#B91C1C]">{r.recipientName}</Link>
                        <p className="text-xs text-gray-500">{r.recipientUpazila}, {r.recipientDistrict} - {formatDate(r.donationDate)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="bg-red-100 text-[#B91C1C] font-bold px-2 py-0.5 rounded text-xs">{r.bloodGroup}</span>
                        <StatusBadge status={r.donationStatus} />
                      </div>
                    </li>
                  ))}
                </ul>}
          </div>
        </>
      )}
    </div>
  );
}
