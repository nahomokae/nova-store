import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { PRODUCTS, FREE_SHIPPING, TAX_RATE, SHIPPING_FLAT } from "../data/products";

const StoreContext = createContext(null);

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load("nova-cart", []));
  const [wishlist, setWishlist] = useState(() => load("nova-wishlist", []));
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  useEffect(() => {
    localStorage.setItem("nova-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("nova-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toast = useCallback((msg, type = "success") => {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  const addToCart = useCallback(
    (id, qty = 1) => {
      setCart((c) => {
        const found = c.find((i) => i.id === id);
        return found
          ? c.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
          : [...c, { id, qty }];
      });
      const p = PRODUCTS.find((p) => p.id === id);
      toast(`${p ? p.name : "Item"} added to cart 🛒`);
    },
    [toast]
  );

  const setQty = useCallback((id, qty) => {
    setCart((c) =>
      qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i))
    );
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((c) => c.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (id) => {
      const has = wishlist.includes(id);
      setWishlist((w) => (has ? w.filter((x) => x !== id) : [...w, id]));
      const p = PRODUCTS.find((p) => p.id === id);
      toast(has ? "Removed from wishlist" : `${p ? p.name : "Item"} saved to wishlist ♥`, has ? "info" : "success");
    },
    [wishlist, toast]
  );

  const cartItems = useMemo(
    () =>
      cart
        .map((i) => ({ ...i, product: PRODUCTS.find((p) => p.id === i.id) }))
        .filter((i) => i.product),
    [cart]
  );

  const count = cartItems.reduce((s, i) => s + i.qty, 0);
  const subtotal = cartItems.reduce((s, i) => s + i.qty * i.product.price, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING_FLAT;
  const tax = +(subtotal * TAX_RATE).toFixed(2);
  const total = +(subtotal + shipping + tax).toFixed(2);

  const value = useMemo(
    () => ({
      cart, cartItems, count, subtotal, shipping, tax, total,
      wishlist, toasts, FREE_SHIPPING,
      addToCart, setQty, removeFromCart, clearCart, toggleWishlist, toast,
    }),
    [cart, cartItems, count, subtotal, shipping, tax, total, wishlist, toasts,
     addToCart, setQty, removeFromCart, clearCart, toggleWishlist, toast]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}