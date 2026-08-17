import { useStore } from "../context/StoreContext";

export default function Toasts() {
  const { toasts } = useStore();

  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span>{t.type === "success" ? "✓" : t.type === "error" ? "!" : "ℹ"}</span>
          {t.msg}
        </div>
      ))}
    </div>
  );
}