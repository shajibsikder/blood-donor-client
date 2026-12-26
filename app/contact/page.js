"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { apiFetch } from "@/lib/api";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  async function send(e) {
    e.preventDefault();
    setSending(true);
    try {
      await apiFetch("/api/contact", { method: "POST", body: form });
      toast.success("Message sent. We will get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) { toast.error(err.message); }
    setSending(false);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 grid lg:grid-cols-5 gap-8">
      <div className="lg:col-span-2">
        <h1 className="text-3xl md:text-4xl font-extrabold">Contact Us</h1>
        <p className="text-gray-600 mt-4 leading-relaxed">
          A wrong detail on the site, a question about donating, or a plan for a
          blood donation camp in your area? Write to us. We read every message.
        </p>
        <p className="flex items-center gap-2 mt-6 font-medium">
          <FaPhoneAlt className="text-[#B91C1C]" />
          <a href="tel:+8801732763317" className="hover:text-[#B91C1C]">+880 1732-763317</a>
        </p>
        <p className="flex items-center gap-2 mt-3 font-medium">
          <FaEnvelope className="text-[#B91C1C]" /> support@roktosetu.org
        </p>
        <p className="flex items-center gap-2 mt-3 font-medium">
          <FaMapMarkerAlt className="text-[#B91C1C]" /> Dhaka, Bangladesh
        </p>
      </div>
      <form onSubmit={send} className="card-box p-6 lg:col-span-3 grid sm:grid-cols-2 gap-4 h-fit">
        <div>
          <label className="label-text2">Your name *</label>
          <input className="input-field" required value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
        </div>
        <div>
          <label className="label-text2">Your email *</label>
          <input className="input-field" type="email" required value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
        </div>
        <div className="sm:col-span-2">
          <label className="label-text2">Message *</label>
          <textarea className="textarea textarea-bordered w-full bg-white rounded-lg" rows={5} required
            value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="How can we help?" />
        </div>
        <div className="sm:col-span-2">
          <button className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </button>
        </div>
      </form>
    </div>
  );
}
