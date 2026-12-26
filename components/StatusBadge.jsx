const styles = {
  pending: "bg-amber-100 text-amber-800",
  inprogress: "bg-blue-100 text-blue-800",
  done: "bg-green-100 text-green-800",
  canceled: "bg-gray-200 text-gray-600",
  active: "bg-green-100 text-green-800",
  blocked: "bg-red-100 text-red-800",
};
export default function StatusBadge({ status }) {
  return <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold capitalize ${styles[status] || "bg-gray-100"}`}>{status}</span>;
}
