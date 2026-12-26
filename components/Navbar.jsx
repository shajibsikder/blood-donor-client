"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaTint, FaBars, FaTimes } from "react-icons/fa";
import toast from "react-hot-toast";
import { useSession, signOut } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const user = session?.user;

  async function logout() {
    await signOut();
    clearToken();
    toast.success("Logged out");
    router.push("/");
    router.refresh();
  }
  const linkCls = "px-3 py-2 rounded-lg hover:bg-red-50 font-medium text-sm";
  return (
    <header className="bg-white border-b border-[#E7E0D6] sticky top-0 z-40 no-print">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span className="bg-[#B91C1C] text-white p-2 rounded-lg"><FaTint /></span>
          Rokto<span className="text-[#B91C1C] -ml-2">Setu</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          <Link className={linkCls} href="/donation-requests">Donation Requests</Link>
          <Link className={linkCls} href="/search">Search Donors</Link>
          {user && <Link className={linkCls} href="/funding">Funding</Link>}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          {isPending ? <span className="loading loading-spinner loading-sm text-[#B91C1C]"></span>
          : user ? (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="flex items-center gap-2 cursor-pointer">
                {user.image
                  ? <img src={user.image} alt={user.name} className="w-10 h-10 rounded-full object-cover border" />
                  : <span className="w-10 h-10 rounded-full bg-[#B91C1C] text-white flex items-center justify-center font-bold">{user.name?.[0]?.toUpperCase() || "U"}</span>}
              </div>
              <ul tabIndex={0} className="dropdown-content menu bg-white rounded-lg shadow-lg border w-60 p-2 mt-2 z-50">
                <li className="px-3 py-2 border-b mb-1">
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-xs text-gray-500 break-all">{user.email}</p>
                </li>
                <li><Link href="/dashboard">Dashboard</Link></li>
                <li><button onClick={logout}>Logout</button></li>
              </ul>
            </div>
          ) : (<>
            <Link href="/login" className="btn btn-sm bg-white border border-gray-300">Login</Link>
            <Link href="/register" className="btn btn-sm bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none">Join as Donor</Link>
          </>)}
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t px-4 py-3 flex flex-col gap-1 bg-white" onClick={() => setOpen(false)}>
          <Link className={linkCls} href="/donation-requests">Donation Requests</Link>
          <Link className={linkCls} href="/search">Search Donors</Link>
          {user ? (<>
            <Link className={linkCls} href="/funding">Funding</Link>
            <Link className={linkCls} href="/dashboard">Dashboard ({user.name})</Link>
            <button className={`${linkCls} text-left`} onClick={logout}>Logout</button>
          </>) : (<>
            <Link className={linkCls} href="/login">Login</Link>
            <Link className={linkCls} href="/register">Join as Donor</Link>
          </>)}
        </nav>
      )}
    </header>
  );
}
