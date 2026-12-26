import Link from "next/link";

export const metadata = { title: "About Us | RoktoSetu" };

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-extrabold">About RoktoSetu</h1>
      <p className="text-gray-600 mt-4 leading-relaxed">
        When someone in the family needs blood, the hardest part is often not the
        hospital. It is finding a donor, quickly, nearby, with the right group.
        RoktoSetu was made for that moment.
      </p>
      <p className="text-gray-600 mt-4 leading-relaxed">
        Donors register with their blood group, district and upazila. When a
        patient needs blood, anyone can search by group and area and reach a
        donor directly. Families can also post a donation request, and a donor
        can answer it from the site.
      </p>
      <h2 className="text-xl font-bold mt-8">How it works</h2>
      <ul className="list-disc pl-5 mt-3 space-y-2 text-gray-600">
        <li>Register as a donor with your blood group and area.</li>
        <li>Search donors by blood group, district and upazila.</li>
        <li>Post a request when a patient needs blood, with hospital and time.</li>
        <li>A donor confirms, and the request moves to in progress.</li>
      </ul>
      <h2 className="text-xl font-bold mt-8">A small note</h2>
      <p className="text-gray-600 mt-3 leading-relaxed">
        RoktoSetu only helps people find each other. The blood bank or hospital
        does the health check and the donation itself. Please follow their
        advice, and donate only when you are fit and willing.
      </p>
      <div className="flex flex-wrap gap-3 mt-8">
        <Link href="/register" className="btn bg-[#B91C1C] hover:bg-[#991B1B] text-white border-none">Join as a Donor</Link>
        <Link href="/search" className="btn bg-white border border-gray-300">Search Donors</Link>
      </div>
    </div>
  );
}
