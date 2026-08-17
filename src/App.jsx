import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShopSection from "./components/ShopSection";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import CheckoutView from "./components/CheckoutView";
import SuccessView from "./components/SuccessView";
import Toasts from "./components/Toasts";
import Footer from "./components/Footer";

const DEFAULT_FILTERS = {
  category: "All",
  sort: "featured",
  query: "",
  wishlistOnly: false,
  saleOnly: false,
};

export default function App() {
  const [view, setView] = useState("home"); // home | checkout | success
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [order, setOrder] = useState(null);

  const patch = (p) => setFilters((f) => ({ ...f, ...p }));

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);

  // Lock body scroll when overlays are open
  useEffect(() => {
    document.body.style.overflow = cartOpen || quickView ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen, quickView]);

  // Escape closes overlays
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setQuickView(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goShop = (p) => {
    setView("home");
    patch(p);
    setTimeout(() => {
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  return (
    <div className="app">
      <div className="announce">
        Free shipping on orders over $100 &nbsp;·&nbsp; 30-day hassle-free returns
      </div>

      <Navbar
        filters={filters}
        patch={patch}
        onCart={() => setCartOpen(true)}
        onHome={() => setView("home")}
        onWishlist={() =>
          goShop({ wishlistOnly: !filters.wishlistOnly, saleOnly: false })
        }
      />

      {view === "home" && (
        <>
          <Hero
            onShop={() => goShop({ category: "All", saleOnly: false, wishlistOnly: false })}
            onDeals={() => goShop({ saleOnly: true })}
          />
          <ShopSection filters={filters} patch={patch} onQuickView={setQuickView} />
        </>
      )}

      {view === "checkout" && (
        <CheckoutView
          onBack={() => setView("home")}
          onSuccess={(o) => { setOrder(o); setView("success"); }}
        />
      )}

      {view === "success" && <SuccessView order={order} onHome={() => setView("home")} />}

      <Footer
        onShopCategory={(c) => goShop({ category: c, saleOnly: false, wishlistOnly: false })}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => { setCartOpen(false); setView("checkout"); }}
      />

      {quickView && (
        <ProductModal key={quickView.id} product={quickView} onClose={() => setQuickView(null)} />
      )}

      <Toasts />
    </div>
  );
}