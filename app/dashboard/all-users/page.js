"use client";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaEllipsisV } from "react-icons/fa";
import Pagination from "@/components/Pagination";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";

export default function AllUsersPage() {
  const [me, setMe] = useState(null);
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);

  useEffect(() => {
    apiFetch("/api/users/me", { auth: true }).then((d) => setMe(d.user)).catch(() => setMe({}));
  }, []);

  const load = useCallback(() => {
    if (!me || me.role !== "admin") return;
    setData(null);
    const q = filter === "all" ? "" : `status=${filter}&`;
    apiFetch(`/api/users?${q}page=${page}&limit=10`, { auth: true })
      .then(setData).catch((e) => { toast.error(e.message); setData({ users: [], totalPages: 1 }); });
  }, [me, filter, page]);
  useEffect(load, [load]);

  async function act(user, kind, value) {
    try {
      await apiFetch(`/api/users/${user.id}/${kind}`, { method: "PATCH", auth: true, body: { [kind]: value } });
      toast.success(kind === "status" ? `User ${value === "blocked" ? "blocked" : "unblocked"}` : `Role changed to ${value}`);
      load();
    } catch (e) { toast.error(e.message); }
  }

  if (!me) return <LoadingSpinner />;
  if (me.role !== "admin") return <EmptyState title="Not allowed" text="Only admins can view and manage all users." />;
  return (
    <div>
      <h1 className="text-2xl font-bold">All Users</h1>
      <div className="flex gap-1 mt-5">
        {[["all", "All"], ["active", "Active"], ["blocked", "Blocked"]].map(([v, label]) => (
          <button key={v} onClick={() => { setFilter(v); setPage(1); }}
            className={`btn btn-sm ${filter === v ? "bg-[#B91C1C] text-white border-none" : "bg-white border"}`}>{label}</button>
        ))}
      </div>
      <div className="mt-5">
        {data === null ? <LoadingSpinner />
          : data.users.length === 0 ? <EmptyState title="No users found" />
          : <>
            <div className="card-box overflow-x-auto">
              <table className="table w-full min-w-[680px]">
                <thead><tr className="bg-[#FAF7F2]"><th>User</th><th>Email</th><th>Role</th><th>Status</th><th className="text-right">Action</th></tr></thead>
                <tbody>
                  {data.users.map((u) => (
                    <tr key={u.id}>
                      <td><div className="flex items-center gap-3">
                        {u.image
                          ? <img src={u.image} alt={u.name} className="w-10 h-10 rounded-full object-cover border" />
                          : <span className="w-10 h-10 rounded-full bg-red-50 text-[#B91C1C] flex items-center justify-center font-bold">{u.name?.[0]?.toUpperCase() || "U"}</span>}
                        <span className="font-medium">{u.name}</span>
                      </div></td>
                      <td>{u.email}</td>
                      <td className="capitalize">{u.role}</td>
                      <td><StatusBadge status={u.status} /></td>
                      <td className="text-right">
                        <div className="dropdown dropdown-end">
                          <div tabIndex={0} role="button" className="btn btn-xs bg-white border" aria-label="User actions"><FaEllipsisV /></div>
                          <ul tabIndex={0} className="dropdown-content menu bg-white rounded-lg shadow-lg border w-48 p-2 z-50 text-left">
                            {u.status === "blocked"
                              ? <li><button onClick={() => act(u, "status", "active")}>Unblock</button></li>
                              : <li><button onClick={() => act(u, "status", "blocked")}>Block</button></li>}
                            <li><button onClick={() => act(u, "role", "volunteer")}>Make Volunteer</button></li>
                            <li><button onClick={() => act(u, "role", "admin")}>Make Admin</button></li>
                          </ul>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={page} totalPages={data.totalPages} onPage={setPage} />
          </>}
      </div>
    </div>
  );
}
