import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
export default function Navbar() {
  const { user, logout } = useAuth(); const { count } = useCart();
  return <header className="navbar"><Link className="brand" to="/">ShopEase<span>.</span></Link>
    <nav><NavLink to="/">Shop</NavLink>{user && <NavLink to="/orders">My Orders</NavLink>}{user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}<NavLink to="/cart">Cart ({count})</NavLink>
    {user ? <><span className="welcome">Hi, {user.name}</span><button className="link-button" onClick={logout}>Logout</button></> : <><NavLink to="/login">Login</NavLink><NavLink className="nav-cta" to="/register">Sign up</NavLink></>}</nav>
  </header>;
}
