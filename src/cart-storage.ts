import type { CartItem, Product } from './types';

export const CART_STORAGE_KEY = 'shop-cart';

export const CART_UPDATED_EVENT = 'shop:cart-updated';

export const getCartItems = (): CartItem[] => {
  try {
    return JSON.parse(
      localStorage.getItem(CART_STORAGE_KEY) || '[]'
    );
  } catch {
    return [];
  }
};

export const saveCartItems = (items: CartItem[]) => {
  localStorage.setItem(
    CART_STORAGE_KEY,
    JSON.stringify(items)
  );

  window.dispatchEvent(
    new CustomEvent(CART_UPDATED_EVENT, {
      detail: { items },
    })
  );
};

export const addToCart = (product: Product) => {
  const items = getCartItems();

  const existing = items.find(
    item => item.id === product.id
  );

  const updatedItems = existing
    ? items.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    : [...items, { ...product, quantity: 1 }];

  saveCartItems(updatedItems);
};