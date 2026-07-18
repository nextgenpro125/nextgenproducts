// ---------- tiny local "database" layer (localStorage-backed) ----------
// This simulates a simple DB/CRM entirely inside the browser: products,
// orders and customers are all just JSON records saved under their own key.

const DB = {
  load(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  save(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.error("Storage failed:", e);
    }
  },
};

const ADMIN_PASSWORD = "admin123"; // client-side demo gate only — not real authentication

const CATEGORIES = ["All", "AirPods", "Cases", "Chargers", "Cables", "Speakers", "Watches"];

const SEED_PRODUCTS = [
  { id: 1, name: "AIRPODS PRO X2", price: 249, category: "AirPods", rating: 4.9,
    img: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80",
    desc: "Active noise cancellation with adaptive transparency.",
    specs: "ANC · Spatial audio · 30hr with case" },
  { id: 2, name: "AIRPODS MAX NEON", price: 549, category: "AirPods", rating: 4.8,
    img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",
    desc: "Over-ear premium sound with a next-gen finish.",
    specs: "Hi-Fi driver · ANC · 20hr battery" },
  { id: 3, name: "CHROMA SILICONE CASE", price: 24, category: "Cases", rating: 4.5,
    img: "https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=600&q=80",
    desc: "Shockproof case with a glow-in-the-dark trim.",
    specs: "Drop protection · Carabiner clip · 4 colors" },
  { id: 4, name: "NEON CARBON CASE", price: 34, category: "Cases", rating: 4.6,
    img: "https://images.unsplash.com/photo-1601593346740-925612772716?w=600&q=80",
    desc: "Carbon-fiber texture with metallic edge trim.",
    specs: "Wireless-charge compatible · Slim profile" },
  { id: 5, name: "TITAN 100W GAN CHARGER", price: 59, category: "Chargers", rating: 4.7,
    img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80",
    desc: "Charge three devices at once, no overheating.",
    specs: "100W GaN · 3-port · Foldable plug" },
  { id: 6, name: "PULSE WIRELESS PAD", price: 39, category: "Chargers", rating: 4.4,
    img: "https://images.unsplash.com/photo-1618410320928-25228d811631?w=600&q=80",
    desc: "15W fast wireless charging pad with RGB ring.",
    specs: "15W · Qi certified · LED ring" },
  { id: 7, name: "VORTEX BRAIDED CABLE", price: 19, category: "Cables", rating: 4.5,
    img: "https://images.unsplash.com/photo-1601524909162-ae8725290836?w=600&q=80",
    desc: "Tangle-free braided cable, built to survive years of use.",
    specs: "USB-C to USB-C · 6ft · 100W PD" },
  { id: 8, name: "ECLIPSE SPEAKER MINI", price: 89, category: "Speakers", rating: 4.6,
    img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    desc: "Pocket-size speaker with room-filling bass.",
    specs: "360° sound · IPX7 · 12hr battery" },
  { id: 9, name: "AURORA PRO WATCH", price: 399, category: "Watches", rating: 4.9,
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    desc: "Future tech on your wrist, tuned for everyday wear.",
    specs: "AMOLED display · 5G ready · Water resistant" },
];
