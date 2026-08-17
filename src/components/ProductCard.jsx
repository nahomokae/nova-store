import { img } from "../data/products";
import { fmt } from "../utils";
import { useStore } from "../context/StoreContext";
import Stars from "./Stars";

export default function ProductCard({ product, onQuickView }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const wished = wishlist.includes(product.id);
  const onSale = product.compareAt > product.price;
  const pct = onSale ? Math.round((1 - product.price / product.compareAt) * 100) : 0;

  return (
    <article className="p-card">
      <div className="p-media" onClick={() => onQuickView(product)}>
        <img src={img(product.seed)} alt={product.name} loading="lazy" />

        {onSale ? (
          <span className="tag sale">−{pct}%</span>
        ) : product.badge ? (
          <span className={`tag ${product.badge === "New" ? "new" : ""}`}>{product.badge}</span>
        ) : null}

        <button
          className={`wish ${wished ? "active" : ""}`}
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill={wished ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
          </svg>
        </button>

        <button
          className="quick"
          onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
        >
          Quick view
        </button>
      </div>

      <div className="p-body">
        <span className="p-cat">{product.category}</span>
        <h3 onClick={() => onQuickView(product)}>{product.name}</h3>
        <Stars rating={product.rating} reviews={product.reviews} />

        <div className="p-foot">
          <div className="p-price">
            <strong>{fmt(product.price)}</strong>
            {onSale && <s>{fmt(product.compareAt)}</s>}
          </div>
          <button className="btn btn-dark btn-sm" onClick={() => addToCart(product.id)}>
            Add
          </button>
        </div>

        {product.stock < 15 && (
          <span className="low">⚡ Only {product.stock} left in stock</span>
        )}
      </div>
    </article>
  );
}