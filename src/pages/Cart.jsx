import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { findProduct, money } from '../data/products';

export default function Cart() {
  const { items, setQty, subtotal, total, applyPromo, promo } = useCart();
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');

  if (!items.length) {
    return (
      <>
        <h1>Cart</h1>
        <p>Your cart is empty.</p>
        <Link className="btn" to="/" data-testid="continue">Continue shopping</Link>
      </>
    );
  }

  return (
    <>
      <h1>Cart</h1>
      <div className="scroll">
        <table data-testid="cart-table">
          <thead><tr><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th><th /></tr></thead>
          <tbody>
            {items.map(i => {
              const p = findProduct(i.id);
              return (
                <tr key={i.key} data-testid={`row-${i.key}`}>
                  <td>
                    <span className="cart-item">
                      <img src={p.image} alt="" width="56" height="42" />
                      <span>{p.name}{optionText(i.options) && <span className="muted d-block" data-testid={`options-${i.key}`}>{optionText(i.options)}</span>}</span>
                    </span>
                  </td>
                  <td>{money(p.price)}</td>
                  <td>
                    <button className="ghost" onClick={() => setQty(i.key, i.qty - 1)} data-testid={`dec-${i.key}`}>−</button>{' '}
                    <span data-testid={`qty-${i.key}`}>{i.qty}</span>{' '}
                    <button className="ghost" onClick={() => setQty(i.key, i.qty + 1)} data-testid={`inc-${i.key}`}>+</button>
                  </td>
                  <td>{money(p.price * i.qty)}</td>
                  <td><button className="ghost" onClick={() => setQty(i.key, 0)} data-testid={`remove-${i.key}`}>Remove</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <label htmlFor="promo">Promo code</label>
      <div className="row">
        <input id="promo" data-testid="promo" placeholder="Try SAVE10" value={code} onChange={e => setCode(e.target.value)} />
        <button className="ghost" style={{ flex: '0 0 auto' }} data-testid="apply-promo"
          onClick={() => setMsg(applyPromo(code) ? '10% off applied.' : 'That code is not valid.')}>Apply</button>
      </div>
      <p className="muted" data-testid="promo-msg">{msg || (promo ? '10% off applied.' : '')}</p>
      {promo && <p className="muted" data-testid="discount">Subtotal {money(subtotal)} · discount −{money(subtotal - total)}</p>}
      <p style={{ fontSize: 20 }}>Total: <b data-testid="total">{money(total)}</b></p>
      <Link className="btn" to="/checkout" data-testid="checkout">Checkout</Link>
    </>
  );
}

function optionText(o = {}) {
  return [o.size, o.color, o.gift && 'Gift wrap'].filter(Boolean).join(' · ');
}
