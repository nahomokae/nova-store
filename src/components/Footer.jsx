import { useState } from "react";
import { CATEGORIES } from "../data/products";
import { useStore } from "../context/StoreContext";

export default function Footer({ onShopCategory }) {
  const { toast } = useStore();
  const [email, setEmail] = useState("");

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast("Please enter a valid email", "error");
      return;
    }
    toast("You're on the list! Check your inbox 🎉");
    setEmail("");
  };

  const demoLink = () => toast("This is a demo link ✨", "info");

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="logo">NOVA<span>●</span></div>
            <p className="blurb">
              Thoughtfully engineered tech and home essentials, tested by real
              humans and shipped carbon-neutral since 2021.
            </p>
            <form className="news" onSubmit={subscribe}>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Email for newsletter"
              />
              <button type="submit">Join</button>
            </form>
          </div>

          <div>
            <h4>Shop</h4>
            <ul>
              {CATEGORIES.filter((c) => c !== "All").map((c) => (
                <li key={c}>
                  <button onClick={() => onShopCategory(c)}>{c}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Support</h4>
            <ul>
              {["Shipping", "Returns", "Warranty", "Contact us"].map((l) => (
                <li key={l}><button onClick={demoLink}>{l}</button></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              {["About", "Journal", "Careers", "Press"].map((l) => (
                <li key={l}><button onClick={demoLink}>{l}</button></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} NOVA Supply Co. Built with React.</span>
          <div className="pay">
            <span>VISA</span><span>MASTERCARD</span><span>AMEX</span><span>PAYPAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}