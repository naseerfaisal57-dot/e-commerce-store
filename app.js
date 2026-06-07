// ═══════════════════════════════════════════════════════════════
// AlphaShop — app.js  (Hybrid: real API + localStorage fallback)
// ═══════════════════════════════════════════════════════════════

const API = 'http://localhost:5000/api';
let SERVER_AVAILABLE = false; // detected on first call

// ─────────────────────────────────────────────
// MOCK PRODUCT DATA (used when server is offline)
// ─────────────────────────────────────────────
const MOCK_PRODUCTS = [
  {
    _id: 'mock001', name: 'AirPods Pro Max', description: 'Premium wireless headphones with active noise cancellation, spatial audio, and up to 30 hours battery life. Features a luxurious over-ear design with breathable mesh canopy.',
    price: 549.00, originalPrice: 699.00, category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    rating: 4.8, numReviews: 312, countInStock: 25, badge: 'Sale',
  },
  {
    _id: 'mock002', name: 'Mechanical Gaming Keyboard', description: 'RGB backlit mechanical keyboard with Cherry MX switches, N-key rollover, and aircraft-grade aluminum frame. Perfect for gaming and productivity.',
    price: 129.99, originalPrice: 0, category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop',
    rating: 4.6, numReviews: 189, countInStock: 40, badge: 'Hot',
  },
  {
    _id: 'mock003', name: 'Minimalist Leather Watch', description: 'Handcrafted genuine leather strap with sapphire crystal glass and Swiss quartz movement. Water resistant up to 50m. Timeless design for any occasion.',
    price: 249.00, originalPrice: 320.00, category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    rating: 4.7, numReviews: 245, countInStock: 18, badge: 'Sale',
  },
  {
    _id: 'mock004', name: 'Premium Running Sneakers', description: 'Lightweight and responsive running shoes featuring advanced foam cushioning, breathable mesh upper, and durable rubber outsole. Ideal for daily training.',
    price: 159.00, originalPrice: 0, category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    rating: 4.5, numReviews: 421, countInStock: 55, badge: 'New',
  },
  {
    _id: 'mock005', name: 'Ergonomic Office Chair', description: 'Fully adjustable ergonomic chair with lumbar support, breathable mesh back, 4D armrests and tilt mechanism. Built for all-day comfort and productivity.',
    price: 399.00, originalPrice: 0, category: 'Home',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop',
    rating: 4.9, numReviews: 178, countInStock: 12, badge: 'Hot',
  },
  {
    _id: 'mock006', name: 'Smart LED Desk Lamp', description: 'Touch-controlled LED desk lamp with 5 color modes, 10 brightness levels, USB-C charging port, and memory function. Eye-care certified.',
    price: 69.99, originalPrice: 0, category: 'Home',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    rating: 4.4, numReviews: 98, countInStock: 60, badge: 'New',
  },
  {
    _id: 'mock007', name: 'Portable Bluetooth Speaker', description: '360° surround sound with deep bass, 24-hour battery life, IPX7 waterproof rating, and dual stereo pairing. Perfect companion for outdoor adventures.',
    price: 89.99, originalPrice: 120.00, category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    rating: 4.6, numReviews: 367, countInStock: 45, badge: 'Sale',
  },
  {
    _id: 'mock008', name: 'Yoga Mat Pro', description: 'Eco-friendly non-slip yoga mat with alignment lines, extra thickness for joint support, and carrying strap included. Suitable for all styles of yoga.',
    price: 55.00, originalPrice: 0, category: 'Sports',
    image: 'https://images.unsplash.com/photo-1601925228052-f9e2d95bb489?w=400&h=400&fit=crop',
    rating: 4.7, numReviews: 203, countInStock: 80, badge: '',
  },
  {
    _id: 'mock009', name: 'Stainless Steel Water Bottle', description: 'Double-wall vacuum insulated 32oz bottle keeps drinks cold 24hrs, hot 12hrs. BPA-free, leak-proof lid, and scratch-resistant powder coat finish.',
    price: 39.99, originalPrice: 0, category: 'Sports',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
    rating: 4.8, numReviews: 512, countInStock: 100, badge: 'Hot',
  },
  {
    _id: 'mock010', name: 'Skincare Gift Set', description: 'Complete 5-piece skincare routine: gentle cleanser, vitamin C serum, hyaluronic acid moisturizer, eye cream, and SPF 50 sunscreen. Cruelty-free & vegan.',
    price: 119.00, originalPrice: 160.00, category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
    rating: 4.6, numReviews: 289, countInStock: 30, badge: 'Sale',
  },
  {
    _id: 'mock011', name: 'Wireless Charging Pad', description: '15W fast wireless charger compatible with all Qi devices. Slim profile, LED indicator, and premium anti-slip silicone surface. Includes USB-C cable.',
    price: 34.99, originalPrice: 0, category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2f9a?w=400&h=400&fit=crop',
    rating: 4.3, numReviews: 145, countInStock: 70, badge: 'New',
  },
  {
    _id: 'mock012', name: 'Ceramic Cookware Set', description: '10-piece non-stick ceramic cookware set, free from PFOA and PFAS. Induction compatible, oven safe to 450°F, and dishwasher safe. Elegant matte finish.',
    price: 189.00, originalPrice: 250.00, category: 'Home',
    image: 'https://images.unsplash.com/photo-1584990347449-39df1c6b4a74?w=400&h=400&fit=crop',
    rating: 4.7, numReviews: 167, countInStock: 22, badge: 'Sale',
  },
];

