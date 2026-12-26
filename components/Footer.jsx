import Link from "next/link";
import { FaTint, FaFacebookF, FaLinkedinIn, FaGithub, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#1F2937] text-gray-300 mt-16 no-print">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 font-bold text-xl text-white">
            <span className="bg-[#B91C1C] text-white p-2 rounded-lg"><FaTint /></span>RoktoSetu
          </p>
          <p className="text-sm mt-3 leading-relaxed">
            RoktoSetu connects people who urgently need blood with voluntary donors
            across Bangladesh, district by district, upazila by upazila.
          </p>
          <div className="flex gap-2 mt-4">
            {[
              { Icon: FaFacebookF, href: "https://www.facebook.com/shajibno1", label: "Facebook" },
              { Icon: FaLinkedinIn, href: "https://www.linkedin.com/in/shajibsikder", label: "LinkedIn" },
              { Icon: FaXTwitter, href: "https://x.com/shajibno1", label: "X" },
              { Icon: FaGithub, href: "https://github.com/shajibsikder", label: "GitHub" },
            ].map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="bg-white/10 hover:bg-[#B91C1C] p-2.5 rounded-lg text-white"><Icon size={15} /></a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/donation-requests">Donation Requests</Link></li>
            <li><Link className="hover:text-white" href="/search">Search Donors</Link></li>
            <li><Link className="hover:text-white" href="/funding">Funding</Link></li>
            <li><Link className="hover:text-white" href="/login">Login</Link></li>
            <li><Link className="hover:text-white" href="/register">Register</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/about">About Us</Link></li>
            <li><Link className="hover:text-white" href="/contact">Contact Us</Link></li>
            <li><Link className="hover:text-white" href="/terms">Terms and Conditions</Link></li>
            <li><Link className="hover:text-white" href="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2"><FaPhoneAlt className="mt-0.5 text-red-400" /> Helpline: <a className="hover:text-white" href="tel:+8801732763317">+880 1732-763317</a></li>
            <li className="flex gap-2"><FaEnvelope className="mt-0.5 text-red-400" /> support@roktosetu.org</li>
            <li className="flex gap-2"><FaMapMarkerAlt className="mt-0.5 text-red-400" /> Dhaka, Bangladesh</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm">
        © {new Date().getFullYear()} RoktoSetu. All rights reserved.
      </div>
    </footer>
  );
}
