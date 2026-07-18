# Next Gen Products

An AirPods, cases & accessories store — GTA-neon look, animated 4D-style intro,
shopping cart, wishlist, and an admin CRM (products, orders, customers).

Everything runs in the browser (no server, no database to set up). Data is saved
in `localStorage`, so it's private to each visitor's own browser.

## Files in this project

```
index.html          → the page itself
css/styles.css       → all styling + the intro animation
js/animations.js     → runs the 4D intro splash screen
js/data.js           → product catalog + tiny "database" helper + CRM data
js/components.js     → reusable pieces (header, product card, modals...)
js/pages.js          → Home, Shop, Cart, Wishlist, CRM Dashboard
js/app.js            → wires everything together and starts the app
```

---

## How to put this website online (step by step, easy version)

### Step 1 — Create a free GitHub account
1. Go to **github.com**
2. Click **Sign up** and follow the steps (just an email + password)

### Step 2 — Create a new repository (a folder for your project)
1. Once logged in, click the **+** icon top-right → **New repository**
2. Name it `next-gen-products`
3. Leave everything else as default → click **Create repository**

### Step 3 — Upload the files
1. On your new repository page, click **Add file → Upload files**
2. Drag in **all the files and folders** from this project (`index.html`, the
   `css` folder, and the `js` folder) — keep the folder structure the same
3. Scroll down, click **Commit changes**

### Step 4 — Connect it to Netlify (this makes it a real live website)
1. Go to **netlify.com** and sign up (you can sign up using your GitHub account
   — that's the easiest way)
2. Click **Add new site → Import an existing project**
3. Choose **GitHub**, then pick your `next-gen-products` repository
4. Leave the settings as they are (no build command needed) → click **Deploy site**
5. Wait about 30 seconds — Netlify will give you a live link like:
   `https://next-gen-products-123abc.netlify.app`

That link is your real, working website. Anyone can open it.

### Step 5 — (Optional) Use your own domain name, like nextgenproducts.com
1. Buy a domain from somewhere like Namecheap or Google Domains (a few dollars a year)
2. In Netlify, go to **Site settings → Domain management → Add a domain**
3. Follow Netlify's instructions to point your domain at your site
4. Wait a bit for it to update — then your custom domain works too

### From now on...
Every time you upload new/changed files to your GitHub repository, Netlify
will automatically rebuild and update your live site within a minute or two.
You never have to manually re-upload to Netlify again.

---

## How to use the store

**As a shopper:** browse the Shop page, search or filter by category, tap the
heart to save something to your Wishlist, add items to your Cart, then Checkout
(you'll be asked for a name + email — this is just so the demo can show a
"customer" in the CRM, no real payment happens).

**As the admin:** click **⚙ ADMIN** (top right), password is `admin123`.
Once logged in you can:
- Add, edit or delete products (from the Shop page)
- Open **CRM** in the top menu to see:
  - **Overview** — total revenue, orders, customers, products
  - **Orders** — every order placed, with who bought what
  - **Customers** — every customer, how many orders, how much they've spent

### Important note on the admin password
The password check happens in the website's own code, which means anyone who
looks at "View Page Source" could technically find it. That's normal for a
simple site like this, but don't reuse a password you care about, and don't
rely on it to protect anything sensitive. To change it, open `js/data.js` and
edit this line before you upload the file:

```js
const ADMIN_PASSWORD = "admin123";
```

## Customizing

- **Store name:** search for "NEXT GEN PRODUCTS" in `js/components.js` and `js/pages.js`
- **Products:** edit the `SEED_PRODUCTS` list in `js/data.js`
- **Colors:** edit the `:root` section at the top of `css/styles.css`
  (`--pink` and `--cyan` control the neon accent colors)