// ─────────────────────────────────────────────
// UTILITIES
// ─────────────────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

async function apiFetch(endpoint, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  try {
    const res = await fetch(`${API}${endpoint}`, { ...options, headers });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Request failed');
    SERVER_AVAILABLE = true;
    return data;
  } catch (err) {
    if (err.message === 'Failed to fetch' || err.message.includes('NetworkError')) {
      SERVER_AVAILABLE = false;
      throw new Error('__OFFLINE__');
    }
    throw err;
  }
}

// ─────────────────────────────────────────────
// MOCK DB (localStorage)
// ─────────────────────────────────────────────
function mockGetProducts(category, search) {
  let list = MOCK_PRODUCTS;
  if (category && category !== 'All') list = list.filter(p => p.category === category);
  if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  return list;
}

function mockGetProduct(id) {
  return MOCK_PRODUCTS.find(p => p._id === id) || null;
}

function mockRegister(name, email, password) {
  const users = JSON.parse(localStorage.getItem('alphashop_users') || '[]');
  if (users.find(u => u.email === email)) throw new Error('Email already registered');
  const user = { _id: 'user_' + Date.now(), name, email, password, isAdmin: false };
  users.push(user);
  localStorage.setItem('alphashop_users', JSON.stringify(users));
  return { ...user, token: 'mock_token_' + user._id };
}

