import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Products API functions
export const productsApi = {
  // Get products with pagination and sorting
  getProducts: async (params = {}) => {
    try {
      const { limit = 12, skip = 0, sortBy = '', order = 'asc' } = params;
      
      let url = `/products?limit=${limit}&skip=${skip}`;
      
      if (sortBy && order) {
        url += `&sortBy=${sortBy}&order=${order}`;
      }
      
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch products: ${error.message}`);
    }
  },

  // Get single product by ID
  getProductById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch product with ID ${id}: ${error.message}`);
    }
  },

  // Search products
  searchProducts: async (query, params = {}) => {
    try {
      const { limit = 12, skip = 0 } = params;
      const response = await api.get(`/products/search?q=${query}&limit=${limit}&skip=${skip}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to search products: ${error.message}`);
    }
  }
};

export default api;