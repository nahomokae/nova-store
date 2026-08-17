import { useMemo } from "react";
import { CATEGORIES, PRODUCTS } from "../data/products";
import { useStore } from "../context/StoreContext";
import ProductCard from "./ProductCard";

const SORTS = [
  ["featured", "Sort: Featured"],
  ["price-asc", "Price: Low to High"],
  ["price-desc", "Price: High to Low"],
  ["rating", "Top Rated"],
  ["name", "Name A–Z"],
];

export default function ShopSection({ filters, patch, onQuickView }) {
  const { wishlist } = useStore();

  const list = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      if (filters.wishlistOnly && !wishlist.includes(p.id)) return false;
      if (filters.saleOnly && !(p.compareAt > p.price)) return false;
      if (filters.category !== "All" && p.category !== filters.category) return false;
      if (q && !`${p.name} ${p.category}`.toLowerCase().includes(q)) return false;
      return true;
    });

    switch (filters.sort) {
      case "price-asc": return [...filtered].sort((a, b) => a.price - b.price);
      case "price-desc": return [...filtered].sort((a, b) => b.price - a.price);
      case "rating": return [...filtered].sort((a, b) => b.rating - a.rating);
      case "name": return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
      default: return filtered;
    }
  }, [filters, wishlist]);

  const reset = () =>
    patch({ query: "", category: "All", saleOnly: false, wishlistOnly: false, sort: "featured" });

  return (
    <section id="shop" className="container shop">
      <div className="shop-head">
        <div>
          <h2>The collection</h2>
          <p className="count">
            {list.length} {list.length === 1 ? "item" : "items"}
            {filters.query && <> for “{filters.query}”</>}
          </p>
        </div>
        <label className="sort">
          <select
            value={filters.sort}
            onChange={(e) => patch({ sort: e.target.value })}
            aria-label="Sort products"
          >
            {SORTS.map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="pills">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`pill ${filters.category === c ? "active" : ""}`}
            onClick={() => patch({ category: c })}
          >
            {c}
          </button>
        ))}
        <button
          className={`pill deals ${filters.saleOnly ? "active" : ""}`}
          onClick={() => patch({ saleOnly: !filters.saleOnly })}
        >
          🔥 On Sale
        </button>
        {filters.wishlistOnly && (
          <button className="pill active" onClick={() => patch({ wishlistOnly: false })}>
            ♥ Saved ✕
          </button>
        )}
      </div>

      {list.length ? (
        <div className="grid">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={onQuickView} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <div className="empty-icon">🔍</div>
          <h3>No products found</h3>
          <p>Try a different search, or reset your filters.</p>
          <button className="btn btn-dark" onClick={reset}>Reset filters</button>
        </div>
      )}
    </section>
  );
}