import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const Product = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`} className="product-img-container">
        {/* Placeholder styling since we don't have real images yet */}
        <div 
          className="product-img" 
          style={{ 
            backgroundColor: '#e9ecef', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: '#adb5bd',
            fontSize: '0.8rem'
          }}
        >
          {product.image}
        </div>
      </Link>

      <div className="product-body">
        <Link to={`/product/${product._id}`}>
          <h3 className="product-title">{product.name}</h3>
        </Link>
        
        <div className="product-rating">
          <Star size={16} fill="#F1C40F" color="#F1C40F" />
          <span>{product.rating}</span>
          <span style={{ color: '#aaa', marginLeft: '5px' }}>({product.numReviews} reviews)</span>
        </div>

        <p className="product-price">${product.price.toFixed(2)}</p>
      </div>
      
      <div className="product-footer">
        <button className="btn btn-outline" style={{width: '100%'}}>View Details</button>
      </div>
    </div>
  );
};

export default Product;
