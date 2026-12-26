"use client";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Chatbot from "./Chatbot";

// Dashboard has its own sidebar layout, so hide the site chrome there.
export default function SiteChrome({ children }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/dashboard")) return <>{children}</>;
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <Chatbot />
    </div>
  );
}
