import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const calculateDiscountedPrice = (price, discountPercentage) => {
    const discount = (price * discountPercentage) / 100;
    return (price - discount).toFixed(2);
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="product-card" onClick={handleCardClick}>
      <div className="product-image">
        <img src={product.thumbnail} alt={product.title} />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-pricing">
          <div className="price-container">
            <span className="original-price">${product.price}</span>
            <span className="discounted-price">
              ${calculateDiscountedPrice(product.price, product.discountPercentage)}
            </span>
          </div>
          <div className="discount-badge">
            -{product.discountPercentage}%
          </div>
        </div>
        <div className="product-stock">
          <span className="stock-label">Stock:</span>
          <span className="stock-value">{product.stock} units</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;