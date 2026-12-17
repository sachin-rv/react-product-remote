import type { CartItem } from '../types/cart';

const CART_KEY = 'shop-cart';

export const getCart = (): CartItem[] => {
  try {
    const data = localStorage.getItem(CART_KEY);
    if (!data) {
      return [];
    }

    const storedCart: unknown = JSON.parse(data);

    if (Array.isArray(storedCart)) {
      return storedCart as CartItem[];
    }

    if (
      typeof storedCart === 'object' &&
      storedCart !== null &&
      'items' in storedCart &&
      Array.isArray(storedCart.items)
    ) {
      return storedCart.items as CartItem[];
    }
  } catch {
    return [];
  }

  return [];
};

export const saveCart = (items: CartItem[]) => {
  localStorage.setItem(
    CART_KEY,
    JSON.stringify({ items })
  );

  window.dispatchEvent(
    new Event('shop:cart-updated')
  );
};