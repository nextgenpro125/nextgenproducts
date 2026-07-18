function Home({ setPage }) {
  return (
    <div style={{ padding: "90px 24px", textAlign: "center", position: "relative", zIndex: 1 }}>
      <div className="hero-float">
        <div style={{ fontSize: 14, letterSpacing: 4, color: "var(--muted)", marginBottom: 14 }}>
          AIRPODS · CASES · CHARGERS · ACCESSORIES
        </div>
        <h1 className="glow-text" style={{ fontSize: "clamp(38px,7vw,72px)", margin: "0 0 20px" }}>
          NEXT GEN PRODUCTS
        </h1>
      </div>
      <p style={{ color: "var(--muted)", maxWidth: 520, margin: "0 auto 34px", fontSize: 16 }}>
        Premium audio gear and accessories, built for people who want their setup
        to sound and look like it's from the future.
      </p>
      <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
        <button className="btn btn-primary" onClick={() => setPage("shop")}>SHOP NOW</button>
        <button className="btn btn-outline" onClick={() => setPage("shop")}>VIEW CATALOG</button>
      </div>
      <div style={{ marginTop: 70, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 20, maxWidth: 900, marginLeft: "auto", marginRight: "auto" }}>
        {[
          ["Free Shipping", "On every order, no minimum"],
          ["Secure Checkout", "Your data stays on this device"],
          ["24/7 Support", "We're here whenever you need us"],
        ].map(([t, d], i) => (
          <div className="card fade-up" key={i} style={{ padding: 22, animationDelay: i * 0.1 + "s" }}>
            <div style={{ color: "var(--cyan)", fontWeight: 800, marginBottom: 6 }}>{t}</div>
            <div style={{ color: "var(--muted)", fontSize: 13 }}>{d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Shop({ products, setProducts, cart, setCart, wishlist, setWishlist, isAdmin, notify }) {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [maxPrice, setMaxPrice] = useState(600);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = products.filter(
    (p) => (cat === "All" || p.category === cat) && p.price <= maxPrice && p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (p) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === p.id);
      const next = existing ? prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i)) : [...prev, { ...p, qty: 1 }];
      DB.save("cart", next);
      return next;
    });
    notify(`${p.name} added to cart`);
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      DB.save("wishlist", next);
      return next;
    });
  };

  const saveProduct = (p) => {
    setProducts((prev) => {
      const exists = prev.some((x) => x.id === p.id);
      const next = exists ? prev.map((x) => (x.id === p.id ? p : x)) : [...prev, p];
      DB.save("products", next);
      return next;
    });
    notify(editing ? "Product updated" : "Product added");
    setEditing(null);
  };

  const deleteProduct = (id) => {
    setProducts((prev) => {
      const next = prev.filter((p) => p.id !== id);
      DB.save("products", next);
      return next;
    });
    notify("Product deleted");
  };

  return (
    <div style={{ padding: "32px 24px", position: "relative", zIndex: 1 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, marginBottom: 24 }}>
        <h2 className="glow-text" style={{ margin: 0 }}>SHOP</h2>
        {isAdmin && <button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}>+ ADD PRODUCT</button>}
      </div>

      <div className="card" style={{ padding: 18, marginBottom: 26, display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        <input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ maxWidth: 240 }} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={"btn " + (cat === c ? "btn-primary" : "btn-outline")} style={{ padding: "8px 14px", fontSize: 12 }}>
              {c}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: "auto" }}>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>Max ${maxPrice}</span>
          <input type="range" min="10" max="600" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} style={{ width: 140 }} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", color: "var(--muted)", padding: 60 }}>No products match your filters.</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 20 }}>
          {filtered.map((p, i) => (
            <ProductCard
              key={p.id} p={p} index={i} onAddCart={addToCart}
              onToggleWishlist={toggleWishlist} isWishlisted={wishlist.includes(p.id)}
              isAdmin={isAdmin} onEdit={(prod) => { setEditing(prod); setShowForm(true); }} onDelete={deleteProduct}
            />
          ))}
        </div>
      )}

      {showForm && <ProductFormModal product={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSave={saveProduct} />}
    </div>
  );
}

