"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaExclamationTriangle } from "react-icons/fa";
import RequestForm, { EMPTY_REQUEST } from "@/components/RequestForm";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function CreateRequestPage() {
  const { data: session } = useSession();
  const [me, setMe] = useState(null);
  const [form, setForm] = useState(EMPTY_REQUEST);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    apiFetch("/api/users/me", { auth: true }).then((d) => setMe(d.user)).catch(() => {});
  }, []);
  const blocked = me?.status === "blocked";

  async function submit(e) {
    e.preventDefault();
    if (blocked) return toast.error("Your account is blocked. You cannot create donation requests.");
    setBusy(true);
    try {
      await apiFetch("/api/donation-requests", { method: "POST", auth: true, body: form });
      toast.success("Donation request created successfully.");
      router.push("/dashboard/my-donation-requests");
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  }
  return (
    <div>
      <h1 className="text-2xl font-bold">Create Donation Request</h1>
      <p className="text-gray-500 text-sm mt-1">Fill in the patient and hospital details carefully.</p>
      {blocked && (
        <div className="bg-red-50 border border-red-200 text-[#B91C1C] rounded-lg p-4 mt-5 flex gap-3">
          <FaExclamationTriangle className="mt-0.5 shrink-0" />
          <p className="text-sm font-medium">Your account is blocked by an admin, so you cannot create donation requests. Please contact support.</p>
        </div>
      )}
      <div className="mt-6">
        <RequestForm form={form} set={set} onSubmit={submit} submitLabel="Request" busy={busy}
          disabled={blocked}
          requesterName={me?.name || session?.user?.name} requesterEmail={me?.email || session?.user?.email} />
      </div>
    </div>
  );
}
