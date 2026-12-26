"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaTint, FaBars, FaTimes, FaHome, FaList, FaPlusCircle, FaUser, FaUsers, FaHandHoldingHeart, FaSignOutAlt, FaArrowLeft } from "react-icons/fa";
import AuthGuard from "@/components/AuthGuard";
import { useSession, signOut } from "@/lib/auth-client";
import { apiFetch, clearToken } from "@/lib/api";

function menuFor(role) {
  const overview = ["/dashboard", "Overview", FaHome];
  const create = ["/dashboard/create-donation-request", "Create Donation Request", FaPlusCircle];
  const mine = ["/dashboard/my-donation-requests", "My Donation Requests", FaList];
  const allReq = ["/dashboard/all-blood-donation-request", "All Blood Donation Requests", FaTint];
  const allUsers = ["/dashboard/all-users", "All Users", FaUsers];
  const profile = ["/dashboard/profile", "My Profile", FaUser];
  const funding = ["/funding", "Funding", FaHandHoldingHeart];
  if (role === "admin") return [overview, allUsers, allReq, create, mine, profile, funding];
  if (role === "volunteer") return [overview, allReq, create, mine, profile, funding];
  return [overview, mine, create, profile, funding];
}

function DashboardShell({ children }) {
  const { data: session } = useSession();
  const [me, setMe] = useState(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    apiFetch("/api/users/me", { auth: true }).then((d) => setMe(d.user)).catch(() => setMe(null));
  }, []);

  async function logout() {
    await signOut(); clearToken();
    toast.success("Logged out");
    router.push("/"); router.refresh();
  }
  const role = me?.role || session?.user?.role || "donor";
  const menu = menuFor(role);
  const sidebar = (
    <div className="flex flex-col h-full">
      <Link href="/" className="flex items-center gap-2 font-bold text-xl px-5 h-16 border-b border-[#E7E0D6]">
        <span className="bg-[#B91C1C] text-white p-2 rounded-lg"><FaTint /></span>
        Rokto<span className="text-[#B91C1C] -ml-2">Setu</span>
      </Link>
      <div className="px-5 py-4 border-b border-[#E7E0D6]">
        <p className="font-semibold truncate">{me?.name || session?.user?.name}</p>
        <p className="text-xs text-gray-500 truncate">{me?.email || session?.user?.email}</p>
        <span className="inline-block mt-2 bg-red-50 text-[#B91C1C] text-xs font-bold px-2 py-0.5 rounded capitalize">{role}</span>
      </div>
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {menu.map(([href, label, Icon]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${pathname === href ? "bg-[#B91C1C] text-white" : "hover:bg-red-50"}`}>
            <Icon className="shrink-0" />{label}
          </Link>
        ))}
      </nav>
      <div className="p-3 border-t border-[#E7E0D6] space-y-1">
        <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-red-50"><FaArrowLeft /> Back to Website</Link>
        <button onClick={logout} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-red-50 w-full text-left"><FaSignOutAlt /> Logout</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen lg:flex">
      <aside className="hidden lg:block w-72 shrink-0 bg-white border-r border-[#E7E0D6] sticky top-0 h-screen">{sidebar}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 max-w-[85vw] bg-white shadow-xl">{sidebar}</aside>
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="lg:hidden bg-white border-b border-[#E7E0D6] h-14 px-4 flex items-center justify-between sticky top-0 z-40">
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="p-2"><FaBars size={20} /></button>
          <p className="font-bold">Dashboard</p>
          <span className="w-9" />
        </div>
        <main className="p-4 md:p-8 max-w-6xl mx-auto w-full">{children}</main>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }) {
  return <AuthGuard><DashboardShell>{children}</DashboardShell></AuthGuard>;
}
