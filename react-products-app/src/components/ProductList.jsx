import { useEffect } from 'react';
import ReactPaginate from 'react-paginate';
import useProductsStore from '../store/productsStore';
import { productsApi } from '../services/api';
import ProductCard from './ProductCard';

const ProductList = () => {
  const {
    products,
    loading,
    error,
    currentPage,
    totalProducts,
    limit,
    sortBy,
    order,
    setProducts,
    setLoading,
    setError,
    setCurrentPage,
    setTotalProducts,
    setSorting
  } = useProductsStore();

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const skip = currentPage * limit;
      const data = await productsApi.getProducts({
        limit,
        skip,
        sortBy,
        order
      });
      
      setProducts(data.products);
      setTotalProducts(data.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage, sortBy, order]);

  const handlePageChange = (selectedItem) => {
    setCurrentPage(selectedItem.selected);
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    if (value === '') {
      setSorting('', 'asc');
    } else {
      const [sortField, sortOrder] = value.split('-');
      setSorting(sortField, sortOrder);
      setCurrentPage(0); // Reset to first page when sorting changes
    }
  };

  const pageCount = Math.ceil(totalProducts / limit);

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h2>Error loading products</h2>
        <p>{error}</p>
        <button onClick={fetchProducts} className="retry-button">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="product-list-container">
      <div className="list-header">
        <h1>Products</h1>
        <div className="sorting-container">
          <label htmlFor="sort-select">Sort by:</label>
          <select 
            id="sort-select"
            value={sortBy ? `${sortBy}-${order}` : ''}
            onChange={handleSortChange}
            className="sort-select"
          >
            <option value="">Default</option>
            <option value="title-asc">Title (A-Z)</option>
            <option value="title-desc">Title (Z-A)</option>
            <option value="price-asc">Price (Low to High)</option>
            <option value="price-desc">Price (High to Low)</option>
            <option value="stock-asc">Stock (Low to High)</option>
            <option value="stock-desc">Stock (High to Low)</option>
          </select>
        </div>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {pageCount > 1 && (
        <div className="pagination-container">
          <ReactPaginate
            pageCount={pageCount}
            pageRangeDisplayed={5}
            marginPagesDisplayed={2}
            onPageChange={handlePageChange}
            forcePage={currentPage}
            containerClassName="pagination"
            pageClassName="page-item"
            pageLinkClassName="page-link"
            previousClassName="page-item"
            previousLinkClassName="page-link"
            nextClassName="page-item"
            nextLinkClassName="page-link"
            breakClassName="page-item"
            breakLinkClassName="page-link"
            activeClassName="active"
            disabledClassName="disabled"
            previousLabel="Previous"
            nextLabel="Next"
            breakLabel="..."
          />
        </div>
      )}

      <div className="results-info">
        Showing {currentPage * limit + 1} - {Math.min((currentPage + 1) * limit, totalProducts)} of {totalProducts} products
      </div>
    </div>
  );
};

export default ProductList;