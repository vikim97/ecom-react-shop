import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { findProduct } from '../data/products';
import { storage } from '../lib/storage';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => storage.get('ecom_cart', []));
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
      add(id, qty = 1) {
        setItems(prev => prev.some(i => i.id === id)
          ? prev.map(i => (i.id === id ? { ...i, qty: i.qty + qty } : i))
          : [...prev, { id, qty }]);
      },
      setQty(id, qty) {
        setItems(prev => prev.map(i => (i.id === id ? { ...i, qty } : i)).filter(i => i.qty > 0));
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
