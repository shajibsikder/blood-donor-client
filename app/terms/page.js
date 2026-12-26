export const metadata = { title: "Terms and Conditions | RoktoSetu" };

const RULES = [
  ["Using RoktoSetu", "RoktoSetu helps donors and patients find each other. By using the site, you agree to give true information and to use it only for blood donation."],
  ["Your account", "Keep your password to yourself. You are responsible for what happens from your account. Tell us if you think someone else is using it."],
  ["Donation requests", "Post a request only for a real patient, with the right hospital, date and blood group. Wrong or fake requests may be removed, and the account may be blocked."],
  ["Donating blood", "Donating is your own choice. The hospital or blood bank decides if you are fit to donate. RoktoSetu does not do medical checks and is not part of the donation itself."],
  ["Funding", "Money given through the funding page helps run this service. Payments are handled by SSLCommerz. A fund is added to the list only after the payment is confirmed."],
  ["What not to do", "Do not post false information, ask donors for money, or use donor contact details for anything except the donation you contacted them for."],
  ["Changes", "We may update these terms when the service changes. The new terms apply from the day they are posted on this page."],
];

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-extrabold">Terms and Conditions</h1>
      <p className="text-gray-500 mt-3 text-sm">Last updated: 26 December 2026</p>
      {RULES.map(([title, text]) => (
        <div key={title}>
          <h2 className="text-xl font-bold mt-8">{title}</h2>
          <p className="text-gray-600 mt-2 leading-relaxed">{text}</p>
        </div>
      ))}
    </div>
  );
}
