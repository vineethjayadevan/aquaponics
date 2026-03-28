import { useEffect, useState } from 'react';
import axios from 'axios';
import Product from '../components/Product';

const HomeScreen = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || '';
        const { data } = await axios.get(`${apiUrl}/api/products`);
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-dark)' }}>
          Welcome to AquaShop
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>
          Sustainable Aquaponics Kits, Feed, and Accessories
        </p>
      </div>

      <h2>Latest Products</h2>
      
      {loading ? (
        <div className="loader">Loading products...</div>
      ) : error ? (
        <div className="message-box message-danger">{error}</div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <Product key={product._id} product={product} />
          ))}
        </div>
      )}
    </>
  );
};

export default HomeScreen;
