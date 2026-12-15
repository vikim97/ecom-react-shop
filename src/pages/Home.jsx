import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/products';

export default function Home() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('name');

  const items = useMemo(() => {
    const list = PRODUCTS.filter(p => (!category || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()));
    if (sort === 'low') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high') return [...list].sort((a, b) => b.price - a.price);
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, [query, category, sort]);

  return (
    <>
      <h1>Shop</h1>
      <div className="row" style={{ marginBottom: 16 }}>
        <div>
          <label htmlFor="q">Search</label>
          <input id="q" data-testid="search" placeholder="Search products" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <div>
          <label htmlFor="cat">Category</label>
          <select id="cat" data-testid="category" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">All</option>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="sort">Sort by</label>
          <select id="sort" data-testid="sort" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="name">Name</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>
      <div className="grid">{items.map(p => <ProductCard key={p.id} product={p} />)}</div>
      {!items.length && <p className="muted">No products match.</p>}
    </>
  );
}