function Cart({ cart, setCart, setPage, notify }) {
  const [showCheckout, setShowCheckout] = useState(false);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const updateQty = (id, qty) => {
    setCart((prev) => {
      const next = qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i));
      DB.save("cart", next);
      return next;
    });
  };

  const confirmOrder = ({ name, email }) => {
    const orders = DB.load("orders", []);
    const order = { id: Date.now(), items: cart, total, date: new Date().toLocaleString(), customerName: name, customerEmail: email };
    DB.save("orders", [...orders, order]);

    // upsert customer record — this is the "CRM" side of things
    const customers = DB.load("customers", {});
    const existing = customers[email] || { name, email, orders: 0, totalSpent: 0 };
    customers[email] = { ...existing, name, orders: existing.orders + 1, totalSpent: existing.totalSpent + total };
    DB.save("customers", customers);

    setCart([]); DB.save("cart", []);
    setShowCheckout(false);
    notify("Order placed! Thanks, " + name + ".");
    setPage("shop");
  };

  return (
    <div style={{ padding: "32px 24px", maxWidth: 700, margin: "0 auto", position: "relative", zIndex: 1 }}>
      <h2 className="glow-text">YOUR CART</h2>
      {cart.length === 0 ? (
        <div style={{ color: "var(--muted)", textAlign: "center", padding: 60 }}>
          Your cart is empty. <span style={{ color: "var(--cyan)", cursor: "pointer" }} onClick={() => setPage("shop")}>Go shop →</span>
        </div>
      ) : (
        <>
          {cart.map((i) => (
            <div key={i.id} className="card fade-up" style={{ padding: 16, display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
              <img src={i.img} style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 8 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{i.name}</div>
                <div style={{ color: "var(--muted)", fontSize: 13 }}>${i.price} each</div>
              </div>
              <input type="number" min="0" value={i.qty} onChange={(e) => updateQty(i.id, Number(e.target.value))} style={{ width: 60 }} />
              <div style={{ fontWeight: 800, width: 70, textAlign: "right" }}>${i.price * i.qty}</div>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24 }}>
            <div style={{ fontSize: 22 }} className="glow-text">TOTAL: ${total}</div>
            <button className="btn btn-primary" onClick={() => setShowCheckout(true)}>CHECKOUT</button>
          </div>
        </>
      )}
      {showCheckout && <CheckoutModal total={total} onClose={() => setShowCheckout(false)} onConfirm={confirmOrder} />}
    </div>
  );
}

function Wishlist({ products, wishlist, setWishlist, setCart, notify }) {
  const items = products.filter((p) => wishlist.includes(p.id));
  const remove = (id) => setWishlist((prev) => { const next = prev.filter((x) => x !== id); DB.save("wishlist", next); return next; });
  const addCart = (p) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === p.id);
      const next = existing ? prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i)) : [...prev, { ...p, qty: 1 }];
      DB.save("cart", next);
      return next;
    });
    notify(`${p.name} added to cart`);
  };
  return (
    <div style={{ padding: "32px 24px", position: "relative", zIndex: 1 }}>
      <h2 className="glow-text">WISHLIST</h2>
      {items.length === 0 ? (
        <div style={{ color: "var(--muted)", textAlign: "center", padding: 60 }}>Nothing saved yet. Tap the heart on a product to save it here.</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 20 }}>
          {items.map((p) => (
            <div key={p.id} className="card fade-up" style={{ padding: 16 }}>
              <img src={p.img} style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 8 }} />
              <div style={{ fontWeight: 800, margin: "10px 0 4px" }}>{p.name}</div>
              <div className="glow-text" style={{ fontSize: 18, marginBottom: 10 }}>${p.price}</div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => addCart(p)}>ADD TO CART</button>
                <button className="btn btn-danger" onClick={() => remove(p.id)}>✕</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Dashboard({ products }) {
  const [tab, setTab] = useState("overview");
  const orders = DB.load("orders", []);
  const customersMap = DB.load("customers", {});
  const customers = Object.values(customersMap);
  const revenue = orders.reduce((s, o) => s + o.total, 0);

  const stats = [
    ["Total Revenue", "$" + revenue],
    ["Total Orders", orders.length],
    ["Total Customers", customers.length],
    ["Total Products", products.length],
  ];

  return (
    <div style={{ padding: "32px 24px", position: "relative", zIndex: 1 }}>
      <h2 className="glow-text">ADMIN CRM DASHBOARD</h2>

      <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
        {[["overview", "OVERVIEW"], ["orders", "ORDERS"], ["customers", "CUSTOMERS"]].map(([id, label]) => (
          <button key={id} className={"btn " + (tab === id ? "btn-primary" : "btn-outline")} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 16 }}>
          {stats.map(([label, val]) => (
            <div className="card fade-up" key={label} style={{ padding: 20 }}>
              <div style={{ color: "var(--muted)", fontSize: 12, letterSpacing: 1 }}>{label.toUpperCase()}</div>
              <div className="glow-text" style={{ fontSize: 26, fontWeight: 900 }}>{val}</div>
            </div>
          ))}
        </div>
      )}

      {tab === "orders" && (
        orders.length === 0 ? <div style={{ color: "var(--muted)" }}>No orders yet.</div> : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ textAlign: "left", color: "var(--muted)", fontSize: 12 }}>
                  <th style={{ padding: 10 }}>DATE</th><th>CUSTOMER</th><th>ITEMS</th><th>TOTAL</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice().reverse().map((o) => (
                  <tr key={o.id} style={{ borderTop: "1px solid var(--line)" }}>
                    <td style={{ padding: 10 }}>{o.date}</td>
                    <td>{o.customerName || "Guest"}<br /><span style={{ color: "var(--muted)", fontSize: 11 }}>{o.customerEmail}</span></td>
                    <td>{o.items.map((i) => i.name + " x" + i.qty).join(", ")}</td>
                    <td className="glow-text" style={{ fontWeight: 800 }}>${o.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}

      {tab === "customers" && (
        customers.length === 0 ? <div style={{ color: "var(--muted)" }}>No customers yet — they appear here after checkout.</div> : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ textAlign: "left", color: "var(--muted)", fontSize: 12 }}>
                  <th style={{ padding: 10 }}>NAME</th><th>EMAIL</th><th>ORDERS</th><th>TOTAL SPENT</th>
                </tr>
              </thead>
              <tbody>
                {customers.sort((a, b) => b.totalSpent - a.totalSpent).map((c) => (
                  <tr key={c.email} style={{ borderTop: "1px solid var(--line)" }}>
                    <td style={{ padding: 10 }}>{c.name}</td>
                    <td>{c.email}</td>
                    <td>{c.orders}</td>
                    <td className="glow-text" style={{ fontWeight: 800 }}>${c.totalSpent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
}
