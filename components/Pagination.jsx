export default function Pagination({ page, totalPages, onPage }) {
  if (!totalPages || totalPages < 2) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
    .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 2);
  return (
    <div className="flex flex-wrap justify-center gap-1 mt-6 no-print">
      <button className="btn btn-sm bg-white border" disabled={page <= 1} onClick={() => onPage(page - 1)}>Prev</button>
      {pages.map((p, i) => (
        <span key={p} className="flex items-center gap-1">
          {i > 0 && pages[i - 1] < p - 1 && <span className="px-1">...</span>}
          <button onClick={() => onPage(p)}
            className={`btn btn-sm ${p === page ? "bg-[#B91C1C] text-white" : "bg-white border"}`}>{p}</button>
        </span>
      ))}
      <button className="btn btn-sm bg-white border" disabled={page >= totalPages} onClick={() => onPage(page + 1)}>Next</button>
    </div>
  );
}
