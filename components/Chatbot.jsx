"use client";
import { useRef, useState, useEffect } from "react";
import { FaComments, FaTimes, FaPaperPlane } from "react-icons/fa";

// Simple keyword-based helper. No external API is used.
const ANSWERS = [
  { keys: ["who can", "eligible", "eligibility", "যোগ্যতা", "কে রক্ত দিতে", "বয়স", "age", "weight", "ওজন"],
    text: "Generally you can donate if you are 18-65 years old, weigh at least 50 kg, and are healthy and feeling well. You should not donate if you have a fever, infection, or certain long-term illnesses. The blood bank will do a quick health check first." },
  { keys: ["how often", "often", "কত দিন", "কতদিন", "again", "frequency", "gap"],
    text: "A healthy adult can usually donate whole blood every 3-4 months. This gap lets your body replace the donated blood safely." },
  { keys: ["before", "আগে", "prepare", "preparation", "প্রস্তুতি"],
    text: "Before donating: sleep well, eat a normal meal, drink plenty of water, and avoid alcohol. Carry an ID if possible and tell the staff about any medicine you take." },
  { keys: ["after", "পরে", "care", "যত্ন"],
    text: "After donating: rest for 10-15 minutes, drink fluids, keep the bandage on for a few hours, and avoid heavy lifting or hard exercise for the rest of the day." },
  { keys: ["match", "compatible", "compatibility", "group", "গ্রুপ", "মিল", "o-", "universal"],
    text: "Blood must match safely. O- can give to everyone (universal donor) and AB+ can receive from everyone. See the compatibility table on the home page for the full chart, and always confirm with the hospital." },
  { keys: ["benefit", "উপকার", "ভালো"],
    text: "Donating saves lives, gives you a free basic health check (blood pressure, haemoglobin and screening), and helps your body make fresh blood cells." },
  { keys: ["process", "how to donate", "কীভাবে", "কিভাবে", "রক্ত দেব", "রক্ত দিব"],
    text: "The process is simple: register as a donor here, respond to a request near you, go to the hospital or blood bank, pass a quick health check, donate (about 10 minutes), then rest and have a snack." },
  { keys: ["রক্ত", "blood", "donate", "donation"],
    text: "I can help with who can donate, how often, care before/after donating, and blood group matching. Try one of the quick questions below." },
];
const CHIPS = ["Who can donate?", "How often can I donate?", "Before donating?", "After donating?", "Blood group match?"];
const FALLBACK = "Sorry, I could not understand that. I can answer about donor eligibility, how often you can donate, care before/after donating, and blood group matching.";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello! Ask me anything about blood donation." },
  ]);
  const bottomRef = useRef(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, open]);

  function ask(q) {
    const question = (q || input).trim();
    if (!question) return;
    const lower = question.toLowerCase();
    const found = ANSWERS.find((a) => a.keys.some((k) => lower.includes(k)));
    setMessages((m) => [...m, { from: "user", text: question }, { from: "bot", text: found ? found.text : FALLBACK }]);
    setInput("");
  }
  return (
    <div className="fixed bottom-5 right-5 z-50 no-print">
      {open && (
        <div className="bg-white border border-[#E7E0D6] rounded-lg shadow-xl w-[calc(100vw-2.5rem)] max-w-sm mb-3 flex flex-col overflow-hidden">
          <div className="bg-[#B91C1C] text-white px-4 py-3 flex items-center justify-between">
            <p className="font-semibold">RoktoSetu Helper</p>
            <button onClick={() => setOpen(false)} aria-label="Close chat"><FaTimes /></button>
          </div>
          <div className="h-72 overflow-y-auto p-3 space-y-2 bg-[#FAF7F2]">
            {messages.map((m, i) => (
              <div key={i} className={`max-w-[85%] px-3 py-2 rounded-lg text-sm leading-relaxed ${m.from === "user" ? "bg-[#B91C1C] text-white ml-auto" : "bg-white border"}`}>{m.text}</div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div className="p-2 flex flex-wrap gap-1 border-t">
            {CHIPS.map((c) => (
              <button key={c} onClick={() => ask(c)} className="text-xs border border-red-200 text-[#B91C1C] px-2 py-1 rounded-full hover:bg-red-50">{c}</button>
            ))}
          </div>
          <form className="p-2 border-t flex gap-2" onSubmit={(e) => { e.preventDefault(); ask(); }}>
            <input className="input input-bordered input-sm flex-1 rounded-lg" placeholder="Type your question..."
              value={input} onChange={(e) => setInput(e.target.value)} />
            <button className="btn btn-sm bg-[#B91C1C] text-white border-none" aria-label="Send"><FaPaperPlane /></button>
          </form>
          <p className="px-3 pb-2 text-[11px] text-gray-400">General information only, not medical advice. Please consult a doctor for personal guidance.</p>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-label="Open chat helper"
        className="ml-auto flex items-center gap-2 bg-[#B91C1C] hover:bg-[#991B1B] text-white px-4 py-3 rounded-full shadow-lg font-medium">
        <FaComments /> Help
      </button>
    </div>
  );
}
