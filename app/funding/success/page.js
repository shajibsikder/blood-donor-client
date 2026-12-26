import Link from "next/link";
export default function Page() {
  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="card-box p-8">
        <h1 className="text-2xl font-bold">Payment Successful</h1>
        <p className="text-gray-600 mt-3 leading-relaxed">Thank you for supporting RoktoSetu. Your contribution helps us keep this service free for everyone.</p>
        <Link href="/funding" className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none mt-6">Back to Funding</Link>
      </div>
    </div>
  );
}