function mockLogin(email, password) {
  const users = JSON.parse(localStorage.getItem('alphashop_users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) throw new Error('Invalid email or password');
  return { ...user, token: 'mock_token_' + user._id };
}

function mockCreateOrder(userId, orderItems, shippingAddress, paymentMethod) {
  const orders = JSON.parse(localStorage.getItem('alphashop_orders') || '[]');
  const itemsPrice = orderItems.reduce((s, i) => s + i.price * i.qty, 0);
  const shippingPrice = itemsPrice > 100 ? 0 : 9.99;
  const taxPrice = parseFloat((itemsPrice * 0.08).toFixed(2));
  const totalPrice = parseFloat((itemsPrice + shippingPrice + taxPrice).toFixed(2));
  const order = {
    _id: 'order_' + Date.now(),
    user: userId,
    orderItems,
    shippingAddress: shippingAddress || {},
    paymentMethod: paymentMethod || 'Card',
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
    isPaid: true,
    paidAt: new Date().toISOString(),
    status: 'Processing',
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  localStorage.setItem('alphashop_orders', JSON.stringify(orders));
  return order;
}

function mockGetMyOrders(userId) {
  const orders = JSON.parse(localStorage.getItem('alphashop_orders') || '[]');
  return orders.filter(o => o.user === userId).reverse();
}

// ─────────────────────────────────────────────
// AUTH HELPERS
// ─────────────────────────────────────────────
function getToken() { return localStorage.getItem('alphashop_token'); }
function getUser()  {
  try { return JSON.parse(localStorage.getItem('alphashop_user')); }
  catch { return null; }
}
function saveAuth(data) {
  localStorage.setItem('alphashop_token', data.token);
  localStorage.setItem('alphashop_user', JSON.stringify({
    _id: data._id, name: data.name, email: data.email
  }));
}
function clearAuth() {
  localStorage.removeItem('alphashop_token');
  localStorage.removeItem('alphashop_user');
}
function logout() {
  clearAuth();
  showToast('Logged out successfully', 'success');
  setTimeout(() => window.location.href = 'index.html', 800);
}

function updateNavAuth() {
  const user = getUser();
  const welcomeMsg = $('#welcome-msg');
  const authBtn     = $('#auth-btn');
  if (!welcomeMsg || !authBtn) return;
  if (user) {
    welcomeMsg.textContent = `Hi, ${user.name.split(' ')[0]} 👋`;
    welcomeMsg.classList.remove('hidden');
    authBtn.textContent = 'Logout';
    authBtn.href = '#';
    authBtn.onclick = (e) => { e.preventDefault(); logout(); };
  } else {
    welcomeMsg.classList.add('hidden');
    authBtn.textContent = 'Login';
    authBtn.href = 'auth.html';
    authBtn.onclick = null;
  }
}

// ─────────────────────────────────────────────
// TOAST NOTIFICATIONS
// ─────────────────────────────────────────────
function showToast(message, type = 'success') {
  let container = $('#toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none';
    document.body.appendChild(container);
  }
  const colors = { success: '#10b981', error: '#ef4444', info: '#6366f1', warning: '#f59e0b' };
  const icons  = { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' };

  const toast = document.createElement('div');
  toast.style.cssText = `
    display:flex; align-items:center; gap:10px; padding:14px 20px; border-radius:14px;
    background:${colors[type]}; color:#fff; font-size:14px; font-weight:600;
    box-shadow:0 8px 32px rgba(0,0,0,0.2); pointer-events:auto;
    transform:translateX(120%); opacity:0; transition:all 0.3s cubic-bezier(.34,1.56,.64,1);
    font-family:'Inter',sans-serif; max-width:320px;`;
  toast.innerHTML = `<span style="font-size:16px;font-weight:800">${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);
  requestAnimationFrame(() => { toast.style.transform = 'translateX(0)'; toast.style.opacity = '1'; });
  setTimeout(() => {
    toast.style.transform = 'translateX(120%)'; toast.style.opacity = '0';
    toast.addEventListener('transitionend', () => toast.remove());
  }, 3500);
}

// ─────────────────────────────────────────────
// CART
// ─────────────────────────────────────────────
function getCart() {
  try { return JSON.parse(localStorage.getItem('alphashop_cart')) || []; }
  catch { return []; }
}
function saveCart(cart) { localStorage.setItem('alphashop_cart', JSON.stringify(cart)); }

function addToCart(product, qty = 1) {
  const cart = getCart();
  const idx = cart.findIndex(i => i._id === product._id);
  if (idx > -1) {
    cart[idx].qty = Math.min(cart[idx].qty + qty, product.countInStock);
  } else {
    cart.push({ ...product, qty });
  }
  saveCart(cart);
  updateCartUI();
  showToast(`"${product.name}" added to cart!`, 'success');
  // Animate cart button
  const btn = $('#cart-toggle-btn');
  if (btn) {
    btn.classList.add('scale-110');
    setTimeout(() => btn.classList.remove('scale-110'), 200);
  }
}

function removeFromCart(id) {
  saveCart(getCart().filter(i => i._id !== id));
  updateCartUI();
  renderCartItems();
}

function updateCartQty(id, qty) {
  if (qty <= 0) { removeFromCart(id); return; }
  const cart = getCart();
  const idx = cart.findIndex(i => i._id === id);
  if (idx > -1) { cart[idx].qty = qty; saveCart(cart); }
  updateCartUI();
  renderCartItems();
}

function updateCartUI() {
  const cart  = getCart();
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const countEl = $('#cart-count');
  const totalEl = $('#cart-total');
  if (countEl) {
    countEl.textContent = count;
    countEl.style.display = count === 0 ? 'none' : 'flex';
  }
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

function renderCartItems() {
  const cartItemsEl = $('#cart-items');
  if (!cartItemsEl) return;
  const cart = getCart();

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:180px;color:#9ca3af;">
        <div style="font-size:52px;margin-bottom:12px">🛒</div>
        <p style="font-weight:600;font-size:15px">Your cart is empty</p>
        <p style="font-size:13px;margin-top:6px">Add some products to get started!</p>
      </div>`;
    return;
  }

  cartItemsEl.innerHTML = '';
  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'flex gap-3 bg-gray-50 rounded-2xl p-3 items-center';
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-xl flex-shrink-0 shadow-sm">
      <div class="flex-1 min-w-0">
        <p class="font-semibold text-gray-800 text-sm leading-tight mb-1 line-clamp-2">${item.name}</p>
        <p class="text-indigo-600 font-bold text-sm">$${item.price.toFixed(2)}</p>
        <div class="flex items-center gap-1.5 mt-2">
          <button onclick="updateCartQty('${item._id}', ${item.qty - 1})"
            class="w-7 h-7 rounded-lg bg-gray-200 hover:bg-red-100 hover:text-red-600 font-bold text-sm flex items-center justify-center transition">−</button>
          <span class="font-bold text-sm w-5 text-center">${item.qty}</span>
          <button onclick="updateCartQty('${item._id}', ${item.qty + 1})"
            class="w-7 h-7 rounded-lg bg-gray-200 hover:bg-green-100 hover:text-green-600 font-bold text-sm flex items-center justify-center transition">+</button>
        </div>
      </div>
      <div class="text-right flex-shrink-0">
        <p class="font-bold text-gray-800 text-sm">$${(item.price * item.qty).toFixed(2)}</p>
        <button onclick="removeFromCart('${item._id}')"
          class="mt-2 text-xs text-red-400 hover:text-red-600 transition font-medium">Remove</button>
      </div>`;
    cartItemsEl.appendChild(div);
  });
}

// ─────────────────────────────────────────────
// CART SIDEBAR
// ─────────────────────────────────────────────
function toggleCart() {
  const sidebar  = $('#cart-sidebar');
  const backdrop = $('#cart-backdrop');
  if (!sidebar) return;

  const isHidden = sidebar.classList.contains('translate-x-full') || sidebar.classList.contains('hidden');
  if (isHidden) {
    sidebar.classList.remove('hidden');
    if (backdrop) backdrop.classList.remove('hidden');
    requestAnimationFrame(() => sidebar.classList.remove('translate-x-full'));
    renderCartItems();
  } else {
    sidebar.classList.add('translate-x-full');
    if (backdrop) backdrop.classList.add('hidden');
    sidebar.addEventListener('transitionend', () => sidebar.classList.add('hidden'), { once: true });
  }
}

// ─────────────────────────────────────────────
// CHECKOUT
// ─────────────────────────────────────────────
function checkout() {
  const user = getUser();
  if (!user) {
    showToast('Please login to place an order', 'warning');
    setTimeout(() => window.location.href = 'auth.html', 1200);
    return;
  }
  if (getCart().length === 0) { showToast('Your cart is empty', 'error'); return; }
  showCheckoutModal();
}

function showCheckoutModal() {
  const cart       = getCart();
  const itemsTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping   = itemsTotal > 100 ? 0 : 9.99;
  const tax        = itemsTotal * 0.08;
  const total      = itemsTotal + shipping + tax;

  // Remove existing
  const old = $('#checkout-overlay');
  if (old) old.remove();

  const overlay = document.createElement('div');
  overlay.id = 'checkout-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(6px);z-index:9998;display:flex;align-items:center;justify-content:center;padding:16px;';
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:24px;width:100%;max-width:440px;overflow:hidden;box-shadow:0 25px 60px rgba(0,0,0,.25);font-family:'Inter',sans-serif">
      <div style="background:linear-gradient(135deg,#4f46e5,#7c3aed);padding:24px 28px;color:#fff">
        <h2 style="font-size:20px;font-weight:800;margin:0 0 4px">Order Summary</h2>
        <p style="font-size:13px;color:#c7d2fe;margin:0">${cart.length} item${cart.length > 1 ? 's' : ''} in your cart</p>
      </div>
      <div style="padding:24px 28px">
        <div style="max-height:160px;overflow-y:auto;margin-bottom:16px;display:flex;flex-direction:column;gap:10px">
          ${cart.map(i => `
            <div style="display:flex;justify-content:space-between;font-size:13px;align-items:center">
              <span style="color:#374151;flex:1;margin-right:12px">${i.name} <span style="color:#9ca3af">×${i.qty}</span></span>
              <span style="font-weight:700;color:#111827;white-space:nowrap">$${(i.price * i.qty).toFixed(2)}</span>
            </div>`).join('')}
        </div>
        <div style="border-top:1px solid #f3f4f6;padding-top:16px;display:flex;flex-direction:column;gap:8px;font-size:13px">
          <div style="display:flex;justify-content:space-between;color:#6b7280"><span>Subtotal</span><span>$${itemsTotal.toFixed(2)}</span></div>
          <div style="display:flex;justify-content:space-between;color:#6b7280"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:#10b981;font-weight:700">Free</span>' : '$' + shipping.toFixed(2)}</span></div>
          <div style="display:flex;justify-content:space-between;color:#6b7280"><span>Tax (8%)</span><span>$${tax.toFixed(2)}</span></div>
          <div style="display:flex;justify-content:space-between;font-weight:800;font-size:17px;color:#111827;border-top:1px solid #f3f4f6;padding-top:12px;margin-top:4px">
            <span>Total</span><span style="color:#4f46e5">$${total.toFixed(2)}</span>
          </div>
        </div>
        <div style="margin-top:20px;display:flex;flex-direction:column;gap:10px">
          <input id="co-address" type="text" placeholder="🏠 Shipping address"
            style="width:100%;border:1.5px solid #e5e7eb;border-radius:12px;padding:12px 16px;font-size:13px;outline:none;box-sizing:border-box;font-family:inherit">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <input id="co-city" type="text" placeholder="City"
              style="border:1.5px solid #e5e7eb;border-radius:12px;padding:12px 16px;font-size:13px;outline:none;font-family:inherit">
            <input id="co-postal" type="text" placeholder="Postal code"
              style="border:1.5px solid #e5e7eb;border-radius:12px;padding:12px 16px;font-size:13px;outline:none;font-family:inherit">
          </div>
          <select id="co-payment"
            style="border:1.5px solid #e5e7eb;border-radius:12px;padding:12px 16px;font-size:13px;outline:none;background:#fff;font-family:inherit">
            <option value="Card">💳 Credit / Debit Card</option>
            <option value="PayPal">🅿️ PayPal</option>
            <option value="COD">📦 Cash on Delivery</option>
          </select>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:20px">
          <button onclick="closeCheckoutModal()"
            style="border:1.5px solid #e5e7eb;background:#fff;color:#374151;padding:14px;border-radius:14px;font-weight:700;font-size:14px;cursor:pointer;font-family:inherit;transition:background .2s"
            onmouseover="this.style.background='#f9fafb'" onmouseout="this.style.background='#fff'">
            Cancel
          </button>
          <button id="place-order-btn" onclick="placeOrder()"
            style="background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;padding:14px;border:none;border-radius:14px;font-weight:700;font-size:14px;cursor:pointer;font-family:inherit;box-shadow:0 4px 15px rgba(79,70,229,.4)">
            Place Order 🚀
          </button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeCheckoutModal(); });
}

function closeCheckoutModal() {
  const o = $('#checkout-overlay');
  if (o) o.remove();
}

async function placeOrder() {
  const btn = $('#place-order-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'Placing order...'; btn.style.opacity = '0.7'; }

  try {
    const cart     = getCart();
    const user     = getUser();
    const orderItems = cart.map(i => ({
      name: i.name, qty: i.qty, image: i.image, price: i.price, product: i._id,
    }));
    const shippingAddress = {
      address: $('#co-address')?.value || '',
      city: $('#co-city')?.value || '',
      postalCode: $('#co-postal')?.value || '',
      country: 'US',
    };
    const paymentMethod = $('#co-payment')?.value || 'Card';

    let order;
    try {
      order = await apiFetch('/orders', {
        method: 'POST',
        body: JSON.stringify({ orderItems, shippingAddress, paymentMethod }),
      });
    } catch (err) {
      if (err.message === '__OFFLINE__') {
        // Use local mock
        order = mockCreateOrder(user._id, orderItems, shippingAddress, paymentMethod);
      } else {
        throw err;
      }
    }

    closeCheckoutModal();
    saveCart([]);
    updateCartUI();

    // Close cart sidebar
    const sidebar = $('#cart-sidebar');
    if (sidebar && !sidebar.classList.contains('hidden')) {
      sidebar.classList.add('translate-x-full');
      const backdrop = $('#cart-backdrop');
      if (backdrop) backdrop.classList.add('hidden');
      setTimeout(() => sidebar.classList.add('hidden'), 350);
    }

    showOrderSuccess(order);
  } catch (err) {
    showToast(err.message, 'error');
    if (btn) { btn.disabled = false; btn.textContent = 'Place Order 🚀'; btn.style.opacity = '1'; }
  }
}

function showOrderSuccess(order) {
  const old = $('#order-success-overlay');
  if (old) old.remove();

  const overlay = document.createElement('div');
  overlay.id = 'order-success-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(6px);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;';
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:24px;width:100%;max-width:380px;padding:36px 32px;text-align:center;font-family:'Inter',sans-serif;box-shadow:0 25px 60px rgba(0,0,0,.25)">
      <div style="width:80px;height:80px;background:#d1fae5;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;font-size:40px;animation:bounceIn .6s">
        ✅
      </div>
      <h2 style="font-size:24px;font-weight:900;color:#111827;margin:0 0 8px">Order Placed!</h2>
      <p style="color:#6b7280;font-size:14px;margin:0 0 4px">Thank you for your purchase 🎉</p>
      <p style="color:#9ca3af;font-size:12px;margin:0 0 20px">
        Order ID: <span style="font-family:monospace;color:#4f46e5;font-weight:700">#${(order._id || '').slice(-8).toUpperCase()}</span>
      </p>
      <div style="background:#f9fafb;border-radius:16px;padding:16px;margin-bottom:24px;text-align:left">
        <div style="display:flex;justify-content:space-between;font-size:13px;color:#6b7280;margin-bottom:6px"><span>Items total</span><span style="font-weight:600;color:#111827">$${(order.itemsPrice || 0).toFixed(2)}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:13px;color:#6b7280;margin-bottom:6px"><span>Shipping</span><span style="font-weight:600;color:#111827">${order.shippingPrice === 0 ? 'Free' : '$' + (order.shippingPrice || 0).toFixed(2)}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:13px;color:#6b7280;margin-bottom:10px"><span>Tax</span><span style="font-weight:600;color:#111827">$${(order.taxPrice || 0).toFixed(2)}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:900;color:#111827;border-top:1px solid #e5e7eb;padding-top:10px"><span>Total paid</span><span style="color:#4f46e5">$${(order.totalPrice || 0).toFixed(2)}</span></div>
      </div>
      <button onclick="document.getElementById('order-success-overlay').remove()"
        style="width:100%;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;padding:16px;border:none;border-radius:14px;font-weight:800;font-size:15px;cursor:pointer;font-family:inherit;box-shadow:0 4px 20px rgba(79,70,229,.4)">
        Continue Shopping →
      </button>
    </div>`;
  document.body.appendChild(overlay);
}

// ─────────────────────────────────────────────
// STAR RATING
// ─────────────────────────────────────────────
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '';
  for (let i = 0; i < 5; i++) {
    if (i < full)          html += `<span style="color:#f59e0b">★</span>`;
    else if (i===full&&half) html += `<span style="color:#f59e0b">⯨</span>`;
    else                   html += `<span style="color:#d1d5db">★</span>`;
  }
  return html;
}

// ─────────────────────────────────────────────
// PRODUCT CARD
// ─────────────────────────────────────────────
function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'group bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100 hover:-translate-y-1';

  const badgeColors = { Sale: '#ef4444', New: '#10b981', Hot: '#f97316' };
  const badgeHtml = product.badge
    ? `<div style="position:absolute;top:12px;left:12px;background:${badgeColors[product.badge]||'#6b7280'};color:#fff;font-size:11px;font-weight:800;padding:4px 10px;border-radius:99px;z-index:10;letter-spacing:.5px">${product.badge}</div>`
    : '';

  const discount = product.originalPrice > 0
    ? `<span style="text-decoration:line-through;color:#9ca3af;font-size:13px;margin-left:4px">$${product.originalPrice.toFixed(2)}</span>` : '';

  // Safely encode product as data attribute
  card.dataset.product = JSON.stringify(product);

  card.innerHTML = `
    <div style="position:relative;overflow:hidden">
      ${badgeHtml}
      <img src="${product.image}" alt="${product.name}"
        style="width:100%;height:210px;object-fit:cover;transition:transform .5s ease;display:block"
        class="group-hover:scale-105">
      <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.15),transparent);opacity:0;transition:opacity .3s" class="group-hover:opacity-100"></div>
      <button class="quick-add-btn"
        style="position:absolute;bottom:12px;right:12px;background:#4f46e5;color:#fff;width:40px;height:40px;border-radius:12px;border:none;display:flex;align-items:center;justify-content:center;font-size:22px;cursor:pointer;opacity:0;transform:translateY(8px);transition:all .3s;box-shadow:0 4px 15px rgba(79,70,229,.5)"
        class="group-hover:opacity-100 group-hover:translate-y-0">
        +
      </button>
    </div>
    <div style="padding:16px">
      <p style="font-size:11px;color:#6366f1;font-weight:700;text-transform:uppercase;letter-spacing:1px;margin:0 0 6px">${product.category}</p>
      <h3 style="font-weight:800;color:#111827;font-size:15px;line-height:1.3;margin:0 0 8px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${product.name}</h3>
      <div style="display:flex;align-items:center;gap:4px;margin-bottom:12px;font-size:14px">
        ${renderStars(product.rating)}
        <span style="font-size:12px;color:#9ca3af;margin-left:4px">(${product.numReviews})</span>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between">
        <div style="display:flex;align-items:baseline;gap:4px">
          <span style="font-size:20px;font-weight:900;color:#111827">$${product.price.toFixed(2)}</span>
          ${discount}
        </div>
        <button class="add-to-cart-card-btn"
          style="background:#eef2ff;color:#4f46e5;font-weight:700;font-size:12px;padding:8px 14px;border-radius:10px;border:none;cursor:pointer;transition:all .2s;white-space:nowrap">
          Add to Cart
        </button>
      </div>
    </div>`;

  // Events
  card.addEventListener('click', (e) => {
    if (e.target.closest('.quick-add-btn') || e.target.closest('.add-to-cart-card-btn')) return;
    window.location.href = `product.html?id=${product._id}`;
  });

  const quickAdd = card.querySelector('.quick-add-btn');
  const cardAdd  = card.querySelector('.add-to-cart-card-btn');

  [quickAdd, cardAdd].forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(product);
    });
  });

  // Hover effects on quick-add
  card.addEventListener('mouseenter', () => {
    quickAdd.style.opacity = '1';
    quickAdd.style.transform = 'translateY(0)';
  });
  card.addEventListener('mouseleave', () => {
    quickAdd.style.opacity = '0';
    quickAdd.style.transform = 'translateY(8px)';
  });

  cardAdd.addEventListener('mouseenter', () => { cardAdd.style.background='#4f46e5'; cardAdd.style.color='#fff'; });
  cardAdd.addEventListener('mouseleave', () => { cardAdd.style.background='#eef2ff'; cardAdd.style.color='#4f46e5'; });

  return card;
}

