export default function StockBadge({ stock }) {
  if (stock === 0) {
    return <span className="badge badge-out-stock">Out of Stock</span>;
  }
  if (stock <= 5) {
    return <span className="badge badge-low-stock">Only {stock} left</span>;
  }
  return <span className="badge badge-in-stock">In Stock ({stock} available)</span>;
}
