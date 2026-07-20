import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyOrders } from "../api/orders";
import Spinner from "../components/Spinner";
import StatusPill from "../components/StatusPill";
import { useToast } from "../context/ToastContext";

export default function Orders() {
  const [orders, setOrders] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    getMyOrders()
      .then((res) => setOrders(res.data))
      .catch(() => showToast("Couldn't load your orders", "error"))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="page-wrap">
      <div className="container" style={{ maxWidth: 900 }}>
        <h1 style={{ fontSize: 28, marginBottom: 22 }}>My Orders</h1>

        {(!orders || orders.length === 0) ? (
          <div className="empty-state">
            <h3>No orders yet</h3>
            <p>Once you place an order, it'll show up here.</p>
            <Link to="/" className="btn btn-primary">Browse Books</Link>
          </div>
        ) : (
          orders
            .slice()
            .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate))
            .map((order) => (
              <div className="order-card" key={order.id}>
                <div>
                  <div className="order-card-id">Order #{order.id}</div>
                  <div className="order-card-date">
                    {new Date(order.orderDate).toLocaleString(undefined, {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </div>
                </div>
                <div className="order-card-total">₹{Number(order.totalAmount).toFixed(2)}</div>
                <StatusPill status={order.status} />
                <Link to={`/orders/${order.id}`} className="btn btn-outline btn-sm">
                  View Details
                </Link>
              </div>
            ))
        )}
      </div>
    </div>
  );
}
