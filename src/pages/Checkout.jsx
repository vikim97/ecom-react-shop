import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { storage } from '../lib/storage';

const empty = { name: '', email: '', phone: '', zip: '', address: '', country: 'Vietnam', date: '', pay: 'card', cc: '', exp: '', cvc: '', note: '', terms: false };

export default function Checkout() {
  const { items, total, count, clear } = useCart();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState([]);
  const [orderId, setOrderId] = useState(null);

  const set = key => e => setForm(f => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const submit = e => {
    e.preventDefault();
    const err = [];
    if (!items.length) err.push('Your cart is empty.');
    if (!form.name.trim()) err.push('Name is required.');
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.push('Enter a valid email.');
    if (!form.address.trim()) err.push('Address is required.');
    if (!form.terms) err.push('Accept the terms.');
    setErrors(err);
    if (err.length) return;
    const id = 'SO-' + Math.floor(100000 + Math.random() * 900000);
    storage.set('ecom_orders', [{ id, total, items: count, date: new Date().toLocaleString() }, ...storage.get('ecom_orders', [])]);
    clear();
    setOrderId(id);
  };

  if (orderId) {
    return (
      <div className="card" data-testid="order-done">
        <h2 style={{ marginTop: 0 }}>Order placed</h2>
        <p>Order <b data-testid="order-id">{orderId}</b> is confirmed.</p>
        <div className="row">
          <Link className="btn" to="/" data-testid="back-shop">Back to shop</Link>
          <button className="ghost" data-testid="open-receipt"
            onClick={() => window.open(`/receipt?id=${encodeURIComponent(orderId)}`, 'receipt', 'width=480,height=560')}>
            Open receipt (popup)
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <h1>Checkout</h1>
      <div className="note">
        Privacy test: the card fields use <code>autocomplete="cc-*"</code> (TrueTest redacts them), and the "Internal note"
        field has class <code>katalon-excluded</code> (its value is never captured, the step still is). Fake data only,
        for example card 4242 4242 4242 4242.
      </div>
      <form className="card" noValidate onSubmit={submit}>
        <h2 style={{ marginTop: 0 }}>Shipping</h2>
        <div className="row">
          <div><label htmlFor="name">Full name</label><input id="name" autoComplete="name" data-testid="ship-name" value={form.name} onChange={set('name')} /></div>
          <div><label htmlFor="email">Email</label><input id="email" type="email" autoComplete="email" data-testid="ship-email" value={form.email} onChange={set('email')} /></div>
        </div>
        <div className="row">
          <div><label htmlFor="phone">Phone</label><input id="phone" type="tel" autoComplete="tel" data-testid="ship-phone" value={form.phone} onChange={set('phone')} /></div>
          <div><label htmlFor="zip">Zip code</label><input id="zip" autoComplete="postal-code" data-testid="ship-zip" value={form.zip} onChange={set('zip')} /></div>
        </div>
        <label htmlFor="address">Address</label>
        <input id="address" data-testid="ship-address" value={form.address} onChange={set('address')} />
        <label htmlFor="country">Country</label>
        <select id="country" data-testid="ship-country" value={form.country} onChange={set('country')}>
          <option>Vietnam</option><option>Singapore</option><option>United States</option><option>Philippines</option>
        </select>
        <label htmlFor="date">Delivery date</label>
        <input id="date" type="date" data-testid="ship-date" value={form.date} onChange={set('date')} />

        <h2>Payment</h2>
        <div className="row">
          <label className="inline"><input type="radio" name="pay" value="card" checked={form.pay === 'card'} onChange={set('pay')} data-testid="pay-card" /> Card</label>
          <label className="inline"><input type="radio" name="pay" value="cod" checked={form.pay === 'cod'} onChange={set('pay')} data-testid="pay-cod" /> Cash on delivery</label>
        </div>
        {form.pay === 'card' && (
          <>
            <label htmlFor="cc">Card number</label>
            <input id="cc" autoComplete="cc-number" inputMode="numeric" data-testid="cc-number" value={form.cc} onChange={set('cc')} />
            <div className="row">
              <div><label htmlFor="exp">Expiry</label><input id="exp" autoComplete="cc-exp" placeholder="MM/YY" data-testid="cc-exp" value={form.exp} onChange={set('exp')} /></div>
              <div><label htmlFor="cvc">CVC</label><input id="cvc" autoComplete="cc-csc" data-testid="cc-cvc" value={form.cvc} onChange={set('cvc')} /></div>
            </div>
          </>
        )}
        <label htmlFor="note">Internal note (katalon-excluded)</label>
        <textarea id="note" rows="2" className="katalon-excluded" data-testid="internal-note" placeholder="Anything typed here is not captured" value={form.note} onChange={set('note')} />
        <label className="inline"><input type="checkbox" checked={form.terms} onChange={set('terms')} data-testid="terms" /> I agree to the terms</label>
        <p className="err" data-testid="form-error">{errors.join(' ')}</p>
        <button type="submit" data-testid="place-order">Place order</button>
      </form>
    </>
  );
}
