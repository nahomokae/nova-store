import { useState } from "react";
import { useStore } from "../context/StoreContext";
import { img } from "../data/products";
import { fmt } from "../utils";

const initialForm = {
  name: "", email: "", address: "", city: "", zip: "",
  card: "", expiry: "", cvv: "",
};

export default function CheckoutView({ onBack, onSuccess }) {
  const { cartItems, subtotal, shipping, tax, total, count, clearCart, toast } = useStore();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);

  const set = (k) => (e) => {
    let v = e.target.value;
    if (k === "card") v = v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
    if (k === "expiry") {
      v = v.replace(/\D/g, "").slice(0, 4);
      if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
    }
    if (k === "cvv") v = v.replace(/\D/g, "").slice(0, 4);
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (form.address.trim().length < 5) e.address = "Enter your street address";
    if (!form.city.trim()) e.city = "City is required";
    if (!/^\d{4,6}$/.test(form.zip)) e.zip = "Invalid ZIP code";
    if (form.card.replace(/\s/g, "").length !== 16) e.card = "Card number must be 16 digits";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) e.expiry = "Use MM/YY";
    if (form.cvv.length < 3) e.cvv = "3–4 digits";
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      toast("Please fix the highlighted fields", "error");
      return;
    }
    setProcessing(true);
    // Simulated payment processing — replace with Stripe/PayPal in production
    setTimeout(() => {
      const order = {
        id: "NV-" + Date.now().toString(36).toUpperCase(),
        total, count,
        email: form.email,
        name: form.name,
      };
      clearCart();
      onSuccess(order);
    }, 1500);
  };

  const field = (label, k, placeholder) => (
    <label className="field" key={k}>
      <span>{label}</span>
      <input
        value={form[k]}
        onChange={set(k)}
        placeholder={placeholder}
        className={errors[k] ? "invalid" : ""}
        inputMode={["card", "cvv", "zip"].includes(k) ? "numeric" : undefined}
        autoComplete={k === "email" ? "email" : k === "name" ? "name" : undefined}
      />
      {errors[k] && <em>{errors[k]}</em>}
    </label>
  );

  if (cartItems.length === 0) {
    return (
      <section className="container checkout">
        <div className="empty">
          <div className="empty-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add some products before checking out.</p>
          <button className="btn btn-dark" onClick={onBack}>Browse products</button>
        </div>
      </section>
    );
  }

  return (
    <section className="container checkout">
      <button className="back" onClick={onBack}>← Back to shop</button>
      <h2 className="checkout-title">Checkout</h2>

      <div className="checkout-grid">
        <form onSubmit={submit} noValidate>
          <div className="panel">
            <h3><span className="step-num">1</span> Contact & shipping</h3>
            <div className="form-grid">
              {field("Full name", "name", "Jane Doe")}
              {field("Email", "email", "jane@example.com")}
              {field("Address", "address", "123 Market Street")}
              <div className="row2">
                {field("City", "city", "San Francisco")}
                {field("ZIP code", "zip", "94103")}
              </div>
            </div>

            <h3><span className="step-num">2</span> Payment</h3>
            <div className="demo-note">
              🔒 Demo checkout — use any data, e.g. card 4242 4242 4242 4242. No real charge.
            </div>
            <div className="form-grid">
              {field("Card number", "card", "4242 4242 4242 4242")}
              <div className="row2">
                {field("Expiry", "expiry", "MM/YY")}
                {field("CVV", "cvv", "123")}
              </div>
            </div>

            <button className="btn btn-dark btn-block" disabled={processing}>
              {processing ? "Processing payment…" : `Pay ${fmt(total)} 🔒`}
            </button>
          </div>
        </form>

        <aside className="panel summary sticky">
          <h3>Order summary</h3>
          {cartItems.map(({ product, qty }) => (
            <div className="sum-item" key={product.id}>
              <img src={img(product.seed, 200)} alt="" />
              <span className="n">{product.name}</span>
              <span className="q">×{qty}</span>
              <strong>{fmt(product.price * qty)}</strong>
            </div>
          ))}
          <div className="line"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
          <div className="line">
            <span>Shipping</span>
            <span>{shipping === 0 ? <span className="free">FREE</span> : fmt(shipping)}</span>
          </div>
          <div className="line"><span>Tax (8%)</span><span>{fmt(tax)}</span></div>
          <div className="line total"><span>Total</span><span>{fmt(total)}</span></div>
        </aside>
      </div>
    </section>
  );
}