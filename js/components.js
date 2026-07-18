const { useState, useEffect } = React;

function StarRating({ value }) {
  const full = Math.round(value);
  return (
    <span style={{ color: "var(--cyan)", fontSize: 13 }}>
      {"★".repeat(full)}{"☆".repeat(5 - full)}{" "}
      <span style={{ color: "var(--muted)" }}>({value.toFixed(1)})</span>
    </span>
  );
}

function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, []);
  return <div className="toast fade-up">{message}</div>;
}

function Header({ page, setPage, cartCount, wishlistCount, isAdmin, setShowAdminLogin, logoutAdmin }) {
  return (
    <div
      style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(10,10,15,0.85)", backdropFilter: "blur(10px)",
        borderBottom: "1px solid var(--line)", padding: "16px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
      }}
    >
      <div style={{ fontSize: 20, cursor: "pointer" }} className="glow-text" onClick={() => setPage("home")}>
        NEXT GEN PRODUCTS
      </div>
      <div style={{ display: "flex", gap: 20, alignItems: "center", fontWeight: 700, fontSize: 13, letterSpacing: 1 }}>
        <span style={{ cursor: "pointer", color: page === "home" ? "var(--cyan)" : "var(--text)" }} onClick={() => setPage("home")}>HOME</span>
        <span style={{ cursor: "pointer", color: page === "shop" ? "var(--cyan)" : "var(--text)" }} onClick={() => setPage("shop")}>SHOP</span>
        <span style={{ cursor: "pointer" }} onClick={() => setPage("wishlist")}>
          ♥ WISHLIST {wishlistCount > 0 && <sup style={{ color: "var(--pink)" }}>{wishlistCount}</sup>}
        </span>
        <span style={{ cursor: "pointer" }} onClick={() => setPage("cart")}>
          🛒 CART {cartCount > 0 && <sup style={{ color: "var(--pink)" }}>{cartCount}</sup>}
        </span>
        {isAdmin ? (
          <>
            <span style={{ cursor: "pointer", color: page === "admin" ? "var(--cyan)" : "var(--text)" }} onClick={() => setPage("admin")}>CRM</span>
            <button className="btn btn-danger" onClick={logoutAdmin}>LOGOUT</button>
          </>
        ) : (
          <button className="btn btn-outline" onClick={() => setShowAdminLogin(true)}>⚙ ADMIN</button>
        )}
      </div>
    </div>
  );
}

