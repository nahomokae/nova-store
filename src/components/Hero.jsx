import { img } from "../data/products";

const PERKS = [
  "Free shipping over $100",
  "30-day easy returns",
  "2-year warranty",
  "Secure checkout",
  "Carbon-neutral delivery",
];

export default function Hero({ onShop, onDeals }) {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <span className="eyebrow">● New season drop — live now</span>
        <h1>
          Everyday gear, <em>engineered</em> to keep pace.
        </h1>
        <p>
          Audio, wearables and home essentials — tested by real humans, rated 4.8★
          on average, and delivered to your door in 48 hours.
        </p>
        <div className="hero-cta">
          <button className="btn btn-dark" onClick={onShop}>
            Shop the collection →
          </button>
          <button className="btn btn-ghost" onClick={onDeals}>
            🔥 View deals
          </button>
        </div>
        <div className="hero-stats">
          <div><strong>25k+</strong><span>orders delivered</span></div>
          <div><strong>4.8★</strong><span>average rating</span></div>
          <div><strong>48h</strong><span>fast delivery</span></div>
        </div>
      </div>

      <div className="hero-media">
        <img src={img("nova-hero-gear", 760)} alt="Featured NOVA product on a desk" />
        <div className="float-card rating-card">
          <strong>★★★★★ 4.8</strong>
          <span>2,340 reviews this month</span>
        </div>
        <div className="float-card price-card">
          <span>Aria Earbuds Pro</span>
          <strong>$159.00</strong>
        </div>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...PERKS, ...PERKS].map((p, i) => (
            <span key={i}>{p}</span>
          ))}
        </div>
      </div>
    </section>
  );
}