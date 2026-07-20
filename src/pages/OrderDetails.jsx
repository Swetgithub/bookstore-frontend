import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getOrder } from "../api/orders";
import Spinner from "../components/Spinner";
import StatusPill from "../components/StatusPill";
import { useToast } from "../context/ToastContext";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    getOrder(id)
      .then((res) => setOrder(res.data))
      .catch(() => showToast("That order couldn't be found", "error"))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) return <Spinner />;
  if (!order) return null;

  return (
    <div className="page-wrap">
      <div className="container" style={{ maxWidth: 760 }}>
        <Link to="/orders" className="btn btn-ghost btn-sm" style={{ marginBottom: 16 }}>← Back to Orders</Link>

        <div className="form-card wide">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
            <div>
              <h2 style={{ fontSize: 22 }}>Order #{order.id}</h2>
              <div style={{ color: "var(--ink-muted)", fontSize: 13.5, marginTop: 4 }}>
                {new Date(order.orderDate).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
              </div>
            </div>
            <StatusPill status={order.status} />
          </div>

          <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div>
              <div style={{ fontSize: 11.5, textTransform: "uppercase", letterSpacing: 0.4, color: "var(--ink-muted)", marginBottom: 4 }}>
                Delivery Address
              </div>
              <div style={{ fontSize: 14 }}>{order.deliveryAddress}</div>
            </div>
            <div>
              <div style={{ fontSize: 11.5, textTransform: "uppercase", letterSpacing: 0.4, color: "var(--ink-muted)", marginBottom: 4 }}>
                Payment Method
              </div>
              <div style={{ fontSize: 14 }}>{order.paymentMethod}</div>
            </div>
          </div>

          <table className="order-items-table">
            <thead>
              <tr>
                <th>Book</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.title}</td>
                  <td>{item.quantity}</td>
                  <td className="price">{Number(item.price).toFixed(2)}</td>
                  <td className="price">{Number(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-summary">
            <div>
              <div className="grand-label">Total Amount</div>
              <div className="grand-total">₹{Number(order.totalAmount).toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
