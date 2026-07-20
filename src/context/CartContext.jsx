import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  addToCart as apiAddToCart,
  clearCart as apiClearCart,
  getCart,
  removeCartItem as apiRemoveCartItem,
  updateCartItem as apiUpdateCartItem,
} from "../api/cart";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState(null); // { cartId, items, grandTotal }
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(null);
      return;
    }
    setLoading(true);
    try {
      const res = await getCart();
      setCart(res.data);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = async (bookId, quantity) => {
    const res = await apiAddToCart(bookId, quantity);
    setCart(res.data);
    return res;
  };

  const updateItem = async (itemId, bookId, quantity) => {
    const res = await apiUpdateCartItem(itemId, bookId, quantity);
    setCart(res.data);
    return res;
  };

  const removeItem = async (itemId) => {
    const res = await apiRemoveCartItem(itemId);
    setCart(res.data);
    return res;
  };

  const clear = async () => {
    await apiClearCart();
    setCart(null);
  };

  const itemCount =
    cart?.items?.reduce((sum, i) => sum + i.quantity, 0) ?? 0;

  return (
    <CartContext.Provider
      value={{ cart, loading, itemCount, refreshCart, addToCart, updateItem, removeItem, clear }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
