import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const { add } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    api.get(`/products/${id}`)
      .then(response => {
        if (active) setProduct(response.data.product);
      })
      .catch(requestError => {
        if (active) setError(requestError.response?.data?.message || 'Could not load product details.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <main className="section page-section"><p className="loading">Loading product...</p></main>;

  return <main className="section page-section">
    <Link className="product-back" to="/">← Back to shop</Link>
    {error ? <p className="error">{error}</p> : product && <article className="product-detail">
      <img src={product.image_url || 'https://placehold.co/800x600?text=ShopEase'} alt={product.name} onError={event => { event.currentTarget.src = 'https://placehold.co/800x600?text=ShopEase'; }}/>
      <div className="product-detail-info">
        <span className="eyebrow">{product.category}</span>
        <h1>{product.name}</h1>
        <p>{product.description || 'No description available.'}</p>
        <strong className="product-detail-price">₹{Number(product.price).toLocaleString('en-IN')}</strong>
        <p className="product-stock">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
        <button className="wide" onClick={() => add(product)} disabled={product.stock < 1}>
          {product.stock < 1 ? 'Out of stock' : 'Add to cart'}
        </button>
      </div>
    </article>}
  </main>;
}
