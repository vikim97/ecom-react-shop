import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { findProduct, money } from '../data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const product = findProduct(id);
  const { add } = useCart();
  const [size, setSize] = useState('Medium');
  const [color, setColor] = useState('Natural');
  const [qty, setQty] = useState(1);
  const [gift, setGift] = useState(false);
  const [added, setAdded] = useState(false);

  if (!product) return <><h1>Product not found</h1><Link to="/">Back to shop</Link></>;

  return (
    <>
      <Link to="/" data-testid="back">Back to shop</Link>
      <div className="row" style={{ alignItems: 'flex-start', marginTop: 16 }}>
        <div className="card prod detail-pic"><img className="pic" src={product.image} alt={product.name} width="400" height="300" data-testid="product-image" /></div>
        <div>
          <h1>{product.name}</h1>
          <p className="muted">{product.description}</p>
          <p className="price" style={{ fontSize: 22 }}>{money(product.price)}</p>

          <label htmlFor="size">Size</label>
          <select id="size" data-testid="size" value={size} onChange={e => setSize(e.target.value)}>
            <option>Small</option><option>Medium</option><option>Large</option>
          </select>

          <label>Color</label>
          <div className="row" style={{ flexWrap: 'nowrap' }}>
            {['Natural', 'Black', 'Navy'].map(c => (
              <label key={c} className="inline">
                <input type="radio" name="color" value={c} checked={color === c} onChange={() => setColor(c)} data-testid={`color-${c.toLowerCase()}`} /> {c}
              </label>
            ))}
          </div>

          <label htmlFor="qty">Quantity</label>
          <input id="qty" type="number" min="1" max="10" value={qty} onChange={e => setQty(e.target.value)} data-testid="qty" style={{ maxWidth: 120 }} />

          <label className="inline"><input type="checkbox" checked={gift} onChange={e => setGift(e.target.checked)} data-testid="gift" /> Gift wrap</label>

          <div className="row" style={{ marginTop: 16 }}>
            <button data-testid="add-to-cart" onClick={() => { add(product.id, Math.min(10, Math.max(1, Math.floor(Number(qty)) || 1)), { size, color, gift }); setAdded(true); }}>Add to cart</button>
            <Link className="btn ghost" to="/cart" data-testid="go-cart">View cart</Link>
          </div>
          {added && <p className="ok" data-testid="added-msg">Added to cart</p>}
        </div>
      </div>
    </>
  );
}
