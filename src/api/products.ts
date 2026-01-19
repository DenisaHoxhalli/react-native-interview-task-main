
const BASE_URL = 'https://dummyjson.com';

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export const productApi = {
  getAllProducts: async (limit: number = 30): Promise<ProductsResponse> => {
    try {
      const response = await fetch(`${BASE_URL}/products?limit=${limit}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  searchProducts: async (query: string): Promise<ProductsResponse> => {
    try {
      const response = await fetch(`${BASE_URL}/products/search?q=${query}`);
      return await response.json();
    } catch (error) {
      console.error('Error searching products:', error);
      throw error;
    }
  },

  getProductsByCategory: async (category: string): Promise<ProductsResponse> => {
    try {
      const response = await fetch(`${BASE_URL}/products/category/${category}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching category:', error);
      throw error;
    }
  },

  getCategories: async (): Promise<string[]> => {
    try {
      const response = await fetch(`${BASE_URL}/products/categories`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },
};