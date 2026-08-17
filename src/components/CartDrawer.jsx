import { img } from "../data/products";
import { fmt } from "../utils";
import { useStore } from "../context/StoreContext";

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M3 6h18" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

export default function CartDrawer({ open, onClose, onCheckout }) {
  const { cartItems, subtotal, count, setQty, removeFromCart, FREE_SHIPPING } = useStore();
  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100);

  return (
    <div className={`drawer-wrap ${open ? "open" : ""}`} aria-hidden={!open}>
      <div className="overlay" onClick={onClose} />

      <aside className="drawer">
        <header>
          <h3>
            Your cart <span>({count})</span>
          </h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close cart">✕</button>
        </header>

        {cartItems.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🛍️</div>
            <h3>Your cart is empty</h3>
            <p>Add something you love and it will show up here.</p>
            <button className="btn btn-dark" onClick={onClose}>Start shopping</button>
          </div>
        ) : (
          <>
            <div className="ship-meter">
              <p>
                {remaining > 0 ? (
                  <>Add <strong>{fmt(remaining)}</strong> more for <strong>free shipping</strong></>
                ) : (
                  <>🎉 You unlocked <strong>free shipping</strong></>
                )}
              </p>
              <div className="meter">
                <div style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="drawer-items">
              {cartItems.map(({ product, qty }) => (
                <div className="c-item" key={product.id}>
                  <img src={img(product.seed, 200)} alt={product.name} />
                  <div className="c-info">
                    <h4>{product.name}</h4>
                    <span className="p-cat">{product.category}</span>
                    <div className="c-row">
                      <div className="qty small">
                        <button onClick={() => setQty(product.id, qty - 1)} aria-label="Decrease">−</button>
                        <span>{qty}</span>
                        <button onClick={() => setQty(product.id, qty + 1)} aria-label="Increase">+</button>
                      </div>
                      <strong>{fmt(product.price * qty)}</strong>
                    </div>
                  </div>
                  <button
                    className="c-remove"
                    onClick={() => removeFromCart(product.id)}
                    aria-label={`Remove ${product.name}`}
                  >
                    <TrashIcon />
                  </button>
                </div>
              ))}
            </div>

            <footer className="drawer-foot">
              <div className="sub-row">
                <span>Subtotal</span>
                <strong>{fmt(subtotal)}</strong>
              </div>
              <p className="hint">Shipping & taxes calculated at checkout.</p>
              <button className="btn btn-dark btn-block" onClick={onCheckout}>
                Checkout →
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}