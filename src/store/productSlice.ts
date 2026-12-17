import {
    createSlice, createAsyncThunk
    , type PayloadAction
} from "@reduxjs/toolkit";

import { fetchProducts } from "../services/productService";
import type { Product } from "../types/product";

export interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  loading: false,
  error: null
};

// Async API call
export const getProducts = createAsyncThunk(
  "products/getProducts",
  async () => {
    return await fetchProducts();
  }
);

const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        setProducts: (
            state,
            action: PayloadAction<Product[]>
        ) => {
            state.products = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            // API request started
            .addCase(getProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            // API request successful
            .addCase(getProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload;
            })
            // API request failed
            .addCase(getProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Failed to fetch products";
            });
    }
});

export const { setProducts } = productSlice.actions;

export default productSlice.reducer;