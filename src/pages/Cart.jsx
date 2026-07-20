import { Link, useNavigate } from "react-router-dom";
import QuantityStepper from "../components/QuantityStepper";
import Spinner from "../components/Spinner";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function Cart() {
  const { cart, loading, updateItem, removeItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleQtyChange = async (item, newQty) => {
    try {
      await updateItem(item.itemId, item.bookId, newQty);
    } catch (err) {
      showToast(err.response?.data?.message || "Couldn't update quantity", "error");
    }
  };

  const handleRemove = async (item) => {
    try {
      await removeItem(item.itemId);
      showToast(`Removed "${item.title}" from cart`);
    } catch (err) {
      showToast(err.response?.data?.message || "Couldn't remove item", "error");
    }
  };

  if (loading) return <Spinner />;

  const items = cart?.items || [];

  return (
    <div className="page-wrap">
      <div className="container" style={{ maxWidth: 900 }}>
        <h1 style={{ fontSize: 28, marginBottom: 22 }}>Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="empty-state">
            <h3>Your cart is empty</h3>
            <p>Browse the catalog and add a book to get started.</p>
            <Link to="/" className="btn btn-primary">Browse Books</Link>
          </div>
        ) : (
          <>
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Book</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.itemId}>
                    <td>
                      <div className="cart-item-info">
                        <div className="cart-item-thumb" />
                        <div className="cart-item-title">{item.title}</div>
                      </div>
                    </td>
                    <td className="price">{Number(item.price).toFixed(2)}</td>
                    <td>
                      <QuantityStepper
                        value={item.quantity}
                        onChange={(n) => handleQtyChange(item, n)}
                        min={1}
                        max={99}
                      />
                    </td>
                    <td className="price">{Number(item.total).toFixed(2)}</td>
                    <td>
                      <button className="icon-btn" onClick={() => handleRemove(item)} aria-label="Remove item">
                        🗑
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="cart-summary">
              <div>
                <div className="grand-label">Grand Total ({items.reduce((s, i) => s + i.quantity, 0)} items)</div>
                <div className="grand-total">₹{Number(cart.grandTotal).toFixed(2)}</div>
              </div>
              <button className="btn btn-primary" onClick={() => navigate("/checkout")}>
                Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
