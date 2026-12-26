"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaTint, FaSearch, FaUserPlus, FaHandHoldingHeart, FaPhoneAlt, FaEnvelope, FaCheckCircle } from "react-icons/fa";
import RequestCard from "@/components/RequestCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import { apiFetch } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/constants";

const COMPAT = [
  ["O-", "Everyone"], ["O+", "O+, A+, B+, AB+"], ["A-", "A-, A+, AB-, AB+"],
  ["A+", "A+, AB+"], ["B-", "B-, B+, AB-, AB+"], ["B+", "B+, AB+"],
  ["AB-", "AB-, AB+"], ["AB+", "AB+ only"],
];

export default function HomePage() {
  const [requests, setRequests] = useState(null);
  const [total, setTotal] = useState(null);
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    apiFetch("/api/donation-requests/pending?page=1&limit=6")
      .then((d) => { setRequests(d.requests || []); setTotal(d.total ?? null); })
      .catch(() => setRequests([]));
  }, []);

  async function sendContact(e) {
    e.preventDefault();
    setSending(true);
    try {
      await apiFetch("/api/contact", { method: "POST", body: contact });
      toast.success("Message sent. We will get back to you soon.");
      setContact({ name: "", email: "", message: "" });
    } catch (err) { toast.error(err.message); }
    setSending(false);
  }

  return (
    <div>
      {/* Banner */}
      <section className="max-w-7xl mx-auto px-4 pt-12 pb-10 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-[#B91C1C] font-semibold text-sm uppercase tracking-wide">Blood donation, made simple</p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mt-2">
            One bag of blood can save a life near you.
          </h1>
          <p className="text-gray-600 mt-4 leading-relaxed">
            RoktoSetu connects voluntary donors with patients who urgently need blood,
            in every district and upazila of Bangladesh. Register as a donor, or find
            a donor for someone you love.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link href="/register" className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none">
              <FaUserPlus /> Join as a Donor
            </Link>
            <Link href="/search" className="btn bg-white border border-gray-300">
              <FaSearch /> Search Donors
            </Link>
          </div>
        </div>
        <div className="bg-[#B91C1C] text-white rounded-lg p-8">
          <FaTint size={36} />
          <h2 className="text-2xl font-bold mt-3">Every group matters</h2>
          <p className="text-red-100 text-sm mt-1">Whatever your blood group is, someone needs it.</p>
          <div className="flex flex-wrap gap-2 mt-5">
            {BLOOD_GROUPS.map((g) => (
              <span key={g} className="bg-white text-[#B91C1C] font-bold px-3 py-1.5 rounded-lg">{g}</span>
            ))}
          </div>
          <div className="border-t border-white/25 mt-6 pt-4 text-sm">
            {total !== null
              ? <p><span className="text-3xl font-extrabold">{total}</span> pending request{total === 1 ? "" : "s"} waiting for a donor right now.</p>
              : <p>See the urgent requests below and respond to one near you.</p>}
          </div>
        </div>
      </section>

      {/* Urgent requests */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Urgent Donation Requests</h2>
            <p className="text-gray-500 text-sm mt-1">These patients are still waiting for a donor.</p>
          </div>
          <Link href="/donation-requests" className="btn btn-sm bg-white border border-gray-300 shrink-0">See All</Link>
        </div>
        {requests === null ? <LoadingSpinner />
          : requests.length === 0 ? <EmptyState title="No pending requests" text="Good news - there are no urgent requests right now. Check back soon." />
          : <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{requests.map((r) => <RequestCard key={r._id} r={r} />)}</div>}
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-[#E7E0D6] py-12 mt-6">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-5 mt-8">
            {[
              [FaUserPlus, "1. Register as a donor", "Create your free account with your blood group, district and upazila so patients near you can find you."],
              [FaSearch, "2. Find or post a request", "Search donors by blood group and area, or post a donation request for a patient in need."],
              [FaHandHoldingHeart, "3. Donate and save a life", "Confirm the request, go to the hospital at the given time, and donate. It takes about 10 minutes."],
            ].map(([Icon, title, text]) => (
              <div key={title} className="card-box p-6 h-full">
                <span className="inline-flex bg-red-50 text-[#B91C1C] p-3 rounded-lg"><Icon size={22} /></span>
                <h3 className="font-bold text-lg mt-3">{title}</h3>
                <p className="text-sm text-gray-600 mt-1 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility + compatibility */}
      <section className="max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Who Can Donate?</h2>
          <p className="text-gray-600 mt-2 text-sm leading-relaxed">Most healthy adults can donate. You are generally eligible if:</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {["You are between 18 and 65 years old", "You weigh at least 50 kg",
              "You are healthy and feeling well on the day", "At least 3-4 months have passed since your last donation",
              "You do not have a fever, infection, or a serious long-term illness"].map((t) => (
              <li key={t} className="flex gap-2"><FaCheckCircle className="text-[#B91C1C] mt-0.5 shrink-0" />{t}</li>
            ))}
          </ul>
          <p className="text-xs text-gray-400 mt-4">The blood bank does a quick health check before every donation. This is general information, not medical advice.</p>
        </div>
        <div className="card-box p-6">
          <h3 className="font-bold text-lg">Blood Group Compatibility</h3>
          <p className="text-sm text-gray-500">Who each group can donate to:</p>
          <div className="overflow-x-auto mt-3">
            <table className="table table-sm w-full">
              <thead><tr><th>Donor group</th><th>Can donate to</th></tr></thead>
              <tbody>
                {COMPAT.map(([g, to]) => (
                  <tr key={g}><td><span className="bg-red-100 text-[#B91C1C] font-bold px-2 py-0.5 rounded text-xs">{g}</span></td><td>{to}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-7xl mx-auto px-4 pb-4 grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl md:text-3xl font-bold">Contact Us</h2>
          <p className="text-gray-600 text-sm mt-2 leading-relaxed">Questions, corrections, or want to run a blood donation camp with us? Write to us.</p>
          <p className="flex items-center gap-2 mt-5 font-medium"><FaPhoneAlt className="text-[#B91C1C]" /> Helpline: +880 9612-345678</p>
          <p className="flex items-center gap-2 mt-2 font-medium"><FaEnvelope className="text-[#B91C1C]" /> support@roktosetu.org</p>
        </div>
        <form onSubmit={sendContact} className="card-box p-6 lg:col-span-3 grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text2">Your name *</label>
            <input className="input-field" required value={contact.name}
              onChange={(e) => setContact({ ...contact, name: e.target.value })} placeholder="Full name" />
          </div>
          <div>
            <label className="label-text2">Your email *</label>
            <input className="input-field" type="email" required value={contact.email}
              onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="you@example.com" />
          </div>
          <div className="sm:col-span-2">
            <label className="label-text2">Message *</label>
            <textarea className="textarea textarea-bordered w-full bg-white rounded-lg" rows={4} required
              value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })}
              placeholder="How can we help?" />
          </div>
          <div className="sm:col-span-2">
            <button className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none" disabled={sending}>
              {sending ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
