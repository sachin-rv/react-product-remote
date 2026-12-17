import type {
  ProductApiResponse
} from "../types/product";

const API_URL = "https://dummyjson.com/products";

export const fetchProducts = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data: ProductApiResponse = await response.json();

  return data.products;
};