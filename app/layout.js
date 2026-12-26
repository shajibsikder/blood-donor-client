import { Public_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import SiteChrome from "@/components/SiteChrome";
import "./globals.css";

const font = Public_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata = {
  title: "RoktoSetu - Blood Donation",
  description: "RoktoSetu connects blood donors with people who urgently need blood across Bangladesh.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="roktosetu">
      <body className={font.className}>
        <SiteChrome>{children}</SiteChrome>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
