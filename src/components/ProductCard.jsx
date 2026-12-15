import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { money } from '../data/products';

export default function ProductCard({ product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    add(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="card prod" data-testid={`product-${product.id}`}>
      <Link to={`/product/${product.id}`} className="pic-link" data-testid={`product-img-${product.id}`}>
        <img className="pic" src={product.image} alt={product.name} width="400" height="300" loading="lazy" />
      </Link>
      <Link to={`/product/${product.id}`} data-testid={`product-link-${product.id}`}><b>{product.name}</b></Link>
      <div className="muted">{product.category}</div>
      <div className="row" style={{ marginTop: 10 }}>
        <span className="price">{money(product.price)}</span>
        <button onClick={onAdd} data-testid={`add-${product.id}`}>{added ? 'Added' : 'Add to cart'}</button>
      </div>
    </div>
  );
}
