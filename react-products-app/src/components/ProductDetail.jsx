import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import useProductsStore from '../store/productsStore';
import { productsApi } from '../services/api';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    selectedProduct,
    loading,
    error,
    setSelectedProduct,
    setLoading,
    setError
  } = useProductsStore();

  const fetchProduct = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const product = await productsApi.getProductById(id);
      setSelectedProduct(product);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const calculateDiscountedPrice = (price, discountPercentage) => {
    const discount = (price * discountPercentage) / 100;
    return (price - discount).toFixed(2);
  };

  const handleBackClick = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h2>Error loading product</h2>
        <p>{error}</p>
        <button onClick={fetchProduct} className="retry-button">
          Try Again
        </button>
        <button onClick={handleBackClick} className="back-button">
          Back to Products
        </button>
      </div>
    );
  }

  if (!selectedProduct) {
    return (
      <div className="error">
        <h2>Product not found</h2>
        <button onClick={handleBackClick} className="back-button">
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <button onClick={handleBackClick} className="back-button">
        ← Back to Products
      </button>
      
      <div className="product-detail">
        <div className="product-images">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            className="product-swiper"
          >
            {selectedProduct.images && selectedProduct.images.length > 0 ? (
              selectedProduct.images.map((image, index) => (
                <SwiperSlide key={index}>
                  <img 
                    src={image} 
                    alt={`${selectedProduct.title} - Image ${index + 1}`}
                    className="product-detail-image"
                  />
                </SwiperSlide>
              ))
            ) : (
              <SwiperSlide>
                <img 
                  src={selectedProduct.thumbnail} 
                  alt={selectedProduct.title}
                  className="product-detail-image"
                />
              </SwiperSlide>
            )}
          </Swiper>
        </div>

        <div className="product-info-detail">
          <h1 className="product-title-detail">{selectedProduct.title}</h1>
          
          <div className="product-pricing-detail">
            <div className="price-container-detail">
              <span className="original-price-detail">${selectedProduct.price}</span>
              <span className="discounted-price-detail">
                ${calculateDiscountedPrice(selectedProduct.price, selectedProduct.discountPercentage)}
              </span>
            </div>
            <div className="discount-badge-detail">
              -{selectedProduct.discountPercentage}% OFF
            </div>
          </div>

          <div className="product-stock-detail">
            <span className="stock-label-detail">Available Stock:</span>
            <span className="stock-value-detail">{selectedProduct.stock} units</span>
          </div>

          <div className="product-description-detail">
            <h3>Description</h3>
            <p>{selectedProduct.description}</p>
          </div>

          {selectedProduct.brand && (
            <div className="product-brand">
              <span className="brand-label">Brand:</span>
              <span className="brand-value">{selectedProduct.brand}</span>
            </div>
          )}

          {selectedProduct.category && (
            <div className="product-category">
              <span className="category-label">Category:</span>
              <span className="category-value">{selectedProduct.category}</span>
            </div>
          )}

          {selectedProduct.rating && (
            <div className="product-rating">
              <span className="rating-label">Rating:</span>
              <span className="rating-value">{selectedProduct.rating} ⭐</span>
            </div>
          )}

          <div className="product-actions">
            <button className="add-to-cart-button">
              Add to Cart
            </button>
            <button className="buy-now-button">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;