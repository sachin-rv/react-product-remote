export interface CartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  thumbnail: string;
}

const CART_KEY = "shop-cart";
const CART_EVENT = "shop:cart-updated";

export const getCart = (): CartItem[] => {
  try {
    const storedCart: unknown = JSON.parse(
      localStorage.getItem(CART_KEY) || "[]"
    );

    if (Array.isArray(storedCart)) {
      return storedCart as CartItem[];
    }

    if (
      typeof storedCart === "object" &&
      storedCart !== null &&
      "items" in storedCart &&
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
    JSON.stringify(items)
  );

  window.dispatchEvent(
    new CustomEvent(CART_EVENT, {
      detail: items
    })
  );
};

export const addCartItem = (product: CartItem) => {
  const cart = getCart();

  const existingItem = cart.find(
    item => item.id === product.id
  );

  let updatedCart: CartItem[];

  if (existingItem) {
    updatedCart = cart.map(item =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  } else {
    updatedCart = [...cart, product];
  }

  saveCart(updatedCart);
};

export const subscribeToCart = (
  callback: (items: CartItem[]) => void
) => {
  const handleCustomEvent = (event: Event) => {
    callback(
      (event as CustomEvent<CartItem[]>).detail
    );
  };

  const handleStorageEvent = (event: StorageEvent) => {
    if (event.key === CART_KEY) {
      callback(getCart());
    }
  };

  window.addEventListener(CART_EVENT, handleCustomEvent);
  window.addEventListener("storage", handleStorageEvent);

  return () => {
    window.removeEventListener(CART_EVENT, handleCustomEvent);
    window.removeEventListener("storage", handleStorageEvent);
  };
};