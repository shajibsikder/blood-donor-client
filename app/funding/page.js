"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaHandHoldingHeart } from "react-icons/fa";
import AuthGuard from "@/components/AuthGuard";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/constants";

function Funding() {
  const [data, setData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    apiFetch("/api/funds", { auth: true }).then(setData)
      .catch((e) => { toast.error(e.message); setData({ funds: [], totalAmount: 0 }); });
  }, []);

  async function giveFund(e) {
    e.preventDefault();
    const value = Number(amount);
    if (!value || value <= 0) return toast.error("Please enter a valid amount.");
    setBusy(true);
    try {
      const res = await apiFetch("/api/payment/init", { method: "POST", auth: true, body: { amount: value } });
      if (!res.url) throw new Error("Payment link was not returned by the server.");
      window.location.href = res.url;
    } catch (err) { toast.error(err.message); setBusy(false); }
  }

  if (!data) return <LoadingSpinner />;
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="bg-[#B91C1C] text-white rounded-lg p-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-red-100 text-sm">Total funding collected</p>
          <p className="text-4xl font-extrabold mt-1">৳{Number(data.totalAmount || 0).toLocaleString()}</p>
          <p className="text-red-100 text-sm mt-1">Your support keeps RoktoSetu free for donors and patients.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn bg-white text-[#B91C1C] border-none hover:bg-red-50">
          <FaHandHoldingHeart /> Give Fund
        </button>
      </div>

      <h2 className="text-xl font-bold mt-9 mb-4">Recent Contributions</h2>
      {data.funds.length === 0
        ? <EmptyState title="No contributions yet" text="Be the first to support RoktoSetu." />
        : <div className="card-box overflow-x-auto">
            <table className="table w-full min-w-[520px]">
              <thead><tr className="bg-[#FAF7F2]"><th>Giver</th><th>Amount</th><th>Date</th></tr></thead>
              <tbody>
                {data.funds.map((f) => (
                  <tr key={f._id || f.id}>
                    <td><p className="font-medium">{f.name || f.giverName || f.userName || "-"}</p>
                      <p className="text-xs text-gray-500">{f.email || f.giverEmail || ""}</p></td>
                    <td className="font-semibold">৳{Number(f.amount || 0).toLocaleString()}</td>
                    <td>{formatDate(f.date || f.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <form onSubmit={giveFund} className="bg-white rounded-lg p-6 max-w-sm w-full">
            <h3 className="font-bold text-lg">Give Fund</h3>
            <p className="text-sm text-gray-600 mt-1">Enter an amount in taka. You will be taken to the payment page.</p>
            <label className="label-text2 mt-4">Amount (৳) *</label>
            <input type="number" min="1" step="any" required className="input-field" value={amount}
              onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 500" />
            <div className="flex justify-end gap-2 mt-6">
              <button type="button" className="btn btn-sm bg-white border" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-sm bg-[#B91C1C] text-white border-none" disabled={busy}>
                {busy ? "Please wait..." : "Proceed to Payment"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default function FundingPage() { return <AuthGuard><Funding /></AuthGuard>; }
