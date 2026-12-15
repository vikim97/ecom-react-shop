import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { findProduct } from '../data/products';
import { storage } from '../lib/storage';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => storage.get('ecom_cart', []).map(i => ({ ...i, key: i.key || i.id, options: i.options || {} })));
  const [promo, setPromo] = useState(() => storage.get('ecom_promo', false));

  useEffect(() => storage.set('ecom_cart', items), [items]);
  useEffect(() => storage.set('ecom_promo', promo), [promo]);

  const value = useMemo(() => {
    const subtotal = items.reduce((s, i) => s + i.qty * (findProduct(i.id)?.price || 0), 0);
    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal,
      total: promo ? subtotal * 0.9 : subtotal,
      promo,
      // One cart line per product + options (size, color, gift wrap).
      add(id, qty = 1, options = {}) {
        const key = [id, options.size, options.color, options.gift ? 'gift' : ''].filter(Boolean).join('-').toLowerCase();
        setItems(prev => prev.some(i => i.key === key)
          ? prev.map(i => (i.key === key ? { ...i, qty: i.qty + qty } : i))
          : [...prev, { key, id, qty, options }]);
      },
      setQty(key, qty) {
        setItems(prev => prev.map(i => (i.key === key ? { ...i, qty } : i)).filter(i => i.qty > 0));
      },
      applyPromo(code) {
        const ok = code.trim().toUpperCase() === 'SAVE10';
        setPromo(ok);
        return ok;
      },
      clear() { setItems([]); setPromo(false); }
    };
  }, [items, promo]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