function AdminLoginModal({ onClose, onSuccess }) {
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");
  const submit = () => {
    if (pwd === ADMIN_PASSWORD) { onSuccess(); onClose(); }
    else setErr("Incorrect password.");
  };
  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={onClose}
    >
      <div className="card fade-up" style={{ padding: 28, width: 340 }} onClick={(e) => e.stopPropagation()}>
        <h3 className="glow-text" style={{ marginTop: 0 }}>ADMIN LOGIN</h3>
        <p style={{ color: "var(--muted)", fontSize: 13 }}>Demo lock only — not real authentication.</p>
        <input
          type="password" placeholder="Enter password" value={pwd} autoFocus
          onChange={(e) => { setPwd(e.target.value); setErr(""); }}
          onKeyDown={(e) => e.key === "Enter" && submit()}
        />
        {err && <div style={{ color: "var(--pink)", fontSize: 13, marginTop: 8 }}>{err}</div>}
        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={submit}>ENTER</button>
          <button className="btn btn-outline" style={{ flex: 1 }} onClick={onClose}>CANCEL</button>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ p, index, onAddCart, onToggleWishlist, isWishlisted, isAdmin, onEdit, onDelete }) {
  return (
    <div className="card fade-up" style={{ overflow: "hidden", position: "relative", animationDelay: (index * 0.05) + "s" }}>
      <div style={{ height: 180, overflow: "hidden", position: "relative" }}>
        <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <button
          onClick={() => onToggleWishlist(p.id)}
          style={{
            position: "absolute", top: 10, right: 10, background: "rgba(0,0,0,.6)", border: "none",
            borderRadius: "50%", width: 34, height: 34, cursor: "pointer",
            color: isWishlisted ? "var(--pink)" : "#fff", fontSize: 16,
          }}
        >
          {isWishlisted ? "♥" : "♡"}
        </button>
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ fontSize: 11, letterSpacing: 1, color: "var(--cyan)", fontWeight: 700 }}>{p.category.toUpperCase()}</div>
        <div style={{ fontWeight: 800, margin: "6px 0" }}>{p.name}</div>
        <StarRating value={p.rating} />
        <div style={{ color: "var(--muted)", fontSize: 13, margin: "8px 0" }}>{p.desc}</div>
        <div style={{ color: "var(--muted)", fontSize: 11, marginBottom: 12 }}>{p.specs}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 900 }} className="glow-text">${p.price}</div>
          <button className="btn btn-primary" onClick={() => onAddCart(p)}>ADD</button>
        </div>
        {isAdmin && (
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button className="btn btn-outline" style={{ flex: 1, padding: "8px" }} onClick={() => onEdit(p)}>EDIT</button>
            <button className="btn btn-danger" style={{ flex: 1, padding: "8px" }} onClick={() => onDelete(p.id)}>DELETE</button>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductFormModal({ product, onClose, onSave }) {
  const [form, setForm] = useState(
    product || { name: "", price: "", category: "AirPods", img: "", desc: "", specs: "", rating: 4.5 }
  );
  const set = (k, v) => setForm({ ...form, [k]: v });
  const submit = () => {
    if (!form.name || !form.price) { alert("Name and price are required."); return; }
    onSave({
      ...form,
      id: form.id || Date.now(),
      price: Number(form.price),
      rating: Number(form.rating) || 4.5,
      img: form.img || "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80",
    });
    onClose();
  };
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={onClose}>
      <div className="card fade-up" style={{ padding: 28, width: 420, maxHeight: "85vh", overflowY: "auto" }} onClick={(e) => e.stopPropagation()}>
        <h3 className="glow-text" style={{ marginTop: 0 }}>{product ? "EDIT PRODUCT" : "ADD PRODUCT"}</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input placeholder="Product name" value={form.name} onChange={(e) => set("name", e.target.value)} />
          <input placeholder="Price (USD)" type="number" value={form.price} onChange={(e) => set("price", e.target.value)} />
          <select value={form.category} onChange={(e) => set("category", e.target.value)}>
            {CATEGORIES.filter((c) => c !== "All").map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input placeholder="Image URL (optional)" value={form.img} onChange={(e) => set("img", e.target.value)} />
          <textarea placeholder="Description" rows="2" value={form.desc} onChange={(e) => set("desc", e.target.value)} />
          <input placeholder="Specs" value={form.specs} onChange={(e) => set("specs", e.target.value)} />
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={submit}>{product ? "UPDATE" : "ADD"}</button>
          <button className="btn btn-outline" style={{ flex: 1 }} onClick={onClose}>CANCEL</button>
        </div>
      </div>
    </div>
  );
}

function CheckoutModal({ total, onClose, onConfirm }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const submit = () => {
    if (!name || !email) { alert("Name and email are required."); return; }
    onConfirm({ name, email });
  };
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={onClose}>
      <div className="card fade-up" style={{ padding: 28, width: 380 }} onClick={(e) => e.stopPropagation()}>
        <h3 className="glow-text" style={{ marginTop: 0 }}>CHECKOUT</h3>
        <p style={{ color: "var(--muted)", fontSize: 13 }}>Total due: <b style={{ color: "var(--cyan)" }}>${total}</b></p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
          <input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <p style={{ color: "var(--muted)", fontSize: 12, marginTop: 10 }}>
          This is a demo store — no real payment is processed.
        </p>
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={submit}>PLACE ORDER</button>
          <button className="btn btn-outline" style={{ flex: 1 }} onClick={onClose}>CANCEL</button>
        </div>
      </div>
    </div>
  );
}
