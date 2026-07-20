import { useEffect, useState } from "react";
import { getAllOrdersAdmin, updateOrderStatus } from "../../api/orders";
import Spinner from "../../components/Spinner";
import StatusPill from "../../components/StatusPill";
import { useToast } from "../../context/ToastContext";

const STATUSES = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"];

export default function AdminOrders() {
  const [orders, setOrders] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const { showToast } = useToast();

  const load = () => {
    setLoading(true);
    return getAllOrdersAdmin()
      .then((res) => setOrders(res.data))
      .catch(() => showToast("Couldn't load orders", "error"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleStatusChange = async (order, status) => {
    setUpdatingId(order.id);
    try {
      await updateOrderStatus(order.id, status);
      setOrders((prev) => prev.map((o) => (o.id === order.id ? { ...o, status } : o)));
      showToast(`Order #${order.id} marked ${status}`);
    } catch (err) {
      showToast(err.response?.data?.message || "Couldn't update status", "error");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page-wrap">
      <div className="container">
        <div className="admin-header">
          <h1 style={{ fontSize: 26 }}>All Orders</h1>
        </div>

        {(!orders || orders.length === 0) ? (
          <div className="empty-state">
            <h3>No orders yet</h3>
            <p>Customer orders will show up here once placed.</p>
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {orders
                .slice()
                .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate))
                .map((order) => (
                  <tr key={order.id}>
                    <td style={{ fontFamily: "var(--font-mono)" }}>#{order.id}</td>
                    <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                    <td className="price">{Number(order.totalAmount).toFixed(2)}</td>
                    <td><StatusPill status={order.status} /></td>
                    <td>
                      <select
                        value={order.status}
                        disabled={updatingId === order.id}
                        onChange={(e) => handleStatusChange(order, e.target.value)}
                        style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid var(--line)" }}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
