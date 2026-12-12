import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
export default function ProductCard({ product }) {
  const { add } = useCart();
  return <article className="product-card"><Link to={`/products/${product.id}`} aria-label={`View ${product.name} details`}><img src={product.image_url || 'https://placehold.co/600x400?text=ShopEase'} alt={product.name} onError={e => e.currentTarget.src='https://placehold.co/600x400?text=ShopEase'}/></Link>
    <div className="product-info"><small>{product.category}</small><h3><Link to={`/products/${product.id}`}>{product.name}</Link></h3><p>{product.description}</p><div className="product-bottom"><strong>₹{Number(product.price).toLocaleString('en-IN')}</strong><button onClick={() => add(product)} disabled={product.stock < 1}>{product.stock < 1 ? 'Out of stock' : 'Add to cart'}</button></div></div>
  </article>;
}
