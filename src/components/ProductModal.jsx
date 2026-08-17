import { useState } from "react";
import { img } from "../data/products";
import { fmt } from "../utils";
import { useStore } from "../context/StoreContext";
import Stars from "./Stars";

export default function ProductModal({ product, onClose }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [qty, setQty] = useState(1);

  const wished = wishlist.includes(product.id);
  const onSale = product.compareAt > product.price;
  const pct = onSale ? Math.round((1 - product.price / product.compareAt) * 100) : 0;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

        <div className="modal-media">
          <img src={img(product.seed, 800)} alt={product.name} />
          {onSale && <span className="tag sale">−{pct}%</span>}
        </div>

        <div className="modal-info">
          <span className="p-cat">{product.category}</span>
          <h2>{product.name}</h2>
          <Stars rating={product.rating} reviews={product.reviews} />

          <div className="modal-price">
            <strong>{fmt(product.price)}</strong>
            {onSale && <s>{fmt(product.compareAt)}</s>}
          </div>

          <p className="modal-desc">{product.description}</p>

          <ul className="feat">
            {product.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <div className="modal-actions">
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Increase">+</button>
            </div>

            <button
              className="btn btn-dark btn-grow"
              onClick={() => { addToCart(product.id, qty); onClose(); }}
            >
              Add to cart · {fmt(product.price * qty)}
            </button>

            <button
              className={`icon-btn ${wished ? "active" : ""}`}
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={wished ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
              </svg>
            </button>
          </div>

          <p className="meta">
            Free shipping over $100 · 30-day returns · 2-year warranty
          </p>
        </div>
      </div>
    </div>
  );
}