// ─────────────────────────────────────────────
// HOME PAGE
// ─────────────────────────────────────────────
async function initHomePage() {
  updateNavAuth();
  updateCartUI();

  const container   = $('#product-container');
  const searchInput = $('#search-input');
  const searchMobile = $('#search-input-mobile');
  const categoryBtns = $$('.category-btn');
  let currentCategory = 'All';
  let searchTimeout;

  async function loadProducts(category = 'All', search = '') {
    if (!container) return;

    // Show skeleton
    container.innerHTML = '';
    for (let i = 0; i < 8; i++) {
      const skel = document.createElement('div');
      skel.className = 'bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse';
      skel.innerHTML = `
        <div class="bg-gray-200 h-52 w-full"></div>
        <div class="p-4 space-y-3">
          <div class="h-3 bg-gray-200 rounded w-16"></div>
          <div class="h-5 bg-gray-200 rounded w-3/4"></div>
          <div class="h-4 bg-gray-200 rounded w-24"></div>
          <div class="flex justify-between items-center pt-2">
            <div class="h-6 bg-gray-200 rounded w-20"></div>
            <div class="h-8 bg-gray-200 rounded w-24"></div>
          </div>
        </div>`;
      container.appendChild(skel);
    }

    try {
      let products;
      try {
        const params = new URLSearchParams();
        if (category !== 'All') params.append('category', category);
        if (search) params.append('search', search);
        products = await apiFetch(`/products?${params}`);
      } catch (err) {
        if (err.message === '__OFFLINE__') {
          products = mockGetProducts(category, search);
        } else throw err;
      }

      container.innerHTML = '';
      if (products.length === 0) {
        container.innerHTML = `
          <div class="col-span-full text-center py-20">
            <p class="text-6xl mb-4">🔍</p>
            <p class="text-gray-500 text-lg font-semibold">No products found</p>
            <p class="text-gray-400 text-sm mt-2">Try a different search or category</p>
          </div>`;
        return;
      }
      products.forEach(p => container.appendChild(createProductCard(p)));
    } catch (err) {
      container.innerHTML = `
        <div class="col-span-full text-center py-20">
          <p class="text-6xl mb-4">⚠️</p>
          <p class="text-red-500 text-lg font-semibold">Failed to load products</p>
          <p class="text-gray-400 text-sm mt-2">${err.message}</p>
        </div>`;
    }
  }

  // Category filter
  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryBtns.forEach(b => {
        b.style.background = '';
        b.style.color = '';
        b.style.boxShadow = '';
      });
      btn.style.background = 'linear-gradient(135deg,#4f46e5,#7c3aed)';
      btn.style.color = '#fff';
      btn.style.boxShadow = '0 4px 15px rgba(79,70,229,.4)';
      currentCategory = btn.dataset.cat;
      loadProducts(currentCategory, searchInput?.value || '');
    });
  });

  // Search
  const handleSearch = () => {
    clearTimeout(searchTimeout);
    const val = (searchInput?.value || searchMobile?.value || '').trim();
    searchTimeout = setTimeout(() => loadProducts(currentCategory, val), 400);
  };
  searchInput?.addEventListener('input', handleSearch);
  searchMobile?.addEventListener('input', () => {
    if (searchInput) searchInput.value = searchMobile.value;
    handleSearch();
  });

  // Style first category btn as active
  if (categoryBtns[0]) {
    categoryBtns[0].style.background = 'linear-gradient(135deg,#4f46e5,#7c3aed)';
    categoryBtns[0].style.color = '#fff';
    categoryBtns[0].style.boxShadow = '0 4px 15px rgba(79,70,229,.4)';
  }

  loadProducts();
}

