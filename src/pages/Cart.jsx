import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { findProduct, money } from '../data/products';

export default function Cart() {
  const { items, setQty, total, applyPromo, promo } = useCart();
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
                <tr key={i.id} data-testid={`row-${i.id}`}>
                  <td>{p.name}</td>
                  <td>{money(p.price)}</td>
                  <td>
                    <button className="ghost" onClick={() => setQty(i.id, i.qty - 1)} data-testid={`dec-${i.id}`}>−</button>{' '}
                    <span data-testid={`qty-${i.id}`}>{i.qty}</span>{' '}
                    <button className="ghost" onClick={() => setQty(i.id, i.qty + 1)} data-testid={`inc-${i.id}`}>+</button>
                  </td>
                  <td>{money(p.price * i.qty)}</td>
                  <td><button className="ghost" onClick={() => setQty(i.id, 0)} data-testid={`remove-${i.id}`}>Remove</button></td>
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
      <p style={{ fontSize: 20 }}>Total: <b data-testid="total">{money(total)}</b></p>
      <Link className="btn" to="/checkout" data-testid="checkout">Checkout</Link>
    </>
  );
}
