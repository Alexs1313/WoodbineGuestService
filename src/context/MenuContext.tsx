import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

import {getMenuItemById} from '../data/menu';

export type CartLine = {
  itemId: string;
  quantity: number;
};

type MenuContextValue = {
  cart: CartLine[];
  cartItemCount: number;
  cartTotal: number;
  addToCart: (itemId: string) => void;
  incrementCartItem: (itemId: string) => void;
  decrementCartItem: (itemId: string) => void;
  getCartQuantity: (itemId: string) => number;
  clearCart: () => void;
};

const MenuContext = createContext<MenuContextValue | null>(null);

function calcTotal(lines: CartLine[]) {
  return lines.reduce((sum, line) => {
    const item = getMenuItemById(line.itemId);
    return sum + (item?.price ?? 0) * line.quantity;
  }, 0);
}

export function MenuProvider({children}: {children: React.ReactNode}) {
  const [cart, setCart] = useState<CartLine[]>([]);

  const addToCart = useCallback((itemId: string) => {
    setCart(current => {
      const existing = current.find(line => line.itemId === itemId);
      if (existing) {
        return current.map(line =>
          line.itemId === itemId
            ? {...line, quantity: line.quantity + 1}
            : line,
        );
      }
      return [...current, {itemId, quantity: 1}];
    });
  }, []);

  const incrementCartItem = useCallback((itemId: string) => {
    setCart(current =>
      current.map(line =>
        line.itemId === itemId
          ? {...line, quantity: line.quantity + 1}
          : line,
      ),
    );
  }, []);

  const decrementCartItem = useCallback((itemId: string) => {
    setCart(current =>
      current
        .map(line =>
          line.itemId === itemId
            ? {...line, quantity: line.quantity - 1}
            : line,
        )
        .filter(line => line.quantity > 0),
    );
  }, []);

  const getCartQuantity = useCallback(
    (itemId: string) => cart.find(line => line.itemId === itemId)?.quantity ?? 0,
    [cart],
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartItemCount = useMemo(
    () => cart.reduce((sum, line) => sum + line.quantity, 0),
    [cart],
  );

  const cartTotal = useMemo(() => calcTotal(cart), [cart]);

  const value = useMemo(
    () => ({
      cart,
      cartItemCount,
      cartTotal,
      addToCart,
      incrementCartItem,
      decrementCartItem,
      getCartQuantity,
      clearCart,
    }),
    [
      cart,
      cartItemCount,
      cartTotal,
      addToCart,
      incrementCartItem,
      decrementCartItem,
      getCartQuantity,
      clearCart,
    ],
  );

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenu() {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within MenuProvider');
  }
  return context;
}
