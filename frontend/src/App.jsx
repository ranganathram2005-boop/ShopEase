import { BrowserRouter,Routes,Route,Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Admin from './pages/Admin';
import ProductDetails from './pages/ProductDetails';
import { useAuth } from './context/AuthContext';
function Protected({children,admin=false}){const {user,loading}=useAuth();if(loading)return <p className="loading">Loading...</p>;if(!user)return <Navigate to="/login"/>;if(admin&&user.role!=='admin')return <Navigate to="/"/>;return children;}
export default function App(){return <BrowserRouter><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/products/:id" element={<ProductDetails/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/cart" element={<Cart/>}/><Route path="/orders" element={<Protected><Orders/></Protected>}/><Route path="/admin" element={<Protected admin><Admin/></Protected>}/><Route path="*" element={<Navigate to="/"/>}/></Routes><footer className="footer">© {new Date().getFullYear()} ShopEase. Built as a full-stack portfolio project.</footer></BrowserRouter>}
