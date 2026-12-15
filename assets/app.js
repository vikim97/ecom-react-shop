// Sandbox Shop — shared data and helpers. No backend: cart and login live in localStorage.
const PRODUCTS = [
  { id: 'p1', name: 'Canvas tote', price: 24, cat: 'Bags', color: '#2f5d50' },
  { id: 'p2', name: 'Linen shirt', price: 58, cat: 'Clothing', color: '#7a5c3e' },
  { id: 'p3', name: 'Ceramic mug', price: 16, cat: 'Home', color: '#3e5c7a' },
  { id: 'p4', name: 'Wool scarf', price: 39, cat: 'Clothing', color: '#7a3e5c' },
  { id: 'p5', name: 'Desk lamp', price: 72, cat: 'Home', color: '#5c7a3e' },
  { id: 'p6', name: 'Leather wallet', price: 45, cat: 'Bags', color: '#3e3e7a' },
  { id: 'p7', name: 'Notebook set', price: 12, cat: 'Stationery', color: '#7a6d3e' },
  { id: 'p8', name: 'Fountain pen', price: 34, cat: 'Stationery', color: '#3e7a6d' }
];

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

const cart = {
  items() { return store.get('ss_cart', []); },
  add(id, qty = 1) {
    const items = cart.items();
    const hit = items.find(i => i.id === id);
    if (hit) hit.qty += qty; else items.push({ id, qty });
    store.set('ss_cart', items); renderHeader();
  },
  setQty(id, qty) {
    const items = cart.items().map(i => i.id === id ? { ...i, qty } : i).filter(i => i.qty > 0);
    store.set('ss_cart', items); renderHeader();
  },
  clear() { store.set('ss_cart', []); renderHeader(); },
  count() { return cart.items().reduce((n, i) => n + i.qty, 0); },
  total() { return cart.items().reduce((s, i) => s + i.qty * (PRODUCTS.find(p => p.id === i.id)?.price || 0), 0); }
};

const auth = {
  user() { return store.get('ss_user', null); },
  login(email, role) { store.set('ss_user', { email, role }); tagSession(); },
  logout() { store.set('ss_user', null); }
};

// TrueTest custom session attributes (docs: "Set user session attributes").
// The agent loads async, so retry until window.TrueTest exists.
function tagSession(extra = {}) {
  const u = auth.user();
  const attrs = { ...(u ? { userRole: u.role } : { userRole: 'guest' }), ...extra };
  let tries = 0;
  const go = () => {
    if (window.TrueTest && typeof window.TrueTest.setSessionAttributes === 'function') {
      window.TrueTest.setSessionAttributes(attrs);
    } else if (tries++ < 20) setTimeout(go, 500);
  };
  go();
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '$' + n.toFixed(2);

function renderHeader() {
  const el = document.getElementById('top');
  if (!el) return;
  const page = document.body.dataset.page;
  const u = auth.user();
  const links = [['index.html', 'Shop', 'shop'], ['cart.html', `Cart (${cart.count()})`, 'cart'], ['account.html', 'Account', 'account'], ['lab.html', 'Test lab', 'lab']];
  el.innerHTML = `<div class="in">
    <a class="logo" href="index.html" data-testid="logo">Sandbox Shop</a>
    <nav class="main">${links.map(([h, t, k]) => `<a href="${h}" data-testid="nav-${k}" class="${page === k ? 'on' : ''}">${esc(t)}</a>`).join('')}</nav>
    <span class="who" data-testid="who">${u ? esc(u.email) + ' · <a href="#" id="logout" data-testid="logout">Log out</a>' : '<a href="login.html" data-testid="nav-login">Log in</a>'}</span>
  </div>`;
  const lo = document.getElementById('logout');
  if (lo) lo.onclick = e => { e.preventDefault(); auth.logout(); location.href = 'index.html'; };
}

// Pages that need a logged-in user call this first.
function requireLogin() {
  if (!auth.user()) location.href = 'login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search + location.hash);
}

document.addEventListener('DOMContentLoaded', () => { renderHeader(); tagSession(); });
