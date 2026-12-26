import Link from "next/link";
export default function Page() {
  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="card-box p-8">
        <h1 className="text-2xl font-bold">Payment Canceled</h1>
        <p className="text-gray-600 mt-3 leading-relaxed">You canceled the payment. You can give a fund any time from the funding page.</p>
        <Link href="/funding" className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none mt-6">Back to Funding</Link>
      </div>
    </div>
  );
}
