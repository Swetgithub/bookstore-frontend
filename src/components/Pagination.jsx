export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i);
  // Keep it compact for many pages: show a window around current page.
  const window = 2;
  const visible = pages.filter(
    (p) => p === 0 || p === totalPages - 1 || Math.abs(p - page) <= window
  );

  const items = [];
  let lastShown = -1;
  visible.forEach((p) => {
    if (lastShown !== -1 && p - lastShown > 1) {
      items.push(<span key={`gap-${p}`} style={{ padding: "0 4px", color: "var(--ink-muted)" }}>…</span>);
    }
    items.push(
      <button
        key={p}
        className={p === page ? "active" : ""}
        onClick={() => onChange(p)}
      >
        {p + 1}
      </button>
    );
    lastShown = p;
  });

  return (
    <div className="pagination">
      <button onClick={() => onChange(page - 1)} disabled={page === 0} aria-label="Previous page">
        ‹
      </button>
      {items}
      <button onClick={() => onChange(page + 1)} disabled={page >= totalPages - 1} aria-label="Next page">
        ›
      </button>
    </div>
  );
}
