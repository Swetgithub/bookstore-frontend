import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getBook } from "../api/books";
import QuantityStepper from "../components/QuantityStepper";
import Spinner from "../components/Spinner";
import StockBadge from "../components/StockBadge";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    getBook(id)
      .then((res) => setBook(res.data))
      .catch(() => showToast("That book couldn't be found.", "error"))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: `/books/${id}` } });
      return;
    }
    setAdding(true);
    try {
      await addToCart(Number(id), qty);
      showToast(`Added "${book.title}" to your cart`);
    } catch (err) {
      showToast(err.response?.data?.message || "Couldn't add to cart", "error");
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <Spinner />;
  if (!book) return null;

  return (
    <div className="page-wrap">
      <div className="container">
        <Link to="/" className="btn btn-ghost btn-sm" style={{ marginBottom: 16 }}>← Back to Books</Link>

        <div className="details-grid">
          <div className="details-cover">
            {book.imageUrl ? (
              <img src={book.imageUrl} alt={book.title} />
            ) : (
              <div className="placeholder" style={{ padding: 40 }}>{book.title}</div>
            )}
          </div>

          <div>
            <h1 style={{ fontSize: 30 }}>{book.title}</h1>
            <div className="details-author">by {book.author}</div>
            {book.categoryName && (
              <div className="details-category">
                <span className="category-pill" style={{ cursor: "default" }}>
                  <span className="spine" />
                  {book.categoryName}
                </span>
              </div>
            )}

            <div className="details-price">{Number(book.price).toFixed(2)}</div>
            <div style={{ marginTop: 10 }}>
              <StockBadge stock={book.stock} />
            </div>

            <div style={{ marginTop: 26, display: "flex", alignItems: "center", gap: 16 }}>
              <QuantityStepper value={qty} onChange={setQty} min={1} max={Math.max(book.stock, 1)} />
              <button
                className="btn btn-primary"
                onClick={handleAddToCart}
                disabled={book.stock === 0 || adding}
              >
                {book.stock === 0 ? "Out of Stock" : adding ? "Adding…" : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
