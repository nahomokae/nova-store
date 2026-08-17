import { useStore } from "../context/StoreContext";

const SearchIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const HeartIcon = ({ filled }) => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
  </svg>
);

const BagIcon = () => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

export default function Navbar({ filters, patch, onCart, onHome, onWishlist }) {
  const { count, wishlist } = useStore();

  return (
    <header className="nav">
      <div className="nav-inner container">
        <button className="logo" onClick={onHome} aria-label="NOVA home">
          NOVA<span>●</span>
        </button>

        <div className="search">
          <SearchIcon />
          <input
            value={filters.query}
            onChange={(e) => patch({ query: e.target.value })}
            placeholder="Search headphones, lamps, watches…"
            aria-label="Search products"
          />
          {filters.query && (
            <button className="clear-x" onClick={() => patch({ query: "" })} aria-label="Clear search">
              ✕
            </button>
          )}
        </div>

        <div className="nav-actions">
          <button
            className={`icon-btn ${filters.wishlistOnly ? "active" : ""}`}
            onClick={onWishlist}
            aria-label="Wishlist"
            title="View saved items"
          >
            <HeartIcon filled={filters.wishlistOnly} />
            {wishlist.length > 0 && (
              <span key={wishlist.length} className="badge alt">{wishlist.length}</span>
            )}
          </button>

          <button className="icon-btn" onClick={onCart} aria-label="Open cart" title="Open cart">
            <BagIcon />
            {count > 0 && <span key={count} className="badge">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}