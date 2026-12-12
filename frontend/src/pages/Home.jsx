import { useEffect, useState } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
export default function Home() {
  const [products,setProducts]=useState([]), [search,setSearch]=useState(''), [category,setCategory]=useState(''), [error,setError]=useState('');
  useEffect(()=>{const timer=setTimeout(()=>{api.get('/products',{params:{search,category}}).then(r=>{setProducts(r.data.products);setError('');}).catch(()=>setError('Could not load products. Check that the backend and database are running.'));},250);return()=>clearTimeout(timer);},[search,category]);
  return <><section className="hero"><div><span className="eyebrow">THE EVERYDAY STORE</span><h1>Find your next<br/><em>favourite thing.</em></h1><p>Thoughtful picks for your everyday life. Shop fashion, tech and more.</p><a className="button-link" href="#products">Explore products</a></div><div className="hero-art">S<span>H</span>O<br/>P<span>E</span>ASE</div></section>
    <section id="products" className="section"><div className="section-heading"><div><span className="eyebrow">OUR COLLECTION</span><h2>Popular products</h2></div><span>{products.length} items</span></div>
    <div className="filters"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products..."/><select value={category} onChange={e=>setCategory(e.target.value)}><option value="">All categories</option><option>Fashion</option><option>Electronics</option><option>Accessories</option><option>Home</option></select></div>
    {error && <p className="error">{error}</p>}<div className="product-grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div>{!error && products.length===0 && <p className="empty">No products found. Try another search.</p>}</section></>;
}
