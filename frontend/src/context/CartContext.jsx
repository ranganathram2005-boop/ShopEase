import { createContext, useContext, useEffect, useState } from 'react';
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('shopease_cart') || '[]'));
  useEffect(() => localStorage.setItem('shopease_cart', JSON.stringify(items)), [items]);
  const add = product => setItems(old => {
    const found = old.find(x => x.id === product.id);
    return found ? old.map(x => x.id === product.id ? { ...x, quantity: Math.min(x.quantity + 1, product.stock || 99) } : x) : [...old, { ...product, quantity: 1 }];
  });
  const change = (id, quantity) => setItems(old => old.map(x => x.id === id ? { ...x, quantity: Math.max(1, Math.min(99, Number(quantity) || 1)) } : x));
  const remove = id => setItems(old => old.filter(x => x.id !== id));
  const clear = () => setItems([]);
  const count = items.reduce((n, x) => n + x.quantity, 0);
  const total = items.reduce((n, x) => n + x.price * x.quantity, 0);
  return <CartContext.Provider value={{ items, add, change, remove, clear, count, total }}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
