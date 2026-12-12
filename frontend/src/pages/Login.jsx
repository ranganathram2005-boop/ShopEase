import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
export default function Login(){const [form,setForm]=useState({email:'',password:''}),[error,setError]=useState('');const {saveSession}=useAuth(),nav=useNavigate();
const submit=async e=>{e.preventDefault();setError('');try{const {data}=await api.post('/auth/login',form);saveSession(data);nav('/');}catch(err){setError(err.response?.data?.message||'Login failed.');}};
return <AuthLayout title="Welcome back" subtitle="Log in to continue shopping"><form onSubmit={submit} className="form"><label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>{error&&<p className="error">{error}</p>}<button className="wide">Log in</button></form><p className="form-foot">New here? <Link to="/register">Create an account</Link></p></AuthLayout>}
function AuthLayout({title,subtitle,children}){return <main className="auth-wrap"><section className="auth-card"><span className="eyebrow">SHOPEASE ACCOUNT</span><h1>{title}</h1><p>{subtitle}</p>{children}</section></main>}
