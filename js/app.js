function App() {
  const [page, setPage] = useState("home");
  const [products, setProducts] = useState(() => DB.load("products", SEED_PRODUCTS));
  const [cart, setCart] = useState(() => DB.load("cart", []));
  const [wishlist, setWishlist] = useState(() => DB.load("wishlist", []));
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = (msg) => setToast(msg);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <Header
        page={page} setPage={setPage} cartCount={cartCount} wishlistCount={wishlist.length}
        isAdmin={isAdmin} setShowAdminLogin={setShowAdminLogin}
        logoutAdmin={() => { setIsAdmin(false); setPage("home"); }}
      />

      {page === "home" && <Home setPage={setPage} />}
      {page === "shop" && (
        <Shop products={products} setProducts={setProducts} cart={cart} setCart={setCart}
          wishlist={wishlist} setWishlist={setWishlist} isAdmin={isAdmin} notify={notify} />
      )}
      {page === "cart" && <Cart cart={cart} setCart={setCart} setPage={setPage} notify={notify} />}
      {page === "wishlist" && <Wishlist products={products} wishlist={wishlist} setWishlist={setWishlist} setCart={setCart} notify={notify} />}
      {page === "admin" && isAdmin && <Dashboard products={products} />}

      {showAdminLogin && (
        <AdminLoginModal
          onClose={() => setShowAdminLogin(false)}
          onSuccess={() => { setIsAdmin(true); notify("Welcome back, admin"); setPage("admin"); }}
        />
      )}
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}

      <div style={{ textAlign: "center", padding: "30px 20px", color: "var(--muted)", fontSize: 12, borderTop: "1px solid var(--line)", marginTop: 60, position: "relative", zIndex: 1 }}>
        © {new Date().getFullYear()} NEXT GEN PRODUCTS — all data stays in this browser only.
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
