import { fmt } from "../utils";

export default function SuccessView({ order, onHome }) {
  if (!order) return null;

  return (
    <section className="container success">
      <div className="success-card">
        <div className="check-badge">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>

        <h2>Thank you, {order.name.split(" ")[0]}!</h2>
        <p>
          Your order <strong>{order.id}</strong> is confirmed.
          A receipt was sent to <strong>{order.email}</strong>.
        </p>

        <div className="success-stats">
          <div><span>Items</span><strong>{order.count}</strong></div>
          <div><span>Total paid</span><strong>{fmt(order.total)}</strong></div>
          <div><span>Arrives in</span><strong>2–3 days</strong></div>
        </div>

        <button className="btn btn-dark" onClick={onHome}>Continue shopping</button>
      </div>
    </section>
  );
}