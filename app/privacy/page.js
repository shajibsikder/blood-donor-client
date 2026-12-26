export const metadata = { title: "Privacy Policy | RoktoSetu" };

const POINTS = [
  ["What we collect", "When you register, we save your name, email, photo, blood group, district and upazila. When you post a request, we save the patient and hospital details you write."],
  ["Why we collect it", "So patients can find donors near them, and donors can see requests they can answer. That is the only reason."],
  ["What others can see", "Donor search shows your name, blood group and area. A donation request shows the patient, hospital, date and time. Your password is never shown to anyone."],
  ["What we do not do", "We do not sell your information. We do not send it to advertisers. We share it only when the law asks us to."],
  ["Payments", "Funding payments go through SSLCommerz. We do not see or save your card or mobile banking details."],
  ["Your choice", "You can update your profile from your dashboard at any time. If you want your account and details removed, write to us from the contact page."],
];

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-extrabold">Privacy Policy</h1>
      <p className="text-gray-500 mt-3 text-sm">Last updated: 26 December 2026</p>
      {POINTS.map(([title, text]) => (
        <div key={title}>
          <h2 className="text-xl font-bold mt-8">{title}</h2>
          <p className="text-gray-600 mt-2 leading-relaxed">{text}</p>
        </div>
      ))}
    </div>
  );
}
