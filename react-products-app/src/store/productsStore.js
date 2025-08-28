import { create } from 'zustand';

const useProductsStore = create((set, get) => ({
  // Products state
  products: [],
  selectedProduct: null,
  loading: false,
  error: null,
  
  // Pagination state
  currentPage: 0,
  totalProducts: 0,
  limit: 12,
  
  // Sorting state
  sortBy: '',
  order: 'asc',
  
  // Actions
  setProducts: (products) => set({ products }),
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  
  setCurrentPage: (page) => set({ currentPage: page }),
  setTotalProducts: (total) => set({ totalProducts: total }),
  
  setSorting: (sortBy, order) => set({ sortBy, order }),
  
  // Reset state
  reset: () => set({
    products: [],
    selectedProduct: null,
    loading: false,
    error: null,
    currentPage: 0,
    totalProducts: 0,
    sortBy: '',
    order: 'asc'
  })
}));

export default useProductsStore;