// ─────────────────────────────────────────────
// AUTH PAGE
// ─────────────────────────────────────────────
function initAuthPage() {
  if (getUser()) { window.location.href = 'index.html'; return; }

  const loginCard    = $('#login-card');
  const registerCard = $('#register-card');
  const showRegister = $('#show-register');
  const showLogin    = $('#show-login');

  showRegister?.addEventListener('click', () => {
    loginCard?.classList.add('hidden');
    registerCard?.classList.remove('hidden');
  });
  showLogin?.addEventListener('click', () => {
    registerCard?.classList.add('hidden');
    loginCard?.classList.remove('hidden');
  });

  // LOGIN
  $('#login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn   = e.target.querySelector('button[type=submit]');
    const email = $('#login-email').value.trim();
    const pass  = $('#login-password').value;
    btn.disabled = true; btn.textContent = 'Signing in...';

    try {
      let data;
      try {
        data = await apiFetch('/auth/login', {
          method: 'POST', body: JSON.stringify({ email, password: pass }),
        });
      } catch (err) {
        if (err.message === '__OFFLINE__') data = mockLogin(email, pass);
        else throw err;
      }
      saveAuth(data);
      showToast(`Welcome back, ${data.name}! 🎉`, 'success');
      setTimeout(() => window.location.href = 'index.html', 800);
    } catch (err) {
      showToast(err.message, 'error');
      btn.disabled = false; btn.textContent = 'Sign In';
    }
  });

  // REGISTER
  $('#register-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn  = e.target.querySelector('button[type=submit]');
    const name = $('#reg-name').value.trim();
    const email = $('#reg-email').value.trim();
    const pass  = $('#reg-password').value;
    const conf  = $('#reg-confirm').value;

    if (pass !== conf)  { showToast('Passwords do not match', 'error'); return; }
    if (pass.length < 6) { showToast('Password must be at least 6 characters', 'error'); return; }

    btn.disabled = true; btn.textContent = 'Creating account...';
    try {
      let data;
      try {
        data = await apiFetch('/auth/register', {
          method: 'POST', body: JSON.stringify({ name, email, password: pass }),
        });
      } catch (err) {
        if (err.message === '__OFFLINE__') data = mockRegister(name, email, pass);
        else throw err;
      }
      saveAuth(data);
      showToast(`Welcome to AlphaShop, ${data.name}! 🎉`, 'success');
      setTimeout(() => window.location.href = 'index.html', 800);
    } catch (err) {
      showToast(err.message, 'error');
      btn.disabled = false; btn.textContent = 'Create Account';
    }
  });
}

