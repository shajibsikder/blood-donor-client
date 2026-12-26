export default function EmptyState({ title = "Nothing found", text = "" }) {
  return (
    <div className="card-box p-10 text-center">
      <p className="font-semibold text-lg">{title}</p>
      {text && <p className="text-sm text-gray-500 mt-1">{text}</p>}
    </div>
  );
}
