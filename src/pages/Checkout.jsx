import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { placeOrder } from "../api/orders";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

const PAYMENT_METHODS = ["Cash on Delivery", "UPI", "Credit / Debit Card"];

export default function Checkout() {
  const { cart, loading, clear } = useCart();
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();
  const navigate = useNavigate();

  if (!loading && (!cart || !cart.items || cart.items.length === 0)) {
    return <Navigate to="/cart" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!deliveryAddress.trim()) {
      setErrors({ deliveryAddress: "Delivery address is required" });
      return;
    }

    setSubmitting(true);
    try {
      const res = await placeOrder({ deliveryAddress: deliveryAddress.trim(), paymentMethod });
      await clear();
      showToast(`Order #${res.data.id} placed successfully`);
      navigate("/orders");
    } catch (err) {
      const data = err.response?.data;
      if (data?.data && typeof data.data === "object") {
        setErrors(data.data);
      } else {
        showToast(data?.message || "Couldn't place order", "error");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-wrap">
      <div className="container">
        <h1 style={{ fontSize: 28, marginBottom: 22 }}>Checkout</h1>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 32, alignItems: "start" }}>
          <form className="form-card wide" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="address">Delivery Address</label>
              <textarea
                id="address"
                placeholder="221B Baker Street, London, United Kingdom - 123456"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
              />
              {errors.deliveryAddress && <div className="field-error">{errors.deliveryAddress}</div>}
            </div>

            <div className="field">
              <label>Payment Method</label>
              <div className="radio-group">
                {PAYMENT_METHODS.map((method) => (
                  <label
                    key={method}
                    className={`radio-option${paymentMethod === method ? " selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method)}
                    />
                    {method}
                  </label>
                ))}
              </div>
              {errors.paymentMethod && <div className="field-error">{errors.paymentMethod}</div>}
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
              {submitting ? "Placing Order…" : `Confirm Order · ₹${cart ? Number(cart.grandTotal).toFixed(2) : "0.00"}`}
            </button>
          </form>

          {cart && (
            <div className="form-card">
              <h3 style={{ fontSize: 16, marginBottom: 14 }}>Order Summary</h3>
              {cart.items.map((item) => (
                <div key={item.itemId} style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, marginBottom: 8 }}>
                  <span>{item.title} × {item.quantity}</span>
                  <span className="price">{Number(item.total).toFixed(2)}</span>
                </div>
              ))}
              <div style={{ borderTop: "1px solid var(--line)", marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                <span>Total</span>
                <span className="price">{Number(cart.grandTotal).toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