// ─────────────────────────────────────────────
// PRODUCT DETAIL PAGE
// ─────────────────────────────────────────────
async function initProductPage() {
  updateNavAuth();
  updateCartUI();

  const params    = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const container = $('#product-detail');

  if (!productId || !container) return;

  try {
    let p;
    try {
      p = await apiFetch(`/products/${productId}`);
    } catch (err) {
      if (err.message === '__OFFLINE__') {
        p = mockGetProduct(productId);
        if (!p) throw new Error('Product not found');
      } else throw err;
    }

    document.title = `${p.name} — AlphaShop`;

    const badgeColors = { Sale: '#ef4444', New: '#10b981', Hot: '#f97316' };
    const discount = p.originalPrice > 0
      ? `<span style="text-decoration:line-through;color:#9ca3af;font-size:18px;margin-left:8px">$${p.originalPrice.toFixed(2)}</span>
         <span style="background:#fee2e2;color:#ef4444;font-size:12px;font-weight:800;padding:4px 10px;border-radius:99px;margin-left:8px">
           ${Math.round((1 - p.price / p.originalPrice) * 100)}% OFF
         </span>` : '';

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

        <!-- Image Panel -->
        <div style="position:relative">
          ${p.badge ? `<div style="position:absolute;top:16px;left:16px;z-index:10;background:${badgeColors[p.badge]};color:#fff;font-size:13px;font-weight:800;padding:6px 14px;border-radius:99px">${p.badge}</div>` : ''}
          <div style="background:#f3f4f6;border-radius:28px;overflow:hidden;aspect-ratio:1">
            <img id="main-img" src="${p.image}" alt="${p.name}"
              style="width:100%;height:100%;object-fit:cover;transition:transform .5s ease"
              onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
          </div>
          <!-- Thumbnails row -->
          <div style="display:flex;gap:10px;margin-top:14px">
            ${[p.image, p.image, p.image].map((img, i) => `
              <div style="width:72px;height:72px;border-radius:14px;overflow:hidden;border:2px solid ${i===0?'#4f46e5':'#e5e7eb'};cursor:pointer;transition:border-color .2s"
                onclick="document.getElementById('main-img').src='${img}';this.parentElement.querySelectorAll('div').forEach(d=>d.style.borderColor='#e5e7eb');this.style.borderColor='#4f46e5'">
                <img src="${img}" style="width:100%;height:100%;object-fit:cover">
              </div>`).join('')}
          </div>
        </div>

        <!-- Details Panel -->
        <div>
          <p style="font-size:12px;color:#6366f1;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:10px">${p.category}</p>
          <h1 style="font-size:clamp(24px,4vw,34px);font-weight:900;color:#111827;line-height:1.2;margin-bottom:16px">${p.name}</h1>

          <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px">
            <div style="display:flex;gap:2px;font-size:18px">${renderStars(p.rating)}</div>
            <span style="font-weight:800;color:#374151">${p.rating.toFixed(1)}</span>
            <span style="color:#9ca3af;font-size:13px">(${p.numReviews} reviews)</span>
          </div>

          <div style="display:flex;align-items:baseline;margin-bottom:24px;flex-wrap:wrap;gap:4px">
            <span style="font-size:38px;font-weight:900;color:#111827">$${p.price.toFixed(2)}</span>
            ${discount}
          </div>

          <p style="color:#6b7280;line-height:1.7;font-size:15px;margin-bottom:28px">${p.description}</p>

          <!-- Stock indicator -->
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:20px">
            <div style="width:8px;height:8px;border-radius:50%;background:${p.countInStock > 10 ? '#10b981' : p.countInStock > 0 ? '#f59e0b' : '#ef4444'}"></div>
            <span style="font-size:13px;font-weight:600;color:${p.countInStock > 10 ? '#065f46' : p.countInStock > 0 ? '#92400e' : '#991b1b'}">
              ${p.countInStock > 10 ? 'In Stock' : p.countInStock > 0 ? `Only ${p.countInStock} left!` : 'Out of Stock'}
            </span>
          </div>

          <!-- Qty selector -->
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px">
            <span style="font-weight:700;color:#374151;font-size:14px">Quantity:</span>
            <div style="display:flex;align-items:center;gap:6px;background:#f3f4f6;border-radius:14px;padding:6px">
              <button id="qty-dec" style="width:36px;height:36px;border-radius:10px;background:#fff;border:none;font-weight:900;font-size:18px;cursor:pointer;transition:background .15s;box-shadow:0 1px 4px rgba(0,0,0,.08)" onmouseover="this.style.background='#fee2e2'" onmouseout="this.style.background='#fff'">−</button>
              <span id="qty-val" style="font-weight:900;font-size:17px;width:32px;text-align:center">1</span>
              <button id="qty-inc" style="width:36px;height:36px;border-radius:10px;background:#fff;border:none;font-weight:900;font-size:18px;cursor:pointer;transition:background .15s;box-shadow:0 1px 4px rgba(0,0,0,.08)" onmouseover="this.style.background='#d1fae5'" onmouseout="this.style.background='#fff'">+</button>
            </div>
          </div>

          <!-- Action Buttons -->
          <div style="display:flex;gap:12px;margin-bottom:28px">
            <button id="add-to-cart-btn" ${p.countInStock===0 ? 'disabled' : ''}
              style="flex:1;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;padding:18px 24px;border:none;border-radius:18px;font-weight:800;font-size:16px;cursor:pointer;box-shadow:0 8px 25px rgba(79,70,229,.4);transition:all .2s;font-family:'Inter',sans-serif"
              onmouseover="this.style.transform='translateY(-2px)';this.style.boxShadow='0 12px 30px rgba(79,70,229,.5)'"
              onmouseout="this.style.transform='translateY(0)';this.style.boxShadow='0 8px 25px rgba(79,70,229,.4)'">
              🛒 Add to Cart
            </button>
            <button onclick="toggleCart()"
              style="padding:18px 22px;background:#f3f4f6;color:#374151;border:none;border-radius:18px;font-weight:700;font-size:14px;cursor:pointer;transition:background .2s;font-family:'Inter',sans-serif"
              onmouseover="this.style.background='#e5e7eb'" onmouseout="this.style.background='#f3f4f6'">
              View Cart
            </button>
          </div>

          <!-- Trust badges -->
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
            <div style="background:#f9fafb;border-radius:16px;padding:16px;text-align:center">
              <div style="font-size:24px;margin-bottom:6px">🚚</div>
              <p style="font-size:12px;font-weight:700;color:#374151;margin:0">Free Shipping</p>
              <p style="font-size:11px;color:#9ca3af;margin:2px 0 0">Orders $100+</p>
            </div>
            <div style="background:#f9fafb;border-radius:16px;padding:16px;text-align:center">
              <div style="font-size:24px;margin-bottom:6px">🔄</div>
              <p style="font-size:12px;font-weight:700;color:#374151;margin:0">30-Day Returns</p>
              <p style="font-size:11px;color:#9ca3af;margin:2px 0 0">Hassle free</p>
            </div>
            <div style="background:#f9fafb;border-radius:16px;padding:16px;text-align:center">
              <div style="font-size:24px;margin-bottom:6px">🔒</div>
              <p style="font-size:12px;font-weight:700;color:#374151;margin:0">Secure Payment</p>
              <p style="font-size:11px;color:#9ca3af;margin:2px 0 0">256-bit SSL</p>
            </div>
          </div>
        </div>
      </div>`;

    // Qty logic
    let qty = 1;
    $('#qty-dec')?.addEventListener('click', () => { if (qty > 1) { qty--; $('#qty-val').textContent = qty; } });
    $('#qty-inc')?.addEventListener('click', () => { if (qty < p.countInStock) { qty++; $('#qty-val').textContent = qty; } });
    $('#add-to-cart-btn')?.addEventListener('click', () => addToCart(p, qty));

    // Update breadcrumb
    const bc = $('#breadcrumb-name');
    if (bc) bc.textContent = p.name;

    loadRelated(p.category, p._id);
  } catch (err) {
    container.innerHTML = `
      <div class="text-center py-20">
        <p class="text-6xl mb-4">😕</p>
        <p class="text-red-500 text-xl font-bold">Product not found</p>
        <a href="index.html" style="display:inline-block;margin-top:16px;background:#4f46e5;color:#fff;padding:12px 28px;border-radius:12px;font-weight:700;text-decoration:none">← Back to Shop</a>
      </div>`;
  }
}

async function loadRelated(category, excludeId) {
  try {
    let products;
    try {
      products = await apiFetch(`/products?category=${encodeURIComponent(category)}`);
    } catch (err) {
      if (err.message === '__OFFLINE__') products = mockGetProducts(category);
      else return;
    }
    const related = products.filter(p => p._id !== excludeId).slice(0, 4);
    if (related.length === 0) return;

    const section = $('#related-section');
    const grid    = $('#related-grid');
    if (section) section.classList.remove('hidden');
    if (grid) related.forEach(p => grid.appendChild(createProductCard(p)));
  } catch { /* silent */ }
}

// ─────────────────────────────────────────────
// ROUTER
// ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const page = window.location.pathname;
  if (page.includes('auth.html'))    initAuthPage();
  else if (page.includes('product.html')) initProductPage();
  else                               initHomePage();
});
