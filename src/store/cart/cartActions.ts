import type { AppThunk } from '../../store';
import type { CartItem } from '../../types/cart';

import { addItem } from './cartSlice';
import { saveCart } from '../../services/cartStorage';

export const addProductToCart =
  (product: CartItem): AppThunk =>
  (dispatch, getState) => {

    dispatch(addItem(product));

    const updatedItems = getState().cart.items;

    saveCart(updatedItems);
  };