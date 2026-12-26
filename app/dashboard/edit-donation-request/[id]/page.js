"use client";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import RequestForm, { EMPTY_REQUEST } from "@/components/RequestForm";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import { apiFetch } from "@/lib/api";

export default function EditRequestPage({ params }) {
  const { id } = use(params);
  const [form, setForm] = useState(null);
  const [requester, setRequester] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    apiFetch(`/api/donation-requests/${id}`, { auth: true }).then((d) => {
      const r = d.request;
      setRequester({ name: r.requesterName, email: r.requesterEmail });
      setForm({
        ...EMPTY_REQUEST,
        recipientName: r.recipientName || "", recipientDistrict: r.recipientDistrict || "",
        recipientUpazila: r.recipientUpazila || "", hospitalName: r.hospitalName || "",
        fullAddress: r.fullAddress || "", bloodGroup: r.bloodGroup || "",
        donationDate: r.donationDate ? String(r.donationDate).slice(0, 10) : "",
        donationTime: r.donationTime || "", requestMessage: r.requestMessage || "",
      });
    }).catch((e) => setError(e.message));
  }, [id]);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await apiFetch(`/api/donation-requests/${id}`, { method: "PATCH", auth: true, body: form });
      toast.success("Donation request updated.");
      router.back();
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  }
  if (error) return <EmptyState title="Request not found" text={error} />;
  if (!form) return <LoadingSpinner />;
  return (
    <div>
      <h1 className="text-2xl font-bold">Edit Donation Request</h1>
      <div className="mt-6">
        <RequestForm form={form} set={set} onSubmit={submit} submitLabel="Save Changes" busy={busy}
          requesterName={requester.name} requesterEmail={requester.email} />
      </div>
    </div>
  );
}
