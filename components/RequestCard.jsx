import Link from "next/link";
import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaTint } from "react-icons/fa";
import { formatDate } from "@/lib/constants";

export default function RequestCard({ r }) {
  return (
    <div className="card-box p-5 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-lg leading-snug">{r.recipientName}</h3>
        <span className="shrink-0 bg-[#B91C1C] text-white font-bold px-2.5 py-1 rounded-lg text-sm flex items-center gap-1">
          <FaTint size={12} />{r.bloodGroup}
        </span>
      </div>
      <div className="text-sm text-gray-600 mt-3 space-y-1.5 flex-1">
        <p className="flex items-center gap-2"><FaMapMarkerAlt className="text-[#B91C1C]" />{r.recipientUpazila}, {r.recipientDistrict}</p>
        <p className="flex items-center gap-2"><FaCalendarAlt className="text-[#B91C1C]" />{formatDate(r.donationDate)}</p>
        <p className="flex items-center gap-2"><FaClock className="text-[#B91C1C]" />{r.donationTime}</p>
      </div>
      <Link href={`/donation-requests/${r._id}`} className="btn btn-sm bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none mt-4 w-full">View Details</Link>
    </div>
  );
}
