import { createSlice } from '@reduxjs/toolkit';

interface ProductState {
  products: Product[];
  loading: boolean;
  selectedCategory: string;
}

interface Product {
  id: number;
  title: string;
  price: number;
}

const initialState: ProductState = {
  products: [],
  loading: false,
  selectedCategory: 'all',
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setProducts(state, action) {
      state.products = action.payload;
    },

    setLoading(state, action) {
      state.loading = action.payload;
    },

    setCategory(state, action) {
      state.selectedCategory = action.payload;
    },
  },
});

export const {
  setProducts,
  setLoading,
  setCategory,
} = productSlice.actions;

export default productSlice.reducer;