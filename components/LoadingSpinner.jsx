export default function LoadingSpinner({ text = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <span className="loading loading-spinner loading-lg text-[#B91C1C]"></span>
      <p className="text-sm text-gray-500">{text}</p>
    </div>
  );
}
