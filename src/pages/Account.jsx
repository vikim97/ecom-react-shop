import { useMemo, useState } from 'react';
import { Link, Navigate, NavLink, useParams } from 'react-router-dom';
import { money } from '../data/products';
import { storage } from '../lib/storage';

const TABS = [['orders', 'Orders'], ['profile', 'Profile'], ['report', 'Big report']];
const CITIES = ['Hanoi', 'Ho Chi Minh City', 'Da Nang', 'Hai Phong', 'Can Tho', 'Singapore', 'Manila', 'Kuala Lumpur', 'Bangkok', 'Jakarta'];
const WORDS = 'durable recycled lightweight handmade premium organic seasonal limited classic modern compact waterproof'.split(' ');

export default function Account() {
  const { tab = 'orders' } = useParams();
  if (!TABS.some(([key]) => key === tab)) return <Navigate to="/account/orders" replace />;
  return (
    <>
      <h1>Account</h1>
      <p className="muted">Tabs are client-side routes (<code>/account/orders</code>, <code>/account/profile</code>…): the URL changes without a page load, like most React apps.</p>
      <nav className="tabs">
        {TABS.map(([key, label]) => (
          <NavLink key={key} to={`/account/${key}`} data-testid={`tab-${key}`} className={({ isActive }) => (isActive ? 'on' : '')}>{label}</NavLink>
        ))}
      </nav>
      {tab === 'orders' && <Orders />}
      {tab === 'profile' && <Profile />}
      {tab === 'report' && <BigReport />}
    </>
  );
}

function Orders() {
  const orders = storage.get('ecom_orders', []);
  if (!orders.length) return <p>No orders yet. <Link to="/" data-testid="start-shopping">Start shopping</Link></p>;
  return (
    <div className="scroll">
      <table data-testid="orders-table">
        <thead><tr><th>Order</th><th>Date</th><th>Items</th><th>Total</th></tr></thead>
        <tbody>{orders.map(o => <tr key={o.id}><td>{o.id}</td><td>{o.date}</td><td>{o.items}</td><td>{money(o.total)}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

function Profile() {
  const [p, setP] = useState(() => storage.get('ecom_profile', { name: '', dob: '', city: '', bio: '' }));
  const [calOpen, setCalOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const set = k => e => setP(v => ({ ...v, [k]: e.target.value }));

  const now = new Date();
  const year = now.getFullYear() - 30, month = now.getMonth();
  const days = new Date(year, month + 1, 0).getDate();
  const pad = n => String(n).padStart(2, '0');
  const hits = CITIES.filter(c => c.toLowerCase().includes(p.city.toLowerCase())).slice(0, 6);

  return (
    <form className="card" noValidate onSubmit={e => { e.preventDefault(); storage.set('ecom_profile', p); setSaved(true); }}>
      <div className="row">
        <div><label htmlFor="pname">Display name</label><input id="pname" data-testid="profile-name" value={p.name} onChange={set('name')} /></div>
        <div>
          <label htmlFor="dob">Birthday (date picker fills the field by code)</label>
          <div className="row" style={{ flexWrap: 'nowrap' }}>
            <input id="dob" readOnly data-testid="profile-dob" placeholder="Pick a date" value={p.dob} />
            <button type="button" className="ghost" style={{ flex: '0 0 auto' }} data-testid="open-datepicker" onClick={() => setCalOpen(o => !o)}>Pick</button>
          </div>
          {calOpen && (
            <div className="card" style={{ marginTop: 6 }}>
              <div className="muted">{year}-{pad(month + 1)}</div>
              <div className="cal">
                {Array.from({ length: days }, (_, i) => (
                  <button type="button" key={i} className="ghost" data-testid={`day-${i + 1}`}
                    onClick={() => { setP(v => ({ ...v, dob: `${year}-${pad(month + 1)}-${pad(i + 1)}` })); setCalOpen(false); }}>{i + 1}</button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <label htmlFor="city">City (custom autocomplete)</label>
      <div style={{ position: 'relative' }}>
        <input id="city" autoComplete="off" role="combobox" aria-expanded={cityOpen} aria-controls="city-list" data-testid="profile-city"
          value={p.city} onChange={e => { set('city')(e); setCityOpen(!!e.target.value); }} />
        {cityOpen && hits.length > 0 && (
          <ul id="city-list" role="listbox" className="card listbox">
            {hits.map(c => (
              <li key={c} role="option" aria-selected={false} data-testid="city-option" onClick={() => { setP(v => ({ ...v, city: c })); setCityOpen(false); }}>{c}</li>
            ))}
          </ul>
        )}
      </div>

      <label htmlFor="avatar">Avatar (file upload)</label>
      <input id="avatar" type="file" accept="image/*" data-testid="profile-avatar" />
      <label htmlFor="bio">Bio</label>
      <textarea id="bio" rows="3" data-testid="profile-bio" value={p.bio} onChange={set('bio')} />
      <div className="row" style={{ marginTop: 12 }}><button type="submit" data-testid="profile-save">Save profile</button></div>
      {saved && <p className="ok" data-testid="profile-saved">Saved.</p>}
    </form>
  );
}

function BigReport() {
  const rows = useMemo(() => Array.from({ length: 300 }, (_, i) => ({
    n: i + 1,
    sku: 'SKU-' + (10000 + i * 7),
    text: Array.from({ length: 8 }, (_, j) => WORDS[(i * 3 + j) % WORDS.length]).join(' '),
    stock: (i * 37) % 120
  })), []);
  return (
    <>
      <p className="muted">300 rows of long text. Use it to test agent performance and the Smart Text exclusions setting (add <code>#big-report</code>).</p>
      <div className="scroll">
        <table id="big-report" data-testid="big-report">
          <thead><tr><th>#</th><th>SKU</th><th>Description</th><th>Stock</th><th /></tr></thead>
          <tbody>{rows.map(r => (
            <tr key={r.n}><td>{r.n}</td><td>{r.sku}</td><td>{r.text}</td><td>{r.stock}</td>
              <td><button className="ghost small" data-testid="restock">Restock</button></td></tr>
          ))}</tbody>
        </table>
      </div>
    </>
  );
}
